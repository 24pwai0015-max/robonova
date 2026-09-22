'use client';

import React, { useEffect, useRef } from 'react';

interface MicroRobot {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  type: number; // 0: Micro-Rover, 1: Quad-Drone, 2: Sensor-Core
  opacity: number;
  pulse: number;
  pulseSpeed: number;
  sensorGlow: number;
}

export function RobotCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let robots: MicroRobot[] = [];
    let mouseX = -1000;
    let mouseY = -1000;

    // Amber & Black Tesla Robotic Palette
    const steelPalette = {
      chassis: '#1e2129',       // Deep cyber gunmetal
      chassisDark: '#0e1017',   // Matte black carbon
      border: '#f59e0b',        // Neon amber accent
      core: '#ffffff',          // Xenon white
      sensor: '#ffb000',        // Tesla signature amber lightbar
      sensorAlt: '#fbbf24',     // Bright amber lidar pulse
      gridLine: 'rgba(245, 158, 11,', // Amber telemetry line
    };

    const config = {
      botCount: 45,
      speed: 0.35,
      connectionDistance: 140,
      mouseRadius: 130,
    };

    const resizeCanvas = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };

    const createRobot = (): MicroRobot => {
      const size = Math.random() * 6 + 10; // 10px to 16px
      return {
        x: Math.random() * (canvas.width || window.innerWidth),
        y: Math.random() * (canvas.height || window.innerHeight),
        size,
        speedX: (Math.random() - 0.5) * config.speed * 2,
        speedY: (Math.random() - 0.5) * config.speed * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        type: Math.floor(Math.random() * 3),
        opacity: Math.random() * 0.4 + 0.5,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.03 + 0.015,
        sensorGlow: Math.random(),
      };
    };

    const initRobots = () => {
      robots = [];
      const count = window.innerWidth < 768 ? Math.floor(config.botCount * 0.5) : config.botCount;
      for (let i = 0; i < count; i++) {
        robots.push(createRobot());
      }
    };

    const drawRobot = (bot: MicroRobot) => {
      ctx.save();
      ctx.translate(bot.x, bot.y);
      ctx.rotate(bot.rotation);
      ctx.globalAlpha = bot.opacity + Math.sin(bot.pulse) * 0.15;

      const s = bot.size;

      if (bot.type === 0) {
        // === TYPE 0: Tesla Robotic Cyber-Car / Autonomous Rover ===
        // Amber Underglow Pool
        const underglow = ctx.createRadialGradient(0, 0, 2, 0, 0, s * 1.5);
        underglow.addColorStop(0, 'rgba(255, 176, 0, 0.4)');
        underglow.addColorStop(1, 'rgba(255, 176, 0, 0)');
        ctx.fillStyle = underglow;
        ctx.beginPath();
        ctx.arc(0, 0, s * 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Forward Autonomous Perception Beam (LiDAR Cone)
        ctx.fillStyle = 'rgba(255, 176, 0, 0.15)';
        ctx.beginPath();
        ctx.moveTo(s * 1.1, 0);
        ctx.lineTo(s * 2.6, -s * 0.8);
        ctx.lineTo(s * 2.6, s * 0.8);
        ctx.closePath();
        ctx.fill();

        // Tesla Cyber Wedge Silhouette (Angular Aerodynamic Body)
        ctx.fillStyle = steelPalette.chassis;
        ctx.strokeStyle = steelPalette.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-s * 1.1, -s * 0.5);  // Rear Top Corner
        ctx.lineTo(-s * 0.4, -s * 0.6);  // Roof Peak
        ctx.lineTo(s * 0.9, -s * 0.2);   // Windshield slope
        ctx.lineTo(s * 1.1, 0);          // Front Nose
        ctx.lineTo(s * 0.9, s * 0.2);    // Front Lower
        ctx.lineTo(-s * 0.4, s * 0.6);   // Lower Roof Peak
        ctx.lineTo(-s * 1.1, s * 0.5);   // Rear Bottom Corner
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Dark Tinted Glass Canopy
        ctx.fillStyle = steelPalette.chassisDark;
        ctx.beginPath();
        ctx.moveTo(-s * 0.6, -s * 0.35);
        ctx.lineTo(-s * 0.1, -s * 0.45);
        ctx.lineTo(s * 0.6, -s * 0.15);
        ctx.lineTo(s * 0.6, s * 0.15);
        ctx.lineTo(-s * 0.1, s * 0.45);
        ctx.lineTo(-s * 0.6, s * 0.35);
        ctx.closePath();
        ctx.fill();

        // Front Signature Amber Lightbar Strip
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s * 0.9, -s * 0.25);
        ctx.lineTo(s * 1.1, 0);
        ctx.lineTo(s * 0.9, s * 0.25);
        ctx.stroke();

        ctx.strokeStyle = steelPalette.sensor;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Rear Kinetic Tail Light
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-s * 1.1, -s * 0.4);
        ctx.lineTo(-s * 1.1, s * 0.4);
        ctx.stroke();

        // Roof-Mounted Rotating LiDAR Sensor Dot
        ctx.fillStyle = steelPalette.sensor;
        ctx.beginPath();
        ctx.arc(-s * 0.1, 0, s * 0.15, 0, Math.PI * 2);
        ctx.fill();
      } else if (bot.type === 1) {
        // === TYPE 1: Quad-Drone Bot ===
        ctx.strokeStyle = steelPalette.border;
        ctx.lineWidth = 1;

        // 4 Rotor Cross-Arms
        ctx.beginPath();
        ctx.moveTo(-s, -s);
        ctx.lineTo(s, s);
        ctx.moveTo(-s, s);
        ctx.lineTo(s, -s);
        ctx.stroke();

        // 4 Rotor Pods
        ctx.fillStyle = '#2a2e32';
        [-s, s].forEach(rx => {
          [-s, s].forEach(ry => {
            ctx.beginPath();
            ctx.arc(rx, ry, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });
        });

        // Center Core Housing
        ctx.fillStyle = '#131517';
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Core Status Light
        ctx.fillStyle = steelPalette.sensor;
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // === TYPE 2: Hex-Walker / Probe Bot ===
        ctx.fillStyle = '#1c1f22';
        ctx.strokeStyle = steelPalette.chassis;
        ctx.lineWidth = 1;

        // Hexagonal Body
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3;
          const hx = Math.cos(angle) * s * 0.8;
          const hy = Math.sin(angle) * s * 0.8;
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Front Vision Visor
        ctx.strokeStyle = steelPalette.sensor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s * 0.2, -s * 0.4);
        ctx.lineTo(s * 0.7, 0);
        ctx.lineTo(s * 0.2, s * 0.4);
        ctx.stroke();

        // Micro Core
        ctx.fillStyle = steelPalette.core;
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawTelemetryConnections = () => {
      for (let i = 0; i < robots.length; i++) {
        for (let j = i + 1; j < robots.length; j++) {
          const dx = robots[i].x - robots[j].x;
          const dy = robots[i].y - robots[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < config.connectionDistance) {
            const alpha = (1 - distance / config.connectionDistance) * 0.2;
            ctx.beginPath();
            ctx.strokeStyle = `${steelPalette.gridLine} ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.moveTo(robots[i].x, robots[i].y);
            ctx.lineTo(robots[j].x, robots[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw telemetry connection grid between robots
      drawTelemetryConnections();

      // 2. Update and draw each micro robot
      robots.forEach((bot) => {
        bot.x += bot.speedX;
        bot.y += bot.speedY;
        bot.rotation += bot.rotationSpeed;
        bot.pulse += bot.pulseSpeed;

        // Interactive mouse repulsion
        const dx = bot.x - mouseX;
        const dy = bot.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < config.mouseRadius) {
          const force = (config.mouseRadius - dist) / config.mouseRadius;
          bot.x += (dx / dist) * force * 3;
          bot.y += (dy / dist) * force * 3;
        }

        // Screen boundary wrap-around
        if (bot.x < -20) bot.x = canvas.width + 20;
        if (bot.x > canvas.width + 20) bot.x = -20;
        if (bot.y < -20) bot.y = canvas.height + 20;
        if (bot.y > canvas.height + 20) bot.y = -20;

        drawRobot(bot);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.touches[0].clientX - rect.left;
        mouseY = e.touches[0].clientY - rect.top;
      }
    };

    const handleTouchEnd = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('resize', () => {
      resizeCanvas();
      initRobots();
    });

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd);

    resizeCanvas();
    initRobots();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto z-0"
    />
  );
}
