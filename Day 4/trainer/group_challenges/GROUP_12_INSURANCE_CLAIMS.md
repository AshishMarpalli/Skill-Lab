# DAY 4 ENTERPRISE GROUP CHALLENGE 12: CATASTROPHE INSURANCE CLAIMS TRIAGE & RAPID ASSESSMENT PORTAL

**Target Domain:** InsurTech & Disaster Claims Processing  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_12_INSURANCE_CLAIMS.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

In the wake of severe flooding or cyclonic storms, thousands of homeowners submit simultaneous property damage claims with photos, structural damage estimates, and temporary living expense requests. Insurance adjusters struggle with fraud detection and prioritization of vulnerable policyholders.

The Catastrophe Claims Triage Workbench automates claim validation, calculates an Initial Damage Severity Index (0-100), detects fraudulent metadata (e.g. photos taken prior to storm date or outside policy geofence), and approves immediate emergency disbursement advances.

Frontend requirements:
1. Claims triage queue with damage severity badges and fraud risk indicators.
2. Property inspection photo gallery with simulated EXIF metadata validation.
3. Rapid advance payout authorization modal.
4. Policyholder communication and document upload portal.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for InsuranceClaim, PropertyDamage, ExifMetadata, and PayoutCalculation. |
| **Member 2** | **Core Logic / Engine Architect** | Damage severity calculation, EXIF geofence verification algorithm, and claims triage UI components in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated claims processing REST API, payment gateway advance transfer, and local audit trail store. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: claiming $10,000,000 on a $50,000 policy, photos dated in the year 1900, negative damage estimates, and screen-reader accessibility. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Claim and Damage interfaces.
- Build schema validator for claim submissions.
- Supply Golden, Flood Disaster Surge, and Fraud Metadata payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateClaimSeverity(damage: PropertyDamage): number.
- Build ClaimQueueTable and PhotoInspectionDrawer components.
- Manage advance disbursement approval state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/claims/disburse-advance endpoint.
- Implement receipt generation and download.
- Persist claim approvals locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for severity calculation and policy limits.
- Attack partner with claim amount overflows and corrupted image URLs.
- Audit accessibility of claims form fields.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "claimId": "CLM-FLOOD-2026-904",
  "policyNumber": "POL-HOM-88129",
  "policyholder": "Sunita Patil",
  "incidentType": "URBAN_FLASH_FLOOD",
  "policyLimit": 1500000,
  "claimedAmount": 350000,
  "estimatedDamage": {
    "waterLevelInches": 34,
    "structuralDamage": "MEDIUM",
    "electricalDamaged": true
  },
  "severityScore": 68,
  "fraudRisk": "LOW",
  "advanceApproved": false
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "batchId": "CYCLONE_SURGE_COASTAL",
  "incomingClaimsCount": 4200,
  "priorityClaims": [
    {
      "claimId": "CLM-CYC-01",
      "roofBlownOff": true,
      "familyDisplaced": true,
      "advanceUrgency": "IMMEDIATE"
    }
  ],
  "totalEstimatedExposure": 450000000
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "claimId": "CLM-HACK",
  "policyLimit": 50000,
  "claimedAmount": 999999999999,
  "estimatedDamage": {
    "waterLevelInches": -40
  },
  "policyholder": "<script>alert('InsuranceFraud')</script>"
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Insurance Claim     | ----> | Ingestion & Schema    | ----> | Damage Severity &      |
| Telemetry & Photos  |       | Validator (Member 1)  |       | Fraud Engine (Memb 2)  |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Claims Triage Queue   | <---- | Advance Disbursement   |
| Policy Limit Fuzz   |       | & Photo Drawer (M2)   |       | REST & Audit (Memb 3)  |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Establish insurance claim schemas.
- Min 10-25: Write severity score and policy limit validation logic.
- Min 25-45: Construct claims table, damage inspection drawer, and disbursement modal.
- Min 45-55: Validate standard and emergency cyclone claims.
- Min 55-60: Tag v1.0-claims and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with attacking team.
- Min 05-25: Inject claim amounts exceeding limits by 1000x and invalid damage metrics.
- Min 25-40: Defense implements strict cap checks against policy limits.
- Min 40-50: Retest and verify proper rejection.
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
