# DAY 4 ENTERPRISE GROUP CHALLENGE 11: MULTI-MODAL TRAVEL ITINERARY SYNCHRONIZER & DISRUPTION RE-ROUTER

**Target Domain:** Travel Tech & Airline / Rail Distribution  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_11_TRAVEL_BOOKING.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

An international traveler's journey combines air travel, airport express rail, and pre-booked ride-share cabs. A 90-minute flight delay causes missed train connections and expired cab pickup windows, leaving travelers stranded without integrated rebooking.

The Travel Disruption Management Portal monitors multi-carrier booking legs, tracks live flight radar and train telemetry, detects impending misconnection risks, and presents one-click multi-modal re-routing alternatives.

Frontend requirements:
1. Multi-leg journey timeline showing Flight, Rail, and Cab legs with real-time status.
2. Connection buffer calculator (flags connection windows under 45 minutes as At Risk).
3. One-click alternative itinerary generator and rebooking modal.
4. Digital boarding pass and ticket QR wallet display.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for TravelItinerary, JourneyLeg, CarrierStatus, and DisruptionAlert. |
| **Member 2** | **Core Logic / Engine Architect** | Connection risk calculation engine, buffer time evaluator, and timeline UI components in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated GDS/Airline REST API, boarding pass generation, and offline journey sync in localStorage. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: arrival time before departure time (time-zone/crossing paradox), negative layovers, currency symbol mismatches, and responsive mobile boarding pass view. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Itinerary and Leg interfaces.
- Build schema validator for multi-modal travel feeds.
- Create Golden, Flight Delay Surge, and Time-Travel Paradox payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement evaluateConnectionRisk(legs: JourneyLeg[]): ConnectionRiskReport.
- Build JourneyTimeline and RebookingModal components.
- Manage alternative itinerary selection state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/travel/rebook endpoint.
- Implement offline ticket storage in browser memory.
- Dispatch push notification on gate change or flight delay.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for connection window calculations.
- Attack partner with paradoxical time payloads and invalid airport codes.
- Verify mobile screen compatibility for gate scanners.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "itineraryId": "ITN-BLR-LHR-2026",
  "passenger": "Dr. Naveen M",
  "legs": [
    {
      "legId": "LEG-01",
      "type": "FLIGHT",
      "carrier": "Air India AI-131",
      "origin": "BLR",
      "destination": "LHR",
      "departureTime": "2026-11-30T13:30:00Z",
      "arrivalTime": "2026-11-30T19:00:00Z",
      "status": "ON_TIME"
    },
    {
      "legId": "LEG-02",
      "type": "RAIL",
      "carrier": "Heathrow Express",
      "origin": "LHR T2",
      "destination": "Paddington",
      "departureTime": "2026-11-30T20:15:00Z",
      "arrivalTime": "2026-11-30T20:30:00Z",
      "status": "CONFIRMED"
    }
  ],
  "connectionBufferMinutes": 75,
  "overallStatus": "SAFE"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "itineraryId": "ITN-BLR-LHR-2026",
  "alert": "MISCONNECTION_IMMINENT",
  "delayedLegId": "LEG-01",
  "newArrivalTime": "2026-11-30T20:45:00Z",
  "missedLegs": [
    "LEG-02"
  ],
  "recommendedAction": "AUTO_REBOOK_TRAIN_21_15"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "itineraryId": "<script>alert('TicketCancelled')</script>",
  "legs": [
    {
      "departureTime": "2026-11-30T23:00:00Z",
      "arrivalTime": "2026-11-30T01:00:00Z",
      "carrier": "NULL"
    }
  ]
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| GDS / Airline Feed  | ----> | Ingestion & Schema    | ----> | Connection Buffer &    |
| Live Radar Stream   |       | Validator (Member 1)  |       | Risk Engine (Member 2) |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Multi-Leg Timeline &  | <---- | GDS Rebooking REST &   |
| Time Paradox (M4)   |       | Boarding Pass UI (M2) |       | Offline Storage (Memb3)|
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define itinerary and flight/rail schemas.
- Min 10-25: Write connection buffer and misconnection risk logic.
- Min 25-45: Construct journey timeline, status badges, and rebooking dialog.
- Min 45-55: Validate standard and delayed flight scenarios.
- Min 55-60: Tag v1.0-travel and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team.
- Min 05-25: Inject negative layovers, backwards timestamps, and script tags.
- Min 25-40: Defense implements timestamp chronometry validation.
- Min 40-50: Verify UI displays clear warning instead of crashing.
- Min 50-60: Review final scores.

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
