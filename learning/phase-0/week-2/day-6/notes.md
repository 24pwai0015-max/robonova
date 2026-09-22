# RoboNova — Phase 0 → Week 2 → Day 6

## Basic Circuit Integration & Troubleshooting

**Project:** RoboNova
**Identity:** robo.0x
**Tagline:** Building Intelligent Machines.
**Phase:** Phase 0 — Foundation
**Week:** Week 2
**Day:** Day 6
**Topic:** Basic Circuit Integration & Troubleshooting

---

# 1. Day 6 Objective

The objective of Day 6 is to understand how individual electrical concepts work together when building a real robotic system.

By the end of this day, the goal is to understand:

* How to read a simple circuit
* Open, closed, and short circuits
* Current and load behavior
* Voltage drop
* Motor electrical disturbances
* Flyback diode concept
* Series vs parallel connections
* Parallel power distribution
* Voltage regulation and power domains
* Common ground
* Basic troubleshooting
* Complete RoboNova electrical integration

---

# 2. Reading a Simple Circuit

A circuit needs a complete electrical path for current to flow.

A basic circuit can contain:

* Power source
* Wires
* Load
* Control element such as a switch

Example:

```text
Battery → Switch → Resistor → LED → Battery
```

If the path is complete, current can flow and the LED can operate.

If the path is broken, current cannot flow through the complete circuit.

![Closed Circuit vs Open Circuit — Complete Path vs Broken Path](./images/01_reading_simple_circuit_closed_vs_open.jpeg)

### Key idea

> A working circuit requires an appropriate complete electrical path.

---

# 3. Open, Closed, and Short Circuits

## 3.1 Open Circuit

An open circuit has a broken or incomplete path.

```text
Battery ─── Wire ─── X ─── LED
                    ↑
                 Broken
```

Current cannot flow through the intended path.

### Result

The load does not operate.

---

## 3.2 Closed Circuit

A closed circuit has a complete path.

```text
Battery → Wire → Load → Wire → Battery
```

Current can flow through the intended path.

### Result

The load can operate if the voltage, current, polarity, and components are appropriate.

---

## 3.3 Short Circuit

A short circuit creates an unintended low-resistance path between points that should not be directly connected.

Example:

```text
+ Battery ──────────────┐
                        │
                        │
- Battery ──────────────┘
```

A short circuit can allow very large current to flow and can damage components, wires, batteries, or other parts.

### Important distinction

A resistor used to limit LED current does **not** mean it generally protects a circuit from every possible short circuit.

![Open, Closed, and Short Circuit — Visual Comparison](./images/02_open_closed_short_circuits.jpeg)

---

# 4. Current and Load Behavior

A **load** is a component or device that consumes electrical energy.

Examples:

* LED
* Sensor
* Controller
* Motor

Different loads have different electrical requirements.

### Typical conceptual comparison

```text
Small current demand
      ↓
LED / Many Sensors

Higher and variable current demand
      ↓
Motors
```

Motors convert electrical energy into mechanical energy.

Their current demand can change depending on operating conditions.

Motor current can become particularly high during:

* Startup
* Heavy mechanical load
* Stall conditions

Therefore, motors require more careful power design than many small electronic sensors.

![Current and Load Behavior — Different Loads, Different Current Demands](./images/03_current_and_load_behavior.jpeg)

---

# 5. Voltage Drop

Voltage drop occurs when voltage is lost across elements of a power path.

A motor can create a noticeable voltage drop because it can demand significant current.

Conceptually:

```text
Battery
   │
   ├──── Controller
   │
   └──── Motor
            ↑
       High current demand
            ↓
       Voltage drop
            ↓
     Other electronics
       may be affected
```

For example, if a motor starts and the power system cannot maintain the required voltage, other electronics sharing that supply path may experience reduced voltage.

### RoboNova lesson

If an LED or electronic subsystem behaves strangely when a motor starts, do not immediately assume the LED or sensor is defective.

Investigate:

* Battery
* Wiring
* Power distribution
* Current demand
* Voltage drop
* Regulation

![Voltage Drop — Motor High Current Demand Affecting Other Components](./images/04_voltage_drop_motor_startup.jpeg)

---

# 6. Motor Electrical Disturbances

A motor contains coils.

When current flows through the coils, a magnetic field is produced.

The motor therefore stores energy in its magnetic field.

When the motor is switched OFF, the magnetic field collapses.

This can produce an induced voltage spike.

Conceptually:

```text
Motor ON
   ↓
Current flows
   ↓
Magnetic field builds

Motor OFF
   ↓
Magnetic field collapses
   ↓
Induced voltage
   ↓
Electrical spike
```

This electrical disturbance can affect switching components and other electronics if the circuit is not designed to handle it.

![Motor Electrical Disturbances — Back EMF and Induced Voltage Spike](./images/05_motor_disturbances_back_emf.jpeg)

---

# 7. Flyback Diode

A flyback diode provides a controlled path for the energy associated with an inductive load such as a motor coil when the switching circuit turns the motor OFF.

During normal motor operation, the diode is normally reverse-biased.

When the motor is switched OFF and the inductive voltage event occurs, the diode can become forward-biased and provide a path for the stored energy.

Conceptually:

```text
Normal operation:

Battery → Motor → Switch
          │
          │
       Diode
       reverse-biased


Switch OFF:

Motor's stored magnetic energy
            ↓
      Flyback diode
            ↓
     Controlled current path
```

### Key idea

> The flyback diode helps protect the switching circuit from the voltage spike produced by an inductive load.

The exact diode selection and circuit arrangement depend on the motor, driver, supply, switching device, and electrical specifications.

![Flyback Diode — Normal Operation vs Inductive Kickback Protection](./images/06_flyback_diode_circuit.jpeg)

---

# 8. Series Connections

In a series connection, components share one primary current path.

```text
Battery
   │
   ↓
Component A
   │
   ↓
Component B
   │
   ↓
Component C
   │
   ↓
Battery
```

There is only one path through the series chain.

If the path is broken, the complete path is interrupted.

### RoboNova problem

Putting major robot subsystems in one series path is undesirable because one problem can affect other subsystems.

For example:

```text
Controller → Sensor → Motor
```

If the path is broken, the other components in that path are affected.

---

# 9. Parallel Connections

In a parallel arrangement, the circuit has multiple branches.

```text
             Battery
                │
        Power Distribution
          ┌─────┼─────┐
          ↓     ↓     ↓
       Controller Sensor Motor
```

Each branch provides a separate path for its load.

Different branches can therefore be designed for different electrical requirements.

### Key idea

> Parallel power distribution allows robot subsystems to have appropriate individual power paths.

![Series vs Parallel Circuits — One Path vs Multiple Branches](./images/07_series_vs_parallel_circuits.jpeg)

---

# 10. RoboNova Parallel Power Distribution

RoboNova will conceptually use a power distribution architecture rather than placing its major subsystems in one series path.

```text
              🔋 Battery
                  │
                  ↓
          Power Distribution
          ┌───────┼────────┐
          ↓       ↓        ↓
        🧠 MCU   👁️       ⚙️
               Sensors   Motor Driver
                            │
                            ↓
                          Motors
```

The exact implementation will depend on the actual hardware selected later.

The controller, sensors, and motor system have different electrical requirements and therefore should be treated as separate power branches.

![RoboNova Parallel Power Distribution Architecture](./images/08_robonova_parallel_power_distribution.jpeg)

---

# 11. Voltage Regulation

Different components require different operating voltages.

A battery may provide one voltage while a controller or sensor may require another.

A voltage regulator can convert the available voltage into an appropriate regulated voltage.

Example:

```text
Battery
   │
   ↓
Power Distribution
   │
   ↓
Voltage Regulator
   │
   ↓
Required Voltage
   │
   ↓
Controller
```

### Important engineering rule

Never assume that a component can accept the battery voltage.

Before powering a component, check:

* Required voltage
* Current requirement
* Voltage limits
* Polarity
* Datasheet specifications

---

# 12. Power Domains

A robot can contain different electrical subsystems with different voltage and current requirements.

Conceptually:

```text
                Battery
                   │
           Power Distribution
             ┌─────┴─────┐
             ↓           ↓
      Electronics      Motor System
             │
       Voltage Regulation
             │
       Controller/Sensors
```

For example, many controllers and sensors operate around low-voltage logic levels such as 3.3 V or 5 V, while motors may use a different supply requirement.

These values are examples only.

The actual RoboNova voltages will be selected according to the final hardware specifications.

### Important lesson

> Do not memorize "motor = high voltage" and "sensor = low voltage."

Instead:

> Different subsystems have different voltage and current requirements.

![Voltage Regulation and Power Domains — Regulated vs Unregulated Power Paths](./images/09_voltage_regulation_and_power_domains.jpeg)

---

# 13. Common Ground

GND is the common electrical reference point and can also provide the return path for current in a circuit.

When electronic subsystems communicate, they commonly need an appropriate shared ground reference.

Example:

```text
Sensor ───── SIGNAL ─────→ Controller
  │                         │
  └──────── GND ────────────┘
```

Without an appropriate common reference, the controller may not correctly interpret the sensor's signal.

### RoboNova concept

```text
Controller ───┐
Sensor ───────┼──→ Common GND
Motor Driver ─┘
```

### Important distinction

Electrical GND in a battery-powered robot is not automatically the same thing as earth ground.

For RoboNova, the important concept at this stage is the robot's electrical ground/reference system.

![Common Ground — Shared Electrical Reference for Stable Communication](./images/10_common_ground_reference.jpeg)

---

# 14. Basic Troubleshooting Workflow

When a circuit or robot subsystem fails, do not randomly replace components.

Use a systematic engineering process:

```text
OBSERVE
   ↓
ISOLATE
   ↓
TEST
   ↓
IDENTIFY
   ↓
FIX
   ↓
RETEST
```

## 14.1 Observe

Identify exactly what is happening.

Example:

> Motor does not move.

Do not immediately conclude:

> Motor is damaged.

---

## 14.2 Isolate

Break the system into sections.

```text
Battery
   ↓
Power Distribution
   ↓
Motor Driver
   ↓
Motor
```

---

## 14.3 Test

Check the simplest and most fundamental conditions first.

Examples:

* Is power present?
* Is the wiring connected?
* Is polarity correct?
* Is the voltage appropriate?
* Is the component receiving the expected supply?

---

## 14.4 Identify

Use the test results to locate the likely faulty section.

Example:

```text
Battery ✓
     ↓
Power Distribution ✓
     ↓
Motor Driver ✗
     ↓
Motor
```

The evidence points toward the motor-driver stage rather than immediately blaming the motor.

---

## 14.5 Fix

Make a controlled change based on the evidence.

Avoid changing many things simultaneously.

---

## 14.6 Retest

After the change, test the system again.

The goal is to confirm that the identified problem was actually resolved.

### Engineering mindset

> Don't guess → measure → reason → change → test again.

![Engineering Troubleshooting Workflow — Observe, Isolate, Test, Identify, Fix, Retest](./images/11_troubleshooting_workflow.jpeg)

---

# 15. Complete RoboNova Electrical Mental Model

All Day 6 concepts connect together:

```text
                         🔋 BATTERY
                             │
                             ↓
                    POWER DISTRIBUTION
                             │
              ┌──────────────┼──────────────┐
              ↓              ↓              ↓
        VOLTAGE REG.      SENSOR POWER   MOTOR POWER
              ↓              ↓              ↓
        🧠 CONTROLLER      👁️ SENSORS    ⚙️ MOTOR DRIVER
              │                             │
              │                             ↓
              │                           MOTORS
              │
              └────── SIGNALS ─────────────┘

              Appropriate COMMON GND
              connects the electrical
                 reference system
```

The motor system may also require appropriate protection against electrical disturbances from inductive switching.

---

# 16. Connection to RoboNova's AI Architecture

Electrical architecture supports RoboNova's larger system architecture.

```text
👁️ SENSE
   ↓
Sensors
   ↓
🧠 THINK
Controller / Computing
   ↓
⚙️ ACT
Motor Driver
   ↓
Motors / Actuators
```

The electrical system provides the power and signal infrastructure that allows this larger robotic workflow to function.

Therefore:

> Good electrical architecture is part of building a reliable intelligent robot.

![Complete RoboNova Electrical System Architecture](./images/12_robonova_complete_electrical_architecture.jpeg)

---

# 17. Day 6 Key Takeaways

1. A circuit needs an appropriate complete electrical path.
2. Open circuits interrupt the intended path.
3. Short circuits create unintended low-resistance paths and can cause dangerous current.
4. Different loads have different electrical requirements.
5. Motors generally have much higher and more variable current demand than many sensors.
6. High motor current demand can contribute to voltage drop in an inadequate power system.
7. Motors are inductive loads and can create voltage disturbances when switched.
8. A flyback diode can provide a controlled path for inductive energy.
9. Series circuits provide one primary path.
10. Parallel distribution provides multiple branches.
11. RoboNova's major subsystems should be designed with appropriate power branches.
12. Voltage regulators provide appropriate regulated voltage where required.
13. Components must never be powered beyond their specified limits.
14. Common GND provides a shared electrical reference.
15. Troubleshooting should be systematic rather than based on guessing.
16. The engineering process is:

```text
Observe → Isolate → Test → Identify → Fix → Retest
```

---

# 18. Engineering Principle

> **Understand the electrical behavior first.
> Measure before guessing.
> Design power paths according to real component requirements.
> Then implement safely.**

This follows RoboNova's core learning philosophy:

**FIRST LEARN → THEN UNDERSTAND → THEN DOCUMENT → THEN IMPLEMENT**

---

## Day 6 Theory Status

**Basic Circuit Integration & Troubleshooting — THEORY COMPLETE ✅**

Next stages:

**Visuals ✅ → Notes ✅ → Quiz → Documentation → Weekly project integration**
