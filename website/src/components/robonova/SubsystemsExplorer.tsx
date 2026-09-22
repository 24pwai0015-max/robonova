'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';

interface Subsystem {
  id: string;
  name: string;
  code: string;
  tag: string;
  summary: string;
  specs: { label: string; value: string }[];
  features: string[];
}

const subsystems: Subsystem[] = [
  {
    id: 'vision',
    name: 'Vision Module & Sensor Array',
    code: 'SYS-01 // VISION',
    tag: 'HEAD & SENSORS',
    summary:
      'Computer vision and distance sensing array utilizing a wide-angle camera module, ultrasonic ranging for obstacle detection, and microphones for sound and voice input.',
    specs: [
      { label: 'Camera Sensor', value: 'Wide-Angle Camera Module' },
      { label: 'Ranging Sensors', value: 'HC-SR04 Ultrasonic Array' },
      { label: 'Detection Range', value: '2cm – 400cm Spatial Range' },
      { label: 'Vision Processing', value: 'OpenCV Real-time Tracking' },
    ],
    features: [
      'Real-time object & color tracking',
      'Ultrasonic distance boundary mapping',
      'Audio & speech input processing',
      'Face and gesture tracking experimentation',
    ],
  },
  {
    id: 'compute',
    name: 'Dual-Controller Brain Architecture',
    code: 'SYS-02 // CORE',
    tag: 'CONTROLLERS & POWER',
    summary:
      'A synchronized dual-controller system: Raspberry Pi manages high-level logic, computer vision, and communication, while Arduino/ESP32 executes precise real-time servo PWM pulses.',
    specs: [
      { label: 'High-Level Brain', value: 'Raspberry Pi 4 / 5' },
      { label: 'Kinematics MCU', value: 'Arduino / ESP32 Controller' },
      { label: 'Communication Bus', value: 'I2C / UART Serial Bridge' },
      { label: 'Battery Power', value: '3S Li-ion Pack (11.1V – 12.6V)' },
    ],
    features: [
      'Dedicated 5V / 6V step-down voltage rails',
      'Python & C++ ROS 2 communication bridge',
      'Independent motor and logic power isolation',
      'Modular breadboard-to-PCB iterative design',
    ],
  },
  {
    id: 'kinematics',
    name: 'Multi-DOF Servo Kinematics',
    code: 'SYS-03 // ARMS & MOTION',
    tag: 'ACTUATION & JOINTS',
    summary:
      'Multi-axis articulated joints driven by high-torque digital metal-gear servos, controlled via PCA9685 16-channel 12-bit PWM drivers for smooth motion trajectories.',
    specs: [
      { label: 'Actuator Types', value: 'Metal-Gear Digital Servos' },
      { label: 'PWM Driver', value: 'PCA9685 16-Channel 12-Bit' },
      { label: 'Operating Voltage', value: '6.0V – 7.4V High Torque' },
      { label: 'Joint Motion', value: 'Calibrated Angle Interpolation' },
    ],
    features: [
      'Smooth multi-servo trajectory easing',
      'Software-defined travel limits and calibration',
      'Modular 3D printed joint linkages',
      'Gripper mechanism for basic object handling',
    ],
  },
  {
    id: 'base',
    name: 'Locomotion & Base Platform',
    code: 'SYS-04 // BASE',
    tag: 'CHASSIS & MOBILITY',
    summary:
      'Stable chassis foundation incorporating balance stabilization, motor driver H-bridges (L298N/TB6612), and power telemetry monitoring for ground traversal experiments.',
    specs: [
      { label: 'Motor Driver', value: 'Dual H-Bridge Motor Controller' },
      { label: 'Balancing Sensor', value: 'MPU6050 6-Axis Gyro/Accel' },
      { label: 'Chassis Material', value: 'Aluminum & 3D Printed Frame' },
      { label: 'Power Monitoring', value: 'INA219 Voltage/Current Sensor' },
    ],
    features: [
      'Active tilt sensing via 6-axis IMU',
      'Fail-safe low-voltage buzzer alert',
      'Modular mounting plates for experimental sensors',
      'First-principles mechanical assembly',
    ],
  },
];

export function SubsystemsExplorer() {
  const [activeTab, setActiveTab] = useState(subsystems[0].id);
  const current = subsystems.find((s) => s.id === activeTab) || subsystems[0];

  return (
    <div className="w-full">
      {/* Subsystem Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {subsystems.map((sub) => {
          const isActive = sub.id === activeTab;
          return (
            <button
              key={sub.id}
              onClick={() => setActiveTab(sub.id)}
              className={`p-4 rounded-[4px] border text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1e271a] border-[#9ec644] shadow-[0_0_20px_rgba(158,198,68,0.2)]'
                  : 'bg-[#141812]/80 border-[#283424] hover:border-[#9ec644]/40 hover:bg-[#182015]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] text-[#8f9e87] tracking-wider uppercase">
                  {sub.code}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? 'bg-[#9ec644] shadow-[0_0_6px_#9ec644]' : 'bg-[#43513e]'
                  }`}
                />
              </div>
              <div
                className={`font-mono text-xs font-bold uppercase tracking-wider ${
                  isActive ? 'text-[#ffffff]' : 'text-[#c5d0bf]'
                }`}
              >
                {sub.tag}
              </div>
            </button>
          );
        })}
      </div>

      {/* Subsystem Detail Hologram Card */}
      <Card
        padding="lg"
        className="relative overflow-hidden border border-[#283424] bg-[#141812]/90 backdrop-blur-md"
      >
        <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-10">
          <span className="font-mono font-black text-8xl text-[#9ec644]">
            {current.code.slice(0, 6)}
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-[#9ec644] rounded-[1px] shadow-[0_0_8px_#9ec644]" />
                <span className="font-mono text-xs text-[#9ec644] font-semibold tracking-widest uppercase">
                  {current.code}
                </span>
              </div>
              <h3 className="font-headline font-bold text-2xl md:text-3xl text-[#ffffff] tracking-tight">
                {current.name}
              </h3>
            </div>

            <p className="text-[#c5d0bf] font-sans text-base leading-relaxed">
              {current.summary}
            </p>

            {/* Key Features */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#8f9e87] mb-3">
                INTEGRATED CAPABILITIES
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 font-mono text-xs text-[#f2f5ef] bg-[#182015]/80 border border-[#283424] p-2.5 rounded-[4px]"
                  >
                    <span className="text-[#9ec644] font-bold">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Hard Technical Specs */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="bg-[#0c0f0a]/90 border border-[#283424] p-6 rounded-[4px] space-y-4 shadow-inner">
              <div className="border-b border-[#283424] pb-2 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#ffffff] uppercase tracking-wider">
                  TELEMETRY METRICS
                </span>
                <span className="text-[10px] font-mono text-[#9ec644] bg-[#9ec644]/10 border border-[#9ec644]/30 px-2 py-0.5 rounded-[2px]">
                  VERIFIED
                </span>
              </div>
              <div className="space-y-3.5">
                {current.specs.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs font-mono border-b border-[#283424]/50 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-[#8f9e87]">{item.label}</span>
                    <span className="text-[#ffffff] font-semibold text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
