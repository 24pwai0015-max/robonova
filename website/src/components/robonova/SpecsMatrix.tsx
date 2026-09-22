'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface SpecCategory {
  title: string;
  items: { key: string; value: string; note?: string }[];
}

const specCategories: SpecCategory[] = [
  {
    title: 'PHYSICAL ARCHITECTURE',
    items: [
      { key: 'Prototype Standing Height', value: '2–3 ft (~75 cm)', note: 'Compact Humanoid Form' },
      { key: 'Total Operating Weight', value: '8–12 kg (18–26 lbs)', note: 'Lightweight Prototype' },
      { key: 'Chassis Construction', value: 'Aluminum Frame & 3D Printed Brackets' },
      { key: 'Articulated Axes', value: 'Multi-DOF Servo Joints' },
      { key: 'Design Phase', value: 'Iterative First-Principles Prototype' },
    ],
  },
  {
    title: 'COMPUTE & SENSORY',
    items: [
      { key: 'High-Level Brain', value: 'Raspberry Pi 4 / 5 (Linux)', note: 'Vision & Decision Logic' },
      { key: 'Low-Level Kinematics', value: 'Arduino Mega / ESP32', note: 'Real-Time PWM & Sensors' },
      { key: 'Vision Sensor', value: 'Raspberry Pi Camera Module (Wide-Angle)' },
      { key: 'Distance Sensors', value: 'HC-SR04 Ultrasonic Sensor Array' },
      { key: 'Inertial Orientation', value: 'MPU6050 6-Axis Gyro/Accelerometer' },
    ],
  },
  {
    title: 'POWER & ELECTRICAL',
    items: [
      { key: 'Battery Configuration', value: '3S Li-ion Pack (11.1V – 12.6V)' },
      { key: 'Voltage Rails', value: 'Dual Buck Converters (5V Logic / 6V Servos)' },
      { key: 'Servo Driver', value: 'PCA9685 16-Channel 12-Bit PWM Board' },
      { key: 'Motor Drivers', value: 'Dual H-Bridge Motor Modules (L298N / TB6612)' },
      { key: 'Safety Protection', value: 'Integrated BMS & Low-Voltage Alarm' },
    ],
  },
  {
    title: 'SOFTWARE & LEARNING STACK',
    items: [
      { key: 'Core Languages', value: 'Python 3 & C++ Arduino Wiring' },
      { key: 'Robotics Framework', value: 'ROS 2 + OpenCV Computer Vision' },
      { key: 'Communication', value: 'I2C & Serial UART Bridge' },
      { key: 'Wireless Links', value: 'Wi-Fi Telemetry + Bluetooth Control' },
      { key: 'Current Phase', value: 'Week 2: Electronics & Circuit Fundamentals' },
    ],
  },
];

export function SpecsMatrix() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9ec644] font-semibold flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#9ec644] rounded-[1px] shadow-[0_0_6px_#9ec644]" />
            HARDWARE SPECIFICATION
          </span>
          <h3 className="font-headline font-bold text-2xl md:text-3xl text-[#ffffff] mt-1">
            Engineering Data Matrix
          </h3>
        </div>
        <Button
          onClick={() => setShowModal(true)}
          variant="secondary"
          size="sm"
          className="border-[#9ec644]/40 hover:border-[#9ec644]"
        >
          VIEW FULL SPEC SHEET
        </Button>
      </div>

      {/* 4 Categorized Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {specCategories.map((category, idx) => (
          <Card
            key={idx}
            padding="md"
            hoverEffect
            className="border border-[#283424] bg-[#141812]/85 backdrop-blur-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#283424] pb-3 mb-4">
                <h4 className="font-mono text-xs font-bold text-[#ffffff] tracking-wider uppercase">
                  {category.title}
                </h4>
                <span className="font-mono text-[10px] text-[#8f9e87]">
                  0{idx + 1} // 04
                </span>
              </div>
              <div className="space-y-3">
                {category.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-baseline justify-between gap-4 text-xs font-mono border-b border-[#283424]/40 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-[#8f9e87]">{item.key}</span>
                    <div className="text-right">
                      <span className="text-[#ffffff] font-semibold block">{item.value}</span>
                      {item.note && (
                        <span className="text-[10px] text-[#9ec644] block font-mono">
                          {item.note}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Interactive Modal for Full Spec Sheet */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#0c0f0a] border border-[#283424] rounded-lg max-w-2xl w-full p-6 relative max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#283424] pb-4 mb-6">
              <div>
                <span className="font-mono text-xs text-[#9ec644] tracking-widest uppercase">
                  ROBONOVA SPEC SHEET // CONFIDENTIAL R&amp;D
                </span>
                <h3 className="font-headline font-bold text-xl text-[#ffffff]">
                  Comprehensive System Blueprint
                </h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-[#8f9e87] hover:text-[#ffffff] font-mono text-xl p-2 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 text-xs font-mono">
              <div className="bg-[#141812] p-4 rounded border border-[#283424]">
                <p className="text-[#c5d0bf] leading-relaxed mb-4">
                  RoboNova is a first-principles robotics project built by a student engineer, documenting the complete evolution from electronics and microcontrollers to an intelligent assistant robot.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="bg-[#182015] p-2 rounded border border-[#283424]">
                    <div className="text-[#9ec644] font-bold text-lg">2–3 ft</div>
                    <div className="text-[#8f9e87] text-[10px]">HEIGHT</div>
                  </div>
                  <div className="bg-[#182015] p-2 rounded border border-[#283424]">
                    <div className="text-[#9ec644] font-bold text-lg">8–12 kg</div>
                    <div className="text-[#8f9e87] text-[10px]">MASS</div>
                  </div>
                  <div className="bg-[#182015] p-2 rounded border border-[#283424]">
                    <div className="text-[#ffffff] font-bold text-lg">Multi-DOF</div>
                    <div className="text-[#8f9e87] text-[10px]">SERVOS</div>
                  </div>
                  <div className="bg-[#182015] p-2 rounded border border-[#283424]">
                    <div className="text-[#ffffff] font-bold text-lg">Pi+Arduino</div>
                    <div className="text-[#8f9e87] text-[10px]">CONTROLLERS</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#283424]">
                <Button onClick={() => setShowModal(false)} variant="secondary" size="sm">
                  CLOSE
                </Button>
                <Button
                  onClick={() => {
                    alert('RoboNova Spec Sheet downloaded: robonova-spec-v2.pdf');
                    setShowModal(false);
                  }}
                  variant="primary"
                  size="sm"
                >
                  DOWNLOAD PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
