# DAY 4 ENTERPRISE GROUP CHALLENGE 16: INDUSTRIAL PLANT CARBON EMISSION FOOTPRINT & HVAC OPTIMIZATION MATRIX

**Target Domain:** Environmental Sustainability & Clean Industrial IoT  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_16_ENERGY_ANALYTICS.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A multi-facility manufacturing complex must comply with strict Scope 1, Scope 2, and Scope 3 greenhouse gas emission regulations. Giant chillers, compressed air lines, and boiler rooms consume massive electrical power and emit metric tons of CO2 equivalent daily.

The Industrial Carbon Footprint Console analyzes real-time kilowatt-hour (kWh) power draws, calculates real-time carbon intensity (kg CO2e / hour), identifies thermal HVAC inefficiencies, and suggests automated set-point adjustments to save power during peak grid tariff hours.

Frontend requirements:
1. Carbon emission rate dial and historical trend line chart.
2. Facility HVAC zone status cards showing Temperature, Humidity, and Power consumption.
3. Automated peak-tariff load shedding toggle.
4. ESG regulatory compliance report export generator.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for FacilityZone, EnergyReading, CarbonEmission, and ESGReport. |
| **Member 2** | **Core Logic / Engine Architect** | Carbon conversion math engine, HVAC efficiency scoring, and zone cards in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated BMS (Building Management System) REST API, ESG export download, and energy log store. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: zero power draw, negative grid emission factors, extreme temperatures (500°C), and energy chart rendering stress tests. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Energy and Emission interfaces.
- Build schema validator for power meter telemetry.
- Create Golden, Carbon Spike Surge, and Meter Malfunction payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateCarbonFootprint(kwh: number, gridFactor: number): number.
- Build FacilityZoneGrid and CarbonGauge components.
- Manage set-point temperature adjustment state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/bms/setpoint endpoint.
- Implement PDF/CSV ESG summary export.
- Persist historical emissions locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for carbon emission conversions.
- Attack partner with negative kilowatt values and malformed timestamps.
- Audit high-contrast energy visualization displays.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "facilityId": "PLANT-PEENYA-BLR-01",
  "timestamp": "2026-11-30T11:45:00Z",
  "totalPowerDrawKw": 480.5,
  "gridEmissionFactorKgPerKwh": 0.82,
  "carbonEmissionKgPerHour": 394.01,
  "zones": [
    {
      "zoneId": "ZONE-A-ASSEMBLY",
      "currentTempCelsius": 23.5,
      "targetTempCelsius": 24.0,
      "status": "OPTIMAL"
    }
  ],
  "status": "COMPLIANT"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "facilityId": "PLANT-PEENYA-BLR-01",
  "alert": "CARBON_THRESHOLD_BREACHED",
  "carbonEmissionKgPerHour": 940.2,
  "recommendedAction": "REDUCE_CHILLER_SETPOINTS_2_DEGREES"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "facilityId": "<script>alert('CarbonHacked')</script>",
  "totalPowerDrawKw": -500000,
  "gridEmissionFactorKgPerKwh": "ZERO"
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Power Meter IoT &   | ----> | Ingestion & Schema    | ----> | Carbon Conversion &    |
| BMS Sensor Stream   |       | Validator (Member 1)  |       | HVAC Efficiency (M2)   |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Energy Dashboard &    | <---- | BMS Setpoint REST &    |
| Meter Fuzzing (M4)  |       | Zone Cards UI (M2)    |       | ESG Report Gen (Memb 3)|
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define energy analytics schemas.
- Min 10-25: Write carbon footprint calculations and HVAC efficiency logic.
- Min 25-45: Construct carbon gauge, zone cards, and load-shedding controls.
- Min 45-55: Validate standard and high-carbon emergency scenarios.
- Min 55-60: Tag v1.0-energy and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team.
- Min 05-25: Inject negative kWh, impossible temperatures, and script tags.
- Min 25-40: Defense implements energy bounds checking and data validation.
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
