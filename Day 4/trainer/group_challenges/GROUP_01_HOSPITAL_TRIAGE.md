# DAY 4 ENTERPRISE GROUP CHALLENGE 01: AUTONOMOUS EMERGENCY HOSPITAL TRIAGE & TELEMETRY MATRIX

**Target Domain:** Healthcare & Acute Trauma Informatics  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_01_HOSPITAL_TRIAGE.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A tertiary multi-specialty trauma hospital experiences severe patient arrival spikes during regional emergencies. The legacy check-in system relies on manual triage nursing, resulting in critical delay for acute ischemic strokes and myocardial infarctions. 

The emergency triage web console must ingest live telemetry streams (pulse oximetry, heart rate, diastolic/systolic blood pressure, Glasgow Coma Scale, respiratory rate), immediately compute the Manchester Triage System (MTS) priority code (Red = Resuscitation, Orange = Very Urgent, Yellow = Urgent, Green = Standard, Blue = Non-urgent), reserve trauma bays, and push real-time alerts to the on-call surgical team via simulated WebSocket/REST webhooks.

Frontend requirements:
1. Live vitals ingestion dashboard with millisecond timestamps and color-coded MTS badge urgency.
2. Shock-Index calculator (Heart Rate / Systolic BP >= 0.9 triggers immediate Red alert).
3. Resuscitation bay allocation grid with instant drag-and-drop / click-to-admit state.
4. Strict HIPAA and HL7 FHIR compliance simulation, rejecting unmasked PII and malformed telemetry.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for HL7 FHIR-compatible Patient, VitalsTelemetry, MTSPriority, and BedAllocation. Strict zod or typescript runtime validator to reject missing vital fields. |
| **Member 2** | **Core Logic / Engine Architect** | MTS algorithm engine, Shock Index calculator, and Trauma Bay state manager in React. Pure calculation functions with zero side-effects. |
| **Member 3** | **Integration & Persistence Lead** | Simulated REST client with exponential backoff for HL7 FHIR hospital servers, localStorage synchronization, and audio/visual emergency beacon dispatcher. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Synthesize edge-case stress payloads, adversarial data fuzzing, accessibility compliance for emergency room lighting (high contrast mode), and automated unit tests. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define PatientRecord and VitalsTelemetry interfaces in types.ts.
- Implement parseAndValidateTelemetry(rawJson: unknown): ValidationResult.
- Generate 3 baseline mock JSON data feeds (Golden, Surge, Adversarial).

#### Member 2 – Core Logic / Engine Architect
- Implement computeTriageScore(vitals: VitalsTelemetry): MTSPriorityScore.
- Create TriageMatrixCard component rendering real-time vitals and priority.
- Manage state for BayAssignment with optimistic UI updates.

#### Member 3 – Integration & Persistence Lead
- Build useTelemetryStream hook polling or simulating 500ms hospital telemetry feeds.
- Implement dispatchTraumaAlert(patientId: string, level: string): Promise<Receipt>.
- Persist triage queue to localStorage with conflict resolution.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write Vitest test suites verifying Shock Index threshold calculations.
- Construct red-team exploits (negative heart rate, extreme blood pressure strings, XSS in chief complaint).
- Audit WCAG 2.1 AA accessibility for emergency audio/visual flashing alerts.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "patientId": "PT-9042-SJB",
  "timestamp": "2026-11-30T09:45:00Z",
  "patient": {
    "age": 58,
    "gender": "male",
    "chiefComplaint": "Crushing retrosternal chest pain radiating to left arm",
    "conscious": true
  },
  "vitals": {
    "heartRateBpm": 118,
    "systolicBp": 88,
    "diastolicBp": 56,
    "oxygenSaturationPercent": 91,
    "respiratoryRate": 24,
    "glasgowComaScale": 15,
    "temperatureCelsius": 37.1
  },
  "expectedMTS": "RED",
  "shockIndex": 1.34,
  "traumaBayRequired": true
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "batchId": "MASS-CASUALTY-HIGHWAY-44-SURGE",
  "incidentType": "Multi-Vehicle Collison on Mysore Road",
  "incomingVictimsCount": 14,
  "telemetryBurst": [
    {
      "patientId": "MVC-001",
      "age": 29,
      "vitals": {
        "heartRateBpm": 142,
        "systolicBp": 70,
        "diastolicBp": 40,
        "oxygenSaturationPercent": 84,
        "respiratoryRate": 32,
        "glasgowComaScale": 8
      },
      "triageFlag": "MASSIVE_HEMORRHAGE"
    },
    {
      "patientId": "MVC-002",
      "age": 34,
      "vitals": {
        "heartRateBpm": 90,
        "systolicBp": 122,
        "diastolicBp": 78,
        "oxygenSaturationPercent": 98,
        "respiratoryRate": 16,
        "glasgowComaScale": 15
      },
      "triageFlag": "STABLE_LACERATIONS"
    }
  ]
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "patientId": "<script>alert('HIPAA breach');document.cookie='hacked';</script>",
  "timestamp": "INVALID_EPOCH_NEGATIVE_TIMESTAMP",
  "patient": {
    "age": -12,
    "gender": "non-binary-custom-payload-overflow-overflow-overflow",
    "chiefComplaint": "SELECT * FROM hospital_db.patients WHERE 1=1; DROP TABLE triage_logs;"
  },
  "vitals": {
    "heartRateBpm": 999999999,
    "systolicBp": "ONE_HUNDRED_TWENTY",
    "diastolicBp": -40,
    "oxygenSaturationPercent": 150,
    "respiratoryRate": "NaN",
    "glasgowComaScale": 0
  }
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Patient Telemetry   | ----> | Ingestion & Schema    | ----> | MTS Calculation Engine |
| Sensors / HL7 Feed  |       | Validator (Member 1)  |       | Shock Index (Member 2) |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Responsive Trauma Bay | <---- | REST Persistence &     |
| Vitest (Member 4)   |       | React UI (Member 2/3) |       | Beacon Alerts (Memb 3) |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Team sync, unpack requirements, initialize module directory and TypeScript schema.
- Min 10-25: Member 1 types payloads; Member 2 implements computeTriageScore; Member 3 sets up mock REST state.
- Min 25-45: Member 2 & 3 wire TriageMatrixCard, bed grid, and alert dispatch; Member 4 writes test harness.
- Min 45-55: Run golden and surge test payloads through the UI; fix layout and TypeScript errors.
- Min 55-60: Final Git commit, tag release 'v1.0-build', prep test data for red-team exchange.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Team swap: Hand over repository and endpoints to attacking partner team.
- Min 05-25: Red-team injects adversarial payloads (XSS, numeric overflow, null vitals, out-of-order timestamps).
- Min 25-40: Defense team triages bugs, implements defensive sanitization and boundary constraints.
- Min 40-50: Re-run test payloads and verify zero crash / unhandled exceptions.
- Min 50-60: Joint score audit and submission of Vulnerability & Remediation Report.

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
