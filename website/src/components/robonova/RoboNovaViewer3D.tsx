'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type CameraView = 'full' | 'head' | 'torso' | 'base';

export function RoboNovaViewer3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeView, setActiveView] = useState<CameraView>('full');
  const [wireframeMode, setWireframeMode] = useState(false);
  const [scanActive, setScanActive] = useState(true);
  const [telemetry, setTelemetry] = useState({
    yaw: 0,
    pitch: 0,
    battery: 98,
    temp: 34.2,
    latency: '12ms',
    inferenceFps: 60,
    status: 'OPTIMAL',
  });

  // Keep references to toggleable materials and lights
  const materialsRef = useRef<{
    steel: THREE.MeshStandardMaterial;
    darkChassis: THREE.MeshStandardMaterial;
    joint: THREE.MeshStandardMaterial;
    visor: THREE.MeshPhysicalMaterial;
    oliveGlow: THREE.MeshBasicMaterial;
    scanRing?: THREE.Mesh;
  } | null>(null);

  const cameraTargetRef = useRef<{
    pos: THREE.Vector3;
    look: THREE.Vector3;
  }>({
    pos: new THREE.Vector3(0, -0.4, 5.6),
    look: new THREE.Vector3(0, -0.55, 0),
  });

  // Switch camera presets smoothly - Centered on each subsystem
  useEffect(() => {
    if (activeView === 'full') {
      cameraTargetRef.current = {
        pos: new THREE.Vector3(0, -0.4, 5.6),
        look: new THREE.Vector3(0, -0.55, 0),
      };
    } else if (activeView === 'head') {
      // Head centered dead-on
      cameraTargetRef.current = {
        pos: new THREE.Vector3(0, 0.28, 2.15),
        look: new THREE.Vector3(0, 0.28, 0),
      };
    } else if (activeView === 'torso') {
      // Torso core centered dead-on
      cameraTargetRef.current = {
        pos: new THREE.Vector3(0, -0.45, 2.7),
        look: new THREE.Vector3(0, -0.45, 0),
      };
    } else if (activeView === 'base') {
      // Base platform & wheels centered dead-on
      cameraTargetRef.current = {
        pos: new THREE.Vector3(0, -1.35, 3.0),
        look: new THREE.Vector3(0, -1.5, 0),
      };
    }
  }, [activeView]);

  // Wireframe toggle
  useEffect(() => {
    if (!materialsRef.current) return;
    materialsRef.current.steel.wireframe = wireframeMode;
    materialsRef.current.darkChassis.wireframe = wireframeMode;
    materialsRef.current.joint.wireframe = wireframeMode;
  }, [wireframeMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0c0f0a, 0.04);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // 2. Lighting Setup (Olive + Crisp White)
    const ambientLight = new THREE.AmbientLight(0x232c1e, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x9ec644, 5.2, 14);
    rimLight.position.set(-3.5, 3.5, -2);
    scene.add(rimLight);

    const bottomGlow = new THREE.PointLight(0x9ec644, 2.5, 8);
    bottomGlow.position.set(0, -1.8, 1.5);
    scene.add(bottomGlow);

    const fillLight = new THREE.PointLight(0x3e4d36, 1.8, 10);
    fillLight.position.set(0, -1.5, 3.5);
    scene.add(fillLight);

    // 3. Materials
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0x98a296,
      metalness: 0.88,
      roughness: 0.22,
    });

    const darkChassisMaterial = new THREE.MeshStandardMaterial({
      color: 0x161d13,
      metalness: 0.9,
      roughness: 0.35,
    });

    const jointMaterial = new THREE.MeshStandardMaterial({
      color: 0x273423,
      metalness: 0.82,
      roughness: 0.3,
    });

    const visorMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x060905,
      metalness: 0.2,
      roughness: 0.05,
      transmission: 0.4,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const oliveGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0x9ec644,
    });

    const whiteCoreMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });

    // 4. Robot Group Construction
    const robotRoot = new THREE.Group();
    robotRoot.position.set(0, -0.3, 0);
    scene.add(robotRoot);

    // --- Pedestal / Stage ---
    const pedestalGeo = new THREE.CylinderGeometry(1.65, 1.85, 0.35, 36);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x131911,
      metalness: 0.85,
      roughness: 0.4,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.8;
    robotRoot.add(pedestal);

    // Glowing Pedestal Ring
    const ringGeo = new THREE.TorusGeometry(1.55, 0.025, 16, 64);
    const ringMesh = new THREE.Mesh(ringGeo, oliveGlowMaterial);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -1.62;
    robotRoot.add(ringMesh);

    // Scanning Hologram Beam Ring
    const scanRingGeo = new THREE.TorusGeometry(1.45, 0.015, 16, 64);
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: 0x9ec644,
      transparent: true,
      opacity: 0.8,
    });
    const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
    scanRing.rotation.x = Math.PI / 2;
    scanRing.position.y = -1.6;
    robotRoot.add(scanRing);

    materialsRef.current = {
      steel: steelMaterial,
      darkChassis: darkChassisMaterial,
      joint: jointMaterial,
      visor: visorMaterial,
      oliveGlow: oliveGlowMaterial,
      scanRing,
    };

    // --- Legs ---
    const legGeo = new THREE.CylinderGeometry(0.1, 0.12, 0.9, 16);
    const footGeo = new THREE.BoxGeometry(0.25, 0.12, 0.42);

    [-0.32, 0.32].forEach((xPos) => {
      const leg = new THREE.Mesh(legGeo, darkChassisMaterial);
      leg.position.set(xPos, -1.2, 0);
      robotRoot.add(leg);

      const foot = new THREE.Mesh(footGeo, steelMaterial);
      foot.position.set(xPos, -1.6, 0.08);
      robotRoot.add(foot);

      const knee = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), jointMaterial);
      knee.position.set(xPos, -1.15, 0);
      robotRoot.add(knee);
    });

    // --- Torso & Chest ---
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -0.3, 0);
    robotRoot.add(torsoGroup);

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

    // Inner pure-white core pulse
    const innerWhiteCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.11, 16),
      whiteCoreMaterial
    );
    innerWhiteCore.rotation.x = Math.PI / 2;
    innerWhiteCore.position.set(0, 0.12, 0.52);
    torsoGroup.add(innerWhiteCore);

    // --- Shoulders & Arms ---
    [-0.72, 0.72].forEach((xPos, i) => {
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), jointMaterial);
      shoulder.position.set(xPos, 0.28, 0);
      torsoGroup.add(shoulder);

      const upperArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.55, 16),
        darkChassisMaterial
      );
      upperArm.position.set(xPos, 0.0, 0);
      upperArm.rotation.z = i === 0 ? -0.15 : 0.15;
      torsoGroup.add(upperArm);

      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), jointMaterial);
      elbow.position.set(xPos * 1.05, -0.3, 0.02);
      torsoGroup.add(elbow);

      const forearm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.08, 0.5, 16),
        steelMaterial
      );
      forearm.position.set(xPos * 1.08, -0.58, 0.1);
      forearm.rotation.x = 0.35;
      torsoGroup.add(forearm);
    });

    // --- Neck & Head Group ---
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.55, 0);
    torsoGroup.add(headPivot);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.2, 16), jointMaterial);
    neck.position.set(0, 0.08, 0);
    headPivot.add(neck);

    const headMeshGroup = new THREE.Group();
    headMeshGroup.position.set(0, 0.32, 0);
    headPivot.add(headMeshGroup);

    const headGeo = new THREE.BoxGeometry(0.9, 0.72, 0.82);
    const headShell = new THREE.Mesh(headGeo, steelMaterial);
    headMeshGroup.add(headShell);

    const crestGeo = new THREE.BoxGeometry(0.14, 0.12, 0.7);
    const crest = new THREE.Mesh(crestGeo, darkChassisMaterial);
    crest.position.set(0, 0.42, -0.02);
    headMeshGroup.add(crest);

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

    // Visor & Glowing Eyes
    const visorGeo = new THREE.BoxGeometry(0.72, 0.34, 0.18);
    const visor = new THREE.Mesh(visorGeo, visorMaterial);
    visor.position.set(0, 0.02, 0.41);
    headMeshGroup.add(visor);

    const eyeGeo = new THREE.BoxGeometry(0.14, 0.07, 0.02);
    const leftEye = new THREE.Mesh(eyeGeo, oliveGlowMaterial);
    leftEye.position.set(-0.18, 0.02, 0.48);
    headMeshGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, oliveGlowMaterial);
    rightEye.position.set(0.18, 0.02, 0.48);
    headMeshGroup.add(rightEye);

    const visorRimGeo = new THREE.BoxGeometry(0.76, 0.38, 0.02);
    const visorRimMat = new THREE.MeshBasicMaterial({ color: 0x9ec644, wireframe: true });
    const visorRim = new THREE.Mesh(visorRimGeo, visorRimMat);
    visorRim.position.set(0, 0.02, 0.49);
    headMeshGroup.add(visorRim);

    // 5. Mouse Interaction Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let isUserDragging = false;
    let dragStartX = 0;
    let dragRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      mouseX = (e.clientX - windowHalfX) / windowHalfX;
      mouseY = (e.clientY - windowHalfY) / windowHalfY;

      targetYaw = mouseX * 0.85;
      targetPitch = mouseY * 0.5;

      if (isUserDragging) {
        const deltaX = e.clientX - dragStartX;
        dragRotationY += deltaX * 0.005;
        dragStartX = e.clientX;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) {
        isUserDragging = true;
        dragStartX = e.clientX;
      }
    };

    const handleMouseUp = () => {
      isUserDragging = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;
        mouseX = (e.touches[0].clientX - windowHalfX) / windowHalfX;
        mouseY = (e.touches[0].clientY - windowHalfY) / windowHalfY;

        targetYaw = mouseX * 0.85;
        targetPitch = mouseY * 0.5;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // 6. Animation Loop
    let clock = new THREE.Clock();
    let frameId: number;
    let lastTelemetryUpdate = 0;

    const currentCamPos = new THREE.Vector3().copy(camera.position);
    const currentCamLook = new THREE.Vector3(0, 0, 0);

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth Head Tracking with damping
      currentYaw += (targetYaw - currentYaw) * 0.07;
      currentPitch += (targetPitch - currentPitch) * 0.07;

      headPivot.rotation.y = currentYaw;
      headPivot.rotation.x = currentPitch;
      headPivot.rotation.z = -currentYaw * 0.12;

      // Torso subtly follows
      torsoGroup.rotation.y = currentYaw * 0.25;
      torsoGroup.rotation.x = currentPitch * 0.1;

      // Manual drag rotation applied to robotRoot
      robotRoot.rotation.y = dragRotationY;

      // Idle breathing
      const breathe = Math.sin(elapsedTime * 2.2) * 0.02;
      torsoGroup.position.y = -0.3 + breathe;
      headPivot.position.y = 0.55 + breathe * 0.5;

      // Eye pulsing
      const eyePulse = 0.85 + Math.sin(elapsedTime * 4) * 0.15;
      leftEye.scale.set(1, eyePulse, 1);
      rightEye.scale.set(1, eyePulse, 1);

      // Scanning beam ring animation (travels vertically from -1.6 to +1.2 and loops)
      if (scanRing) {
        if (scanActive) {
          scanRing.visible = true;
          const scanY = -1.6 + ((elapsedTime * 1.2) % 3.0);
          scanRing.position.y = scanY;
          scanRing.scale.setScalar(1 + Math.sin(elapsedTime * 4) * 0.05);
          (scanRing.material as THREE.MeshBasicMaterial).opacity = 0.6 + Math.sin(elapsedTime * 6) * 0.3;
        } else {
          scanRing.visible = false;
        }
      }

      // Smooth Camera Transition toward Target (with subtle mouse flow offset!)
      const targetPos = cameraTargetRef.current.pos;
      const targetLook = cameraTargetRef.current.look;

      const flowOffsetX = targetYaw * 0.45;
      const flowOffsetY = -targetPitch * 0.25;

      currentCamPos.x += (targetPos.x + flowOffsetX - currentCamPos.x) * 0.05;
      currentCamPos.y += (targetPos.y + flowOffsetY - currentCamPos.y) * 0.05;
      currentCamPos.z += (targetPos.z - currentCamPos.z) * 0.05;

      currentCamLook.x += (targetLook.x - currentCamLook.x) * 0.05;
      currentCamLook.y += (targetLook.y - currentCamLook.y) * 0.05;
      currentCamLook.z += (targetLook.z - currentCamLook.z) * 0.05;

      camera.position.copy(currentCamPos);
      camera.lookAt(currentCamLook);

      // Light oscillation
      rimLight.position.x = -3.5 + Math.sin(elapsedTime * 0.8) * 0.5;

      // Update telemetry
      if (elapsedTime - lastTelemetryUpdate > 0.25) {
        lastTelemetryUpdate = elapsedTime;
        setTelemetry((prev) => ({
          ...prev,
          yaw: parseFloat((currentYaw * (180 / Math.PI)).toFixed(1)),
          pitch: parseFloat((-currentPitch * (180 / Math.PI)).toFixed(1)),
          temp: parseFloat((34.0 + Math.sin(elapsedTime * 0.3) * 0.8).toFixed(1)),
        }));
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [scanActive]);

  return (
    <div className="relative w-full h-full min-h-[75vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#0c0f0a] rounded-xl border border-[#283424] shadow-2xl">
      {/* 3D WebGL Canvas */}
      <div ref={mountRef} className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing" />

      {/* Blueprint Grid & Technical Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(40,52,36,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(40,52,36,0.18)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_40%,transparent_100%)]" />

      {/* Top HUD: Status & Diagnostics */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-4 pointer-events-none">
        <div className="flex items-center gap-3 bg-[#141812]/90 backdrop-blur-md border border-[#283424] px-3.5 py-1.5 rounded-[4px] shadow-lg pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-[#9ec644] animate-pulse shadow-[0_0_8px_#9ec644]" />
          <span className="font-mono text-xs text-[#ffffff] font-bold tracking-widest uppercase">
            ROBONOVA // MODEL-01
          </span>
          <span className="text-[#8f9e87] text-xs font-mono border-l border-[#283424] pl-3">
            REV 2.4.0
          </span>
        </div>

        {/* View Controls & Toggles */}
        <div className="flex items-center gap-2 pointer-events-auto bg-[#141812]/90 backdrop-blur-md border border-[#283424] p-1 rounded-[4px] shadow-lg">
          {(['full', 'head', 'torso', 'base'] as CameraView[]).map((v) => (
            <button
              key={v}
              onClick={() => setActiveView(v)}
              className={`px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-[2px] transition-all cursor-pointer ${
                activeView === v
                  ? 'bg-[#9ec644] text-[#0c0f0a] font-bold shadow-[0_0_8px_rgba(158,198,68,0.5)]'
                  : 'text-[#c5d0bf] hover:text-[#ffffff] hover:bg-[#1e271a]'
              }`}
            >
              {v}
            </button>
          ))}
          <div className="w-[1px] h-4 bg-[#283424] mx-1" />
          <button
            onClick={() => setWireframeMode(!wireframeMode)}
            className={`px-2.5 py-1 text-xs font-mono uppercase tracking-wider rounded-[2px] border transition-all cursor-pointer ${
              wireframeMode
                ? 'bg-[#ffffff] text-[#0c0f0a] font-bold border-white'
                : 'border-[#283424] text-[#8f9e87] hover:text-[#ffffff]'
            }`}
            title="Toggle Wireframe Mesh"
          >
            WIRE
          </button>
          <button
            onClick={() => setScanActive(!scanActive)}
            className={`px-2.5 py-1 text-xs font-mono uppercase tracking-wider rounded-[2px] border transition-all cursor-pointer ${
              scanActive
                ? 'bg-[#9ec644]/20 border-[#9ec644] text-[#9ec644] font-bold'
                : 'border-[#283424] text-[#8f9e87] hover:text-[#ffffff]'
            }`}
            title="Toggle LiDAR Scan Beam"
          >
            SCAN
          </button>
        </div>
      </div>

      {/* Left HUD: Subsystem Live Readings */}
      <div className="absolute left-4 bottom-4 z-10 hidden sm:block pointer-events-none max-w-xs">
        <div className="bg-[#141812]/90 backdrop-blur-md border border-[#283424] p-4 rounded-[4px] shadow-2xl font-mono text-xs space-y-2">
          <div className="flex items-center justify-between border-b border-[#283424] pb-2 text-[#8f9e87]">
            <span className="font-semibold tracking-wider">LIVE TELEMETRY</span>
            <span className="text-[#9ec644] font-bold">[ {telemetry.status} ]</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px]">
            <span className="text-[#8f9e87]">YAW / PITCH:</span>
            <span className="text-[#ffffff] font-medium text-right">
              {telemetry.yaw}° / {telemetry.pitch}°
            </span>
            <span className="text-[#8f9e87]">CORE TEMP:</span>
            <span className="text-[#ffffff] font-medium text-right">{telemetry.temp}°C</span>
            <span className="text-[#8f9e87]">EDGE LATENCY:</span>
            <span className="text-[#9ec644] font-medium text-right">{telemetry.latency}</span>
            <span className="text-[#8f9e87]">VISION FPS:</span>
            <span className="text-[#ffffff] font-medium text-right">{telemetry.inferenceFps} FPS</span>
          </div>
          <div className="pt-2 border-t border-[#283424] flex items-center justify-between text-[11px]">
            <span className="text-[#8f9e87]">BATTERY PACK:</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-2 bg-[#182015] rounded-full overflow-hidden border border-[#283424]">
                <div
                  className="h-full bg-gradient-to-r from-[#84a93b] to-[#9ec644]"
                  style={{ width: `${telemetry.battery}%` }}
                />
              </div>
              <span className="text-[#9ec644] font-bold">{telemetry.battery}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right HUD: Interactive Guidance */}
      <div className="absolute right-4 bottom-4 z-10 pointer-events-none hidden md:block">
        <div className="bg-[#141812]/90 backdrop-blur-md border border-[#283424] px-4 py-2.5 rounded-[4px] shadow-2xl font-mono text-xs text-[#8f9e87] flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9ec644] animate-ping" />
          <span>DRAG TO ROTATE // MOVE CURSOR FOR FLOW TRACKING</span>
        </div>
      </div>
    </div>
  );
}
