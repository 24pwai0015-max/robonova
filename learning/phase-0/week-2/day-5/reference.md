# Phase 0 — Week 2 — Day 5: References & Study Log

**Topic:** Breadboard Architecture, Circuit Topologies & Prototyping Engineering  
**Project:** RoboNova (`robo.0x`)  
**Date Completed:** 2026-09-17  
**Status:** Documented  

---

## 1. Primary Theoretical References & Literature

* **Practical Electronics for Inventors (Paul Scherz & Simon Monk):**
  * *Chapter 2: Theory* — Circuit topologies (closed, open, and short circuit analysis), Ohm’s Law, and Kirchhoff’s Voltage Law (KVL) in series loops.
  * *Chapter 3: Basic Electronic Components* — Light Emitting Diodes (P-N junction forward voltage $V_F$, reverse breakdown, and series current-limiting resistor sizing).
  * *Chapter 12: Hands-on Electronics & Prototyping* — Internal solderless breadboard architecture, contact spring dynamics, power rail buses, and high-frequency parasitic limitations.
* **The Art of Electronics (Paul Horowitz & Winfield Hill):**
  * *Chapter 1: Foundations* — Real-world circuit paths, voltage dividers, lead resistance, and Joule heating ($P = I^2 R$).
  * *Chapter 9: Voltage Regulation and Power Design* — Common ground planes, star-grounding architecture to prevent ground loops and ground bounce in mixed-signal digital/actuator systems.
* **Getting Started in Electronics (Forrest M. Mims III):**
  * *Section 1: Basic Electronic Components & Circuits* — Visual guide to breadboard terminal strips, component polarity rules, and safe assembly practices for LED indicators.

---

## 2. Datasheets & Component Engineering Specifications

* **Standard Solderless Breadboard (830 Tie-Point Full Size):**
  * *Mechanical Pitch:* Standard $0.1\text{-inch}$ ($2.54\text{ mm}$) grid with $0.3\text{-inch}$ ($7.62\text{ mm}$) center IC isolation trench.
  * *Internal Contacts:* Nickel-plated phosphor-bronze dual-leaf spring clips.
  * *Electrical Limits:* Maximum continuous current $\le 1.0\text{ A}$ per contact; dielectric breakdown voltage $300\text{ V}$ DC.
  * *Contact Resistance:* $0.1\ \Omega - 0.3\ \Omega$ per tie point; stray parasitic capacitance $2\text{ pF} - 5\text{ pF}$ between adjacent vertical columns.
* **Standard 5mm Through-Hole Light Emitting Diodes (LEDs):**
  * *Forward Voltage Drop ($V_F$):* Standard Red ($\approx 1.8\text{ V} - 2.1\text{ V}$), Green ($\approx 2.1\text{ V} - 2.4\text{ V}$), Blue/White ($\approx 3.0\text{ V} - 3.4\text{ V}$).
  * *Continuous Forward Current ($I_{F(\text{max})}$):* $20\text{ mA} - 30\text{ mA}$; recommended operating current $10\text{ mA} - 15\text{ mA}$.
  * *Peak Reverse Voltage ($V_R$):* $5.0\text{ V}$ maximum reverse breakdown potential.
* **Through-Hole Metal Film Resistors (1/4 Watt, E24 Series):**
  * *Power Rating:* $0.25\text{ W}$ ($250\text{ mW}$) at $70^\circ\text{C}$ ambient.
  * *Tolerance & Temperature Coefficient:* $\pm 1\%$ tolerance, $\pm 50\text{ ppm/}^\circ\text{C}$.
* **Solid-Core Jumper Wire (22 AWG):**
  * *Conductor Material:* Tinned annealed solid copper, $0.0253\text{-inch}$ ($0.64\text{ mm}$) outer diameter.
  * *Insulation:* Extruded PVC, $300\text{ V}$ rating, matched to breadboard clip retention force.

---

## 3. Digital Guides & Video Educational Sources

* **SparkFun Electronics Education:**
  * *How to Use a Breadboard* — Deep dive into the internal phosphor-bronze metal clip structures, power bus rails, and full-size breadboard rail split isolation.
* **Ben Eater (Electronics & Digital Systems):**
  * *Breadboard Layout and Power Distribution* — Best practices for cutting low-profile jumper wires, decoupling power rails, and eliminating parasitic noise loops on solderless breadboards.
* **The Engineering Mindset (YouTube):**
  * *How Breadboards Work & How LEDs Work* — 3D internal cross-sectional animations showing spring contact mechanisms, electron-hole recombination, and photon emission in semiconductor P-N junctions.
* **Adafruit Learning System:**
  * *Breadboard Power Supplies & Safe Prototyping* — Guidelines for separating logic rails from inductive motor rails and establishing common ground connections across external power supplies.

---

## 4. Visual Media Generation & Pipeline Log

All visual assets for Week 2 Day 5 were conceptualized, modeled, and rendered to exact engineering hardware specifications before integration into `notes.md`:

* **Visual Asset Creation Engine:** Google Flow AI Creative Studio
* **Design & Technical Verification:** Canva AI Studio / Engineering CAD Validation
* **Asset Manifest:**
  1. `images/breadboard-internal-architecture.png` — Cutaway 3D diagram revealing the internal continuous power rails, vertical 5-hole phosphor-bronze spring clips, and central IC isolation trench straddled by a DIP IC.
  2. `circuit-states-closed-open-short.png` — Side-by-side comparative analysis of Closed Circuit (normal operation), Open Circuit (interrupted path, $I = 0\text{ A}$), and Short Circuit (near-zero resistance hazard, glowing thermal runaway).
  3. `breadboard-led-circuit-wiring.png` — Photo-realistic 3D workbench rendering of an assembled LED circuit with a $220\ \Omega$ resistor bridging row 9 to row 14, an oriented red LED, and dedicated power rails with an adjacent RoboNova bionic arm.

---

## 5. Engineering Reflection & Hardware Application

* **Strict Current Segregation:** Solderless breadboards are fundamentally restricted to low-power logic and sensor interfacing ($\le 1\text{ A}$). High-current robotic drive motors and high-torque steering servos must bypass the breadboard entirely, routing power directly from battery packs to motor drivers via heavy-gauge harnesses.
* **Star-Grounding Protocol:** Multi-voltage robotic architectures ($12\text{ V}$ motor bus + $5\text{ V}$ logic bus) must unite at a single physical ground terminal block to prevent motor return currents from modulating sensitive sensor ground planes.
* **The 3-Stage Hardware Pipeline:** Transitioning from breadboard validation to off-board driver testing and finally to soldered perfboards guarantees robust, vibration-resistant operation on RoboNova's mobile chassis.

