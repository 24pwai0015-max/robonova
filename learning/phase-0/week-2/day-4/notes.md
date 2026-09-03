# 🤖 RoboNova — Week 2 → Day 4 Notes

**Phase:** Phase 0 — Robotics Foundation  
**Week:** Week 2 — Electronics & Electricity  
**Day:** Day 4  
**Topic:** Discrete Semiconductor & Passive Components for Robotic Power & Logic Systems  
**Project:** RoboNova (`robo.0x`)  
**Status:** Complete  

---

## 🎯 Learning Objectives

By the end of Day 4, the engineering objectives are:

- Understand the division between **Logic/Perception signals** and **High-Power actuator rails**
- Master the **WHY, WHAT, and HOW** of the four foundational electronic components:
  1. **Resistors** (Current limiting, pull-up, and pull-down configurations)
  2. **Capacitors** (Bulk electrolytic smoothing and high-frequency ceramic decoupling)
  3. **Diodes & LEDs** (P-N junctions, forward/reverse bias, and inductive flyback suppression)
  4. **Transistors** (BJT current-controlled vs. MOSFET voltage-controlled solid-state switching)
- Calculate exact component parameters using Ohm's Law and component datasheets
- Apply each component directly to **RoboNova's** physical chassis, sensor busses, and locomotion architecture

---

## 1. Overview & Architectural Role

Robotic systems rely on a strict physical division between **low-power computational intelligence** (Sense & Think) and **high-power physical execution** (Act). 

Microcontrollers (Arduino, Raspberry Pi) operate at $3.3\text{ V} - 5\text{ V}$ with microscopic current capabilities ($\le 20\text{ mA}$ per pin). In contrast, drive motors, servo actuators, and power supplies operate at $7.4\text{ V} - 12\text{ V}$ drawing up to several amperes. Electronic components serve as the protective bridges and filters that make this co-existence possible.

### 📐 RoboNova Power & Logic Isolation Topology

```text
+--------------------------------------------------------------------------+
|                     ROBONOVA POWER & LOGIC ARCHITECTURE                  |
+--------------------------------------------------------------------------+
|  [ 5V / 3.3V Logic Bus ]  <--- (Resistors: Pull-Ups & Current Limiters)  |
|            |                                                             |
|  [ Microcontroller GPIO ] ---> (MOSFET / Transistor Solid-State Switch)  |
|            |                                     |                       |
|  (Capacitor Decoupling Bus)                      v                       |
|            |                           [ 12V High-Current Motor ]        |
|            |                                     ^                       |
|  [ Battery Power Rail  ] -----> (Flyback Diode Inductive Protection)     |
+--------------------------------------------------------------------------+
```

---

## 2. Resistors

## 🖼️ Figure 1 — Resistor Configurations & Circuit Topologies

![Resistor Configurations and Pull-Up/Pull-Down Circuits](./images/resistors-pullup-pulldown-circuits.png)

**Figure 1 — Current limiting, LED series drop calculations, and active-HIGH / active-LOW switch topologies.**

---

### WHY
Without current regulation, sensitive semiconductor components like microcontroller GPIO pins, diagnostic status LEDs, and sensors receive excessive current and burn out instantaneously. Furthermore, disconnected microcontroller digital input pins pick up ambient electrostatic noise (the "floating pin" state), resulting in erratic logic reads.

### WHAT
A passive two-terminal electrical component that implements electrical resistance ($R$, measured in Ohms, $\Omega$) to impede the flow of electric charge.

### HOW
Resistors dissipate excess electrical energy as thermal energy according to Ohm's Law ($V = I \times R$) and Joule's Heating Law ($P = I^2 \times R$).

#### Key Resistor Configurations in Robotics:

#### 1. Current-Limiting for LEDs
Placed in series with an LED to drop the remaining supply voltage and keep forward current at safe operating limits ($10\text{ mA} - 20\text{ mA}$):

$$R = \frac{V_{\text{source}} - V_{\text{LED}}}{I_{\text{LED}}}$$

> **Design Example:**  
> For $V_{\text{source}} = 5.0\text{ V}$, $V_{\text{LED}} = 2.0\text{ V}$ (Standard Red LED), and target current $I_{\text{LED}} = 15\text{ mA}$ ($0.015\text{ A}$):
> $$R = \frac{5.0\text{ V} - 2.0\text{ V}}{0.015\text{ A}} = \frac{3.0\text{ V}}{0.015\text{ A}} = 200\ \Omega \quad \longrightarrow \quad \text{Standard E24 Value: } 220\ \Omega$$

#### 2. Pull-Up Resistor Configuration
Connects a digital microcontroller pin to $V_{CC}$ ($5\text{ V}$) through a high resistance ($10\text{ k}\Omega$).
* **Default State (Open Switch):** Digital pin reads a stable, deterministic `HIGH` ($5\text{ V}$).
* **Triggered State (Closed Switch to GND):** Digital pin reads clean `LOW` ($0\text{ V}$). The $10\text{ k}\Omega$ resistance prevents a short circuit from $V_{CC}$ to ground.

#### 3. Pull-Down Resistor Configuration
Connects a digital microcontroller pin to GND ($0\text{ V}$) through a $10\text{ k}\Omega$ resistor.
* **Default State (Open Switch):** Digital pin reads a deterministic `LOW` ($0\text{ V}$).
* **Triggered State (Closed Switch to $5\text{ V}$):** Digital pin reads clean `HIGH` ($5\text{ V}$).

### 🤖 ROBONOVA APPLICATION
* **Collision Bumpers & E-Stop:** Installed on RoboNova’s physical tactile bumper switches and emergency cut-off buttons to eliminate floating states and guarantee zero false-positive collisions.
* **Diagnostic Chest Array:** Calibrated $220\ \Omega$ current-limiting resistors protecting RoboNova's front status telemetry LEDs.

---

## 3. Capacitors

## 🖼️ Figure 2 — Voltage Smoothing & Noise Decoupling

![Capacitors: Voltage Smoothing and Filtering](./images/capacitors-filter-voltage-smoothing.png)

**Figure 2 — Dielectric electrostatic storage, bulk electrolytic smoothing, and ceramic noise filtering.**

---

### WHY
Electric motors and dynamic actuators draw large, sudden surges of current when starting, stalling, or changing directions. These current spikes cause momentary supply rail dips ("brownouts") that reset microcontrollers. Additionally, rotating DC motor brushes emit severe high-frequency electromagnetic noise across power lines.

### WHAT
A passive two-terminal electrical component that stores potential energy electrostatically within an electric field between two conductive plates separated by a non-conductive dielectric material. Capacitance ($C$) is measured in Farads ($F$, commonly $\mu\text{F}$, $\text{nF}$, or $\text{pF}$).

### HOW
* **Dynamic Energy Reservoir:** When supply voltage exceeds the capacitor's internal potential, it charges. When supply voltage sags, it instantly discharges stored current into the bus, flattening voltage ripples.
* **DC Blocking & AC Noise Shunting:** Capacitors present infinite resistance to steady DC voltage, but act as a low-impedance path to high-frequency AC ripple/noise, shunting electrical transients safely to ground:

$$X_C = \frac{1}{2 \pi f C}$$

#### Robotic Capacitor Types:
1. **Electrolytic Capacitors (Polarized, $10\ \mu\text{F} - 1000\ \mu\text{F}$):**  
   * Role: Bulk power storage.  
   * Placement: Across main motor battery rails to eliminate brownouts.
2. **Ceramic Capacitors (Non-Polarized, $0.1\ \mu\text{F} / 100\text{ nF}$):**  
   * Role: High-frequency decoupling.  
   * Placement: Placed physically next to microcontroller $V_{CC}$ and GND pins.

### 🤖 ROBONOVA APPLICATION
* **Motor Rail Reservoir:** Dual $470\ \mu\text{F}$ low-ESR electrolytic capacitors installed directly on the $12\text{ V}$ motor driver power bus.
* **Logic Decoupling:** $100\text{ nF}$ multilayer ceramic capacitors (MLCC) bridging the power rails of the onboard Arduino Uno and I2C sensor interfaces.

---

## 4. Diodes & LEDs

## 🖼️ Figure 3 — Diodes & Flyback Protection Circuit

![Diodes and Flyback Protection](./images/diodes-flyback-protection-led.png)

**Figure 3 — P-N junction one-way valve operation and anti-parallel flyback diode clamping across inductive motor coils.**

---

### WHY
Accidental reverse battery connections instantly destroy sensitive ICs. Furthermore, the inductive coils inside robot motors store energy in magnetic fields; when power is abruptly switched off, the collapsing magnetic field creates a destructive reverse high-voltage spike (inductive kickback) that can fry driver transistors.

### WHAT
A two-terminal semiconductor device that acts as a one-way valve for electrical current, allowing conduction in the forward direction (Anode $\rightarrow$ Cathode) while blocking current in the reverse direction.

### HOW
* **P-N Junction Physics:**
  * **Forward Bias:** When the Anode voltage exceeds Cathode voltage by the forward threshold ($V_F \approx 0.7\text{ V}$ for silicon, $1.8\text{ V} - 3.2\text{ V}$ for LEDs), the depletion barrier collapses and current flows.
  * **Reverse Bias:** When Cathode is more positive than Anode, the barrier widens, restricting current to negligible leakage levels.
* **Flyback (Freewheeling) Diode Clamping:**  
  When an energized motor coil is disconnected, it generates a reverse spike governed by Faraday-Lenz's Law:
  $$V_{\text{spike}} = -L \frac{di}{dt}$$
  A diode wired anti-parallel across the motor terminals conducts this high-voltage surge back through the coil in a safe loop until dissipated as heat, clamping the voltage to safe thresholds ($V_{\text{supply}} + 0.7\text{ V}$).

### 🤖 ROBONOVA APPLICATION
* **Inductive Clamping:** 1N4007 power diodes wired across RoboNova's high-torque DC locomotion motors and gripper solenoids.
* **Reverse Polarity Shield:** High-current Schottky diode (low $V_F$) placed on the main battery input harness to prevent reverse voltage damage.
* **Status Annunciators:** Multi-color LEDs indicating autonomous state (`GREEN`), charging (`AMBER`), and system fault (`RED`).

---

## 5. Transistors: BJT vs. MOSFET

## 🖼️ Figure 4 — Solid-State Electronic Switching

![Solid-State Switching: BJT vs MOSFET](./images/transistors-bjt-vs-mosfet-switching.png)

**Figure 4 — Current-controlled BJT versus voltage-controlled logic-level MOSFET switching mechanisms.**

---

### WHY
Microcontroller pins provide low-current digital signals ($\le 20\text{ mA}$ at $5\text{ V}$). High-current robotic actuators require substantially higher power ($12\text{ V}$ at several Amperes). Transistors serve as solid-state electronic switches, allowing low-power logic to command high-power loads with zero mechanical wear.

### WHAT
Three-terminal active semiconductor devices used for digital switching and signal amplification.

### HOW

#### 1. BJT (Bipolar Junction Transistor)
* **Principle:** **Current-Controlled Device**. A small continuous base current ($I_B$) modulates a larger collector current ($I_C$):
  $$I_C = \beta \times I_B$$
* **Terminals:** Base ($B$), Collector ($C$), Emitter ($E$).
* **Limitation:** Requires continuous base current draw from the microcontroller pin. Exhibits a saturation voltage drop ($V_{CE(\text{sat})} \approx 0.2\text{ V} - 0.4\text{ V}$) that generates significant heat at high currents ($P = V_{CE} \times I_C$).

#### 2. MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor)
* **Principle:** **Voltage-Controlled Device**. An electrostatic field across an insulated oxide gate controls the conductive channel between Drain and Source.
* **Terminals:** Gate ($G$), Drain ($D$), Source ($S$).
* **Advantage:** Draws near-zero steady-state current from the microcontroller pin. Extremely fast switching (nanoseconds) with ultra-low internal resistance ($R_{DS(\text{on})} \le 20\text{ m}\Omega$), delivering exceptional efficiency:
  $$P_{\text{loss}} = I_D^2 \times R_{DS(\text{on})}$$

---

### 📊 BJT vs. MOSFET Engineering Comparison

| Engineering Parameter | BJT (e.g., 2N2222, BC547) | MOSFET (e.g., IRLZ44N, IRF540N) |
| :--- | :--- | :--- |
| **Control Mechanism** | Current-controlled ($I_B$) | Voltage-controlled ($V_{GS}$) |
| **Input Impedance** | Moderate to Low | Extremely High ($> 10^{12}\ \Omega$, insulated gate) |
| **Gate/Base Current Draw** | Continuous current required ($5\text{ mA} - 20\text{ mA}$) | Near zero steady-state ($0\text{ A}$) |
| **Switching Speed** | Microseconds ($\mu\text{s}$) | Nanoseconds ($\text{ns}$, ideal for high-speed PWM) |
| **Thermal Dissipation** | Higher at high loads ($V_{CE(\text{sat})} \times I_C$) | Very low ($I_D^2 \times R_{DS(\text{on})}$) |
| **RoboNova Domain** | Low-current buzzers, signal switching ($< 500\text{ mA}$) | Motor speed control, high-power rails ($1\text{ A} - 30\text{ A}$) |

---

### 🤖 ROBONOVA APPLICATION
* **Locomotion Motor Drivers:** Logic-level N-Channel MOSFETs (**IRLZ44N**) driven directly by Arduino PWM pins ($5\text{ V}$) for pulse-width modulation speed control of RoboNova's drive chassis.
* **Auxiliary Signal Triggers:** 2N2222 NPN BJTs switching audio alerts and active telemetry beacons.

---

## 6. Key Formulas & Component Summary

| Component | Standard Unit | Governing Relationship | RoboNova Subsystem Function |
| :--- | :--- | :--- | :--- |
| **Resistor** | Ohm ($\Omega$) | $V = I \times R \quad \mid \quad P = I^2 \times R$ | Pull-up/pull-down inputs, LED current limits |
| **Capacitor** | Farad ($F, \mu\text{F}, \text{nF}$) | $Q = C \times V \quad \mid \quad X_C = \frac{1}{2\pi f C}$ | Motor power smoothing, logic decoupling |
| **Diode** | Volts forward ($V_F$) | $I = I_S \left(e^{\frac{qV}{k_B T}} - 1\right)$ | Reverse polarity protection, motor flyback clamping |
| **MOSFET** | Milliohms ($R_{DS(\text{on})}$) | $P_{\text{loss}} = I_D^2 \times R_{DS(\text{on})}$ | High-efficiency actuator switching & PWM drive |

---

## 7. Next Engineering Step

* **Upcoming:** Phase 0 — Week 2 — Day 5: Breadboard & Basic Circuits (Hands-on circuit assembly, sensor wiring, and hardware prototyping).