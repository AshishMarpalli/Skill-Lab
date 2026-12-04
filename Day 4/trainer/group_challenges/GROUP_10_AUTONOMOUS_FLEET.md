# DAY 4 ENTERPRISE GROUP CHALLENGE 10: AUTONOMOUS EV DELIVERY FLEET TELEMETRY & BATTERY ROUTE OPTIMIZER

**Target Domain:** Autonomous Vehicles & Clean Mobility  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_10_AUTONOMOUS_FLEET.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A fleet of 200 self-driving electric delivery vans operates in Bengaluru's dense traffic. Vans continuously monitor State of Charge (SoC %), battery pack cell temperatures, LiDAR obstacle confidence, and motor torque to dynamically recalculate delivery routes and return to depot before battery depletion.

The Fleet Operations Dashboard displays live vehicle locations, battery levels, autonomous driving mode disengagements, and sends rerouting instructions to vehicles with low battery or sensor degradation.

Frontend requirements:
1. Live vehicle fleet overview cards with battery level bar and autonomous status badge.
2. Battery depletion prediction algorithm (km remaining based on payload weight and traffic).
3. Emergency stop / remote manual takeover command interface.
4. Charging station reservation dispatcher.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for AutonomousVehicle, TelemetryPacket, BatteryHealth, and RoutePlan. |
| **Member 2** | **Core Logic / Engine Architect** | Range prediction algorithm, autonomous disengagement state handler, and fleet card components in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated vehicle dispatch REST API, depot route sync, and emergency audio warning dispatcher. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: negative battery percentage, 0 km/h with 100% motor torque, GPS coordinates outside planet Earth, and high-DPI responsive layout. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Vehicle and Telemetry interfaces.
- Validate GPS, SoC, and obstacle confidence metrics.
- Generate Golden, Low Battery Emergency, and Sensor Spoofing payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement predictRemainingRange(soc: number, payloadKg: number): number.
- Build FleetVehicleGrid and VehicleDetailDrawer components.
- Manage remote takeover and emergency stop state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/fleet/emergency-stop endpoint.
- Implement charger slot reservation simulation.
- Persist fleet dispatch logs locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for range prediction bounds.
- Attack partner with sensor spoofing and coordinate overflows.
- Verify clear visual differentiation between autonomous and manual states.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "vehicleId": "AV-BLR-082",
  "model": "CyberVan Delivery EV",
  "socPercent": 74.5,
  "batteryHealth": "GOOD",
  "currentSpeedKmh": 28.5,
  "lidarConfidence": 99.2,
  "autonomousMode": true,
  "estimatedRangeKm": 112.0,
  "currentDelivery": "PKG-9901 -> Indiranagar"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "vehicleId": "AV-BLR-019",
  "alert": "BATTERY_DEPLETION_IMMINENT",
  "socPercent": 4.1,
  "estimatedRangeKm": 4.5,
  "distanceToDepotKm": 8.2,
  "recommendedAction": "REROUTE_TO_FAST_CHARGER_STATION_3"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "vehicleId": "<script>alert('CarHijacked')</script>",
  "socPercent": -99,
  "currentSpeedKmh": 8500,
  "lidarConfidence": "ZERO"
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Autonomous Van IoT  | ----> | Ingestion & Schema    | ----> | Range Prediction &     |
| Telemetry Stream    |       | Validator (Member 1)  |       | Route Engine (Member 2)|
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Fleet Operations Card | <---- | Emergency Halt REST &  |
| Sensor Spoof (M4)   |       | & Detail UI (Member 2)|       | Depot Sync (Member 3)  |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define EV telemetry interfaces.
- Min 10-25: Build range prediction and battery warning calculations.
- Min 25-45: Construct fleet grid, vehicle status drawer, and emergency halt button.
- Min 45-55: Validate standard and emergency low-battery situations.
- Min 55-60: Tag v1.0-fleet and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with paired team.
- Min 05-25: Inject negative battery values, supersonic speeds, and script tags.
- Min 25-40: Defense implements value sanitization and bounds clamps.
- Min 40-50: Retest and verify proper fallbacks.
- Min 50-60: Review scoring.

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
