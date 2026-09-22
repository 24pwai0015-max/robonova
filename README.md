<div align="center">

<img src="./resources/robonova-header-animated.svg" alt="RoboNova — Autonomous Intelligence &amp; Neural Robotics" width="100%" />

# ⚡ RoboNova

### *Building Intelligent Machines — From Circuits to Embodied Autonomous Systems*

[![Phase 0: Foundation](https://img.shields.io/badge/Phase%200-Foundation%20(Week%202)-f59e0b?style=for-the-badge&logo=cpu&logoColor=black&color=f59e0b)](./learning/phase-0/)
[![Day 6: Complete](https://img.shields.io/badge/Day%206-Circuit%20Integration%20%26%20Troubleshooting-10b981?style=for-the-badge&logo=circuitverse&logoColor=white&color=10b981)](./learning/phase-0/week-2/day-6/notes.md)
[![Theme: Amber Black](https://img.shields.io/badge/Theme-Amber%20Black%20Tesla%20Cyber-0d0e12?style=for-the-badge&logo=tesla&logoColor=ffb000&color=181a22)](./resources/robonova-header-animated.svg)
[![Status: Active Engineering](https://img.shields.io/badge/Status-Active%20Engineering-0ea5e9?style=for-the-badge&logo=statuspage&logoColor=white)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-gray?style=for-the-badge&color=262626)](./LICENSE)

<p align="center">
  <b>Identity:</b> <code>robo.0x</code> &nbsp;•&nbsp;
  <b>Mission:</b> Autonomous Robotics, Neural Systems &amp; Physical AI &nbsp;•&nbsp;
  <b>Current Focus:</b> Power Architecture &amp; Subsystem Integration
</p>

---

</div>

## 🌌 Overview

**RoboNova** is an end-to-end robotics engineering endeavor chronicling the journey from physical hardware fundamentals to a fully autonomous, intelligent robotic assistant. Every milestone is built from first principles, rigorously tested, verified with real-world circuits, and documented in production-grade detail.

```text
       ┌──────────────┐         ┌──────────────┐         ┌──────────────┐
       │   👁️ SENSE   │  ───►   │   🧠 THINK   │  ───►   │    ⚙️ ACT    │
       │ Sensors & HW │         │ Embedded MCU │         │ Motor Driver │
       └──────────────┘         └──────────────┘         └──────────────┘
              ▲                        ▲                        ▲
              └────────────────────────┴────────────────────────┘
                       COMMON GROUND (GND) & POWER BUS
```

---

## ⚡ Core Engineering Principle

> **FIRST LEARN → THEN UNDERSTAND → THEN DOCUMENT → THEN IMPLEMENT**

1. **Understand electrical behavior first:** Measure before guessing.
2. **Design power paths deliberately:** Separate sensitive logic power from high-current inductive motor paths.
3. **Protect the control electronics:** Always incorporate flyback diodes and decoupling against inductive back-EMF spikes.
4. **Enforce Common Reference:** Every signal path demands an uninterrupted Common Ground (GND).

---

## 🚀 Progress & Curriculum Roadmap

### 📦 Phase 0 — Foundation

| Week | Focus Area | Status | Key Highlights |
| :---: | :--- | :---: | :--- |
| **Week 1** | **Robotics Fundamentals & Actuators** | **COMPLETE ✅** | Robot mechanics, sensor types, DC/servo/stepper motors, PWM control |
| **Week 2** | **Electronics, Circuitry & Power Architecture** | **ACTIVE ⚡** | Ohm’s Law, breadboard prototyping, component physics, power domains |

#### 🔬 Week 2 Breakdown:
- **Day 1:** Electrical Fundamentals ($V, I, R$, Power)
- **Day 2:** Ohm's Law & Circuit Calculations
- **Day 3:** Visual Circuit Analysis & Schematic Reading
- **Day 4:** Electronic Components (Resistors, Capacitors, Diodes, Transistors)
- **Day 5:** Breadboard & Basic Circuits (Quiz: 100% Top Score)
- **Day 6:** **Basic Circuit Integration & Troubleshooting ✅**
  - Open, closed, and short circuits under real robot loads
  - Voltage drop during motor startup and stall conditions
  - Inductive kickback ($V = -L \frac{di}{dt}$) and flyback diode protection
  - Parallel power distribution architectures (PDB vs single-rail)
  - Voltage regulation and isolated power domains ($12\text{V}$ Motor / $5\text{V}$ Logic / $3.3\text{V}$ Sensor)
  - Common ground reference verification
  - 6-step troubleshooting workflow: `Observe → Isolate → Test → Identify → Fix → Retest`
  - Complete with 12 engineering-grade visual schematics

---

## 🔋 Electrical Architecture Mental Model

```text
                         🔋 CENTRAL BATTERY (LiPo 11.1V - 12V)
                                       │
                                       ▼
                             POWER DISTRIBUTION BUS
                                       │
             ┌─────────────────────────┼─────────────────────────┐
             ▼                         ▼                         ▼
      VOLTAGE REGULATOR           SENSOR POWER              HIGH-POWER MOTOR
     (Buck DC-DC 5V/3.3V)         (Regulated)               DRIVER (H-Bridge)
             ▼                         ▼                         ▼
       🧠 MCU / LOGIC             👁️ SENSORS               ⚙️ ACTUATORS / MOTORS
       (Controller Core)        (Ultrasonic / IMU)         (Inductive Coil Load)
             │                         ▲                         ▲
             │                         │                         │
             └──────── SIGNAL / DATA BUS ────────────────────────┘
                                       │
                    ⚡ COMMON GROUND (GND) REFERENCE
```

---

## 📁 Repository Structure

```text
roboNova/
├── learning/
│   └── phase-0/
│       ├── week-1/              # Robot fundamentals, kinematics, actuators
│       └── week-2/
│           ├── day-1/           # Voltage, current, power
│           ├── day-2/           # Ohm's law
│           ├── day-3/           # Visual circuit models
│           ├── day-4/           # Discrete components
│           ├── day-5/           # Breadboard integration & quiz
│           └── day-6/           # Circuit Integration & Troubleshooting (12 schematics)
│               ├── images/      # Clean vector/high-res engineering visuals
│               └── notes.md     # Comprehensive theory and integration guide
├── resources/
│   └── robonova-header-animated.svg   # Tesla-inspired animated header (Amber & Black)
├── website/                     # Next.js 3D interactive learning lab & builder portal
├── docs/                        # Specifications, datasheets & design docs
└── hardware/                    # Schematics, BOM, and CAD models
```

---

## 📜 License

Distributed under the [MIT License](./LICENSE). Designed and built with ❤️ by `robo.0x`.
