Phase 0 — Week 2 — Day 4: Electronic Components

**Track:** Robotics Foundation  
**Project:** RoboNova (`robo.0x`)  
**Status:** Complete  
**Focus:** Discrete Semiconductor & Passive Components for Robotic Power & Logic Systems  

---

## 1. Overview & Architectural Role

Robotic systems rely on a clean division between low-power computational intelligence (Sense & Think) and high-power physical execution (Act). Electronic components serve as the fundamental building blocks that regulate voltage levels, prevent component destruction from current spikes, eliminate electromagnetic interference, and bridge microcontrollers with heavy electromechanical loads.

+-------------------------------------------------------------+
|                     ROBONOVA POWER & LOGIC                  |
+-------------------------------------------------------------+
|  [ 5V / 3.3V Logic Bus ]  <--- (Resistors / Pull-Ups)       |
|            |                                                |
|  [ Microcontroller GPIO ] ---> (MOSFET / Transistor Switch) |
|            |                                |               |
|  (Capacitor Filter Bus)                     v               |
|            |                      [ 12V High-Current Motor] |
|            |                                ^               |
|  [ Battery Power Rail  ] ---> (Flyback Diode Protection)    |
+-------------------------------------------------------------+


---

## 2. Resistors

![Resistor Configurations & Pull-Up/Pull-Down Circuits](images/resistors-pullup-pulldown-circuits.png)

### WHY
Without current regulation, sensitive semiconductor components like microcontrollers, status LEDs, and sensors receive excessive current and burn out instantly. Additionally, disconnected microcontroller digital input pins pick up ambient electromagnetic noise (the "floating pin" state), resulting in erratic logical reads.

### WHAT
A passive two-terminal electrical component that implements electrical resistance ($R$, measured in Ohms, $\Omega$) to impede the flow of electric charge.

### HOW
Resistors dissipate excess electrical energy as thermal energy according to Ohm's Law ($V = I \times R$) and Joule's Heating Law ($P = I^2 \times R$).

#### Key Resistor Configurations:
1. **Current-Limiting for LEDs:**  
   Placed in series with an LED to drop the remaining supply voltage and keep forward current at safe operating limits ($10\text{ mA} - 20\text{ mA}$):
   $$R = \frac{V_{\text{source}} - V_{\text{LED}}}{I_{\text{LED}}}$$
   *Example:* For $V_{\text{source}} = 5\text{ V}$, $V_{\text{LED}} = 2.0\text{ V}$ (Red LED), and $I_{\text{LED}} = 15\text{ mA}$ ($0.015\text{ A}$):
   $$R = \frac{5.0 - 2.0}{0.015} = 200\ \Omega \quad (\text{Standardized to } 220\ \Omega)$$

2. **Pull-Up Resistor Configuration:**  
   Connects a digital pin to $V_{CC}$ ($5\text{ V}$) through a high resistance ($10\text{ k}\Omega$).  
   * **Default (Open Switch):** Pin reads stable `HIGH` ($5\text{ V}$).  
   * **Triggered (Closed Switch to GND):** Pin reads `LOW` ($0\text{ V}$). The resistor prevents a direct short between $5\text{ V}$ and GND.

3. **Pull-Down Resistor Configuration:**  
   Connects a digital pin to GND ($0\text{ V}$) through a $10\text{ k}\Omega$ resistor.  
   * **Default (Open Switch):** Pin reads stable `LOW` ($0\text{ V}$).  
   * **Triggered (Closed Switch to $5\text{ V}$):** Pin reads `HIGH` ($5\text{ V}$).

### ROBONOVA APPLICATION
* Used on RoboNova's physical bumper collision switches and emergency stop buttons to guarantee clean digital state transitions without floating signals.
* Used as current-limiting resistors across RoboNova’s diagnostic LED array on the main chest panel.

---

## 3. Capacitors

![Capacitors: Voltage Smoothing and Filtering](images/capacitors-filter-voltage-smoothing.png)

### WHY
Electric motors and inductive actuators draw sudden surges of current when starting, stalling, or reversing. These current spikes cause momentary voltage sags ("brownouts") that can reset the robot's microcontroller. DC motor brushes also emit high-frequency electrical noise across the DC power rail.

### WHAT
A passive two-terminal component that stores potential electrical energy electrostatically in an internal electric field across two conductive plates separated by a non-conductive dielectric material. Capacitance ($C$) is measured in Farads ($F$, commonly $\mu\text{F}$, $\text{nF}$, or $\text{pF}$).

### HOW
* **Energy Storage & Discharge:** When the supply voltage exceeds the capacitor's internal potential, it charges. When supply voltage drops, it discharges stored current into the circuit, smoothing out voltage fluctuations.
* **DC Blocking / AC Passing:** Capacitors block constant DC voltage while presenting low impedance to alternating high-frequency voltage fluctuations (noise), shunting electrical noise directly to ground.

#### Common Robotic Capacitor Types:
* **Electrolytic Capacitors (Polarized, $10\mu\text{F} - 1000\mu\text{F}$):** Bulk energy storage placed across the main power rails to buffer against motor-induced voltage drops.
* **Ceramic Capacitors (Non-Polarized, $0.1\mu\text{F} / 100\text{nF}$):** High-frequency decoupling capacitors placed physically close to microcontroller power pins ($V_{CC}$ to GND) to filter microsecond noise spikes.

### ROBONOVA APPLICATION
* Bulk electrolytic smoothing capacitors ($470\mu\text{F}$) across RoboNova’s main $12\text{ V}$ motor driver supply rail.
* High-speed $100\text{ nF}$ ceramic decoupling capacitors on the logic power supply lines feeding the Arduino and sensor modules.

---

## 4. Diodes & LEDs

![Diodes and Flyback Protection](images/diodes-flyback-protection-led.png)

### WHY
Reversing power connections (reverse polarity) can permanently destroy integrated circuits. Furthermore, collapsing magnetic fields inside motor coils generate reverse high-voltage spikes (inductive kickback) that exceed the breakdown voltage of driver transistors.

### WHAT
A two-terminal semiconductor device that allows electric current to flow in only one direction (from Anode to Cathode). An LED (Light Emitting Diode) is a specialized diode designed to emit photons when forward-biased.

### HOW
* **P-N Junction:** 
  * **Forward Bias:** When the Anode is more positive than the Cathode by more than the forward threshold voltage ($V_F \approx 0.7\text{ V}$ for silicon, $1.8\text{ V} - 3.3\text{ V}$ for LEDs), electrons cross the junction, allowing current conduction.
  * **Reverse Bias:** When Cathode voltage is higher than Anode voltage, the internal depletion region widens, blocking current flow.
* **Flyback / Freewheeling Diode Operation:**  
  When an inductive load (motor coil) is turned off suddenly, its magnetic field collapses, generating a high-voltage reverse spike ($V = -L \frac{di}{dt}$). A diode placed in anti-parallel (reverse-biased relative to the power supply) across the motor terminals conducts this spike safely back through the coil until dissipated, clamping hazardous voltage.

### ROBONOVA APPLICATION
* **1N4007 / Schottky Flyback Diodes:** Wired across RoboNova’s DC drive motors and relay coils to protect switching MOSFETs from inductive kickback.
* **Reverse Polarity Protection Diode:** Placed on the main DC input line to protect RoboNova's internal circuitry against accidental reverse battery connections.
* **Status LEDs:** Visual indicators for autonomous mode status, battery health, and sensor readiness.

---

## 5. Transistors: BJT vs. MOSFET

![Solid-State Switching: BJT vs MOSFET](images/transistors-bjt-vs-mosfet-switching.png)

### WHY
Microcontroller pins output weak control signals (typically $5\text{ V}$ at $\le 20\text{ mA}$). Robot drive motors and heavy actuators require substantially higher current and voltage (e.g., $12\text{ V}$ at $1\text{ A} - 5\text{ A}$). Transistors act as solid-state electronic switches that allow low-power logic to command high-power loads without mechanical wear.

### WHAT
Three-terminal semiconductor active devices used for signal amplification and electronic power switching.

### HOW

#### 1. BJT (Bipolar Junction Transistor)
* **Control Mechanism:** **Current-Controlled**. A continuous base current ($I_B$) modulates a larger collector-to-emitter current ($I_C$).
* **Terminals:** Base ($B$), Collector ($C$), Emitter ($E$).
* **Governing Equation:** $I_C = \beta \times I_B$ (where $\beta$ is current gain).
* **Limitation:** Draws constant current from the controller pin and generates heat under heavy loads due to forward saturation voltage drop ($V_{CE(\text{sat})} \approx 0.2\text{ V} - 0.4\text{ V}$).

#### 2. MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor)
* **Control Mechanism:** **Voltage-Controlled**. An electric field across an insulated oxide gate controls the opening of a conductive channel between Drain and Source.
* **Terminals:** Gate ($G$), Drain ($D$), Source ($S$).
* **Governing Principle:** Turning on requires gate voltage ($V_{GS}$) to exceed threshold ($V_{GS(\text{th})}$). Draws virtually zero steady-state current from the microcontroller pin.
* **Advantage:** Extremely fast switching (nanoseconds), high efficiency, and low internal on-resistance ($R_{DS(\text{on})}$ in milliohms), minimizing thermal losses.

---

### BJT vs. MOSFET Comparison

| Feature | BJT (e.g., 2N2222, BC547) | MOSFET (e.g., IRLZ44N, IRF540N) |
| :--- | :--- | :--- |
| **Control Parameter** | Current ($I_B$) | Voltage ($V_{GS}$) |
| **Input Impedance** | Low (continuous base current required) | Extremely High (insulated gate, near $0\text{ A}$ draw) |
| **Switching Speed** | Moderate ($\mu\text{s}$ range) | Very Fast ($\text{ns}$ range) |
| **Thermal Dissipation** | Higher at high loads ($P = V_{CE} \times I_C$) | Very low ($P = I_D^2 \times R_{DS(\text{on})}$) |
| **Primary Robotic Domain** | Low-current switching (< $500\text{ mA}$), signal logic | High-current power distribution, motor drives, PWM |

---

### ROBONOVA APPLICATION
* **Logic-Level N-Channel MOSFETs (IRLZ44N):** Act as primary low-side switches for RoboNova's $12\text{ V}$ locomotion drive motors and high-draw cooling fans, driven directly by $5\text{ V}$ Arduino PWM pins without overloading the microcontroller.
* **Small-Signal BJTs (2N2222):** Used for lightweight onboard audio buzzers and diagnostic LED arrays.

---

## 6. Key Formulas & Component Summary

| Component | Standard Unit | Core Relationship / Formula | RoboNova Primary Function |
| :--- | :--- | :--- | :--- |
| **Resistor** | Ohm ($\Omega$) | $V = I \times R$, $P = I^2 \times R$ | Pull-up/pull-down inputs, LED current limit |
| **Capacitor** | Farad ($F, \mu\text{F}, \text{nF}$) | $Q = C \times V$, $I = C \frac{dV}{dt}$ | Power rail smoothing, high-frequency noise filtering |
| **Diode** | Volts forward ($V_F$) | $I \propto e^{V / V_T}$ | Reverse polarity protection, motor flyback suppression |
| **MOSFET** | $R_{DS(\text{on})} (\text{m}\Omega)$ | $P_{\text{loss}} = I_D^2 \times R_{DS(\text{on})}$ | High-power motor switching & PWM speed control |

---

## 7. Next Step

* **Upcoming:** Phase 0 — Week 2 — Day 5: Breadboard & Basic Circuits