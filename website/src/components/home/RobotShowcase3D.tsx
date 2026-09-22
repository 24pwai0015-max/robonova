'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Button } from '@/components/ui/Button';

export function RobotShowcase3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [telemetry, setTelemetry] = useState({
    yaw: 0,
    pitch: 0,
    tracking: 'LOCKED',
    fps: 60,
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0c0f0a, 0.04);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 6.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 2. Lighting Setup (Dramatic Studio Lighting — Olive & White)
    const ambientLight = new THREE.AmbientLight(0x232c1e, 1.3);
    scene.add(ambientLight);

    // Key Light (Clean Brilliant White)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    // Rim/Back Light (High-Tech Laser Olive)
    const rimLight = new THREE.PointLight(0x9ec644, 4.8, 14);
    rimLight.position.set(-3, 3, -2);
    scene.add(rimLight);

    // Soft Fill Light from Bottom/Front
    const fillLight = new THREE.PointLight(0x3e4d36, 1.6, 10);
    fillLight.position.set(0, -2, 3);
    scene.add(fillLight);

    // 3. Materials
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0x90998f,
      metalness: 0.85,
      roughness: 0.25,
    });

    const darkChassisMaterial = new THREE.MeshStandardMaterial({
      color: 0x182015,
      metalness: 0.9,
      roughness: 0.35,
    });

    const jointMaterial = new THREE.MeshStandardMaterial({
      color: 0x283424,
      metalness: 0.8,
      roughness: 0.3,
    });

    const visorMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x070a06,
      metalness: 0.2,
      roughness: 0.05,
      transmission: 0.4,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const oliveGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0x9ec644,
    });

    const whiteCoreMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });

    // 4. Robot Hierarchy Construction
    const robotRoot = new THREE.Group();
    robotRoot.position.set(0, -0.35, 0);
    scene.add(robotRoot);

    // --- Pedestal / Stage ---
    const pedestalGeo = new THREE.CylinderGeometry(1.6, 1.8, 0.4, 32);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x141812,
      metalness: 0.85,
      roughness: 0.4,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.8;
    robotRoot.add(pedestal);

    // Glowing Pedestal Ring
    const ringGeo = new THREE.TorusGeometry(1.5, 0.025, 16, 64);
    const ringMesh = new THREE.Mesh(ringGeo, oliveGlowMaterial);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -1.6;
    robotRoot.add(ringMesh);

    // --- Legs ---
    const legGeo = new THREE.CylinderGeometry(0.1, 0.12, 0.9, 16);
    const footGeo = new THREE.BoxGeometry(0.24, 0.12, 0.4);

    [-0.32, 0.32].forEach((xPos) => {
      const leg = new THREE.Mesh(legGeo, darkChassisMaterial);
      leg.position.set(xPos, -1.2, 0);
      robotRoot.add(leg);

      const foot = new THREE.Mesh(footGeo, steelMaterial);
      foot.position.set(xPos, -1.6, 0.08);
      robotRoot.add(foot);

      // Knee joint
      const knee = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), jointMaterial);
      knee.position.set(xPos, -1.15, 0);
      robotRoot.add(knee);
    });

    // --- Torso & Chest ---
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -0.3, 0);
    robotRoot.add(torsoGroup);

    // Main Torso Armor
    const torsoGeo = new THREE.CylinderGeometry(0.55, 0.42, 0.95, 16);
    const torso = new THREE.Mesh(torsoGeo, steelMaterial);
    torsoGroup.add(torso);

    // Chest Core Telemetry Reactor
    const reactorHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.08, 24),
      darkChassisMaterial
    );
    reactorHousing.rotation.x = Math.PI / 2;
    reactorHousing.position.set(0, 0.12, 0.5);
    torsoGroup.add(reactorHousing);

    const reactorCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.1, 24),
      oliveGlowMaterial
    );
    reactorCore.rotation.x = Math.PI / 2;
    reactorCore.position.set(0, 0.12, 0.51);
    torsoGroup.add(reactorCore);

    // --- Shoulders & Arms ---
    [-0.72, 0.72].forEach((xPos, i) => {
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), jointMaterial);
      shoulder.position.set(xPos, 0.28, 0);
      torsoGroup.add(shoulder);

      // Upper Arm
      const upperArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.55, 16),
        darkChassisMaterial
      );
      upperArm.position.set(xPos, 0.0, 0);
      upperArm.rotation.z = i === 0 ? -0.15 : 0.15;
      torsoGroup.add(upperArm);

      // Elbow
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), jointMaterial);
      elbow.position.set(xPos * 1.05, -0.3, 0.02);
      torsoGroup.add(elbow);

      // Forearm
      const forearm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.08, 0.5, 16),
        steelMaterial
      );
      forearm.position.set(xPos * 1.08, -0.58, 0.1);
      forearm.rotation.x = 0.35;
      torsoGroup.add(forearm);
    });

    // --- Neck & Head Group (Follows Mouse Cursor!) ---
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.55, 0);
    torsoGroup.add(headPivot);

    // Neck Joint
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.2, 16), jointMaterial);
    neck.position.set(0, 0.08, 0);
    headPivot.add(neck);

    // Head Shell Group
    const headMeshGroup = new THREE.Group();
    headMeshGroup.position.set(0, 0.32, 0);
    headPivot.add(headMeshGroup);

    // Main Head Geometry (Curved Helmet)
    const headGeo = new THREE.BoxGeometry(0.9, 0.72, 0.82);
    const headShell = new THREE.Mesh(headGeo, steelMaterial);
    headMeshGroup.add(headShell);

    // Top Crest Fin
    const crestGeo = new THREE.BoxGeometry(0.14, 0.12, 0.7);
    const crest = new THREE.Mesh(crestGeo, darkChassisMaterial);
    crest.position.set(0, 0.42, -0.02);
    headMeshGroup.add(crest);

    // Ear Sensor Pods
    [-0.48, 0.48].forEach((xPos) => {
      const earPod = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 24), jointMaterial);
      earPod.rotation.z = Math.PI / 2;
      earPod.position.set(xPos, 0, 0);
      headMeshGroup.add(earPod);

      const earLight = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16), oliveGlowMaterial);
      earLight.rotation.z = Math.PI / 2;
      earLight.position.set(xPos, 0, 0);
      headMeshGroup.add(earLight);
    });

    // --- Visor & Glowing Eyes ---
    const visorGeo = new THREE.BoxGeometry(0.72, 0.34, 0.18);
    const visor = new THREE.Mesh(visorGeo, visorMaterial);
    visor.position.set(0, 0.02, 0.41);
    headMeshGroup.add(visor);

    // Left & Right Glowing Eyes (Inside the Visor — Olive + White Core)
    const eyeGeo = new THREE.BoxGeometry(0.14, 0.07, 0.02);
    const leftEye = new THREE.Mesh(eyeGeo, oliveGlowMaterial);
    leftEye.position.set(-0.18, 0.02, 0.48);
    headMeshGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, oliveGlowMaterial);
    rightEye.position.set(0.18, 0.02, 0.48);
    headMeshGroup.add(rightEye);

    // Visor Edge Glow Line
    const visorRimGeo = new THREE.BoxGeometry(0.76, 0.38, 0.02);
    const visorRimMat = new THREE.MeshBasicMaterial({ color: 0x9ec644, wireframe: true });
    const visorRim = new THREE.Mesh(visorRimGeo, visorRimMat);
    visorRim.position.set(0, 0.02, 0.49);
    headMeshGroup.add(visorRim);

    // 5. Mouse Interaction Tracking (Yaw & Pitch)
    let mouseX = 0;
    let mouseY = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      mouseX = (e.clientX - windowHalfX) / windowHalfX; // -1 to 1
      mouseY = (e.clientY - windowHalfY) / windowHalfY; // -1 to 1

      targetYaw = mouseX * 0.75;    // Max ~43 degrees left/right
      targetPitch = mouseY * 0.45;  // Max ~25 degrees up/down
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;
        mouseX = (e.touches[0].clientX - windowHalfX) / windowHalfX;
        mouseY = (e.touches[0].clientY - windowHalfY) / windowHalfY;

        targetYaw = mouseX * 0.75;
        targetPitch = mouseY * 0.45;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // 6. Animation Loop
    let clock = new THREE.Clock();
    let frameId: number;
    let lastTelemetryUpdate = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth Head Tracking with damping (lerp)
      currentYaw += (targetYaw - currentYaw) * 0.07;
      currentPitch += (targetPitch - currentPitch) * 0.07;

      // Smooth Camera View Flow with mouse movement
      camera.position.x += (targetYaw * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (0.5 - targetPitch * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0.1, 0);

      headPivot.rotation.y = currentYaw;
      headPivot.rotation.x = currentPitch;
      headPivot.rotation.z = -currentYaw * 0.12; // Natural head tilt

      // Torso subtly follows head
      torsoGroup.rotation.y = currentYaw * 0.28;
      torsoGroup.rotation.x = currentPitch * 0.12;

      // Idle Breathing & Oscillation
      const breathe = Math.sin(elapsedTime * 2.2) * 0.02;
      torsoGroup.position.y = -0.3 + breathe;
      headPivot.position.y = 0.55 + breathe * 0.5;

      // Glowing Eye Pulse
      const eyePulse = 0.85 + Math.sin(elapsedTime * 4) * 0.15;
      leftEye.scale.set(1, eyePulse, 1);
      rightEye.scale.set(1, eyePulse, 1);

      // Light orbit
      rimLight.position.x = -3 + Math.sin(elapsedTime * 0.8) * 0.5;

      // Update state telemetry ~4 times a second
      if (elapsedTime - lastTelemetryUpdate > 0.25) {
        lastTelemetryUpdate = elapsedTime;
        setTelemetry({
          yaw: parseFloat((currentYaw * (180 / Math.PI)).toFixed(1)),
          pitch: parseFloat((-currentPitch * (180 / Math.PI)).toFixed(1)),
          tracking: 'LOCKED',
          fps: 60,
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // 7. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full min-h-[95vh] flex items-center justify-center overflow-hidden bg-[#0c0f0a] border-b border-[#283424]">
      {/* 1. WebGL 3D Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 z-0 cursor-crosshair" />

      {/* 2. Technical Blueprint Grid & Vignette Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(40,52,36,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(40,52,36,0.18)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_40%,transparent_100%)]" />

      {/* 6. Main Hero Lockup */}
      <div className="absolute bottom-12 left-6 sm:left-12 z-10 max-w-xl pointer-events-auto">
        {/* Eyebrow */}
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8f9e87] mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#9ec644] rounded-[1px] shadow-[0_0_6px_#9ec644]" />
          UNLEASH THE POWER OF
        </div>

        {/* Double-Border Technical Box */}
        <div className="relative p-4 sm:p-6 bg-[#141812]/85 backdrop-blur-md border border-[#283424] rounded-[4px] shadow-2xl mb-6 before:absolute before:-inset-[1px] before:border before:border-[#9ec644]/30 before:rounded-[5px] before:pointer-events-none">
          <h1 className="font-headline font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#ffffff] tracking-tight leading-[1.05] mb-2">
            RoboNova
          </h1>
          <div className="font-headline font-semibold text-xl sm:text-2xl text-[#9ec644] tracking-wide">
            Intelligent Humanoid AI
          </div>
        </div>

        {/* Value Proposition */}
        <p className="text-[#c5d0bf] font-sans text-xs sm:text-sm max-w-md mb-6 leading-relaxed">
          From first-principles electronics and kinematics to autonomous multi-agent cognition. Move your cursor to engage gaze tracking and screen flow.
        </p>

        {/* Dual Actions */}
        <div className="flex items-center gap-3">
          <Button href="/robonova" variant="primary" size="md">
            EXPLORE ROBONOVA
          </Button>
          <Button href="/journey" variant="secondary" size="md">
            EXPLORE JOURNEY
          </Button>
        </div>
      </div>
    </div>
  );
}
