# DAY 4 – 2-HOUR ENTERPRISE HACKATHON INSTRUCTIONS & TIMELINE

**Course:** Advanced Frontend Engineering  
**Client:** SJBIT – 3rd Sem B.E. Students  
**Trainer:** Pavan (ParvaM Consul-tech Pvt. Ltd.)  
**Activity Duration:** Exactly 120 Minutes (2 Hours)

---

## TIMELINE BREAKDOWN

### PHASE 1: BUILD & DEPLOY (60 MINUTES)
- **00:00 - 00:10 | Architecture Alignment & Role Distribution:**
  - Member 1 sets up TypeScript models in `types.ts`.
  - Member 2 sketches component hierarchy and core logic.
  - Member 3 connects mock storage / REST endpoints.
  - Member 4 prepares testing scripts and edge-case templates.
- **00:10 - 00:30 | Core Engineering Sprint:**
  - Build UI layout, state hooks, and calculation algorithms.
  - Connect live payload inputs to the component tree.
- **00:30 - 00:45 | Integration & Feature Freeze:**
  - Wire Member 1's validation with Member 2's components and Member 3's persistence.
  - Run Golden-Path and Emergency Surge test payloads.
- **00:45 - 00:55 | Defensive Hardening:**
  - Member 4 runs internal fuzzing; team patches obvious null-pointer bugs.
- **00:55 - 01:00 | Release Tagging:**
  - Git commit: `feat(day4): complete release candidate v1.0`.
  - Export test URLs or local endpoints for Red-Team swap.

---

### PHASE 2: RED-TEAM PENETRATION & REMEDIATION (60 MINUTES)
- **01:00 - 01:05 | Swap Exchange:**
  - Clone or access partner team's workspace as designated in `INDEX_AND_SWAP_GUIDE.md`.
- **01:05 - 01:25 | Red-Team Penetration Phase:**
  - Attacking team injects Adversarial payloads (XSS, numeric overflows, invalid dates, rapid concurrent requests).
  - Document all crashes in a shared bug report.
- **01:25 - 01:45 | Blue-Team Rapid Defense & Patching:**
  - Defending team pulls reports, implements React Error Boundaries, input clamping, and sanitizers.
  - Re-run failing tests.
- **01:45 - 01:55 | Re-test & Verification:**
  - Attacking team validates patches.
- **01:55 - 02:00 | Score Reconciliation & Wrap-Up:**
  - Complete the 100-point evaluation sheet and submit to Pavan.

---

## 100-POINT SCORING RUBRIC SUMMARY

1. **Architecture & TypeScript Contracts:** 20 Points
2. **Business Engine & State Execution:** 25 Points
3. **UI/UX, Responsiveness & Accessibility:** 20 Points
4. **Defensive Stability (Surviving Red-Team):** 20 Points
5. **Team Collaboration & Version Control:** 15 Points
