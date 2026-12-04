# DAY 4 ENTERPRISE GROUP CHALLENGE 02: FINTECH ANTI-MONEY LAUNDERING (AML) & SUSPICIOUS ACTIVITY SENTINEL

**Target Domain:** Financial Technology & Regulatory Compliance  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_02_FINTECH_AML.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A global cross-border payments gateway handles over 400,000 transactions daily across Bengaluru, Singapore, London, and New York. Under RBI, FinCEN, and FATF guidelines, financial institutions must detect, freeze, and report structuring (smurfing), rapid movement of funds between offshore jurisdictions, sanctioned entity hits, and velocity anomalies within seconds.

The frontend AML Compliance Console provides compliance officers with an interactive investigation cockpit. The application analyzes incoming wire transactions, evaluates sanction watchlists (OFAC, UN, RBI), calculates AML Risk Scores (0-100), and enables single-click Suspicious Transaction Report (STR) filings with full immutable audit trails.

Frontend requirements:
1. High-throughput ledger stream showing timestamp, sender, recipient, amount, currency, and risk score.
2. Real-time AML rules engine running client-side heuristics (structuring detection: multiple transactions just under USD 10,000).
3. Interactive geographic routing visualization highlighting high-risk jurisdictions.
4. Compliance modal for freezing accounts, adding notes, and exporting cryptographic audit receipts.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for WireTransaction, CounterpartyEntity, AMLRiskAssessment, and SanctionHit. Zod schema enforcing ISO-4217 currency codes and positive decimal amounts. |
| **Member 2** | **Core Logic / Engine Architect** | AML risk calculation algorithm, structuring detector (smurfing pattern detection across rolling 60-minute window), and compliance dashboard state. |
| **Member 3** | **Integration & Persistence Lead** | REST API client simulating regulatory filing endpoints, localStorage persistence of compliance decisions, and exportable audit trail JSON generator. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Penetration and edge-case testing: currency conversion rounding exploits (fractional cent slippage), script injection in counterparty names, and negative transfer amounts. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Create Transaction and AMLScore interfaces in types.ts.
- Build validator that flags missing BIC/SWIFT or non-standard currency symbols.
- Generate Golden, High-Velocity, and Money-Mule adversarial JSON datasets.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateAmlRiskScore(tx: WireTransaction): AMLRiskAssessment.
- Develop TransactionLedgerTable and SanctionAlertBanner components.
- Build state store for frozen accounts and pending STR filings.

#### Member 3 – Integration & Persistence Lead
- Hook up simulated POST /api/v1/aml/file-str with mock response token.
- Implement audit trail logging with SHA-256 simulation in browser memory.
- Create automatic notification dispatcher when risk score > 85.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write automated test cases verifying structuring detection logic.
- Attack partner with rapid-fire 100 tx burst payloads and negative values.
- Verify accessibility of high-risk warning states and keyboard shortcuts for freeze actions.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "transactionId": "TXN-BLR-2026-88190",
  "timestamp": "2026-11-30T10:15:30Z",
  "sourceAccount": "AC-IN-9921405",
  "sourceEntity": "TechnoPark Solutions Pvt Ltd",
  "sourceCountry": "IND",
  "destinationAccount": "AC-GB-4412098",
  "destinationEntity": "CloudServer Hosting UK Ltd",
  "destinationCountry": "GBR",
  "amount": 4250.0,
  "currency": "USD",
  "paymentMethod": "SWIFT_WIRE",
  "calculatedRiskScore": 12,
  "sanctionHit": false,
  "status": "APPROVED"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "batchId": "SMURFING_BURST_KYC_ANOMALY",
  "investigationSubject": "Ghost Shell Logistics LLC",
  "transactions": [
    {
      "txId": "SMURF-01",
      "amount": 9950.0,
      "currency": "USD",
      "time": "10:01:00Z",
      "dest": "KY-991-OFFSHORE"
    },
    {
      "txId": "SMURF-02",
      "amount": 9980.0,
      "currency": "USD",
      "time": "10:02:15Z",
      "dest": "KY-991-OFFSHORE"
    },
    {
      "txId": "SMURF-03",
      "amount": 9920.0,
      "currency": "USD",
      "time": "10:04:00Z",
      "dest": "KY-991-OFFSHORE"
    },
    {
      "txId": "SMURF-04",
      "amount": 9990.0,
      "currency": "USD",
      "time": "10:05:40Z",
      "dest": "KY-991-OFFSHORE"
    }
  ],
  "expectedAlert": "STRUCTURING_THRESHOLD_BREACHED",
  "recommendedAction": "FREEZE_IMMEDIATE"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "transactionId": "TXN-HACK-000000000000000000000000000000000",
  "timestamp": "INVALID_DATE_3026-99-99",
  "sourceAccount": "<img src=x onerror=alert('CookieStolen:'+document.cookie)>",
  "sourceEntity": "' OR '1'='1' --",
  "sourceCountry": "ZZZ",
  "destinationAccount": "OFFSHORE-UNKNOWN",
  "destinationEntity": null,
  "destinationCountry": "NORTH_POLE",
  "amount": -1000000000.0,
  "currency": "BITCOIN_FAKE_TOKEN",
  "paymentMethod": "UNKNOWN_UNENCRYPTED"
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Wire Transaction    | ----> | Ingestion & Schema    | ----> | AML Heuristics Engine  |
| Stream / SWIFT Feed |       | Validator (Member 1)  |       | Structuring (Member 2) |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Compliance Cockpit    | <---- | Regulatory STR Filing  |
| Fuzzing (Member 4)  |       | UI & Table (Member 2) |       | & Ledger (Member 3)    |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Architecture alignment, verify ISO currency schemas and TypeScript definitions.
- Min 10-25: Implement AML risk calculation algorithm and smurfing window aggregator.
- Min 25-45: Construct live transactions table, risk badges, and Freeze/Investigate modal dialogue.
- Min 45-55: Validate golden and burst smurfing payloads; check localStorage audit trail persistence.
- Min 55-60: Final build verification, commit code, freeze candidate release for Red-Team testing.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with paired attacking team.
- Min 05-25: Execute negative amount injection, currency symbol tampering, and DOM XSS scripts.
- Min 25-40: Defense team implements strict number parsing, sanitized string output, and bounds checking.
- Min 40-50: Regression test with clean and adversarial data.
- Min 50-60: Final compliance review score exchange and report write-up.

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
