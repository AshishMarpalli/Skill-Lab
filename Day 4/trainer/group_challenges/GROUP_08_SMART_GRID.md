# DAY 4 ENTERPRISE GROUP CHALLENGE 08: SMART ELECTRICAL GRID RENEWABLE LOAD BALANCING & FAULT SENTINEL

**Target Domain:** Clean Energy & Electrical Power Distribution  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_08_SMART_GRID.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A regional transmission grid balances solar generation, wind farms, hydro storage, and traditional baseload power against volatile metropolitan consumption spikes. Frequency fluctuations outside 49.8 Hz – 50.2 Hz risk cascading blackout trips across transmission substations.

The Grid Dispatch Controller monitors real-time megawatt (MW) load, substation line frequency, transformer thermal loads, and triggers battery storage discharge or industrial load-shedding when grid instability threatens.

Frontend requirements:
1. Real-time grid frequency dial / line chart with critical trip threshold limits.
2. Renewable vs thermal generation mix breakdown widget.
3. Automated and manual battery energy storage system (BESS) dispatch controls.
4. Substation fault triage board showing active tripped relays.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for SubstationTelemetry, GridFrequencySample, GenerationSource, and LoadShedCommand. |
| **Member 2** | **Core Logic / Engine Architect** | Frequency stability analysis engine, generation-load delta calculator, and grid dispatch UI components in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated SCADA REST gateway, trip alert sound dispatcher, and substation event logging store. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: zero frequency readings, massive negative MW consumption, high-frequency chart rendering performance, and accessibility. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define GridTelemetry interfaces.
- Validate high-frequency frequency and load telemetry.
- Generate Golden, Frequency Drop Surge, and Corrupted Sensor payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement evaluateGridStability(frequency: number): GridStatus.
- Build SubstationLoadCard and FrequencyGauge components.
- Manage battery discharge and reserve capacity state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/grid/dispatch endpoint.
- Implement audible warning chime for sub-50Hz drops.
- Persist historical frequency readings locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Test frequency trip evaluation boundary logic.
- Attack partner with rapid frequency oscillations.
- Verify accessibility for color-deficient dispatchers.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "substationId": "SUB-BLR-SOUTH-02",
  "timestamp": "2026-11-30T11:15:00Z",
  "frequencyHz": 50.02,
  "currentLoadMw": 1420.5,
  "solarGenerationMw": 650.0,
  "windGenerationMw": 320.5,
  "gridStatus": "OPTIMAL_STABLE",
  "transformerTempCelsius": 68.4
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "substationId": "SUB-BLR-SOUTH-02",
  "alert": "UNDER_FREQUENCY_CRITICAL_TRIP",
  "frequencyHz": 49.62,
  "currentLoadMw": 2100.0,
  "solarGenerationMw": 150.0,
  "recommendedAction": "DISCHARGE_BESS_BATTERY_500MW_IMMEDIATELY"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "substationId": "SUB-'; DROP TABLE grid_logs; --",
  "frequencyHz": "FIFTY",
  "currentLoadMw": -8000000,
  "timestamp": "NULL"
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Substation SCADA    | ----> | Ingestion & Schema    | ----> | Frequency Stability    |
| Telemetry Stream    |       | Validator (Member 1)  |       | Engine (Member 2)      |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Grid Dispatch Console | <---- | BESS Dispatch REST &   |
| High-Hz Fuzz (M4)   |       | & Gauge UI (Member 2) |       | Event Logger (Memb 3)  |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Establish SCADA telemetry schemas.
- Min 10-25: Build frequency trip analysis and power balancing calculation.
- Min 25-45: Construct substation telemetry dashboard, frequency gauge, and battery dispatch triggers.
- Min 45-55: Validate normal and sub-frequency emergency scenarios.
- Min 55-60: Tag build v1.0-grid and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap with attacking team.
- Min 05-25: Inject negative MW values, string frequencies, and rapid chart updates.
- Min 25-40: Defense clamps frequency inputs and adds error boundaries.
- Min 40-50: Verify UI responsiveness under high event rates.
- Min 50-60: Submit final review.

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
