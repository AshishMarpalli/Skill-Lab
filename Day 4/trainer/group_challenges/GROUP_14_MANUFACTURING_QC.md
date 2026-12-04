# DAY 4 ENTERPRISE GROUP CHALLENGE 14: HIGH-SPEED SEMICONDUCTOR OPTICAL INSPECTION DEFECT CLASSIFIER

**Target Domain:** Advanced Manufacturing & Hardware QA  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_14_MANUFACTURING_QC.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A semiconductor wafer fabrication plant inspects microchips at 60 wafers per hour. High-resolution optical sensors identify surface cracks, particle contamination, etching bridging, and wire bond defects down to 5 nanometers.

The Cleanroom Quality Control Console streams real-time wafer inspection images, categorizes defects, computes wafer yield percentage, and triggers automated pneumatic sorting diverters for defective units.

Frontend requirements:
1. Interactive wafer map showing die grid and defect locations with microscopic zoom.
2. Defect categorization tally (Bridge, Scratch, Void, Particle).
3. Lot Yield percentage indicator with pass/fail threshold line.
4. Quarantine diverter toggle for defective wafer lots.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for SemiconductorWafer, DieLocation, DefectClassification, and LotYield. |
| **Member 2** | **Core Logic / Engine Architect** | Yield calculation engine, spatial defect clustering algorithm, and interactive wafer map UI in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated Fab equipment REST gateway, diverter pneumatic trigger, and defect audit logging in localStorage. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: die coordinates outside wafer diameter, 100% defect rates, rapid stream rendering performance, and high-contrast cleanroom UI testing. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Wafer and Defect interfaces.
- Build schema validator for high-speed inspection data.
- Generate Golden, Low Yield Defect Surge, and Corrupted Die payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateWaferYield(dies: DieLocation[]): number.
- Build WaferMapGrid and DefectTallyDrawer components.
- Manage wafer selection and zoom state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/fab/divert-lot endpoint.
- Implement alert chime when yield falls below 90%.
- Persist wafer inspection results locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for wafer yield calculation.
- Attack partner with out-of-bounds coordinates and negative dies.
- Verify UI contrast for yellow-tinted semiconductor cleanroom lighting.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "waferId": "WFR-FAB-300MM-8812",
  "lotNumber": "LOT-SILICON-2026-X",
  "totalDies": 1200,
  "goodDies": 1152,
  "defectiveDies": 48,
  "yieldPercent": 96.0,
  "defects": [
    {
      "dieX": 14,
      "dieY": 22,
      "defectType": "PARTICLE_CONTAMINATION",
      "microns": 12.4
    },
    {
      "dieX": 35,
      "dieY": 18,
      "defectType": "ETCH_BRIDGING",
      "microns": 8.1
    }
  ],
  "status": "PASSED_INSPECTION"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "waferId": "WFR-FAB-300MM-9901",
  "alert": "MASSIVE_YIELD_CRASH",
  "totalDies": 1200,
  "defectiveDies": 640,
  "yieldPercent": 46.6,
  "recommendedAction": "HALT_ETCHING_CHAMBER_4_IMMEDIATELY"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "waferId": "<img src=x onerror=alert('CleanroomHacked')>",
  "totalDies": 100,
  "goodDies": 200,
  "defectiveDies": -50,
  "yieldPercent": "NaN"
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Optical Inspection  | ----> | Ingestion & Schema    | ----> | Yield Calculation &    |
| Sensor Image Stream |       | Validator (Member 1)  |       | Spatial Cluster (M2)   |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Interactive Wafer Map | <---- | Cleanroom Diverter     |
| Coordinate Fuzz (M4)|       | & Defect UI (Member 2)|       | REST & Alert (Member 3)|
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define wafer and defect schemas.
- Min 10-25: Write wafer yield calculation and cluster detection logic.
- Min 25-45: Construct interactive wafer die map, defect tally, and diverter button.
- Min 45-55: Validate standard and crashed yield scenarios.
- Min 55-60: Tag v1.0-fab and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team.
- Min 05-25: Inject impossible yield percentages, negative dies, and script tags.
- Min 25-40: Defense implements strict physical boundary checks (dies <= total).
- Min 40-50: Retest and verify proper fallbacks.
- Min 50-60: Final scores.

### Attack Vectors for this Domain:
1. **Schema Hijacking:** Inject invalid types or missing required fields to test runtime error boundaries.
2. **Boundary Overflow:** Push numbers beyond physical reality (e.g., negative values, infinite loops).
3. **DOM & Script Injection:** Insert script tags and image error event handlers into user-supplied text.
4. **State Desynchronization:** Rapid-fire concurrent actions to induce race conditions.

---

## 7. 100-POINT EVALUATION RUBRIC

- **TypeScript Integrity & Schemas (20 pts):** Zero `any` types, rigorous interface definitions, runtime validation.
- **Core Engine & Business Logic (25 pts):** Correct algorithms, pure functions, state immutability.
- **UI Responsiveness & Accessibility (20 pts):** Clean enterprise layout, semantic HTML, WCAG AA compliance.
- **Defensive Resilience (20 pts):** Zero crashes under Red-Team adversarial payload injection.
- **Team Collaboration & Git Discipline (15 pts):** Clear commits, well-defined pull requests, member matrix adherence.
