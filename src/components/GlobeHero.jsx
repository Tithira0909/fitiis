import React, { useRef, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * UTILITY: Load External Scripts
 * Unified loader for GSAP, Three.js, and Lenis via CDN.
 */
const useExternalScripts = (urls) => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let count = 0;
    const handleLoad = () => {
      count++;
      if (count === urls.length) setLoaded(true);
    };

    urls.forEach(url => {
      if (document.querySelector(`script[src="${url}"]`)) {
        handleLoad();
        return;
      }
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = handleLoad;
      document.body.appendChild(script);
    });
  }, [urls]);
  return loaded;
};

// --- 3D Animated Hero Component ---
export const GlobeHero = ({ title, subtitle }) => {
  const mountRef = useRef(null);
  const containerRef = useRef(null);
  const scriptsLoaded = useExternalScripts([
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'
  ]);

  useEffect(() => {
    if (!scriptsLoaded || !mountRef.current) return;

    const THREE = window.THREE;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    let scene, camera, renderer, globe, points, ring, sriLankaMark;
    const mount = mountRef.current;

    const init = () => {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      // BLACK Globe Configuration (Interactive Object)
      const geometry = new THREE.SphereGeometry(2.8, 90, 90);
      const material = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x000000, // Black Dots for the 3D object
        transparent: true,
        opacity: 0.45
      });

      const posAttr = geometry.attributes.position;
      const pointPositions = [];
      for (let i = 0; i < posAttr.count; i++) {
        if (i % 2 === 0) {
          pointPositions.push(new THREE.Vector3(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i)));
        }
      }

      const pointsGeometry = new THREE.BufferGeometry().setFromPoints(pointPositions);
      points = new THREE.Points(pointsGeometry, material);
      scene.add(points);

      // Subtle black wireframe
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x000000,
        wireframe: true,
        transparent: true,
        opacity: 0.02
      });
      globe = new THREE.Mesh(geometry, wireMat);
      scene.add(globe);

      // Sri Lanka Highlight (Specific coordinate highlight) - KEEP BLUE ACCENT HERE
      const highlightGeo = new THREE.SphereGeometry(0.1, 16, 16);
      const highlightMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
      sriLankaMark = new THREE.Mesh(highlightGeo, highlightMat);
      sriLankaMark.position.set(0.6, -2.1, 1.6);
      scene.add(sriLankaMark);

      const ringGeo = new THREE.RingGeometry(0.14, 0.22, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, side: THREE.DoubleSide, transparent: true });
      ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(sriLankaMark.position);
      ring.lookAt(new THREE.Vector3(0,0,0));
      scene.add(ring);

      camera.position.z = 7;

      // --- SCROLL TRIGGERED 3D MOVEMENT ---
      gsap.to(camera.position, {
        z: 4,
        y: 2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2
        }
      });

      gsap.to(points.rotation, {
        y: Math.PI * 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5
        }
      });

      let frame = 0;
      const animate = () => {
        frame = requestAnimationFrame(animate);
        points.rotation.y += 0.0012;
        globe.rotation.y += 0.0012;

        // Pulse Effect for Sri Lanka
        const scale = 1 + Math.sin(Date.now() * 0.005) * 0.5;
        ring.scale.set(scale, scale, 1);
        ring.material.opacity = 0.8 - (scale - 1) * 0.8;

        renderer.render(scene, camera);
      };
      animate();

      return () => cancelAnimationFrame(frame);
    };

    const cleanup = init();

    // GSAP TEXT ANIMATIONS
    gsap.from(".hero-content > *", {
      y: 80,
      opacity: 0,
      stagger: 0.15,
      duration: 1.2,
      ease: "power3.out"
    });

    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mount && renderer.domElement) mount.removeChild(renderer.domElement);
      if (cleanup) cleanup();
    };
  }, [scriptsLoaded, title]);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-white">
      <div ref={mountRef} className="absolute inset-0 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white z-[1]" />
      <div className="container mx-auto px-6 h-full flex flex-col justify-center items-center relative z-10 text-center hero-content">
        <h1 className="text-6xl md:text-[8rem] font-black text-slate-900 tracking-tighter mb-4 leading-[0.85]">
          {title}
        </h1>
        <div className="h-2 w-24 bg-blue-600 rounded-full mb-8 shadow-lg shadow-blue-200" />
        <p className="text-lg md:text-2xl text-blue-600 font-bold tracking-[0.4em] uppercase">
          {subtitle}
        </p>
        <div className="absolute bottom-12 animate-bounce opacity-20 text-blue-600">
            <ChevronDown className="w-10 h-10" />
        </div>
      </div>
    </div>
  );
};
