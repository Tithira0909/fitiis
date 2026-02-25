import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GlobeHero = ({ title, subtitle }) => {
  const mountRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let scene, camera, renderer, globe, points, ring, sriLankaMark;
    const mount = mountRef.current;
    let frameId;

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

      // Particle System (Stars)
      const starsGeometry = new THREE.BufferGeometry();
      const starsCount = 800;
      const starsPos = [];
      for(let i=0; i<starsCount; i++) {
        const x = (Math.random() - 0.5) * 30;
        const y = (Math.random() - 0.5) * 30;
        const z = (Math.random() - 0.5) * 30;
        starsPos.push(x, y, z);
      }
      starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsPos, 3));
      const starsMaterial = new THREE.PointsMaterial({color: 0x2563eb, size: 0.03, transparent: true, opacity: 0.3});
      const stars = new THREE.Points(starsGeometry, starsMaterial);
      scene.add(stars);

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

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        points.rotation.y += 0.0012;
        globe.rotation.y += 0.0012;
        if (stars) stars.rotation.y -= 0.0005;

        // Pulse Effect for Sri Lanka
        const scale = 1 + Math.sin(Date.now() * 0.005) * 0.5;
        ring.scale.set(scale, scale, 1);
        ring.material.opacity = 0.8 - (scale - 1) * 0.8;

        renderer.render(scene, camera);
      };
      animate();
    };

    init();

    // GSAP TEXT ANIMATIONS
    const ctx = gsap.context(() => {
        gsap.from(".hero-content > *", {
            y: 80,
            opacity: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power3.out"
          });
    }, containerRef);


    const handleResize = () => {
      if (!mountRef.current || !camera || !renderer) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (frameId) cancelAnimationFrame(frameId);
      if (mount && renderer && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      ctx.revert();
      // Dispose geometries and materials if necessary to prevent memory leaks
      if (renderer) renderer.dispose();
    };
  }, [title]);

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

export default GlobeHero;
