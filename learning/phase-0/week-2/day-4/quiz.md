# Phase 0 — Week 2 — Day 4: Electronic Components Quiz

**Topic:** Resistors, Capacitors, Diodes & Transistors  
**Project:** RoboNova (`robo.0x`)  
**Date Completed:** 2026-09-03  
**Final Score:** **20 / 21 (95.2%)**  
**Result Status:** **PASSED (Mastery Level)**  

---

## 1. Score Summary

| Section | Format | Score | Accuracy |
| :--- | :--- | :--- | :--- |
| **Section A** | Multiple Choice Questions (15) | 14 / 15 | 93.3% |
| **Section B** | True / False (3) | 3 / 3 | 100.0% |
| **Section C** | Scenario-Based Engineering (3) | 3 / 3 | 100.0% |
| **Total** | **Comprehensive Assessment** | **20 / 21** | **95.2%** |

---

## 2. Questions, Selected Answers & Solutions

### Section A: Multiple Choice Questions

**1. What is the primary role of a current-limiting resistor placed in series with an LED?**
* **User Answer:** C
* **Correct Answer:** C
* **Explanation:** LEDs have negligible internal resistance when forward-biased. A series resistor restricts forward current to a safe margin ($10\text{ mA} - 20\text{ mA}$) to avoid thermal runaway and burnout.

**2. In a standard Pull-Up resistor circuit ($10\text{ k}\Omega$ connected to $5\text{ V}$), what state does the microcontroller pin read when the push button is open (not pressed)?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** The $10\text{ k}\Omega$ resistor holds the input pin at $V_{CC}$ ($5\text{ V}$, Logic `HIGH`) until the switch closes to ground.

**3. What occurs when a microcontroller digital input pin is left "floating" without a pull-up or pull-down resistor?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** The high-impedance gate acts as an antenna picking up stray electrostatic charge and electromagnetic fields, randomly bouncing between `0` and `1`.

**4. Which formula correctly calculates the required current-limiting resistance for an LED?**
* **User Answer:** A
* **Correct Answer:** A
* **Explanation:** Derived directly from Ohm's Law across the resistor: $R = \frac{V_{\text{source}} - V_{\text{LED}}}{I_{\text{LED}}}$.

**5. A circuit has a $5\text{ V}$ source, a red LED with a forward voltage drop of $2.0\text{ V}$, and a target current of $15\text{ mA}$ ($0.015\text{ A}$). What is the exact calculated resistance needed?**
* **User Answer:** C
* **Correct Answer:** C
* **Explanation:** $R = \frac{5.0 - 2.0}{0.015} = \frac{3.0}{0.015} = 200\ \Omega$.

**6. How does a capacitor physically store electrical potential energy?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** A capacitor stores energy electrostatically in the dielectric field between opposing conductive plates ($E = \frac{1}{2}CV^2$).

**7. Why are small $100\text{ nF}$ ($0.1\ \mu\text{F}$) ceramic decoupling capacitors placed physically close to microcontroller power pins?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** Ceramic capacitors have very low Equivalent Series Resistance (ESR) and inductance, allowing them to shunt high-frequency transient spikes to ground before reaching sensitive silicon.

**8. What is the primary difference between electrolytic and ceramic capacitors?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** Electrolytic capacitors provide high bulk capacitance ($1\ \mu\text{F} - 10,000\ \mu\text{F}$) and are polarized; ceramic capacitors are non-polarized with low capacitance values suited for high-frequency noise filtering.

**9. What is the typical forward voltage threshold ($V_F$) required to turn on a standard silicon diode?**
* **User Answer:** D ($5.0\text{ V}$) *(Incorrect)*
* **Correct Answer:** B ($\approx 0.7\text{ V}$)
* **Explanation:** Standard silicon P-N junctions overcome their internal barrier potential at $\approx 0.7\text{ V}$ (or $\approx 0.3\text{ V}$ for Schottky). $5.0\text{ V}$ is a standard system logic rail, not the diode junction barrier voltage.

**10. How does a series diode provide reverse polarity protection on RoboNova's main power input line?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** When the battery is reversed, the diode is reverse-biased and blocks reverse current conduction, acting as an open circuit.

**11. Why is a flyback (freewheeling) diode wired in anti-parallel across DC motors and relay coils?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** Collapsing magnetic fields inside motor coils produce high reverse inductive voltage spikes ($V = -L \frac{di}{dt}$). The diode provides a closed recirculation path to clamp that spike safely.

**12. What is the fundamental control difference between a BJT and a MOSFET?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** BJTs are current-controlled ($I_B$ drives $I_C$), whereas MOSFETs are voltage-controlled ($V_{GS}$ modulates the channel between Drain and Source).

**13. What are the three terminal names for a MOSFET?**
* **User Answer:** C
* **Correct Answer:** C
* **Explanation:** Gate ($G$), Drain ($D$), and Source ($S$).

**14. Why are Logic-Level N-Channel MOSFETs preferred over BJTs for driving RoboNova's high-current motors?**
* **User Answer:** A
* **Correct Answer:** A
* **Explanation:** Logic-level MOSFETs draw virtually zero steady-state gate current from the Arduino pin and have low on-resistance ($R_{DS(\text{on})}$), minimizing thermal waste.

**15. What is the primary benefit of a low $R_{DS(\text{on})}$ (Drain-Source On-Resistance) rating in a switching MOSFET?**
* **User Answer:** B
* **Correct Answer:** B
* **Explanation:** Conduction loss is governed by $P = I_D^2 \times R_{DS(\text{on})}$. Lower resistance minimizes voltage drop and heat generation.

---

### Section B: True / False Questions

**16. A disconnected (floating) microcontroller input pin will always reliably read a logic `LOW` ($0\text{ V}$).**
* **User Answer:** `False`
* **Correct Answer:** `False`
* **Explanation:** An unconnected gate has near-infinite impedance and picks up random static and electromagnetic noise, fluctuating unpredictably.

**17. Capacitors block constant DC current while allowing alternating or fluctuating high-frequency signals to pass.**
* **User Answer:** `True`
* **Correct Answer:** `True`
* **Explanation:** Capacitive reactance ($X_C = \frac{1}{2\pi f C}$) approaches infinity at DC ($f = 0$), blocking it, while dropping to near zero at high frequencies ($f \to \infty$).

**18. In a Bipolar Junction Transistor (BJT), the collector-to-emitter current is modulated by the base voltage without any current flowing into the base terminal.**
* **User Answer:** `False`
* **Correct Answer:** `False`
* **Explanation:** BJTs require a continuous base current ($I_B$) to maintain collector-emitter conduction ($I_C = \beta \times I_B$).

---

### Section C: Scenario-Based Engineering Analysis

#### Question 19: Bumper Collision Switch False Triggers
* **User Solution:** Identified floating digital input caused by an open switch picking up electromagnetic noise and motor interference. Resolved by adding a $10\text{ k}\Omega$ pull-up resistor between the input pin and $+5\text{ V}$ with the bumper switch to GND.
* **Evaluation:** **Correct (Full Credit).** Pin is held firmly at `HIGH` ($5\text{ V}$) during non-contact and pulled cleanly to `LOW` ($0\text{ V}$) upon mechanical impact, eliminating motor noise false triggers.

#### Question 20: Motor Acceleration Brownout & Microcontroller Reset
* **User Solution:** Identified inrush/startup current from high-torque motors causing a severe $I \times R$ voltage sag across internal battery resistance and wiring, dipping below the Arduino's minimum operating threshold. Resolved using a large, low-ESR bulk electrolytic capacitor ($4700\ \mu\text{F} - 10,000\ \mu\text{F}$, rated for $25\text{ V}$) near the motor driver along with local $0.1\ \mu\text{F}$ ceramic decoupling capacitors.
* **Evaluation:** **Correct (Full Credit).** Provides both bulk energy storage to buffer momentary startup surges and high-frequency decoupling to stabilize the MCU logic rail.

#### Question 21: High-Current Switching (BJT vs. MOSFET)
* **User Solution:** 
  $$\text{Required Base Current: } I_B = \frac{I_C}{\beta} = \frac{4\text{ A}}{50} = 0.08\text{ A} = 80\text{ mA}$$
  Since an Arduino GPIO pin is rated for a safe maximum of $20\text{ mA}$, it cannot directly saturate the BJT. Solved using a Logic-Level N-Channel MOSFET: voltage-controlled via $5\text{ V}$ Gate signal with negligible current draw, switching the external $12\text{ V}$, $4\text{ A}$ rail with flyback protection.
* **Evaluation:** **Correct (Full Credit).** Exact mathematical proof, correct safety limit identification, and proper component substitution.

---

## 3. Mistake Analysis & Root Cause

* **Question 9 Misconception:**
  * **Mistake:** Selected $5.0\text{ V}$ as the forward voltage threshold for a silicon diode.
  * **Root Cause:** Conflated standard digital system logic voltage ($V_{CC} = 5.0\text{ V}$) with the intrinsic semiconductor material barrier potential.
  * **Correction Rule:** Standard silicon diodes have a fixed P-N barrier potential of $\approx 0.7\text{ V}$ ($0.6\text{ V} - 0.7\text{ V}$). Germanium and Schottky diodes are lower ($\approx 0.2\text{ V} - 0.3\text{ V}$). LEDs vary by photon wavelength ($1.8\text{ V}$ for Red, $3.2\text{ V}$ for Blue/White).

---

## 4. Reflections & Engineering Takeaways

1. **Noise Immunity Requires Defined Logic States:** High-impedance microcontroller inputs act as antennae. Pull-up/pull-down resistors are non-negotiable for deterministic robotic sensor inputs.
2. **Dynamic Loads Require Decoupling Networks:** DC motors generate both bulk voltage sags (buffered by bulk electrolytic capacitors) and sharp high-frequency commutation spikes (filtered by ceramic capacitors).
3. **Power Isolation Prevents Controller Destruction:** Logic-level MOSFETs separate low-power $5\text{ V}$ processing from high-power $12\text{ V}$ actuators, eliminating current strain on the microcontroller.