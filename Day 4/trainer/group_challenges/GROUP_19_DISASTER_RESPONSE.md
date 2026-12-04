# DAY 4 ENTERPRISE GROUP CHALLENGE 19: DISASTER RESPONSE EMERGENCY RELIEF RESOURCE ALLOCATION & VICTIM SOS GRID

**Target Domain:** Emergency Management & Humanitarian Logistics  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_19_DISASTER_RESPONSE.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

Following an earthquake or severe flood, thousands of affected citizens submit emergency SOS distress requests via mobile SMS and web portals. Relief agencies must allocate rescue boats, medical teams, clean drinking water, and dry rations while communication infrastructure is partially destroyed.

The Disaster Response Operations Command Grid ingests geo-tagged SOS beacons, prioritizes requests by medical urgency and trapped victim counts, computes shortest-path relief supply drops, and manages field responder deployment.

Frontend requirements:
1. Interactive emergency incident map and SOS queue with triage priority badges.
2. Resource inventory tracker (Boats, Food Packs, First Aid Kits, Rescue Personnel).
3. One-click mission dispatch modal assigning teams to priority incident clusters.
4. Offline emergency caching and sync when intermittent field networks reconnect.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for IncidentReport, GeoCoordinates, ReliefResource, and DispatchMission. |
| **Member 2** | **Core Logic / Engine Architect** | Triage urgency prioritization algorithm, resource allocation logic, and incident queue in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated National Disaster Management REST API, offline IndexedDB/localStorage sync, and audio SOS beacon. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: coordinates at North/South pole, negative victim counts, spoofed distress calls, and high-contrast outdoor emergency UI readability. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Incident and Resource interfaces.
- Build schema validator for emergency SOS signals.
- Create Golden, Flood Catastrophe Surge, and False Distress payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement prioritizeIncidents(incidents: IncidentReport[]): IncidentReport[].
- Build IncidentQueueTable and ResourceAllocationModal components.
- Manage dispatched mission state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/disaster/dispatch endpoint.
- Implement offline queuing with auto-sync on network reconnect.
- Trigger audible alarm for life-threatening trapped alerts.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for incident urgency sorting.
- Attack partner with fake coordinates and negative resource allocation.
- Audit high-contrast emergency display accessibility.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "incidentId": "SOS-FLOOD-2026-081",
  "timestamp": "2026-11-30T12:00:00Z",
  "location": {
    "lat": 12.9141,
    "lng": 77.6109,
    "area": "Bommanahalli Lowlands"
  },
  "trappedVictims": 6,
  "childrenCount": 2,
  "elderlyCount": 1,
  "medicalEmergency": true,
  "waterLevelMeters": 1.8,
  "urgencyScore": 95,
  "status": "PENDING_DISPATCH"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "batchId": "DAM_BREACH_URGENT_EVACUATION",
  "sosCount": 1400,
  "immediateLifeThreatCount": 380,
  "recommendedAction": "DEPLOY_ALL_AIRLIFT_CHOPPERS_SECTOR_7"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "incidentId": "<script>alert('DisasterSpoof')</script>",
  "location": {
    "lat": 999.99,
    "lng": -500.0
  },
  "trappedVictims": -25,
  "urgencyScore": "UNKNOWN"
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Citizen SOS Feed &  | ----> | Ingestion & Schema    | ----> | Urgency Prioritizer &  |
| Geo-Tagged Telemetry|       | Validator (Member 1)  |       | Resource Matcher (M2)  |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Incident Queue &      | <---- | Disaster Relief REST & |
| Coordinate Fuzz (M4)|       | Dispatch Modal (M2)   |       | Offline Queue (Memb 3) |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define disaster relief schemas.
- Min 10-25: Write triage urgency scoring and resource matching algorithms.
- Min 25-45: Construct incident queue table, priority indicators, and mission dispatch modal.
- Min 45-55: Validate standard SOS and high-urgency rescue scenarios.
- Min 55-60: Tag v1.0-disaster and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team (Team 17 and 18 in 3-way circular ring).
- Min 05-25: Inject invalid coordinates, negative victim counts, and script tags.
- Min 25-40: Defense implements coordinate boundaries (-90 to +90, -180 to +180) and positive integer checks.
- Min 40-50: Retest and verify rock-solid stability.
- Min 50-60: Final review and scoring.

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
