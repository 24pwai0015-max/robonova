# Mini project 01 • Single motor inspection

Phase 0 / Week 2 / Day 7 • In progress

Source evidence consists of seven owner-supplied photographs. No physical measurements or powered tests have been reported. The photos remain outside the repository.

| Item | Quantity | Visible evidence and open questions |
| --- | ---: | --- |
| ESP32 development board | 1 | ESP-32 shield, 30 pins, USB-C style socket. Board revision unverified. |
| Dual motor driver | 1 | Red board, IN1 through IN4, empty connection holes. MX1508 is a candidate. Confirm chip marking, underside and connection hardware. |
| DC motor | 1 | Two terminals and bare shaft. Need part number, rated voltage and stall current from documentation. |
| AA Ni-Cd cells | 3 | Yellow, 1.2 V. Two clearly show 700 mAh. Check third label. |
| Heavy-duty cells | 2 | Gold and green. Verify labels separately. Keep apart from Ni-Cd cells. |
| Two-slot holder | 1 | Red and black leads. Cell fit and internal wiring unverified. |
| 9 V battery and snap | 1 | 6F22. Keep disconnected with terminals insulated. |
| Digital multimeter | 1 | DT830D-style meter and leads. No live reading visible. |
| Breadboards and jumpers | 2 boards | Assorted leads. Existing connections unverified. |

## First measurement

With the robot disconnected, measure one intact loose yellow AA at a time. Use black COM, red VΩmA and DCV 20. Never use a current range across a cell. Record the displayed voltage, including its sign.

| Yellow cell | Open-circuit voltage | Condition |
| --- | --- | --- |
| A | Pending | Unknown |
| B | Pending | Unknown |
| C | Pending | Unknown |

Open-circuit voltage alone cannot establish performance under motor load. Leave the motor supply undecided until driver and motor specifications are verified.

[Meter manual, section 4.8](https://www.radioparts.com.au/Files/fb/DT830D_Manual.pdf) · [Battery care](https://energizer.com/wp-content/uploads/2025/04/ENR_BATTERY-CROSS-REFERENCE-GUIDE.pdf)
