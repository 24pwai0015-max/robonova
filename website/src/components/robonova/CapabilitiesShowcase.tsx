'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';

interface Capability {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Obstacle Detection & Mapping',
    subtitle: 'Ultrasonic & Sensor Fusion',
    description:
      'Autonomous spatial navigation experiments utilizing ultrasonic distance sensors, wheel encoders, and reactive collision avoidance algorithms built from scratch.',
    tags: ['HC-SR04 Sensors', 'Reactive Avoidance', 'Arduino Timing', 'Map Building'],
  },
  {
    number: '02',
    title: 'Voice Interaction & Speech',
    subtitle: 'Microphone & Natural Language Audio',
    description:
      'Integrating speech-to-text transcription and audio feedback on the Raspberry Pi to recognize spoken commands, trigger behaviors, and converse naturally.',
    tags: ['Python Speech API', 'Microphone Array', 'Audio Feedback', 'Command Parser'],
  },
  {
    number: '03',
    title: 'Articulated Servo Manipulation',
    subtitle: 'Multi-Axis Gripper & Motion Profiles',
    description:
      'Calibrated servo arm routines utilizing PCA9685 PWM drivers to coordinate joint angles for picking up, moving, and placing target objects smoothly.',
    tags: ['PCA9685 Driver', 'Inverse Kinematics', 'Servo Profiles', 'Gripper Control'],
  },
  {
    number: '04',
    title: 'Computer Vision Tracking',
    subtitle: 'Camera Module & OpenCV Pipeline',
    description:
      'Processing real-time camera streams to detect colors, identify faces, track motion trajectories, and align the robot gaze dynamically.',
    tags: ['OpenCV Python', 'Pi Camera', 'Color Segmentation', 'Face Tracking'],
  },
];

export function CapabilitiesShowcase() {
  return (
    <div className="w-full">
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-[#9ec644] font-semibold flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#9ec644] rounded-[1px] shadow-[0_0_6px_#9ec644]" />
          RESEARCH &amp; LEARNING CAPABILITIES
        </span>
        <h3 className="font-headline font-bold text-2xl md:text-3xl text-[#ffffff] mt-1">
          Core Focus Areas in Development
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {capabilities.map((item, idx) => (
          <Card
            key={idx}
            padding="lg"
            hoverEffect
            className="border border-[#283424] bg-[#141812]/85 backdrop-blur-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-[#9ec644] bg-[#9ec644]/15 border border-[#9ec644]/30 px-2.5 py-1 rounded-[3px] shadow-[0_0_8px_rgba(158,198,68,0.2)]">
                  {item.number}
                </span>
                <span className="font-mono text-[11px] text-[#8f9e87] tracking-wider uppercase">
                  READY
                </span>
              </div>
              <h4 className="font-headline font-bold text-xl text-[#ffffff] mb-1">
                {item.title}
              </h4>
              <p className="font-mono text-xs text-[#9ec644] mb-3 uppercase tracking-wide">
                {item.subtitle}
              </p>
              <p className="text-[#c5d0bf] font-sans text-sm leading-relaxed mb-6">
                {item.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#283424]">
              {item.tags.map((t, i) => (
                <span
                  key={i}
                  className="font-mono text-[11px] text-[#8f9e87] bg-[#182015] border border-[#283424] px-2 py-0.5 rounded-[2px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
