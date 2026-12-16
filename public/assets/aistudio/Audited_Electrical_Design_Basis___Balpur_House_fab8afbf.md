# Audited & Refined Electrical Design Basis — Balpur House (25 × 30 ft + 16 × 30 ft Porch)

**Status:** Model-verified audit complete · Ready for final review before generating Sheets E-01 to E-05  
**Supply:** Single-phase, 230 V AC, 50 Hz (CSPDCL, Chhattisgarh) · Meter on **external boundary wall**  
**Confirmed Equipment:** Borewell motor **1.5 HP** (near P3) · Bedroom AC **1.5 ton** · Passage pump **Not decided (provisioned)** · Geyser **Not required**  
**Backup & Solar:** 3 kVA-class pure sine wave inverter with dedicated **ELDB** · Future-ready **2–3 kW** rooftop solar provision  

**Verified Reference Models in Workspace:**
- [House 3D Preview — 25 × 30 ft with 16 × 30 porch.html](file:///D:/Balpur%20house/House%203D%20Preview%20—%2025%20×%2030%20ft%20with%2016%20×%2030%20porch.html)
- [Balpur House, Garden and Bathroom 3D.html](file:///D:/Balpur%20house/Balpur%20House,%20Garden%20and%20Bathroom%203D.html)
- [Beam & Slab X-ray.html](file:///D:/Balpur%20house/Beam%20&%20Slab%20X-ray.html)
- [S3 Slab, Beams, Walls & Heights.html](file:///D:/Balpur%20house/S3%20Slab,%20Beams,%20Walls%20&%20Heights.html)

---

## 1. Model-vs-Design Audit: Corrections & Catch-List

Cross-checking the preliminary electrical write-up against the actual 3D architectural and structural X-ray files surfaced **10 material discrepancies or omissions** that must be corrected before freezing drawings E-01 to E-05:

| # | Preliminary Write-up Assumption | Actual Geometry / Structure in 3D & X-Ray Models | Required Electrical Design Correction |
|---|---|---|---|
| **1** | Entrance `X = 0–17, Z = 0–15` assumed open to `+20'0"` across the full area | Only **`X = 0–12, Z = 0–12`** is open to `+20'0"` (`19'7"` soffit). **`X = 0–12, Z = 12–14.625`** is under **S4 gallery (`+8'0"` top / `+7'7"` soffit)**. **`X = 12–17, Z = 0–15`** is under **S3a mezzanine (`+7'5"` top / `+7'0"` soffit)**, bounded at `X = 12` by upstand beam **B4** (no wall below). | Split Entrance lighting into: (a) 20 ft high-bay/pendant or wall-mounted fixtures in `X = 0–12, Z = 0–12`; (b) low-profile ceiling lights under `S4` (`+7'7"` soffit); (c) low-profile ceiling lights under `S3a` (`+7'0"` soffit). Place `EN-F1` (if used) ONLY inside `X = 0–12, Z = 0–12` with structural drop-rod/wall-fan check. |
| **2** | `Y` defined generically as "height above ground/finished floor" | **Porch floor is at `Y = -2'0"`** (`-2.0 ft`), **garden ground is `Y = -2'5½"`** (`-2.45 ft`), and **house plinth FFL is `Y = 0'0"`**. Thus the `+8'0"` porch roof (`+7'7"` soffit) is **`9'7"` above the porch floor**, NOT `7'7"`. | All porch and garden point heights (`Y`) must be stated clearly against **both** the house datum (`Y = 0'0"`) and the local floor (`AFFL_local`) so wall switches, sockets, and fan downrods are mounted at ergonomic heights. |
| **3** | Kitchen ceiling fan `KT-F1` assumed standard ceiling fan | Kitchen (`X = 3.5–12, Z = 15–30`) has a **flat `+7'0"` ceiling soffit** under `S2` (and stair waist on `X = 0–3.5`). A normal downrod ceiling fan drops 15–18" to `5'6"`–`5'9"` AFFL — **a head-strike hazard**. | Replace standard ceiling fan `KT-F1` with a **wall-mounted oscillating fan** (on `E12` or `S30`, avoiding `WK` window) or **recessed/ultra-low-profile ceiling fan** only if clearance >= `6'6"` is verified. |
| **4** | Mezzanine treated as one generic room (`2 lights, 1 fan, 3 sockets`) | There are **two distinct mezzanines at `+7'5"`** (both with `+19'7"` upper ceiling = `12'2"` clear height): **S2 Kitchen Loft (`8.5 × 15 ft`, `X = 3.5–12, Z = 15–30`)** with upstand **T1** along stair & **two 4'6" shelf openings (`Z = 16–20.5`, `Z = 21.5–26`, `Y = 7'5"–10'0"`)** on `E12`; and **S3 Loft (`13 × 15 ft`, `X = 12–25, Z = 0–15`)** open above `E17`/`S8` walls, bounded by **B4** upstand. | Provide **separate circuits/controls and point schedules for S2 Loft and S3 Loft**. Keep all `E12` switches, sockets, and vertical chases **clear of the two shelf openings** (`Z = 16–20.5` and `Z = 21.5–26`)! |
| **5** | Internal kitchen stair (`+0` to `+8'0"`) vs External roof stair (`+7'5"` to `+11'0"`) merged into one generic "Staircase" row | **Two separate stairs exist**: (a) **Internal kitchen stair** (`X = 0–3.5, Z = 15.5–26.04`) rising to the **raised `+8'0"` landing (`X = 0–3.125, Z = 26.04–30`)** and `3'3"` door onto porch roof; (b) **External roof stair** (`X = 7.42–12, Z = 30.75–34.4`) rising from `S2` walkway (`+7'5"`) to `S5L` (`+11'0"`). | Assign dedicated two-way switched lights to the **internal stair + `+8'0"` landing** (indoor) and **IP65 weatherproof lights** to the **external roof stair + `S5L` landing + `+8'0"` porch roof walkway** (controlled from indoor landing + outdoor/roof switch). |
| **6** | **Mushroom shed & garden sump pump** on the 14 ft round water tank omitted | `Balpur House, Garden and Bathroom 3D.html` shows a **7 × 8 ft mushroom shed** (`X = 35.75–42.75, Z = 32.5–40.5`, 7 ft high on east half of tank slab) and a **sump pump** (`X = 32.25–33.75, Z = 31.3–32.5`) beside the filter/storage manholes. | Add dedicated **weatherproof lighting + utility socket/humidifier provision** for the mushroom shed and a **dedicated weatherproof pump isolator/circuit** for the garden tank sump pump. |
| **7** | Bathroom pavilion listed generically as `2 lights, exhaust, 1 socket` | Pavilion (`X = 39.5–49.9, Z = 10.3–24.8`, plinth `+18"` above ground) has **Layout 4** geometry: **Wash Basin vanity, enclosed WC pod, open Court, Bench, and curved wet Shower room**, under a **sal-wood clay-tile hip roof** (no RCC slab) with **optional adobe upper walls**. | Specify **surface/concealed-under-plate wiring** (NO chasing in adobe walls if Option B is built!), **IP44/IP55 moisture-rated fixtures** across Wash Basin + WC pod + Shower/Court + Exhaust, vanity mirror light, and **10 mA / 30 mA RCBO** protection. |
| **8** | Covered path listed as "3–4 weatherproof lights" without coordinates | Path is L-shaped (`X = 28.35–39.25, Z = 9.7–16.6`, canopy at `G+7.1` = `+4.65 ft` relative to house plinth) with **2 canopy lamp positions already modelled** (`X = 30.25 & 35.25, Z = 10.9`) plus the turn south toward the pavilion steps. | Fix 2 lights on the north canopy leg (`X = 30.25 & 35.25, Z = 10.9`) + 1 light at the south turn/pavilion steps (`X = 38.0, Z = 15.5`). |
| **9** | All slabs/beams treated as one monolithic structural phase; `B5` porch-side called "16 in band" | `Beam & Slab X-ray.html` splits casting into **Pour 1** (`S1, S2, S3, S4, B1–B5, T1, internal stair`) and **Pour 2** (**Bedroom roof `S5`, `B6`, `S5L`, outside stair**), plus later **`+20'0"` roof with 4 ft U-overhang**. `B5` porch-side is **9" wide × 16" deep** (`+6'8"` to `+8'0"`); `S4` & `PX/SX/S5L` are **top-steel cantilevers**. | Define **Pour 1 stub/sleeve conduits** up through `S3`/`S15`/`E12`/`E25` masonry so Pour 2 (`S5` + AC) and `+20'0"` roof conduits connect without drilling `B5`, `B6`, `B3`, `B4`, `T1`, or `C1`. Keep slab conduits out of `3 × 3 ft` corner top meshes (`SUG-C`, `SUG-C2`) and `S4` cantilever top steel. |
| **10** | Circuit IDs (`L1/L2`, `S1–S7`) in Section 3 clash with Circuit numbers (`1–20`) in Section 5; 36M DB too small for individual RCBOs | Section 3B & 3C reuse `L2` for both Kitchen and Bedroom; Section 5 uses `1–20` without ELDB module breakdown. Plus, **meter on external boundary wall** changes incomer cable, isolator, and SPD/earthing topology. | Establish one unified circuit numbering (**`C01`–`C22`**), separate **MDB** (normal loads) + **ELDB** (inverter-backed loads) with exact DIN-rail module sizing, and add a **Boundary Wall Meter & Isolator Enclosure** with armoured sub-main to indoor MDB. |

---

## 2. Coordinate & Datum Convention (Model-Matched)

All coordinates below match `House 3D Preview` and `Balpur House, Garden and Bathroom 3D` directly in **feet**:
- **`X` (West → East):**
  - `-16.0` = Porch outer pillar centerline (`P3, P2, P1`)
  - `0.0` = Inner face of west wall (`E0`; wall masonry `-0.75` to `0.0`)
  - `12.0` = Kitchen–Bedroom / `B4` line (`E12`; wall `12.0` to `12.75`)
  - `17.0` = Entrance–Store/Passage partition (`E17`; wall `17.0` to `17.75`)
  - `25.0` = Inner face of east wall (`E25`; wall `25.0` to `25.75`)
  - `25.75` to `55.75` = Garden plot (`30 × 29 ft`, `PX(X) = 25.75 + X`)
- **`Z` (North → South):**
  - `0.0` = Inner face of north wall (`S0`; wall `-0.75` to `0.0`)
  - `8.0` = Store–Passage partition (`S8`; wall `8.0` to `8.75`)
  - `15.0` = Mid-house line (`S15`; `P2` pillar; `B2` middle beam; `B3` upstand; `C1` column)
  - `30.0` = Inner face of south back wall (`S30`; wall `30.0` to `30.75`)
  - `30.75` to `34.4` = Rear 4 ft cantilever walkway (`PX, SX, S5L`) & outside stair
- **`Y` (Vertical Elevation relative to House Plinth FFL = `0'0"`):**
  - `-2.45` (`-2'5½"`) = Outside garden / site ground level
  - `-2.00` (`-2'0"`) = Porch finished floor level (porch slab `-2.45` to `-2.0`)
  - `-0.95` (`-0'11½"`) = Bathroom pavilion plinth FFL (`G + 18"`)
  - `+0.00` (`0'0"`) = House ground-floor plinth FFL (Entrance, Kitchen, Bedroom, Store, Passage)
  - `+6.67` (`+6'8"`) = Door/window heads & soffit of `B5` bands / `B1` & `B2` porch beams
  - `+7.00` (`+7'0"`) = Soffit of `S2` (Kitchen) and `S3` (Store/Passage) mezzanine slabs
  - `+7.42` (`+7'5"`) = Top of `S2` & `S3` mezzanine slabs (and `S2` rear extension)
  - `+7.58` (`+7'7"`) = Soffit of `S1` porch roof & `S4` gallery
  - `+8.00` (`+8'0"`) = Top of `S1` porch roof, `S4` gallery, internal stair landing, `B3`/`B4`/`T1` upstands
  - `+10.00` (`+10'0"`) = Soffit of `B6` beam around bedroom
  - `+10.58` (`+10'7"`) = Soffit of `S5` bedroom roof
  - `+11.00` (`+11'0"`) = Top of `S5` bedroom roof & `S5L` outside landing
  - `+19.58` (`+19'7"`) = Soffit of `+20'0"` upper roof & 4 ft U-shaped overhang
  - `+20.00` (`+20'0"`) = Top of upper roof

*(In room schedules below, `Y` is given in the house datum `0'0"`, with `[AFFL]` in parentheses wherever local floor differs from `0'0"`.)*

---

## 3. Confirmed Supply, Metering & Load Basis

### A. Confirmed Equipment & Metering Decisions
1. **Borewell Pump (`X = -14.0, Z = 1.5`):** **1.5 HP (1.12 kW shaft / ~1.4 kW input)** single-phase 230V submersible/jet pump (~7.5–8.5 A running, ~25–32 A starting). Dedicated **1.5 HP DOL starter + dry-run/overload relay panel** sheltered on porch wall near `P3` (`X = -0.75` or weatherproof post-mounted IP65 box near `X = -13.5, Z = 0.5`), fed by dedicated **4 mm² Cu** circuit (from indoor MDB; keeps locked-rotor voltage drop < 2%) + **20 A Type-C RCBO (30 mA)**.
2. **Bedroom AC (`X = 12.75–25.0, Z = 15.75–30.0`):** **1.5 ton** inverter split AC (~1.6 kW max input, ~7.5 A running). Dedicated **4 mm² FRLSH Cu** (rated for 45 °C Chhattisgarh summer derating) + **20 A Type-C DP RCBO (30 mA)** + **25 A DP isolator + modular AC socket** inside bedroom, plus weatherproof outdoor unit whip routed below `B6` (`Y <= +9'6"`).
3. **Passage Pump (`X = 23.4–24.6, Z = 12.0–13.0`):** **Not decided / unknown**. Provide a **provisioned dedicated 16 A circuit (`C16`)** terminating in a **blanked IP55 20 A DP switch/junction box** at `X = 24.8, Z = 12.5, Y = +4.5 ft` (`25 mm` conduit from MDB, **not** connected to ELDB).
4. **Electricity Meter Position:** **On the external boundary wall** (confirm exact pillar/gate end along north boundary wall `Z = 9.0` or road-facing boundary before trenching).
   - **Boundary Wall Meter & Main Isolator Enclosure (IP65):** Houses CSPDCL single-phase energy meter + **63 A DP MCB/Isolator (with lockable enclosure) + Type 1+2 / Type 2 SPD** (or Type 2 at MDB if < 10 m, **recommended Type 2 SPD at both boundary box and MDB** if run > 10 m) + dedicated earth electrode.
   - **Underground Sub-Main Feeder:** **2-Core × 16 mm² Cu XLPE Armoured cable** in **40 mm heavy-duty HDPE/DWC duct** (`>= 600 mm` deep, sand-cushioned + warning tape) from boundary wall meter box to indoor MDB on the **Store Room North Wall (`X = 20.5, Z = 0.0, Y = +5.0`)**. Keep ≥ 300 mm clear of water pipes/septic lines.

### B. Revised Single-Phase Connected Load & Demand Summary

| Load Category | Rating / Planning Basis | Connected Load (kW) | Assumed Coincident Peak (kW) | On Inverter (ELDB)? |
|---|---|---|---|---|
| All LED lighting (indoor + porch + garden + pavilion) | ~45–50 points × 8–15 W | 0.55 | 0.35 | Yes (Indoor + Porch) |
| Ceiling / wall fans (6–7 units) | 7 × 55 W (BLDC/star-rated) | 0.40 | 0.30 | Yes |
| General 6A/16A sockets (house + lofts + shed) | Diversity allowance | 1.00 | 0.50 | Selected (Wi-Fi, CCTV, bedside) |
| Refrigerator (`KT-R1`) | 250–350 L inverter fridge | 0.25 | 0.25 | Optional (exclude by default on 3 kVA) |
| Chimney / exhausts (`KT-CH1`, `BP-EX1`) | 200 W + 45 W | 0.25 | 0.20 | No |
| Microwave (`KT-MW1`) | 20–28 L solo/convection | 1.40 | 1.40 | No |
| Induction cooktop (`KT-IN1`) | Single/dual zone | 2.10 | 2.10 | No |
| Bedroom 1.5T Inverter Split AC (`BR-AC1`) | Confirmed 1.5 ton | 1.65 | 1.65 | No |
| Borewell submersible/jet pump (`PW-BW1`) | Confirmed **1.5 HP** | 1.12 (input ~1.4) | 1.40 | No |
| Garden tank sump pump (`GD-P1`) | Assumed 0.5 HP | 0.37 (input ~0.5) | 0.00 (non-coincident) | No |
| Passage tank pump (`PS-P1` provision) | Provisioned 0.5 HP max | 0.50 | 0.00 (provision only) | No |
| **Total Connected / Coincident Peak** | | **~9.6 kW** | **~5.9–7.9 kW** | *(Inverter max 3 kVA / ~2.4 kW)* |

> [!IMPORTANT]
> **CSPDCL Single-Phase Sanction Check:** Total connected load is **~9.6 kW** and realistic evening peak (AC + Induction + 1.5 HP Borewell + Lights/Fans) can reach **~6.4–7.4 kW (~28–34 A @ 230 V)**. Verify CSPDCL's Chhattisgarh single-phase sanctioned-load ceiling (commonly **up to 5 kW**; some divisions allow up to 7.5 kW, above which CSPDCL requires a 3-phase connection). If sanctioned at 5 kW single-phase, avoid running Induction + Microwave + Borewell simultaneously while AC is on, and size the **boundary-to-MDB armoured sub-main for 63 A (16 mm² Cu)** so it remains future-proof.

---

## 4. Zone-by-Zone Electrical Point Schedule with Exact Model Coordinates `(X, Z, Y)`

> **Wall Thickness & Clearance Note:** All ground brick walls are **9" (0.75 ft)** thick. Switchboards (`SW`) are placed **>= 0.75–1.0 ft clear of door jambs** (on the latch side, never behind door swings) and **clear of columns (`C1`) and shelf openings (`E12`)**.

### Zone A — Entrance Hall (`X = 0–17, Z = 0–15`) & Main Distribution
*Geometry check:* `X = 0–12, Z = 0–12` is open to `+20'0"` (`19'7"` soffit); `X = 0–12, Z = 12–14.625` is under `S4` gallery (`+7'7"` soffit); `X = 12–17, Z = 0–15` is under `S3a` slab (`+7'0"` soffit). Main door `D1` is at `X = 0, Z = 10.0–13.5` (north/left jamb `Z = 10.0`, south/right jamb `Z = 13.5`).

| Point ID | Equipment | Qty | Circuit | Model Coords `(X, Z, Y)` in ft | Mounting / Structural Note |
|---|---|---|---|---|---|
| **EN-SW1** | Main entrance switchboard (12M) | 1 | `C01, C07` | `X = 0.0, Z = 8.8, Y = +4.5` (West wall `E0`, north of `D1`) | Latch side of `D1` (`Z=10.0`). Includes 2-way link to `S4` gallery & porch control. |
| **EN-L1, L2** | High-bay / wall-wash LEDs (20 ft open zone) | 2 | `C01` (ELDB) | `(4.0, 4.0, +19.58)` & `(9.0, 4.0, +19.58)` | Mounted on `+20'0"` roof soffit (`19'7"`). Use narrow/medium beam (`12–15 W`) LEDs for 19.5 ft throw, OR wall-mounted up/down sconces on `S0` (`Y = +11'0"`) for easy bulb replacement! |
| **EN-L3, L4** | Under-`S3a` ceiling downlights | 2 | `C01` (ELDB) | `(14.5, 4.5, +7.0)` & `(14.5, 11.0, +7.0)` | Recessed/surface LEDs in `S3a` soffit (`+7'0"`), **>= 1.5 ft east of `B4`** (`X=12`). |
| **EN-L5** | Under-`S4` gallery soffit light | 1 | `C01` (ELDB) | `(6.0, 13.3, +7.58)` | Flush LED under `S4` (`+7'7"` soffit), placed cleanly before `S4` pour (avoid top steel!). |
| **EN-D1, D2** | Decorative / accent wall lights | 2 | `C01` (or spare `C01b`) | `(6.0, 0.0, +10.5)` & `(12.0, 14.6, +5.5)` on `S0` / `C1`-adjacent wall | Avoid chasing `C1` column (`X=11.6–12.4, Z=14.6–15.4`) — mount `EN-D2` on `E12`/`S15` masonry or omit from `C1`. |
| **EN-F1** | Ceiling fan (optional / high-ceiling provision) | 1 | `C01` (ELDB) | `(6.0, 6.0, +19.58)` | **20 ft ceiling!** Requires an extra-long **7–8 ft structural GI drop rod** anchored to `+20'0"` slab fan hook (or omit and use wall fans at `Y = +8'6"` on `S0`). |
| **EN-S1** | 6A/16A general socket + Wi-Fi/Router shelf socket | 2 | `C07` (ELDB) | `(1.5, 0.0, +1.5)` & `(5.5, 0.0, +7.0)` | Router/ONT socket near `S0` corner (`+7.0` high shelf) with Cat6 link to `MDB`/`ELDB` in Store Room. |
| **EN-CCTV1** | Indoor entrance CCTV + PoE/12V | 1 | `C07` (ELDB) | `(11.0, 0.5, +9.0)` (NE corner of entrance void) | Covers `D1`, `S3a`, and passage door; Cat6 to NVR near router/MDB. |

---

### Zone B — Kitchen (`X = 0–12, Z = 15–30`) & Internal Stair (`X = 0–3.5, Z = 15.5–26.04`)
*Geometry check:* Flat **`+7'0"` ceiling soffit** under `S2` (`X = 3.5–12`). Kitchen window `WK` on south wall `Z = 30`, `X = 2.75–8.75` (**`6'0"` wide × `52"` high**, unplastered sill `2'8"`, top touches `S2` slab soffit at **`7'0"`**). Door `D4` to bedroom on `E12` at `Z = 16.25–19.75`.

| Point ID | Equipment | Qty | Circuit | Model Coords `(X, Z, Y)` in ft | Mounting / Structural Note |
|---|---|---|---|---|---|
| **KT-SW1** | Kitchen main switchboard (8M) | 1 | `C02, C09` | `X = 12.0, Z = 20.3, Y = +4.5` (`E12` wall, south of `D4`) | Immediately inside kitchen past `D4` (`Z=19.75`), clear of `D4` jamb and below `S2` shelf openings (`Y=7'5"–10'0"`). |
| **KT-L1, L2, L3** | Low-profile surface LED lights | 3 | `C02` (ELDB) | `(6.5, 19.0, +7.0)`, `(9.5, 24.5, +7.0)`, `(5.5, 26.5, +7.0)` | `+7'0"` soffit of `S2` — flush/surface panel LEDs (`<= 1.5"` depth) to preserve headroom. |
| **KT-CL1** | Under-cabinet / window counter LED strip | 1 | `C02` (ELDB) | `(6.0, 30.0, +5.5)` (or under wall cabinet along `Z=29.5`) | Dedicated switch on `KT-SW1` or `KT-S1` board. |
| **KT-F1** | **Wall-mounted oscillating fan** *(changed from ceiling fan)* | 1 | `C02` (ELDB) | `X = 12.0, Z = 26.5, Y = +5.8` (or `X=9.5, Z=30.0, Y=+5.8`) | **Do NOT hang a ceiling fan from the `+7'0"` soffit** (unsafe head clearance). Wall fan at `+5'10"` clears counter and head height. |
| **KT-S1, S2, S3** | Countertop 6A/16A twin/single sockets (mixer, purifier, kettle) | 3 | `C09` (ELDB-opt / MDB) | `(2.25, 30.0, +3.8)`, `(9.25, 30.0, +3.8)`, `(12.0, 28.0, +5.0)` | **Audit catch:** `WK` occupies `X = 2.75–8.75, Z = 30` from `Y = 2'8"` up to the `7'0"` `S2` soffit. Countertop sockets along `Z = 30` MUST stay in piers `X = 2.0–2.5` or `X = 9.0–9.5` (clear of SE fridge), OR along `E12` (`X = 12.0, Z = 25–29`). Water purifier socket at `Y = +5.0`. |
| **KT-R1** | Refrigerator 16A socket | 1 | `C10` (MDB; opt ELDB) | `X = 12.0, Z = 22.0, Y = +1.5` (or `X = 4.5, Z = 15.375` under `B3`?) | Note `B3` is an upstand (`7'0"`–`8'0"`) with **NO wall below** along `Z = 15` (`X = 0–11.6`)! So fridge must stand against `E12` (`X=12, Z=21–24`) or `E0` (`X=0, Z=15–17`? Stair starts at `Z=15.5`). **`E12` wall around `Z=21.5–23.5`** is the best dry wall spot! |
| **KT-MW1** | Microwave / OTG 16A socket + DP switch | 1 | `C11` (MDB) | `X = 12.0, Z = 24.5, Y = +3.8` | Dedicated 2.5 mm² circuit `C11`. |
| **KT-IN1** | Induction 20A power point + DP isolator | 1 | `C12` (MDB) | `X = 10.5, Z = 30.0, Y = +3.8` (east counter corner) | Dedicated 4 mm² Cu circuit `C12` + 20A DP RCBO/MCB. |
| **KT-CH1** | Chimney / exhaust fan point | 1 | `C13` (MDB) | `X = 10.5, Z = 30.0, Y = +6.3` (or core-cut in `S30` wall above counter) | Keep clear of `B5` band (`Y = +6'8"` to `+7'5"`). |
| **IS-L1, L2** | **Internal kitchen stair** & **`+8'0"` landing** lights | 2 | `C06` (ELDB) | `(1.8, 20.5, +12.0)` (wall `E0` at `+10–12'`) & `(1.6, 28.0, +19.58)` (over landing) | 2-way switched between `KT-SW1` (bottom) and `MZ-SW1` / landing switch at `(0.0, 26.2, +11.5)` (`+3'6"` above `+8'0"` landing). |

---

### Zone C — Bedroom (`X = 12–25, Z = 15–30`)
*Geometry check:* `12.25 × 14.25 ft` clear inside walls. Ceiling is `S5` soffit at **`+10'7"`** (`10.58 ft`). Bedroom window `WB` on east wall `X = 25`, `Z = 22.42–28.42` (**`6'0"` wide × `55"` high**, `19"` from south wall, `45"` from top ceiling soffit → unplastered sill `2'3"`, head `6'10"`). Door `D4` on `E12` at `Z = 16.25–19.75`. **Pour 2** slab (`S5` + `B6` at `+10'0"`–`+11'0"`).

| Point ID | Equipment | Qty | Circuit | Model Coords `(X, Z, Y)` in ft | Mounting / Structural Note |
|---|---|---|---|---|---|
| **BR-SW1** | Bedroom main switchboard (8M) | 1 | `C03, C08` | `X = 12.88, Z = 20.9, Y = +4.5` (`E12` wall, south of `D4`) | Latch side of `D4` (`Z=19.75`), staggered ≥ 6" south of `KT-SW1` on open west wall. Controls 4-corner `#` crisscross ceiling profile lights (North & South pairs), central fan `BR-F1` & window seat nook light. |
| **BR-PL1, PL2** | 4-Corner `#` Crisscross Recessed LED Profile Lights (NW+NE & SW+SE pairs) | 4 corners | `C03` (ELDB) | `X = 13.35–22.40, Z = 16.35–29.40, Y = +10.58` (clear of east wardrobe `X=23–25`) | Shallow 12 mm plaster/cover grooves (stepped 4-bar `#` crisscross per corner); 24V driver tucked cleanly in north wardrobe loft. Cast **Pour 2** slab conduits in S5 middle core clear of `3 × 3 ft` `SUG-C2` corner meshes. |
| **BR-F1** | Central Matte-Black Ceiling Fan | 1 | `C03` (ELDB) | `(17.875, 22.875, +10.58)` | Centered symmetrically between all 4 corner `#` crisscross profile motifs on 14" downrod (~9'4" blade height, zero strobing). |
| **BR-S1, S2** | Bedside switchboards (2-way light/fan + 2×6A sockets each) | 2 | `C03, C08` (ELDB) | `(13.7, 29.88, +2.5)` & `(21.05, 29.88, +2.5)` | Flanking shifted Queen bed (`X=14.5–20.5`), cleanly clear of SE corner open showcase/library (`X=21.65–25.0`). |
| **BR-S3, S4** | Window Seat Nook & West Utility Sockets | 2 | `C08` (ELDB) | `(24.9, 24.6, +2.1)` & `(12.8, 26.5, +1.5)` | Reading/laptop socket recessed in `6'0"` east window sitting nook (`WB Z=22.42–28.42`) + utility outlet on open west wall `E12`. |
| **BR-AC1** | **1.5 ton Split AC** isolator + indoor socket + outdoor whip | 1 | `C14` (MDB) | Indoor: `(17.8, 29.9, +8.8)` (`S30` south wall, isolator at `X=21.05, Y=+4.5`); Outdoor condenser on `S30` exterior | Sleeve through `S30` brick wall at **`Y = +8'9"`** — strictly below `B6` soffit (`+10'0"`) and east of `S5L` landing (`X=12–16`), leaving full east wall free for wardrobe & window seat. **Never drill `B6`!** |
| **BR-TV1, BR-D1** | TV power (2×6A) + Cat6 Ethernet/Data | 1+1 | `C08` + Data | `(17.5, 15.88, +3.8)` (`S15` north wall, centered on shifted bed) | Conduit drops down `S15` wall; Cat6 routed in separate `20 mm` data conduit to router near MDB. |

---

### Zone D — Store (`X = 17–25, Z = 0–8`) & Passage (`X = 17–25, Z = 8–15`)
*Geometry check:* Flat **`+7'0"` ceiling soffit** under `S3b` (`8×8 ft`) and `S3c` (`8×7 ft`). Partition `E17` & `S8` walls carry `B5` (`9"×9"` at `+6'8"`–`+7'5"`). Passage manhole `(21–23, 11–13)`; pump pad `(23.4–24.6, 12–13)`.

| Point ID | Equipment | Qty | Circuit | Model Coords `(X, Z, Y)` in ft | Mounting / Structural Note |
|---|---|---|---|---|---|
| **MDB / ELDB** | **Main DB (36M) + Essential Load DB (12W) + 3 kVA Inverter** | 1 set | Incoming | `X = 20.5 & 22.6, Z = 0.0, Y = +5.0 / +4.5` (Store North wall `S0`) | **Relocated to Store Room!** Uninterrupted `6.5 ft` solid masonry wall (`X=18.0–24.5`), well clear of `D2` (`Z=1–4`), `D3` (`X=19–22`), and `WS` (`E25`). **Rules:** Keep 3 ft clear access (no storage in front), use **sealed LiFePO4 battery** or add louver/exhaust above `WS` under `+7'0"` soffit, and leave pre-cast `S3b` vertical sleeves inside `S0` for `+20'` solar conduit. |
| **ST-SW1** | Store switchboard (4M) | 1 | `C04, C07` | `X = 17.75, Z = 4.6, Y = +4.5` (`E17` wall, south of `D2` door `Z=1–4`) | Latch side inside store. |
| **ST-L1** | Store ceiling light | 1 | `C04` (ELDB) | `(21.0, 4.0, +7.0)` | Flush LED on `S3b` soffit (`+7'0"`). |
| **ST-S1** | Store utility socket (6A/16A) | 1 | `C07` (MDB) | `X = 17.75, Z = 4.6, Y = +4.5` (on `ST-SW1`) or `(24.9, 2.0, +3.5)` | Useful for deep freezer / tools / inverter storage area. |
| **PS-SW1 / SW2** | Passage 2-way switchboards | 2 | `C04, C07` | `PS-SW1`: `(17.75, 13.0, +4.5)` (near entrance door); `PS-SW2`: `(24.9, 13.0, +4.5)` (near `DP` garden door) | 2-way control for `PS-L1, L2` + outdoor covered-path override switch at `PS-SW2`. |
| **PS-L1, L2** | Passage ceiling lights | 2 | `C04` (ELDB) | `(20.5, 10.5, +7.0)` & `(23.0, 12.5, +7.0)` | Flush LEDs on `S3c` soffit (`+7'0"`); `S3c` 10 mm main steel runs **N–S**, run conduit parallel (`Z`-axis) from `S8` or `S15`. |
| **PS-S1** | Passage 6A/16A utility socket | 1 | `C07` (MDB) | `(19.0, 14.9, +1.5)` (`S15` wall, clear of manhole) | Keep clear of wet floor near manhole (`21–23, 11–13`). |
| **PS-P1** | **Passage pump supply provision** (blanked IP55 box) | 1 | `C16` (MDB) | `(24.9, 12.5, +4.5)` (`E25` wall beside `DP` and pump pad `23.4–24.6, 12–13`) | Dedicated 2.5 mm² + `25 mm` conduit from MDB; **provisioned only** (rating undecided). |
| **PS-CCTV1** | Passage / east garden-door CCTV | 1 | `C07` (ELDB) | `(25.75, 13.5, +6.6)` (outside `DP` under path canopy) | Monitors garden entrance & covered path. |

---

### Zone E — Main Porch (`X = -16..0, Z = 0..30`) & Upper Levels (`S2`, `S3`, `S4`, Roofs)

#### E1. Main Porch (`X = -16.0 to -0.75, Z = 0 to 30`, Floor `Y = -2.0 ft`, Soffit `Y = +7.58 ft` = `9'7"` AFFL_porch)
*Structurally split at `Z = 15` (`B2` middle beam) into North Bay `S1a` (`Z = 0–15`) and South Bay `S1b` (`Z = 15–30`). Pillars: `P3 (-16, 0)`, `P2 (-16, 15)`, `P1 (-16, 30)`.*

| Point ID | Equipment | Qty | Circuit | Model Coords `(X, Z, Y)` in ft *(Y_porch = +2.0 + Y)* | Mounting / Structural Note |
|---|---|---|---|---|---|
| **PC-SW1** | Porch control board (8M–12M, weather-resistant) | 1 | `C05, C18` | `X = -0.75, Z = 9.2, Y = +2.5` (`+4'6"` above porch floor) | Beside `D1` (`Z=10–13.5`) on outer face of `E0` wall; 3 independent lighting groups (bay lights, pillar lights, security/outdoor). |
| **PC-L1–L4** | North bay `S1a` ceiling lights (symmetrical 2×2) | 4 | `C05` (ELDB) | `(-12.0, 4.0, +7.58)`, `(-4.5, 4.0, +7.58)`, `(-12.0, 11.0, +7.58)`, `(-4.5, 11.0, +7.58)` | Cast into `S1a` slab neutral axis (Pour 1); keep clear of `3×3 ft` outer corner mesh `SUG-C` at `P3`! |
| **PC-L5–L8** | South bay `S1b` ceiling lights (symmetrical 2×2) | 4 | `C05` (ELDB) | `(-12.0, 19.0, +7.58)`, `(-4.5, 19.0, +7.58)`, `(-12.0, 26.0, +7.58)`, `(-4.5, 26.0, +7.58)` | Cast into `S1b` slab neutral axis (Pour 1); keep clear of `SUG-C` at `P1`! Do **NOT** pass conduit through `B2` at `Z=15` — bring separate home-runs or loop through slab above/beside `B5`! |
| **PC-F1, F2** | Porch ceiling fans (1 per bay) | 2 | `C05` (ELDB) | `(-8.25, 7.5, +7.58)` & `(-8.25, 22.5, +7.58)` | `9'7"` clear to porch floor → standard 12"–18" downrod gives ~8'0"–8'6" blade height. |
| **PC-W1, W2, W3** | Pillar / wall lights (`P3, P2, P1`) | 3 | `C05` (MDB/ELDB) | `(-15.6, 0.0, +4.5)`, `(-15.6, 15.0, +4.5)`, `(-15.6, 30.0, +4.5)` (`+6'6"` above porch floor) | **Do NOT chase RCC pillars!** Drop PVC conduit down inner brick/plaster casing OR run horizontally in `S1` soffit and clip down pillar face. IP54/IP65 fixtures. |
| **PC-S1, S2** | Weatherproof 16A sockets (IP55/IP66) | 2 | `C18` (MDB) | `(-0.75, 4.0, +1.5)` & `(-0.75, 24.0, +1.5)` (`+3'6"` above porch floor) | On outer face of `E0` wall (`S1a` & `S1b` bays) for pressure washer / car / outdoor tools. |
| **PC-CCTV1** | Porch front CCTV point | 1 | `C07` (ELDB) | `(-15.6, 0.4, +6.6)` (near `P3`, `+8'6"` above porch floor) | Covers borewell, approach path, and `P3–P1` frontage. |

#### E2. Mezzanine S3 (`X = 12–25, Z = 0–15`, Floor `+7'5"`, Ceiling `+19'7"`), Mezzanine S2 (`X = 3.5–12, Z = 15–30`, Floor `+7'5"`), Gallery S4 (`+8'0"`), & Roofs

| Sub-zone & Point ID | Equipment | Qty | Circuit | Model Coords `(X, Z, Y)` in ft *(with local AFFL)* | Mounting / Structural Note |
|---|---|---|---|---|---|
| **S3 Loft: MZ3-SW1** | Independent S3 loft switchboard (8M) | 1 | `C06, C08` | `(25.0, 7.5, +12.0)` (`+4'7"` above `+7'5"` floor) | On `E25` wall (`0..20 ft` masonry). Independent from ground-floor switchboards! |
| **S3 Loft: MZ3-L1, L2** | Ceiling lights (`13 × 15 ft` loft) | 2 | `C06` (ELDB) | `(16.0, 7.5, +19.58)` & `(21.5, 7.5, +19.58)` | Cast in `+20'0"` roof slab (or wall sconces at `Y=+14'6"` on `S0`/`E25` to avoid 12'2" ladder access). |
| **S3 Loft: MZ3-F1** | Ceiling fan (`S3` loft) | 1 | `C06` (ELDB) | `(18.5, 7.5, +19.58)` | Use 36"–48" downrod from `+19'7"` ceiling to ~`+16'0"` (`+8'7"` AFFL_loft). |
| **S3 Loft: MZ3-S1–S3** | 6A/16A sockets + TV/Data (`MZ3-D1`) | 3 + 1 | `C08` + Data | `(25.0, 2.5, +9.0)`, `(25.0, 12.5, +9.0)`, `(18.5, 15.0, +11.0)` (`S15` above `S5`? Note `S5` ends at `Y=+11'0"`, so `S15` wall above `+11'0"` is ideal for TV/desk!) | `S15` wall rises from `+11'0"` to `+20'0"`. Mount TV/desk sockets at `Y = +11'5"` (`4'0"` AFFL_loft) or on `E25`. |
| **S2 Loft: MZ2-SW1** | Independent S2 loft switchboard (6M) | 1 | `C06, C08` | `(3.9, 26.0, +12.0)` or `(12.0, 27.5, +12.0)` (south of `E12` shelf openings!) | **Critical:** `E12` has shelf openings at `Z=16–20.5` & `21.5–26` (`Y=7'5"–10'0"`). Keep `MZ2-SW1` & sockets at **`Z = 27.0–29.5`** or on `S30` south wall! |
| **S2 Loft: MZ2-L1, L2** | S2 loft ceiling/wall lights | 2 | `C06` (ELDB) | `(7.8, 19.5, +19.58)` & `(7.8, 26.0, +19.58)` | Cast in `+20'0"` roof slab. |
| **S2 Loft: MZ2-S1, S2** | S2 loft utility sockets | 2 | `C08` (MDB/ELDB) | `(12.0, 28.0, +9.0)` & `(7.8, 30.0, +9.0)` (`S30` wall) | Keep clear of `T1` upstand (`X=3.125–3.875`). |
| **S4 Gallery: S4-L1, L2** | Decorative wall sconces / downlights | 2 | `C06` (ELDB) | `(4.0, 14.6, +12.5)` or `+20'0"` soffit drop `(4.0, 13.3, +19.58)` & `(9.0, 13.3, +19.58)` | Note `S4` (`X=0–12, Z=12–14.625`) has NO wall above it (`+8'0"` open gallery with railing)! Lights must be **wall sconces on `E0` (`X=0`) / `E12` (`X=12`)** or **pendants from `+20'0"` soffit**! |
| **S4 Gallery: S4-S1** | Weather-protected/general socket | 1 | `C08` (MDB) | `(0.0, 13.5, +9.5)` (`E0` wall above `S4`, `+1'6"` AFFL) | Do NOT chase `B3` upstand (`Y=7'0"–8'0"`). |
| **External Roof & Stairs: RF-L1–L4** | Porch-roof walkway, rear `S2` walkway, outside roof stair, & `S5L` landing lights | 4 | `C18` (MDB) | `(-2.5, 28.0, +19.58)` (over porch door), `(5.5, 32.5, +19.58)` (rear `S2` overhang), `(10.5, 32.5, +19.58)` (outside stair), `(14.5, 32.5, +19.58)` (over `S5L` landing) | **Zero floor conduits in `PX`, `SX`, `S5L` cantilevers!** Mount IP65 bulkhead/flood lights under the **`+20'0"` 4 ft U-overhang (`+19'7"` soffit)** — sheltered from rain and zero structural interference! |
| **Roof Maint: RF-S1** | Weatherproof IP66 roof maintenance socket | 1 | `C18` (MDB) | `(12.75, 30.0, +12.5)` (`E12` east face at `+11'0"` bedroom roof, `+1'6"` AFFL_roof) | Protected under the 4 ft `+20'0"` `E12` overhang! |

---

### Zone F — Garden, Borewell, Round Tank & Mushroom Shed, and Bathroom Pavilion

| Sub-zone & Point ID | Equipment | Qty | Circuit | Model Coords `(X, Z)` in ft *(Y relative to local ground/plinth)* | Mounting / Structural Note |
|---|---|---|---|---|---|
| **Borewell: PW-BW1** | **1.5 HP Borewell motor** DOL starter + IP65 isolator | 1 | `C15` (MDB) | Borewell `(-14.0, 1.5)`; Starter on `E0` wall `(-0.75, 1.5, +2.5)` OR sheltered post at `(-13.5, 0.5, +2.0)` | Dedicated **4 mm² Cu** circuit + **20 A Type-C RCBO (30 mA)** + dedicated green earth wire to borewell starter/casing. Cable routed in `32 mm` heavy-duty PVC/HDPE underground from `E0` to `(-13.1, 1.5)` pad. |
| **Covered Path: GD-CP1–CP3** | Covered path canopy lights (IP65) | 3 | `C17` (MDB) | `(30.25, 10.9, +4.4)`, `(35.25, 10.9, +4.4)`, `(38.0, 15.5, +4.4)` (`G+6.8` under canopy) | Matches exact lamp locations in `Balpur House, Garden and Bathroom 3D.html` + pavilion step turn. Switched from `PS-SW2` (passage) & pavilion entrance. |
| **Tank & Sump: GD-P1** | Garden water-tank sump pump isolator (IP66) | 1 | `C19` (MDB) | Sump pump `(33.0, 31.9)` (`PX(7.25), PZ(16.9)`) | Dedicated **2.5 mm² Cu** + **16 A Type-C RCBO**; underground `25 mm` HDPE/armoured run along house east edge (`X=26.5`) clear of beds/soak pit. |
| **Mushroom Shed: GD-MS1–MS3** | **Mushroom shed** (7×8 ft on tank slab): 2 IP65 tube/batten lights + 1 IP55 twin socket (mist/fan) | 3 | `C19` (MDB) | Shed `(35.75–42.75, 32.5–40.5)` (`PX(10–17), PZ(17.5–25.5)`) | **Added from 3D model!** High-humidity environment → IP65 vapour-tight LEDs + IP55 socket with 30 mA RCBO protection. |
| **Garden Lighting: GD-L1–L4** | Bollards / perimeter garden lights | 4 | `C17` (MDB) | Along east fence `(55.0, 20.0)`, `(55.0, 35.0)`, trellis `(32.75, 16.0)`, south bed `(45.0, 42.0)` | Use **2C+E 2.5 mm² armoured/HDPE-conduited cable** at `>= 450 mm` depth along paths/edges, clear of raised beds and soak pit (`X=51–54.5, Z=10.25–13.75`). |
| **Bathroom Pavilion: BP-L1–L4, EX1, S1** | **Layout 4 Pavilion** (`X = 39.5–49.9, Z = 10.3–24.8`, plinth `G+18"`):<br>• `BP-SW1` (outside entrance `Z=15.5`, IP55)<br>• `BP-L1` Wash Basin vanity/mirror light<br>• `BP-L2` WC pod ceiling/wall light + `BP-EX1` exhaust<br>• `BP-L3` Open Court / Bench light<br>• `BP-L4` Curved Shower room IP65 bulkhead<br>• `BP-S1` IP44 shaver/utility socket at Wash Basin | 6 | `C17` (MDB, **30 mA / 10 mA RCBO**) | Pavilion local frame (`X = 39.5–49.9, Z = 10.3–24.8`) | **No geyser.** Roof is **sal-wood & clay tiles** (not RCC) → route in surface UV-PVC conduit along sal wall plates (`+10'1"` above ground) with vertical drops in **lime plaster** only (**do NOT deep-chase adobe walls** if Option B is built!). Keep `BP-S1` >= 600 mm clear of shower wet zone. |
| **Boundary / Gate: GD-GT1** | Future motorized gate + pillar lights + outdoor CCTV | 1 set | `C20` (MDB) | At boundary wall meter/gate zone | Sub-fed cleanly from **Boundary Wall Enclosure** (or dedicated `C20` circuit) with IP65 junction box & empty `25 mm` conduit for gate motor + Cat6. |

---

## 5. Revised Distribution Architecture (Boundary Wall + MDB + ELDB)

Because the **CSPDCL meter is on the external boundary wall**, the distribution splits into three coordinated boards:

```text
[CSPDCL Single-Phase 230V Service Drop]
   │
   ▼
[1. BOUNDARY WALL METER & ISOLATOR ENCLOSURE (IP65)]
   ├─ CSPDCL Energy Meter
   ├─ 63A DP Main Isolator / MCB (Incomer) + Type 2 SPD (275V, In 20kA)
   ├─ Local Earth Electrode (Met/Earthing Pit)
   └─ Tap (optional protected sub-circuit): Future Gate Motor / Gate Lights (C20)
   │
   │  2C × 16 mm² Cu XLPE Armoured (in 40 mm HDPE/DWC trench duct)
   ▼
[2. INDOOR MAIN DISTRIBUTION BOARD — MDB] (Store Room North Wall S0: X=20.5, Z=0.0, Y=+5.0)
   ├─ 63A DP Main Isolator + Type 2 SPD (275V) + Neutral/Earth Bars
   ├─ Non-Backed Circuits (Individual 30mA RCBOs or 2× 63A 30mA RCCB groups + MCBs):
   │   ├─ C09: Kitchen Countertop 6A/16A (2.5 mm², 16A)
   │   ├─ C10: Refrigerator Dedicated (2.5 mm², 16A) [Transferable to ELDB if desired]
   │   ├─ C11: Microwave Dedicated (2.5 mm², 16A)
   │   ├─ C12: Induction Cooktop Dedicated (4.0 mm², 20A)
   │   ├─ C13: Kitchen Chimney/Exhaust (2.5 mm², 10A/16A)
   │   ├─ C14: Bedroom 1.5T AC Dedicated (4.0 mm², 20A Type-C RCBO)
   │   ├─ C15: Borewell 1.5 HP Motor Dedicated (4.0 mm², 20A Type-C RCBO)
   │   ├─ C16: Passage Pump Provision (2.5 mm², 16A Type-C — spare/blanked)
   │   ├─ C17: Covered Path, Garden Lights & Bathroom Pavilion (2.5 mm², 16A 30mA RCBO)
   │   ├─ C18: Porch Outdoor Sockets & Roof/Walkway Lights (2.5 mm², 16A 30mA RCBO)
   │   ├─ C19: Garden Sump Pump & Mushroom Shed (2.5 mm², 16A 30mA RCBO)
   │   └─ C20: Future Gate / Spare Outdoor Reserve (2.5 mm², 16A)
   ├─ Solar Reserve: 32A DP MCB/RCBO space (2–3 kW future grid-tie/hybrid AC tie-in)
   └─ Feeder to Inverter: 32A DP MCB/RCBO → [3 kVA Pure Sine Wave Inverter + 3–5 kWh Battery]
                                                  │
                                                  ▼
[3. ESSENTIAL LOAD DISTRIBUTION BOARD — ELDB] (Adjacent to MDB on Store S0: X=22.6, Z=0.0, Y=+4.5)
   ├─ Inverter Changeover / Bypass Switch (40A DP I-0-II Break-Before-Make, zero utility backfeed)
   └─ Backed-Up Essential Circuits (10A/16A SP MCBs / 1P+N RCBOs):
       ├─ C01: Entrance Lights & Fan (1.5 mm², 10A)
       ├─ C02: Kitchen Lights, Counter LED & Wall Fan (1.5 mm², 10A)
       ├─ C03: Bedroom Lights, Bedside & Fan (1.5 mm², 10A)
       ├─ C04: Store & Passage Lights (1.5 mm², 10A)
       ├─ C05: Porch Ceiling Lights, Pillar Lights & Porch Fans (1.5 mm², 10A)
       ├─ C06: Mezzanine S2/S3, S4 Gallery & Internal Stair Lights (1.5 mm², 10A)
       ├─ C07: Essential Utility Sockets — Entrance, Router, CCTV/NVR, Store, Passage (2.5 mm², 16A)
       └─ C08: Bedroom Bedside/TV Sockets & Mezzanine S2/S3 Sockets (2.5 mm², 16A)
```

### Enclosure Sizing Check (Why 36M Single Box Is Not Enough for Individual RCBOs)
- **Option A (Recommended — Split Enclosures):**
  - **MDB:** **12-Way SPN Double-Door DB (or 24–36M Modular DB)** housing 63A DP Isolator (2M) + SPD (2M) + Inverter Feeder (2M) + Solar Reserve (2M) + **12 circuits** (`C09–C20`, using `1P+N` 1-module RCBOs = 12M, or `2M` DP RCBOs = 24M). **36-module MDB** fits Option A with spare ways!
  - **ELDB:** **12-Way SPN / 16–20M DB** housing 40A DP Bypass/Changeover (2M) + 30 mA ELDB RCCB (2M) + **8 essential MCBs** (`C01–C08` = 8M) + 4 spare ways.
- **Boundary Wall Box:** **8-Way IP65 Weatherproof Din-Rail Enclosure** (Energy meter space + 63A DP MCB + SPD + C20).

---

## 6. Structural & Pour-Staging Coordination Rules (Verified from X-Ray Model)

These rules directly govern conduit placement across **Pour 1** and **Pour 2** in [Beam & Slab X-ray.html](file:///D:/Balpur%20house/Beam%20&%20Slab%20X-ray.html):

1. **Pour 1 (Porch `S1`, Mezzanines `S2`/`S3`, Gallery `S4`, Internal Stair, `B1–B5`, `T1`) — Pre-Casting Checklist:**
   - **Never drill, cut, or pass conduits through:** `B1` (porch outer 9×16"), `B2` (3 transverse 9×16" porch beams), `B3`/`B4`/`T1` (9×12" upstands), `B5` (9×16" porch-side band & 9×9" mezzanine bands), or `C1` (`X=12, Z=15` column junction — 4 beams converge here!).
   - **5" Slab Cover Protection (`S1a`, `S1b`, `S2`, `S3a/b/c`):** All slabs are only **5" (127 mm)** thick with **20 mm top & bottom cover**. Use `20 mm` heavy-duty FRLS PVC conduit (max `25 mm` only for straight single feeder lines), placed strictly in the **middle core between bottom and top steel** — never stack conduits on top of each other.
   - **Keep Out of Top-Steel Cantilevers & Corner Meshes:**
     - Do **NOT** lay slab conduits inside the **`3 × 3 ft` outer corner top meshes (`SUG-C`)** at porch corners `P3` and `P1`.
     - Do **NOT** run longitudinal chases across the top tension steel of **`S4` gallery** (`Z=12–14.625`) or **`PX` / `SX` 4 ft rear cantilevers** (`Z=30.6–34.4`). Illuminate the rear walkways from the **`+20'0"` 4 ft U-overhang soffit** instead.
   - **`S3c` Rotated Steel (`17..25, 8..15`):** Main `10 mm` bars run **N–S** (7'0" short span), not E–W. Run `S3c` lighting conduit along the N–S direction cleanly between bars.
   - **Install Vertical Sleeves in Pour 1 Walls/Slabs for Later Pours:**
     - Leave **`32 mm` & `25 mm` vertical PVC sleeves** in `S3b` slab (just inside `S0` north wall at `X = 20.5–22.6` — NEVER chase `B5`!), `E25`, and `S15` masonry chases for: (a) Bedroom `S5` Pour 2 lighting/fan + 1.5T AC (`E25`), (b) `+20'0"` upper roof (`S2`/`S3` loft lights, fans, `+20'0"` overhang lights), and (c) **Future 2–3 kW Solar DC (`32–40 mm` empty conduit)** from `+20'0"` roof straight down `S0` north wall into the Store Room Inverter/ELDB.

2. **Pour 2 (Bedroom Roof `S5`, `B6`, `S5L` Landing, Outside Roof Stair) & `+20'0"` Upper Roof:**
   - **`B6` (`+10'0"` to `+11'0"`, 9×12" around Bedroom):** Do **not** penetrate `B6` for `BR-AC1`! Route the 1.5T AC indoor-to-outdoor refrigerant & power sleeve through `E25` brick masonry at **`Y = +8'9"`** (between the existing `+6'8"–+7'2"` 6" band and `B6` soffit at `+10'0"`).
   - **Bedroom `S5` Corner Mesh (`SUG-C2`):** Keep ceiling conduit drops clear of the 4 outer `3×3 ft` corner meshes of `S5`.
   - **`S5L` (`+11'0"` landing) & Outside Roof Stair (`RA-1`):** Do not bury conduits inside the 4" stair waist (`RA-1`/`RA-S`/`RA-K` crossing zone) or `S5L` cantilever top steel — light them from the `+20'0"` U-overhang soffit!

---

## 7. Ready for Next Step: Drawing Sheets E-01 to E-05

Once you review and approve this audited design basis (and confirm the boundary-wall meter side — e.g., north boundary near `P3`/road vs east garden boundary), we can immediately generate the **5 interactive, print-ready HTML/SVG drawing sheets** matching your existing Balpur house documentation style:
- **E-01:** Ground-Floor Electrical Point Layout (Entrance, Kitchen, Bedroom, Store, Passage, Porch + exact `X, Z, Y` coordinates)
- **E-02:** Upper Levels, Roofs & Garden Layout (`S2`/`S3` mezzanines, `S4` gallery, `+20'0"` overhang, Covered Path, Round Tank/Mushroom Shed, Bathroom Pavilion)
- **E-03:** Slab Conduit & Structural Coordination Plan (Pour 1 vs Pour 2 conduits superimposed over `B1–B6`, `T1`, `C1`, `SUG-C`/`SUG-C2`, & `E12` shelf openings)
- **E-04:** Single-Line Diagram (SLD) & Boundary-Wall / MDB / ELDB Circuit Schedules (`C01–C20` + module layout)
- **E-05:** Earthing, 1.5 HP Borewell Starter, Sump/Passage Pumps, 3 kVA Inverter & Future 2–3 kW Solar Readiness
