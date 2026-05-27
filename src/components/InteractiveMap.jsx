import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const MAP_LOCATIONS = [
  {
    id: 'hub1',
    name: 'Greenway Market Collection Hub',
    type: 'collection',
    address: '42 Linden Avenue',
    hours: '08:00 - 18:00',
    needs: 'Fresh produce, dairy, bakery items',
    stat: '420 kg rescued daily',
    lat: 38.0,
    lon: -90.0
  },
  {
    id: 'kitchen1',
    name: 'Compassion Soup Kitchen',
    type: 'distribution',
    address: '118 Oak Street',
    hours: '11:00 - 15:00',
    needs: 'Volunteers for lunch service, cooking oils',
    stat: '280 meals served daily',
    lat: 51.5,
    lon: 0.0
  },
  {
    id: 'hub2',
    name: 'Metro Food Waste Partners',
    type: 'collection',
    address: '78 Industrial Parkway',
    hours: '07:00 - 20:00',
    needs: 'Pallets, canned items, dry goods',
    stat: '1,200 kg rescued daily',
    lat: 39.9,
    lon: 116.4
  },
  {
    id: 'kitchen2',
    name: 'Hope Community Shelter',
    type: 'distribution',
    address: '9 Pine Blvd',
    hours: '17:00 - 20:00',
    needs: 'Warm dinners, sorting helpers',
    stat: '180 beds & meals daily',
    lat: -26.2,
    lon: 28.0
  },
  {
    id: 'kitchen3',
    name: 'St. Jude Food Pantry',
    type: 'distribution',
    address: '14 Church Square',
    hours: '09:00 - 13:00',
    needs: 'Cereals, baby food, hygienic packs',
    stat: '150 family baskets weekly',
    lat: -33.8,
    lon: 151.2
  }
];

export default function InteractiveMap({ filter = 'all' }) {
  const { t } = useLanguage();
  const [activeLocation, setActiveLocation] = useState(MAP_LOCATIONS[0]);
  const [hoveredVehicle, setHoveredVehicle] = useState(null);

  const canvasRef = useRef(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartY = useRef(0);
  const dragDist = useRef(0);
  const rotX = useRef(0.4); // Initial latitude tilt
  const rotY = useRef(-1.0); // Initial longitude spin
  const velocityX = useRef(0);
  const velocityY = useRef(0.002); // Initial auto-spin speed
  const landDots = useRef([]);
  const projectedLocations = useRef([]);
  const hoveredLocation = useRef(null);
  const zoom = useRef(1.0);
  const projectedVehicles = useRef([]);

  // Terminal logging simulator state
  const [terminalLogs, setTerminalLogs] = useState([
    { time: new Date().toLocaleTimeString(), text: 'System initialized. Grid connection established.' },
    { time: new Date(Date.now() - 4000).toLocaleTimeString(), text: 'Greenway Market: logistics driver dispatch sync complete.' },
    { time: new Date(Date.now() - 8000).toLocaleTimeString(), text: 'Active grid nodes: 5 core terminals online.' }
  ]);

  // Handle rolling logs interval
  useEffect(() => {
    const LOG_TEMPLATES = [
      'HUB-1: Rescued 45kg fresh bakery surplus.',
      'FLIGHT RESCUE-01: Stabilized cargo altitude at 12,000ft.',
      'METRO HUB: Logged surplus dairy items (-140kg CO2eq).',
      'DRIVER-14: Navigating optimal route to Soup Kitchen 1.',
      'ST. JUDE PANTRY: Feed baskets dispatched successfully (+15 families).',
      'CARGO BOAT-02: Sailing dynamic ocean vector heading 142°.',
      'SOUP KITCHEN 2: Prepared 280 hot dinners.',
      'GRID-WIDE SYNC: Zero-waste validation SLA complete.',
      'DRIVER-09: Pickup complete at Greenway Market.'
    ];

    const interval = setInterval(() => {
      const timeStr = new Date().toLocaleTimeString();
      const randText = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      setTerminalLogs(prev => {
        const next = [...prev, { time: timeStr, text: randText }];
        if (next.length > 5) next.shift(); // keep last 5 logs
        return next;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Generate landmass dots once on mount
  useEffect(() => {
    const isLand = (latDeg, lonDeg) => {
      // Simplified continental approximations
      const continents = [
        { lat: 40, lon: -100, r: 32 },  // North America
        { lat: -20, lon: -60, r: 24 },  // South America
        { lat: 52, lon: 15, r: 35 },    // Europe & Western Asia
        { lat: 35, lon: 105, r: 32 },   // East Asia
        { lat: 5, lon: 20, r: 26 },     // Africa
        { lat: -25, lon: 135, r: 18 },  // Australia
        { lat: 72, lon: -40, r: 12 }    // Greenland
      ];
      return continents.some(c => {
        const dLat = latDeg - c.lat;
        let dLon = lonDeg - c.lon;
        if (dLon > 180) dLon -= 360;
        if (dLon < -180) dLon += 360;
        return Math.sqrt(dLat * dLat + dLon * dLon) < c.r;
      });
    };

    const dots = [];
    for (let lat = -80; lat <= 80; lat += 4) {
      const latRad = (lat * Math.PI) / 180;
      const cosLat = Math.cos(latRad);
      const numPoints = Math.round(90 * cosLat);
      for (let i = 0; i < numPoints; i++) {
        const lon = (i / numPoints) * 360 - 180;
        if (isLand(lat, lon)) {
          const lonRad = (lon * Math.PI) / 180;
          dots.push({
            x: cosLat * Math.sin(lonRad),
            y: -Math.sin(latRad),
            z: cosLat * Math.cos(lonRad)
          });
        }
      }
    }
    landDots.current = dots;
  }, []);

  // Handle wheel zooming on canvas directly (non-passive to prevent page scroll)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleWheel = (e) => {
      e.preventDefault();
      const zoomFactor = 1.08;
      if (e.deltaY < 0) {
        zoom.current = Math.min(3.5, zoom.current * zoomFactor);
      } else {
        zoom.current = Math.max(0.5, zoom.current / zoomFactor);
      }
    };

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      canvas.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Main canvas animation loop
  useEffect(() => {
    let animId;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        animId = requestAnimationFrame(render);
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.floor(rect.width) || 300;
      const height = Math.floor(rect.height) || 420;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const CX = canvas.width / 2;
      const CY = canvas.height / 2;
      const R = Math.min(canvas.width, canvas.height) * 0.38 * zoom.current;

      const isLightTheme = document.body.classList.contains('light-theme');

      // 1. Calculate physics/rotation values
      if (!isDragging.current) {
        rotY.current += velocityY.current;
        rotX.current = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, rotX.current + velocityX.current));
        
        velocityY.current *= 0.95;
        velocityX.current *= 0.95;

        // Auto-rotation fallback
        if (Math.abs(velocityY.current) < 0.0002) {
          rotY.current += 0.0015;
        }
      }

      const cosX = Math.cos(rotX.current);
      const sinX = Math.sin(rotX.current);
      const cosY = Math.cos(rotY.current);
      const sinY = Math.sin(rotY.current);

      const project = (ux, uy, uz) => {
        // Rotate Y (longitude)
        const x1 = ux * cosY - uz * sinY;
        const z1 = ux * sinY + uz * cosY;
        // Rotate X (latitude tilt)
        const y1 = uy * cosX + z1 * sinX;
        const z2 = -uy * sinX + z1 * cosX;

        return {
          px: CX + x1 * R,
          py: CY + y1 * R,
          z2, // Depth coordinate (positive = front side)
          x1,
          y1
        };
      };

      // 2. Draw Sphere Background Glow
      const grad = ctx.createRadialGradient(CX, CY, R * 0.5, CX, CY, R);
      if (isLightTheme) {
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.8, 'rgba(241, 245, 249, 0.7)');
        grad.addColorStop(1, 'rgba(226, 232, 240, 0.4)');
      } else {
        grad.addColorStop(0, 'rgba(17, 22, 19, 0.8)');
        grad.addColorStop(0.8, 'rgba(10, 14, 12, 0.95)');
        grad.addColorStop(1, 'rgba(5, 7, 6, 1)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.fill();

      // Outer Sphere ring shadow
      ctx.strokeStyle = isLightTheme ? 'rgba(15, 23, 42, 0.08)' : 'rgba(16, 185, 129, 0.15)';
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Draw Graticules (Grid lines)
      ctx.lineWidth = 0.5 * dpr;
      const drawGraticule = (latDeg, isLat) => {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const t = (i / 60) * Math.PI * 2;
          let ux, uy, uz;
          if (isLat) {
            const latRad = (latDeg * Math.PI) / 180;
            ux = Math.cos(latRad) * Math.sin(t);
            uy = -Math.sin(latRad);
            uz = Math.cos(latRad) * Math.cos(t);
          } else {
            const lonRad = (latDeg * Math.PI) / 180; // latDeg used as longitude here
            ux = Math.cos(t) * Math.sin(lonRad);
            uy = -Math.sin(t);
            uz = Math.cos(t) * Math.cos(lonRad);
          }

          const { px, py, z2 } = project(ux, uy, uz);
          if (i === 0) ctx.moveTo(px, py);
          else {
            // Draw slightly fainter if on back side
            if (z2 > 0) {
              ctx.strokeStyle = isLightTheme ? 'rgba(15, 23, 42, 0.07)' : 'rgba(16, 185, 129, 0.08)';
            } else {
              ctx.strokeStyle = isLightTheme ? 'rgba(15, 23, 42, 0.02)' : 'rgba(16, 185, 129, 0.02)';
            }
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      };

      // Draw 5 Latitudes and 6 Longitudes
      [-45, -15, 0, 15, 45].forEach(l => drawGraticule(l, true));
      [-120, -60, 0, 60, 120, 180].forEach(l => drawGraticule(l, false));

      // 3.5 Calculate virtual sun coordinates for Day/Night cycle
      const sunTime = Date.now() / 15000;
      const sunX = Math.cos(sunTime);
      const sunY = 0.2; // slight latitude tilt
      const sunZ = Math.sin(sunTime);

      // 4. Draw Land Dots
      landDots.current.forEach(dot => {
        const { px, py, z2 } = project(dot.x, dot.y, dot.z);
        
        // Calculate dot product with sun vector to determine day/night lighting
        const dotProduct = dot.x * sunX + dot.y * sunY + dot.z * sunZ;
        
        if (z2 > 0) {
          if (dotProduct < -0.05) {
            // Night side: dark green/teal land dots
            ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
            ctx.beginPath();
            ctx.arc(px, py, 1.0 * dpr, 0, Math.PI * 2);
            ctx.fill();

            // Draw glowing night city lights based on coordinate hash
            const cityHash = Math.sin(dot.x * 4782.3 + dot.y * 7391.2 + dot.z * 1894.5);
            if (cityHash > 0.84) {
              ctx.fillStyle = '#fbbf24'; // glowing gold
              ctx.shadowColor = '#fbbf24';
              ctx.shadowBlur = 4 * dpr;
              ctx.beginPath();
              ctx.arc(px, py, 1.3 * dpr, 0, Math.PI * 2);
              ctx.fill();
              ctx.shadowBlur = 0; // reset glow
            }
          } else {
            // Day side: normal glowing green land dots
            ctx.fillStyle = 'rgba(16, 185, 129, 0.45)';
            ctx.beginPath();
            ctx.arc(px, py, 1.2 * dpr, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Back side (always dark, no city lights drawn for performance)
          ctx.fillStyle = 'rgba(16, 185, 129, 0.06)';
          ctx.beginPath();
          ctx.arc(px, py, 1.0 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 4.2 Sweeping Horizontal Cyber-Scanner line
      const scanTime = (Date.now() / 4200) % 1.0;
      const scanY = CY - R + scanTime * 2 * R;
      const dy = scanY - CY;
      if (Math.abs(dy) < R) {
        const dx = Math.sqrt(R * R - dy * dy);
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
        ctx.shadowColor = 'rgba(16, 185, 129, 0.7)';
        ctx.shadowBlur = 6 * dpr;
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(CX - dx, scanY);
        ctx.lineTo(CX + dx, scanY);
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow
      }

      // 4.5. Draw Supply Routes (Flights & Ships)
      const ROUTES = [
        { from: 'hub1', to: 'kitchen1', type: 'flight', color: isLightTheme ? '#059669' : '#10b981' },
        { from: 'hub2', to: 'kitchen3', type: 'ship', color: isLightTheme ? '#e04f16' : '#f97316' },
        { from: 'hub1', to: 'kitchen2', type: 'flight', color: isLightTheme ? '#059669' : '#10b981' },
        { from: 'hub2', to: 'kitchen1', type: 'ship', color: isLightTheme ? '#e04f16' : '#f97316' }
      ];

      const frameVehicles = [];

      ROUTES.forEach((route, routeIdx) => {
        const pFrom = MAP_LOCATIONS.find(l => l.id === route.from);
        const pTo = MAP_LOCATIONS.find(l => l.id === route.to);
        if (!pFrom || !pTo) return;

        const fromLatRad = (pFrom.lat * Math.PI) / 180;
        const fromLonRad = (pFrom.lon * Math.PI) / 180;
        const fromCosLat = Math.cos(fromLatRad);
        const fux = fromCosLat * Math.sin(fromLonRad);
        const fuy = -Math.sin(fromLatRad);
        const fuz = fromCosLat * Math.cos(fromLonRad);

        const toLatRad = (pTo.lat * Math.PI) / 180;
        const toLonRad = (pTo.lon * Math.PI) / 180;
        const toCosLat = Math.cos(toLatRad);
        const tux = toCosLat * Math.sin(toLonRad);
        const tuy = -Math.sin(toLatRad);
        const tuz = toCosLat * Math.cos(toLonRad);

        // Draw dotted route path
        ctx.beginPath();
        let first = true;
        const steps = 30;
        let isPathVisible = false;

        for (let i = 0; i <= steps; i++) {
          const t = i / steps;

          // Spherical interpolation
          let ux = fux * (1 - t) + tux * t;
          let uy = fuy * (1 - t) + tuy * t;
          let uz = fuz * (1 - t) + tuz * t;
          const len = Math.sqrt(ux * ux + uy * uy + uz * uz);
          ux /= len;
          uy /= len;
          uz /= len;

          if (route.type === 'flight') {
            // High altitude arc rising up to 18% of globe radius
            const alt = 0.18 * Math.sin(Math.PI * t);
            ux *= (1 + alt);
            uy *= (1 + alt);
            uz *= (1 + alt);
          }

          const { px, py, z2, x1, y1 } = project(ux, uy, uz);

          // Correct visibility check: visible if on front side, or if on back side but outside the solid globe circle (radius 1.0)
          const isPointVisible = z2 > 0 || (x1 * x1 + y1 * y1) > 1.0;

          if (isPointVisible) {
            isPathVisible = true;
            if (first) {
              ctx.moveTo(px, py);
              first = false;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            // Break the path if it goes to the back side to prevent drawing artifacts across the center
            if (!first) {
              ctx.stroke();
              ctx.beginPath();
              first = true;
            }
          }
        }
        
        if (isPathVisible) {
          ctx.strokeStyle = route.type === 'flight' 
            ? (isLightTheme ? 'rgba(5, 150, 105, 0.4)' : 'rgba(16, 185, 129, 0.35)') 
            : (isLightTheme ? 'rgba(71, 85, 105, 0.3)' : 'rgba(255, 255, 255, 0.15)');
          ctx.lineWidth = 1.2 * dpr;
          
          // MARCHING ANTS dashed line effect
          ctx.setLineDash([4 * dpr, 4 * dpr]);
          ctx.lineDashOffset = -Date.now() / 60 + routeIdx * 10;
          ctx.stroke();
          ctx.setLineDash([]); // Reset line dash
        }

        // Draw moving vehicles (Sleek Vector Plane & Ship shapes)
        const animT = (Date.now() / 3200 + routeIdx * 0.25) % 1;
        let vux = fux * (1 - animT) + tux * animT;
        let vuy = fuy * (1 - animT) + tuy * animT;
        let vuz = fuz * (1 - animT) + tuz * animT;
        const vlen = Math.sqrt(vux * vux + vuy * vuy + vuz * vuz);
        vux /= vlen;
        vuy /= vlen;
        vuz /= vlen;

        if (route.type === 'flight') {
          const alt = 0.18 * Math.sin(Math.PI * animT);
          vux *= (1 + alt);
          vuy *= (1 + alt);
          vuz *= (1 + alt);
        }

        // Calculate tangent heading angle in screen coordinates
        const nextT = Math.min(0.999, animT + 0.005);
        let nvux = fux * (1 - nextT) + tux * nextT;
        let nvuy = fuy * (1 - nextT) + tuy * nextT;
        let nvuz = fuz * (1 - nextT) + tuz * nextT;
        const nvlen = Math.sqrt(nvux * nvux + nvuy * nvuy + nvuz * nvuz);
        nvux /= nvlen;
        nvuy /= nvlen;
        nvuz /= nvlen;

        if (route.type === 'flight') {
          const nalt = 0.18 * Math.sin(Math.PI * nextT);
          nvux *= (1 + nalt);
          nvuy *= (1 + nalt);
          nvuz *= (1 + nalt);
        }

        const { px, py, z2 } = project(vux, vuy, vuz);
        const { px: npx, py: npy } = project(nvux, nvuy, nvuz);
        const angle = Math.atan2(npy - py, npx - px);

        if (z2 > 0.05) { // Only draw if comfortably on front side
          frameVehicles.push({
            id: `vehicle-${routeIdx}`,
            px,
            py,
            type: route.type,
            from: route.from,
            to: route.to,
            routeIdx
          });

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(angle);
          
          if (route.type === 'flight') {
            // Sleek vector stealth jet shape
            ctx.fillStyle = '#22d3ee';
            ctx.shadowColor = '#22d3ee';
            ctx.shadowBlur = 4 * dpr;
            
            ctx.beginPath();
            ctx.moveTo(5 * dpr, 0);          // Nose
            ctx.lineTo(-5 * dpr, -4 * dpr);   // Left wing
            ctx.lineTo(-3 * dpr, 0);          // Back center
            ctx.lineTo(-5 * dpr, 4 * dpr);    // Right wing
            ctx.closePath();
            ctx.fill();
          } else {
            // Sleek vector cargo ship shape
            ctx.fillStyle = '#fbbf24';
            ctx.shadowColor = '#fbbf24';
            ctx.shadowBlur = 4 * dpr;

            ctx.beginPath();
            ctx.moveTo(5 * dpr, 0);           // Bow
            ctx.lineTo(-4 * dpr, -2.5 * dpr);  // Stern left
            ctx.lineTo(-4 * dpr, 2.5 * dpr);   // Stern right
            ctx.closePath();
            ctx.fill();

            // Inner cargo container box
            ctx.fillStyle = '#050706';
            ctx.fillRect(-2 * dpr, -1.2 * dpr, 4 * dpr, 2.4 * dpr);
          }
          
          ctx.restore();
        }
      });

      projectedVehicles.current = frameVehicles;

      // 5. Draw Location Pins
      const activeLocs = [];
      MAP_LOCATIONS.forEach(loc => {
        // Apply category filter
        if (filter !== 'all' && loc.type !== filter) return;

        const latRad = (loc.lat * Math.PI) / 180;
        const lonRad = (loc.lon * Math.PI) / 180;
        const cosLat = Math.cos(latRad);
        
        const ux = cosLat * Math.sin(lonRad);
        const uy = -Math.sin(latRad);
        const uz = cosLat * Math.cos(lonRad);

        const { px, py, z2 } = project(ux, uy, uz);
        
        // Save screen coords for clicking
        activeLocs.push({ ...loc, px, py, z2 });

        if (z2 > 0) {
          const isSelected = activeLocation?.id === loc.id;
          const isHovered = hoveredLocation.current === loc.id;
          const markerColor = loc.type === 'collection' 
            ? (isLightTheme ? '#059669' : '#10b981') 
            : (isLightTheme ? '#e04f16' : '#f97316');

          // Selected pulsing rings
          if (isSelected) {
            const pulseRadius = (12 + Math.sin(Date.now() / 150) * 3) * dpr;
            ctx.strokeStyle = markerColor;
            ctx.lineWidth = 1 * dpr;
            ctx.beginPath();
            ctx.arc(px, py, pulseRadius, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Pin marker fill
          ctx.fillStyle = markerColor;
          ctx.beginPath();
          ctx.arc(px, py, (isSelected ? 7 : 5) * dpr, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = isLightTheme ? '#ffffff' : '#111613';
          ctx.lineWidth = 2 * dpr;
          ctx.stroke();

          // Text label tooltip
          if (isSelected || isHovered) {
            ctx.font = `bold ${10 * dpr}px var(--font-body)`;
            const labelText = t(`map.loc.${loc.id}.name`).split(' ')[0];
            const textWidth = ctx.measureText(labelText).width;

            const boxW = textWidth + 14 * dpr;
            const boxH = 18 * dpr;
            const boxX = px - boxW / 2;
            const boxY = py - (isSelected ? 20 : 16) * dpr - boxH;

            // Draw tooltip box
            ctx.fillStyle = isLightTheme ? '#ffffff' : 'rgba(10, 14, 12, 0.9)';
            ctx.strokeStyle = isLightTheme ? 'rgba(15, 23, 42, 0.15)' : 'rgba(16, 185, 129, 0.3)';
            ctx.lineWidth = 1 * dpr;
            
            ctx.beginPath();
            if (ctx.roundRect) {
              ctx.roundRect(boxX, boxY, boxW, boxH, 4 * dpr);
            } else {
              ctx.rect(boxX, boxY, boxW, boxH);
            }
            ctx.fill();
            ctx.stroke();

            // Draw text
            ctx.fillStyle = isLightTheme ? 'var(--text-primary)' : '#f0fdf4';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(labelText, px, boxY + boxH / 2);
          }
        }
      });

      projectedLocations.current = activeLocs;

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [activeLocation, filter, t]);

  // Interaction handlers
  const handleMouseDown = (e) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    dragDist.current = 0;
    velocityX.current = 0;
    velocityY.current = 0;
  };

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const dpr = window.devicePixelRatio || 1;
    const bufferX = clickX * dpr;
    const bufferY = clickY * dpr;

    if (isDragging.current) {
      const clientX = e.clientX;
      const clientY = e.clientY;
      const dx = clientX - dragStartX.current;
      const dy = clientY - dragStartY.current;

      dragDist.current += Math.sqrt(dx * dx + dy * dy);

      const dragSensitivity = 0.004 / zoom.current;
      const velocitySensitivity = 0.003 / zoom.current;

      rotY.current += dx * dragSensitivity;
      rotX.current = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, rotX.current + dy * dragSensitivity));

      velocityY.current = dx * velocitySensitivity;
      velocityX.current = dy * velocitySensitivity;

      dragStartX.current = clientX;
      dragStartY.current = clientY;
    } else {
      // 1. Vehicle Hover hit detection
      let hoveredV = null;
      let minDistV = 16 * dpr;

      projectedVehicles.current.forEach(v => {
        const dist = Math.sqrt((bufferX - v.px) ** 2 + (bufferY - v.py) ** 2);
        if (dist < minDistV) {
          minDistV = dist;
          hoveredV = v;
        }
      });

      if (hoveredV) {
        setHoveredVehicle(hoveredV);
        canvas.style.cursor = 'pointer';
        hoveredLocation.current = null; // deselect locations hover
        return;
      } else {
        setHoveredVehicle(null);
      }

      // 2. Location Hover hit detection
      let hovered = null;
      let minDist = 18 * dpr;

      projectedLocations.current.forEach(loc => {
        if (loc.z2 <= 0) return;
        const dist = Math.sqrt((bufferX - loc.px) ** 2 + (bufferY - loc.py) ** 2);
        if (dist < minDist) {
          minDist = dist;
          hovered = loc.id;
        }
      });

      if (hovered !== hoveredLocation.current) {
        hoveredLocation.current = hovered;
        canvas.style.cursor = hovered ? 'pointer' : 'default';
      }
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    isDragging.current = true;
    dragStartX.current = e.touches[0].clientX;
    dragStartY.current = e.touches[0].clientY;
    dragDist.current = 0;
    velocityX.current = 0;
    velocityY.current = 0;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current || e.touches.length !== 1) return;
    const clientX = e.touches[0].clientX;
    const clientY = e.touches[0].clientY;
    const dx = clientX - dragStartX.current;
    const dy = clientY - dragStartY.current;

    dragDist.current += Math.sqrt(dx * dx + dy * dy);

    const dragSensitivity = 0.004 / zoom.current;
    const velocitySensitivity = 0.003 / zoom.current;

    rotY.current += dx * dragSensitivity;
    rotX.current = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, rotX.current + dy * dragSensitivity));

    velocityY.current = dx * velocitySensitivity;
    velocityX.current = dy * velocitySensitivity;

    dragStartX.current = clientX;
    dragStartY.current = clientY;
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const handleCanvasClick = (e) => {
    if (dragDist.current > 8) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const dpr = window.devicePixelRatio || 1;
    const bufferX = clickX * dpr;
    const bufferY = clickY * dpr;

    let closestLoc = null;
    let minDist = 25 * dpr;

    projectedLocations.current.forEach(loc => {
      if (loc.z2 <= 0) return;
      const dist = Math.sqrt((bufferX - loc.px) ** 2 + (bufferY - loc.py) ** 2);
      if (dist < minDist) {
        minDist = dist;
        closestLoc = loc;
      }
    });

    if (closestLoc) {
      const matched = MAP_LOCATIONS.find(l => l.id === closestLoc.id);
      if (matched) {
        setActiveLocation(matched);
      }
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
      <style dangerouslySetInnerHTML={{__html: `
        .globe-container {
          height: 480px !important;
        }
        @media (min-width: 1024px) {
          .map-layout-split {
            display: grid !important;
            grid-template-columns: 1.3fr 0.7fr !important;
            gap: 32px !important;
            align-items: stretch !important;
          }
          .globe-container {
            height: 620px !important;
          }
        }
      `}} />
      <div className="map-layout-split" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Globe 3D Canvas Box */}
        <div 
          className="glass-panel globe-container"
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-surface)',
            overflow: 'hidden',
            boxShadow: 'var(--glow-surface)',
            touchAction: 'none' // Prevent pull-to-refresh / scrolling during swipe
          }}
        >
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={handleCanvasClick}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              cursor: 'default'
            }}
          />

          {/* Map Title Tag */}
          <div style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 5, background: 'var(--bg-deep)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px 12px', fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--neon-cyan)', boxShadow: 'var(--glow-cyan)' }} />
            {t('map.label')}
          </div>

          {/* Floating HUD controls */}
          <div 
            style={{ 
              position: 'absolute', 
              top: '16px', 
              right: '16px', 
              zIndex: 5, 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '8px' 
            }}
          >
            <button 
              onClick={() => { zoom.current = Math.min(3.5, zoom.current * 1.15); }}
              className="glass-panel"
              title="Zoom In"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 600,
                cursor: 'pointer',
                background: 'var(--bg-deep)'
              }}
            >
              +
            </button>
            <button 
              onClick={() => { zoom.current = Math.max(0.5, zoom.current / 1.15); }}
              className="glass-panel"
              title="Zoom Out"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 600,
                cursor: 'pointer',
                background: 'var(--bg-deep)'
              }}
            >
              −
            </button>
            <button 
              onClick={() => { 
                zoom.current = 1.0; 
                rotX.current = 0.4; 
                rotY.current = -1.0; 
                velocityX.current = 0; 
                velocityY.current = 0.002; 
              }}
              className="glass-panel"
              title="Reset View"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                cursor: 'pointer',
                background: 'var(--bg-deep)'
              }}
            >
              ⟲
            </button>
          </div>
          {/* Hovered Vehicle HUD card */}
          {hoveredVehicle && (
            <div 
              className="glass-panel"
              style={{
                position: 'absolute',
                left: `${hoveredVehicle.px / dpr + 12}px`,
                top: `${hoveredVehicle.py / dpr - 40}px`,
                zIndex: 10,
                padding: '12px 14px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-deep)',
                pointerEvents: 'none',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                boxShadow: 'var(--glow-surface)',
                color: 'var(--text-primary)',
                minWidth: '190px'
              }}
            >
              <div style={{ color: hoveredVehicle.type === 'flight' ? 'var(--neon-cyan)' : 'var(--neon-magenta)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: hoveredVehicle.type === 'flight' ? 'var(--neon-cyan)' : 'var(--neon-magenta)', boxShadow: hoveredVehicle.type === 'flight' ? 'var(--glow-cyan)' : 'var(--glow-magenta)' }} />
                {hoveredVehicle.type === 'flight' ? 'Flight Transit' : 'Cargo Transit'}
              </div>
              <div style={{ margin: '2px 0' }}>Origin: {hoveredVehicle.from === 'hub1' ? 'Greenway Hub' : 'Metro Hub'}</div>
              <div style={{ margin: '2px 0' }}>Dest: {hoveredVehicle.to === 'kitchen1' ? 'Compassion Soup' : hoveredVehicle.to === 'kitchen2' ? 'Hope Shelter' : 'St. Jude Pantry'}</div>
              <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '8px', paddingTop: '6px', color: 'var(--text-muted)' }}>
                Speed: {hoveredVehicle.type === 'flight' ? '840 km/h' : '45 km/h'} <br />
                Load: {hoveredVehicle.type === 'flight' ? '280 kg fresh food' : '1,200 kg dry goods'} <br />
                Status: <span style={{ color: 'var(--neon-amber)' }}>IN TRANSIT</span>
              </div>
            </div>
          )}
        </div>

        {/* Selected Hub Details Panel */}
        <div 
          className="glass-panel"
          style={{
            padding: '28px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            background: 'color-mix(in srgb, var(--bg-surface) 50%, transparent)',
            overflowY: 'auto',
            maxHeight: '100%'
          }}
        >
          {activeLocation ? (
            <>
              <div>
                <span 
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-deep)',
                    color: activeLocation.type === 'collection' ? 'var(--neon-cyan)' : 'var(--neon-magenta)'
                  }}
                >
                  {activeLocation.type === 'collection' ? t('map.loc.type.col') : t('map.loc.type.dist')}
                </span>
                
                <h3 
                  style={{ 
                    fontFamily: 'var(--font-heading)', 
                    fontSize: '22px', 
                    fontWeight: 600, 
                    color: 'var(--text-primary)',
                    marginTop: '12px',
                    lineHeight: 1.2
                  }}
                >
                  {t(`map.loc.${activeLocation.id}.name`)}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Address: {activeLocation.address}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                    {t('map.loc.hours')}
                  </span>
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    {activeLocation.hours}
                  </span>
                </div>

                <div>
                  <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                    {t('map.loc.needs')}
                  </span>
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    {t(`map.loc.${activeLocation.id}.needs`)}
                  </span>
                </div>
              </div>

              <div 
                style={{ 
                  background: 'var(--bg-deep)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: 'var(--radius-sm)', 
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('map.loc.impact')}</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 700, color: 'var(--neon-amber)', textShadow: 'var(--glow-amber)' }}>
                  {t(`map.loc.${activeLocation.id}.stat`)}
                </span>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>
              {t('map.loc.select')}
            </div>
          )}
        </div>

        {/* Terminal Logs Panel */}
        <div 
          className="glass-panel"
          style={{
            gridColumn: '1 / -1', // span full width on desktop!
            padding: '20px 24px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-deep)',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            boxShadow: 'var(--glow-surface)'
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-cyan)', boxShadow: 'var(--glow-cyan)' }} />
              <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-primary)' }}>Terminal Console: Active Feed</span>
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>UTC SYNC STATUS [OK]</span>
          </div>

          {/* Console feed */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '110px', overflowY: 'hidden' }}>
            {terminalLogs.map((log, idx) => (
              <div key={idx} style={{ opacity: idx === 0 ? 0.35 : idx === 1 ? 0.55 : idx === 2 ? 0.75 : 1 }}>
                <span style={{ color: 'var(--neon-cyan)' }}>&gt;</span>{' '}
                <span style={{ color: 'var(--text-muted)' }}>[{log.time}]</span>{' '}
                {log.text}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
