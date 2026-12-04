# DAY 4 ENTERPRISE GROUP CHALLENGE 18: FARM-TO-FORK FOOD SAFETY CONTAMINATION TRACE & RECALL PROTOCOL

**Target Domain:** Agri-Food Processing & Public Health Compliance  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_18_FOOD_SAFETY.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A dairy cooperative processes raw milk across 400 rural chilling centers for cheese, butter, and pasteurized milk cartons. When a lab test detects pathogen contamination (Listeria or Salmonella) in a finished batch, the system must immediately trace the affected farm suppliers, identify all distributed retail lots, and issue quarantine recall notices within minutes.

The Food Safety Recall Operations Console traces batch ancestry upstream to farms and downstream to distribution centers, calculates contamination exposure scores, and triggers automated recall alerts.

Frontend requirements:
1. Batch ancestry tree tracing milk from dairy farm to finished retail carton.
2. Contamination risk score and pathogen indicator.
3. Instant recall dispatch button locking inventory across distributors.
4. Regulatory recall notice generator for public health officials.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for FoodBatch, SupplierFarm, LabTestResult, and RecallOrder. |
| **Member 2** | **Core Logic / Engine Architect** | Batch ancestry trace algorithm, contamination risk calculation, and trace tree UI in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated FSSAI regulatory REST API, recall notice download, and local safety log store. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: circular batch ancestry (infinite loop), negative pathogen colony counts, unverified lab technician signatures, and accessibility. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define FoodBatch and TestResult interfaces.
- Build schema validator for food safety lab results.
- Create Golden, Contamination Recall Surge, and Spoofed Test payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement traceBatchAncestry(batchId: string): BatchTraceReport.
- Build BatchTraceTree and RecallNoticeModal components.
- Manage lot quarantine state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/recall/quarantine endpoint.
- Implement recall notice PDF/Markdown generator.
- Persist test results locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for ancestry trace traversal.
- Attack partner with circular parent-child IDs and negative colony counts.
- Audit contrast of danger/quarantine badges.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "batchId": "LOT-DAIRY-2026-9921",
  "product": "Pasteurized Whole Milk 1L",
  "productionDate": "2026-11-30T06:00:00Z",
  "sourceFarms": [
    "FARM-MANDYA-04",
    "FARM-MANDYA-12"
  ],
  "labTest": {
    "pathogenDetected": false,
    "somaticCellCount": 180000,
    "bacterialCfuPerMl": 8500,
    "testedBy": "Dr. Ramesh (Chief Microbiologist)"
  },
  "safetyStatus": "APPROVED_FOR_DISTRIBUTION"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "batchId": "LOT-DAIRY-2026-9921",
  "alert": "POSITIVE_SALMONELLA_CONTAMINATION",
  "labTest": {
    "pathogenDetected": true,
    "pathogenName": "Salmonella enterica"
  },
  "recommendedAction": "INITIATE_IMMEDIATE_CLASS_1_RECALL"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "batchId": "<script>alert('FoodTampered')</script>",
  "sourceFarms": [
    "CIRCULAR_REF_01"
  ],
  "labTest": {
    "bacterialCfuPerMl": -50000
  }
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Milk Processing &   | ----> | Ingestion & Schema    | ----> | Batch Ancestry Trace   |
| Lab Test Results    |       | Validator (Member 1)  |       | & Safety Engine (M2)   |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Batch Trace Tree &    | <---- | FSSAI Recall REST &    |
| Circular Loop (M4)  |       | Quarantine UI (Memb 2)|       | Public Notice (Memb 3) |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define food safety and batch schemas.
- Min 10-25: Write batch ancestry trace and contamination risk logic.
- Min 25-45: Construct batch ancestry tree, safety badges, and recall modal.
- Min 45-55: Validate standard approval and emergency contamination recall.
- Min 55-60: Tag v1.0-food-safety and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team (Team 19 in circular ring with 17).
- Min 05-25: Inject circular batch references, negative bacteria CFU counts, and script tags.
- Min 25-40: Defense implements circular reference detection (visited set) and CFU clamps.
- Min 40-50: Retest and verify zero infinite loop freezes.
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
