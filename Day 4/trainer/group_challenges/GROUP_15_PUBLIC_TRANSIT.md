# DAY 4 ENTERPRISE GROUP CHALLENGE 15: METROPOLITAN METRO TRANSIT REAL-TIME TRAIN TELEMETRY & CONGESTION BALANCER

**Target Domain:** Urban Mobility & Smart Cities  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_15_PUBLIC_TRANSIT.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A metropolitan metro system carries 800,000 commuters daily across Purple and Green lines. Station platforms experience severe passenger surges during peak rush hours, causing platform overcrowding, boarding delays, and train schedule bunching.

The Metro Operations Control Room Console monitors real-time train positions, passenger load percentages per carriage, station platform passenger density, and dynamically recalculates train dwell times and headway intervals.

Frontend requirements:
1. Interactive line map showing train positions and directional velocity.
2. Carriage occupancy heat-map (Green = Seats available, Yellow = Standing room, Red = Overcrowded).
3. Station platform crowd surge alert indicator.
4. Dynamic headway and dwell time adjustment controls.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for MetroTrain, CarriageLoad, StationCrowdDensity, and TransitLine. |
| **Member 2** | **Core Logic / Engine Architect** | Carriage congestion aggregator, headway calculation algorithm, and line map UI in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated transit signalling REST gateway, passenger announcement audio trigger, and local schedule store. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: negative passenger counts, two trains on identical track blocks (collision paradox), train traveling at negative velocity, and mobile display testing. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Train and Station interfaces.
- Build schema validator for transit telemetry.
- Create Golden, Rush Hour Surge, and Phantom Train payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateLineCongestion(trains: MetroTrain[]): CongestionReport.
- Build MetroLineMap and CarriageHeatmap components.
- Manage dwell time override state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/metro/adjust-headway endpoint.
- Implement automated platform chime simulation.
- Persist line schedule configurations locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for headway calculations and collision warnings.
- Attack partner with overlapping train coordinates.
- Audit WCAG 2.1 color accessibility for train status lines.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "trainId": "TRN-PURPLE-012",
  "line": "PURPLE_LINE",
  "currentStation": "Majestic Interchange",
  "nextStation": "Vidhana Soudha",
  "speedKmh": 45.0,
  "totalCapacity": 1200,
  "currentPassengers": 820,
  "averageLoadPercent": 68.3,
  "carriages": [
    75,
    80,
    85,
    65,
    55,
    50
  ],
  "status": "ON_SCHEDULE"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "stationId": "STN-MAJESTIC-PLATFORM-2",
  "alert": "DANGEROUS_PLATFORM_OVERCROWDING",
  "platformCapacityPercent": 142.5,
  "recommendedAction": "DEPLOY_EXTRA_EMPTY_SHORT_LOOP_TRAIN"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "trainId": "<script>alert('SignalHacked')</script>",
  "speedKmh": -120,
  "totalCapacity": 0,
  "currentPassengers": -9999
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Train Transponder & | ----> | Ingestion & Schema    | ----> | Congestion Aggregator  |
| Platform Camera Feed|       | Validator (Member 1)  |       | & Headway Engine (M2)  |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Metro Line Map &      | <---- | Signalling REST &      |
| Collision Fuzz (M4) |       | Carriage Heatmap (M2) |       | Platform Chime (Memb 3)|
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define metro transit schemas.
- Min 10-25: Write line congestion and carriage occupancy logic.
- Min 25-45: Construct line map, carriage heat map, and headway adjusters.
- Min 45-55: Validate standard and platform crowd emergency scenarios.
- Min 55-60: Tag v1.0-transit and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team.
- Min 05-25: Inject negative passengers, colliding train coordinates, and script tags.
- Min 25-40: Defense implements track reservation locks and passenger clamping.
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
