# DAY 4 ENTERPRISE GROUP CHALLENGE 06: PRECISION AGRICULTURE IOT SOIL TELEMETRY & AUTOMATED IRRIGATION GRID

**Target Domain:** AgriTech & Environmental Engineering  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_06_PRECISION_AGRICULTURE.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A 500-acre smart farm deploying precision drip irrigation and drone hyperspectral imaging needs to prevent crop water stress and fertilizer runoff across varied soil zones. Soil probes report volumetric water content (VWC), electrical conductivity (EC), soil temperature, and nitrogen/phosphorus/potassium (NPK) levels every 60 seconds.

The farm operations dashboard monitors soil telemetry across farm sectors, alerts operators to drought or oversaturation states, and activates smart solenoid irrigation valves based on crop evapotranspiration models.

Frontend requirements:
1. Sector-by-sector field grid showing soil moisture, temperature, and current valve state.
2. Evapotranspiration and irrigation water requirement calculator.
3. Manual and automated valve toggle controls with confirmation safety dialog.
4. Weather forecast correlation widget indicating upcoming rain events.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for FarmSector, SoilProbeTelemetry, IrrigationSchedule, and CropProfile. |
| **Member 2** | **Core Logic / Engine Architect** | Irrigation scheduling calculation engine, soil moisture threshold logic, and farm sector grid components. |
| **Member 3** | **Integration & Persistence Lead** | Simulated solenoid valve REST API client, historical moisture logging, and weather API simulation. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: zero moisture readings (sensor disconnected), negative temperature, rapid toggle spamming, and outdoor sunlight visibility UI test. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define FarmSector and SoilTelemetry types.
- Build data validator for soil metrics.
- Supply Golden, Drought Alert, and Probe Short-Circuit payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateWaterRequirement(telemetry: SoilTelemetry): number.
- Create FarmSectorCard and ValveControlToggle components.
- Manage active irrigation schedules and override states.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/valves/toggle endpoint.
- Implement mock 5-day weather forecast integration.
- Persist irrigation logs in browser storage.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for irrigation demand logic.
- Attack partner with sensor float overflows and debounce bypasses.
- Audit high-contrast outdoor display usability.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "sectorId": "SECTOR-NORTH-04",
  "crop": "Pomegranate - High Yield",
  "acreage": 25,
  "telemetry": {
    "vwcPercent": 22.4,
    "soilTempCelsius": 24.8,
    "electricalConductivity": 1.2,
    "nitrogenPpm": 45,
    "timestamp": "2026-11-30T11:00:00Z"
  },
  "irrigationActive": false,
  "recommendedAction": "MAINTAIN_MONITORING"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "sectorId": "SECTOR-SOUTH-09",
  "alert": "ACUTE_ROOT_ZONE_DROUGHT",
  "telemetry": {
    "vwcPercent": 7.8,
    "soilTempCelsius": 38.2,
    "electricalConductivity": 3.8,
    "timestamp": "2026-11-30T11:05:00Z"
  },
  "recommendedAction": "ACTIVATE_SOLENOID_VALVE_45_MINS"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "sectorId": "<script>alert('FarmPwned')</script>",
  "acreage": -100,
  "telemetry": {
    "vwcPercent": 999.99,
    "soilTempCelsius": "VERY_HOT",
    "timestamp": "NIL"
  }
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Soil IoT Sensors    | ----> | Ingestion & Schema    | ----> | Irrigation Demand      |
| VWC / EC / Temp     |       | Validator (Member 1)  |       | Engine (Member 2)      |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Sector Field Grid &   | <---- | Valve Actuator REST &  |
| Sensor Fuzz (M4)    |       | Valve UI (Member 2)   |       | Weather Mock (Memb 3)  |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Initialize AgriTech schemas and interfaces.
- Min 10-25: Implement irrigation water demand calculations.
- Min 25-45: Construct farm sector grid, telemetry metrics, and valve controls.
- Min 45-55: Validate normal and drought condition workflows.
- Min 55-60: Tag release and prepare swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Code swap with assigned attacking team.
- Min 05-25: Send impossible moisture values and rapid-fire valve toggle clicks.
- Min 25-40: Defense implements debouncing on toggles and input boundary clamping.
- Min 40-50: Retest and verify rock-solid valve control.
- Min 50-60: Score verification.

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
