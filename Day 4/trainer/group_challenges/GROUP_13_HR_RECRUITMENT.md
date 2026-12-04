# DAY 4 ENTERPRISE GROUP CHALLENGE 13: ENTERPRISE TECHNICAL TALENT PIPELINE & BIAS-FREE SCORECARD MATRIX

**Target Domain:** Human Capital Management & HR Tech  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_13_HR_RECRUITMENT.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A tech enterprise interviews 2,000 campus candidates for Software Engineering roles. Multiple interviewers across technical coding, system design, and cultural alignment submit inconsistent evaluations, causing bias and scheduling bottlenecks.

The HR Recruitment Command Console tracks candidates across pipeline stages (Screening, Technical Round 1, System Design, HR), aggregates normalized interviewer scoring, removes identifiable demographic markers to enforce blind grading, and flags score discrepancies > 30%.

Frontend requirements:
1. Kanban/Pipeline board with candidate cards across 4 interview stages.
2. Blind review mode toggle (masks candidate name, photo, gender, and college).
3. Scorecard aggregator computing weighted average with anomaly/discrepancy badge.
4. Offer letter generation and rejection feedback notification dispatcher.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for Candidate, InterviewStage, ScorecardCriteria, and OfferDetails. |
| **Member 2** | **Core Logic / Engine Architect** | Scorecard normalization algorithm, blind review data scrubber, and Kanban pipeline UI in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated ATS REST API, offer letter PDF/Markdown preview, and localStorage pipeline store. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: scores out of range (e.g. 15/10), unmasking PII in blind review mode, moving rejected candidates to offer stage, and keyboard accessibility. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Candidate and Scorecard interfaces.
- Build schema validator for interviewer rubric scores.
- Create Golden, Campus Drive Surge, and Blind Evaluation Bypass payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement aggregateScorecard(scores: ScorecardCriteria[]): ScoreSummary.
- Build PipelineBoard and CandidateScorecardModal components.
- Manage candidate stage drag/drop or movement state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/candidates/promote endpoint.
- Implement offer letter preview generator.
- Persist pipeline changes in local storage.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for score normalization.
- Attempt to leak candidate PII while blind review mode is active.
- Audit drag-and-drop keyboard accessibility.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "candidateId": "CAN-SJBIT-2026-088",
  "name": "Rohan Verma",
  "role": "Frontend Software Engineer",
  "currentStage": "TECHNICAL_ROUND_2",
  "scores": [
    {
      "interviewer": "Pavan",
      "category": "React & TypeScript",
      "score": 9,
      "maxScore": 10,
      "notes": "Solid understanding of custom hooks and closures"
    },
    {
      "interviewer": "Ananya",
      "category": "System Design",
      "score": 8,
      "maxScore": 10,
      "notes": "Clear component architecture"
    }
  ],
  "weightedAverage": 8.5,
  "flaggedDiscrepancy": false
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "batchId": "CAMPUS_DRIVE_BATCH_A",
  "candidatesCount": 350,
  "pendingDecisions": 84,
  "recommendedAction": "EXECUTE_PARALLEL_CALIBRATION_COMMITTEE"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "candidateId": "CAN-HACK-01",
  "name": "<script>alert('XSS_HR')</script>",
  "scores": [
    {
      "category": "TypeScript",
      "score": 9999,
      "maxScore": 10
    },
    {
      "category": "React",
      "score": -5,
      "maxScore": 10
    }
  ]
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Candidate & Rubric  | ----> | Ingestion & Schema    | ----> | Score Normalization &  |
| Interview Scores    |       | Validator (Member 1)  |       | Blind Scrubber (Memb 2)|
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Kanban Pipeline Board | <---- | ATS Integration REST & |
| Blind Leak Fuzz (M4)|       | & Scorecard Modal (M2)|       | Offer Generator (Memb3)|
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define ATS candidate schemas.
- Min 10-25: Implement score aggregation and blind masking logic.
- Min 25-45: Construct Kanban pipeline board, scorecard modal, and blind review toggle.
- Min 45-55: Validate standard grading and discrepancy alerts.
- Min 55-60: Tag v1.0-hr and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team.
- Min 05-25: Attempt to leak PII via inspecting DOM elements, inject impossible scores.
- Min 25-40: Defense implements strict rubric score bounds (0-10) and DOM masking.
- Min 40-50: Retest and verify zero PII leakage.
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
