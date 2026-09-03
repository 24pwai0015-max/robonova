# Phase 0 — Week 2 — Day 4: References & Study Log

**Topic:** Electronic Components (Resistors, Capacitors, Diodes & Transistors)  
**Project:** RoboNova (`robo.0x`)  
**Date Completed:** 2026-09-03  
**Status:** Documented  

---

## 1. Primary Theoretical References & Literature

* **Practical Electronics for Inventors (Paul Scherz & Simon Monk):**
  * *Chapter 2: Theory* — Ohm’s Law, Kirchhoff's laws, and dynamic current limiting.
  * *Chapter 3: Basic Electronic Components* — Passive filtering via electrolytic and ceramic capacitors; pull-up/pull-down resistor sizing.
  * *Chapter 4: Semiconductors* — P-N junction barrier voltage ($0.7\text{ V}$), reverse flyback clamping, and BJT vs. MOSFET switching physics.
* **The Art of Electronics (Horowitz & Hill):**
  * *Chapter 1: Foundations* — Resistor divider networks, RC filtering, and capacitor charging behavior.
  * *Chapter 2 & 3: Bipolar Transistors & Field-Effect Transistors* — Current-driven saturation versus voltage-driven Gate electrostatic channel formation ($R_{DS(\text{on})}$ optimization).

---

## 2. Datasheets & Component Engineering Specifications

* **Logic-Level N-Channel MOSFET:**
  * *Vishay / International Rectifier IRLZ44N Datasheet:* Verified gate threshold voltage ($V_{GS(\text{th})} = 1.0\text{ V} - 2.0\text{ V}$), full channel saturation at $5\text{ V}$ logic levels, and low on-state resistance ($R_{DS(\text{on})} \le 22\text{ m}\Omega$).
* **General Purpose Rectifier / Flyback Diode:**
  * *1N4001–1N4007 Series Datasheet:* Verified $1\text{ A}$ forward current rating, $50\text{ V} - 1000\text{ V}$ peak reverse voltage, and typical forward voltage drop ($V_F \approx 0.7\text{ V} - 1.1\text{ V}$).
* **Standard Small-Signal NPN BJT:**
  * *2N2222 / PN2222 Datasheet:* Saturated switching current gain ($\beta \approx 30 - 50$ under heavy loads), continuous collector current ratings ($I_C \le 800\text{ mA}$).

---

## 3. Digital Guides & Video Educational Sources

* **The Engineering Mindset (YouTube):**
  * *How Transistors Work (BJT vs. MOSFET)* — Visualized internal charge carriers and electrostatic Gate switching channels.
  * *How Capacitors Work* — Dielectric energy storage and high-frequency noise smoothing.
* **Ben Eater (Electronics Series):**
  * *Pull-Up and Pull-Down Resistors Explained* — Analysis of floating input gates and high-impedance logic states on digital microcontrollers.
* **SparkFun / Adafruit Learning Systems:**
  * *Switching High-Current Loads with Logic-Level MOSFETs* — Isolating low-voltage microcontrollers from inductive actuator supplies.
  * *Flyback Diodes in Inductive Circuits* — Clamping inductive kickback voltage spikes during motor switch-off.

---

## 4. Visual Media Generation & Pipeline Log

All visual assets were conceptualized, generated, and verified for exact hardware topology matching before integration into `notes.md`:

* **Visual Asset Creation Engine:** Google Flow AI Creative Studio[cite: 1]
* **Design & Vector Enhancement:** Canva AI Studio[cite: 1]
* **Asset Manifest:**
  1. `images/resistors-pullup-pulldown-circuits.png` — Current limiting, LED series resistors, and active-HIGH / active-LOW switch topologies[cite: 1].
  2. `images/capacitors-filter-voltage-smoothing.png` — Dielectric charge field cross-section and motor rail voltage decoupling.
  3. `images/diodes-flyback-protection-led.png` — P-N junction forward/reverse bias and motor flyback inductive kickback loop[cite: 1].
  4. `images/transistors-bjt-vs-mosfet-switching.png` — Side-by-side engineering comparison of current-controlled BJT vs. voltage-controlled MOSFET framed with titanium bionic robotic hands[cite: 1].

---

## 5. Engineering Reflection & Hardware Application

* **Decoupling Strategy:** Bulk electrolytic capacitors buffer macro voltage dips during motor stall/start, while small ceramic capacitors shunt high-frequency commutation noise.
* **Logic Determinism:** Microcontroller inputs must never be left floating; pull-up/pull-down resistors ensure deterministic state machines on all RoboNova bumper sensors.
* **Actuator Isolation:** Direct microcontroller switching of inductive loads destroys logic gates; logic-level MOSFETs with flyback diodes provide complete electrical isolation.