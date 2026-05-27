import { useEffect, useRef, useCallback } from "react"

/**
 * ShaderAnimation – WebGL GLSL fragment shader rendered via Three.js (dynamically loaded).
 * Renders animated neon light lines on a black canvas — perfect for hero section backgrounds.
 *
 * The component fills its parent container (position: absolute, inset-0).
 * Wrap it in a `position: relative` container with a defined height.
 *
 * Fixes applied vs. original:
 *  1. Resize event listener is always removed on cleanup (was leaking).
 *  2. Three.js script is loaded once and reused via window.THREE (no duplicate loads).
 *  3. `uniforms.time.value` is modulo-clamped to prevent GLSL float precision loss
 *     after ~11 min of continuous animation.
 *  4. React StrictMode double-mount guard via `mounted` flag.
 */
export function ShaderAnimation() {
  const containerRef = useRef(null)
  const sceneRef = useRef({
    camera:      null,
    scene:       null,
    renderer:    null,
    uniforms:    null,
    animationId: null,
  })
  // Keep resize handler in a ref so cleanup can always remove it,
  // even if the component unmounts before initThreeJS finishes.
  const resizeHandlerRef = useRef(null)

  const initThreeJS = useCallback(() => {
    if (!containerRef.current || !window.THREE) return

    const THREE     = window.THREE
    const container = containerRef.current

    // Clear any canvas from a previous mount (StrictMode / navigation)
    container.innerHTML = ""

    const camera = new THREE.Camera()
    camera.position.z = 1

    const scene    = new THREE.Scene()
    const geometry = new THREE.PlaneBufferGeometry(2, 2)

    const uniforms = {
      time:       { type: "f",  value: 1.0 },
      resolution: { type: "v2", value: new THREE.Vector2() },
    }

    const vertexShader = /* glsl */`
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `

    const fragmentShader = /* glsl */`
      precision highp float;
      uniform vec2  resolution;
      uniform float time;

      float random(in float x) {
        return fract(sin(x) * 1e4);
      }
      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }

      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);

        // Pixelate — mosaic grid feel matching the Bento Grid UI language
        vec2 mosaicScale = vec2(4.0, 2.0);
        vec2 screenSize  = vec2(256.0, 256.0);
        uv.x = floor(uv.x * screenSize.x / mosaicScale.x) / (screenSize.x / mosaicScale.x);
        uv.y = floor(uv.y * screenSize.y / mosaicScale.y) / (screenSize.y / mosaicScale.y);

        float t         = time * 0.06 + random(uv.x) * 0.4;
        float lineWidth = 0.0008;
        float d         = length(uv);

        // Outer loop manually unrolled (j=0,1,2) to avoid GLSL warning X3550 on
        // Windows/ANGLE: "array reference cannot be used as an l-value".
        float cR = 0.0;
        float cG = 0.0;
        float cB = 0.0;
        for (int i = 0; i < 5; i++) {
          float fi2 = float(i * i);
          cR += lineWidth * fi2 / abs(fract(t              + float(i) * 0.01) - d);
          cG += lineWidth * fi2 / abs(fract(t - 0.01       + float(i) * 0.01) - d);
          cB += lineWidth * fi2 / abs(fract(t - 0.02       + float(i) * 0.01) - d);
        }

        // BGR remap — dominant glow matches --neon-cyan (emerald green, #10b981)
        gl_FragColor = vec4(cB, cG, cR, 1.0);
      }
    `

    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader })
    const mesh     = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const renderer = new THREE.WebGLRenderer()
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    sceneRef.current = { camera, scene, renderer, uniforms, animationId: null }

    // ── Resize handler ────────────────────────────────────────────────────────
    const onWindowResize = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      renderer.setSize(rect.width, rect.height)
      uniforms.resolution.value.x = renderer.domElement.width
      uniforms.resolution.value.y = renderer.domElement.height
    }
    resizeHandlerRef.current = onWindowResize   // save so cleanup can remove it
    onWindowResize()
    window.addEventListener("resize", onWindowResize, false)

    // ── Animation loop ────────────────────────────────────────────────────────
    // Clamp time modulo 1000 to prevent GLSL float precision loss after ~11 min.
    const animate = () => {
      sceneRef.current.animationId = requestAnimationFrame(animate)
      uniforms.time.value = (uniforms.time.value + 0.05) % 1000
      renderer.render(scene, camera)
    }
    animate()
  }, [])

  useEffect(() => {
    let mounted = true   // guard for StrictMode double-invoke

    const tryInit = () => {
      if (mounted) initThreeJS()
    }

    if (window.THREE) {
      // Three.js already loaded from a previous mount (navigation back) — reuse it
      tryInit()
    } else {
      // First load — inject CDN script once
      const script = document.createElement("script")
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/89/three.min.js"
      script.onload = tryInit
      document.head.appendChild(script)
    }

    return () => {
      mounted = false

      // Cancel animation frame
      if (sceneRef.current.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId)
        sceneRef.current.animationId = null
      }

      // Remove resize handler — this was the main cause of the black screen
      if (resizeHandlerRef.current) {
        window.removeEventListener("resize", resizeHandlerRef.current)
        resizeHandlerRef.current = null
      }

      // Dispose WebGL context
      if (sceneRef.current.renderer) {
        sceneRef.current.renderer.dispose()
        sceneRef.current.renderer = null
      }

      // Clear canvas from DOM
      if (containerRef.current) {
        containerRef.current.innerHTML = ""
      }

      // NOTE: we intentionally do NOT remove the <script> tag or delete window.THREE —
      // the library stays cached on window so the next mount reuses it without a network
      // request and without the onload-race that caused blank-screen on navigation back.
    }
  }, [initThreeJS])

  return (
    <div
      ref={containerRef}
      className="w-full h-full absolute inset-0"
      aria-hidden="true"
    />
  )
}
