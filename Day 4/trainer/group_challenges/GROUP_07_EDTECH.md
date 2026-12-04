# DAY 4 ENTERPRISE GROUP CHALLENGE 07: ADAPTIVE EDTECH LEARNING PATHWAY & STUDENT MASTERY MATRIX

**Target Domain:** Educational Technology & Cognitive Analytics  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_07_EDTECH.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A university STEM platform tracks student mastery across computer science topics (Data Structures, Algorithms, Frontend, Database). When students struggle with prerequisites (e.g. recursion or asynchronous callbacks), the system must dynamically adjust practice problem difficulty and recommend remediation micro-lessons.

The student learning trajectory console displays topic mastery percentages, question response times, error patterns, and an adaptive recommended study sequence.

Frontend requirements:
1. Dynamic skill mastery tree with node completion status.
2. Interactive assessment simulator that adapts question difficulty based on prior answers.
3. Velocity and cognitive fatigue indicator based on submission latency.
4. Certificate of achievement generator when all module milestones hit > 80%.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for StudentProfile, SkillNode, AssessmentAttempt, and MasteryScore. |
| **Member 2** | **Core Logic / Engine Architect** | Adaptive difficulty progression algorithm, prerequisite dependency evaluator, and skill tree UI components. |
| **Member 3** | **Integration & Persistence Lead** | Simulated question bank REST API, progress sync to localStorage, and milestone notification dispatcher. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: submitting quizzes with empty answers, cheating by modifying client-side score states, rapid-fire clicking, and screen-reader accessibility for questions. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Student and Mastery interfaces.
- Validate assessment attempt data structure.
- Create Golden, Remediation Trigger, and Exam Hijack payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateNextDifficulty(attempts: AssessmentAttempt[]): number.
- Build SkillTreeMatrix and QuizQuestionCard components.
- Manage quiz answer state and immediate feedback.

#### Member 3 – Integration & Persistence Lead
- Build simulated GET /api/v1/questions?topic=react endpoint.
- Implement student progress persistence in localStorage.
- Trigger celebratory achievement notification on module completion.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for mastery score transitions.
- Attempt to manipulate state to unlock completed certificates.
- Audit WCAG 2.1 keyboard navigation for quiz elements.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "studentId": "SJBIT-CS-2026-042",
  "studentName": "Aishwarya Rao",
  "enrolledCourse": "Advanced Frontend Engineering",
  "mastery": {
    "modernJs": 92,
    "typescript": 88,
    "reactBasics": 85,
    "stateManagement": 78
  },
  "currentTopic": "Hooks and Forms",
  "recommendedDifficulty": "INTERMEDIATE"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "studentId": "SJBIT-CS-2026-109",
  "alert": "ACUTE_REMEDIATION_REQUIRED",
  "mastery": {
    "modernJs": 41,
    "typescript": 35
  },
  "failedAttemptsCount": 5,
  "recommendedAction": "ASSIGN_FOUNDATIONAL_MICRO_LESSONS"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "studentId": "<b onmouseover=alert(1)>Student</b>",
  "mastery": {
    "allTopics": 999999
  },
  "quizAnswers": [
    {
      "questionId": 1,
      "selectedOption": -1,
      "timeSpentSeconds": -999
    }
  ]
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Student Responses   | ----> | Ingestion & Schema    | ----> | Adaptive Mastery &     |
| Quiz Attempts Feed  |       | Validator (Member 1)  |       | Pathway Engine (Memb 2)|
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Skill Tree & Quiz     | <---- | Question Bank REST &   |
| Score Bypass (M4)   |       | Interactive UI (M2)   |       | Milestone State (M3)   |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define student mastery schemas.
- Min 10-25: Write adaptive question difficulty progression logic.
- Min 25-45: Construct skill tree view, interactive quiz module, and mastery badges.
- Min 45-55: Test standard progress and remediation triggers.
- Min 55-60: Final build and swap prep.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Handover codebase to partner team.
- Min 05-25: Inject negative times, manipulate mastery levels via state inspection.
- Min 25-40: Defense locks down state mutations and validates quiz responses.
- Min 40-50: Retest adaptive progression.
- Min 50-60: Final scores and notes.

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
