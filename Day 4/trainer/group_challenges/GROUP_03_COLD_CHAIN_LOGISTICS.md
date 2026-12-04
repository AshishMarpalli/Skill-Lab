# DAY 4 ENTERPRISE GROUP CHALLENGE 03: PHARMA COLD-CHAIN IOT FLEET & TEMPERATURE INTEGRITY MONITOR

**Target Domain:** Pharmaceutical Logistics & Supply Chain Security  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_03_COLD_CHAIN_LOGISTICS.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A pharmaceutical distributor transports temperature-sensitive mRNA vaccines and biologics from manufacturing hubs in Hyderabad and Bengaluru across domestic hospitals. Vials spoil permanently if temperatures breach the strict 2°C to 8°C corridor for longer than 15 cumulative minutes.

The Cold-Chain Telemetry Console tracks active refrigerated container reefer trucks in real time. Drivers and dispatchers need immediate warnings for temperature spikes, compressor failures, route deviations, and door-open duration breaches.

Frontend requirements:
1. Real-time sensor dashboard displaying Container ID, Internal Temp (°C), Humidity (%), GPS Location, Battery level, and Door Sensor state.
2. Degree-Minute Excursion Calculator: Computes cumulative thermal breach penalty.
3. Interactive route status map/list with status markers (Normal, Warning, Quarantine).
4. Automated Quarantine Protocol Trigger: When a temperature excursion exceeds safety limits, automatically lock cargo status and generate WHO compliant rejection certificates.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for ReeferTruck, SensorTelemetry, ThermalExcursion, and BatchCertification. Schema validation ensuring non-null timestamped sensor readings. |
| **Member 2** | **Core Logic / Engine Architect** | Thermal excursion math engine, cumulative time-above-threshold tracker, and refrigerated fleet overview cards in React. |
| **Member 3** | **Integration & Persistence Lead** | REST sync for dispatch updates, emergency webhook dispatch, localStorage trip journal logging, and PDF/JSON quarantine certificate generator. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Simulate dead-zone sensor dropouts, NaN temperature inputs, rapid oscillation between 1.9°C and 8.1°C, and responsive mobile viewports for truck drivers. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define TelemetryPacket and CargoStatus types.
- Build validator that rejects out-of-order timestamps and impossibly high GPS coordinates.
- Supply Golden, Thermal Breach Surge, and Sensor Failure adversarial datasets.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateExcursionMinutes(history: SensorTelemetry[]): number.
- Build ReeferFleetDashboard and CargoStatusBadge components.
- Manage fleet vehicle selection and detail inspection state.

#### Member 3 – Integration & Persistence Lead
- Create mock API service for updating consignment status.
- Implement push alert system for refrigerated compressor warnings.
- Store offline trip log to localStorage with automated sync on reconnection.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write tests for excursion calculation edge cases (e.g., negative duration, sensor gaps).
- Red-team partner app with corrupted sensor bursts and script payloads in truck IDs.
- Verify accessible audio-visual strobe alerts for noisy freight warehouse environments.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "consignmentId": "VAX-COV-2026-9902",
  "cargo": "mRNA-1273 Specialized Vaccine (10,000 Doses)",
  "targetRangeCelsius": {
    "min": 2.0,
    "max": 8.0
  },
  "truckId": "KA-01-MJ-4412",
  "driver": "Ramesh Kumar",
  "currentLocation": {
    "lat": 12.9716,
    "lng": 77.5946,
    "address": "Hosur Road Toll Plaza"
  },
  "latestTelemetry": {
    "timestamp": "2026-11-30T10:30:00Z",
    "temperatureCelsius": 4.2,
    "humidityPercent": 48.5,
    "doorOpen": false,
    "compressorRpm": 2400,
    "batteryVoltage": 13.6
  },
  "cumulativeExcursionMinutes": 0,
  "status": "SECURE_OPTIMAL"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "consignmentId": "VAX-EMERGENCY-BREACH-884",
  "alertType": "COMPRESSOR_FAILURE_CRITICAL",
  "readings": [
    {
      "time": "10:15:00Z",
      "temp": 7.8,
      "door": false
    },
    {
      "time": "10:20:00Z",
      "temp": 9.4,
      "door": false
    },
    {
      "time": "10:25:00Z",
      "temp": 11.2,
      "door": false
    },
    {
      "time": "10:30:00Z",
      "temp": 13.5,
      "door": false
    }
  ],
  "expectedAction": "TRIGGER_CARGO_QUARANTINE_WHO_ANNEX_9"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "consignmentId": "<svg/onload=alert('ColdChainHacked')>",
  "truckId": "TRK-'; DROP DATABASE fleet; --",
  "latestTelemetry": {
    "timestamp": "TODAY_MORNING_AROUND_NINE",
    "temperatureCelsius": -273.15,
    "humidityPercent": 99999,
    "doorOpen": "MAYBE",
    "compressorRpm": -500,
    "batteryVoltage": "DISCHARGED_DEAD"
  }
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Reefer Truck IoT    | ----> | Ingestion & Schema    | ----> | Thermal Excursion      |
| Telemetry Stream    |       | Validator (Member 1)  |       | Engine (Member 2)      |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Fleet Monitor &       | <---- | Emergency Webhook &    |
| Sensor Fuzz (Memb 4)|       | Alert UI (Member 2)   |       | Quarantine Cert (Memb3)|
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Establish TypeScript definitions for refrigerated sensor frames and consignment states.
- Min 10-25: Write excursion calculation engine and thermal threshold checks.
- Min 25-45: Construct vehicle card deck, interactive status indicators, and quarantine modal.
- Min 45-55: Validate golden and compressor failure datasets; ensure accurate quarantine lock.
- Min 55-60: Commit code, tag build 'v1.0-coldchain', prepare for red-team exchange.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Handover repository to attacking team.
- Min 05-25: Run negative Kelvin temperature attacks, corrupted sensor payloads, and UI freeze tests.
- Min 25-40: Defense team implements boundary constraints (-50°C to +70°C) and sanitization.
- Min 40-50: Retest and verify reliable recovery from sensor disconnection.
- Min 50-60: Tally scores and document final validation.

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
