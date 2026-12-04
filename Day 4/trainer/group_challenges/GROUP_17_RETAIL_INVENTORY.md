# DAY 4 ENTERPRISE GROUP CHALLENGE 17: OMNICHANNEL RETAIL WAREHOUSE STOCK SYNCHRONIZATION & PREDICTIVE RESTOCKER

**Target Domain:** Retail Logistics & Intelligent Inventory Systems  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_17_RETAIL_INVENTORY.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

A national retail chain operates 120 brick-and-mortar superstores and an e-commerce fulfillment app. When stock runs low on fast-moving consumer goods (FMCG), discrepancy between warehouse physical inventory and e-commerce availability causes canceled orders and customer frustration.

The Retail Inventory Synchronization Workbench coordinates stock levels across retail stores and regional distribution centers, forecasts days-of-inventory-remaining using historical sales velocity, and triggers automated purchase orders.

Frontend requirements:
1. Omnichannel SKU inventory ledger across multiple physical stores.
2. Days-of-Inventory-Remaining calculation engine.
3. Automated reorder point threshold indicators.
4. One-click Purchase Order dispatch dialogue.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for ProductSku, StoreStock, SalesVelocity, and PurchaseOrder. |
| **Member 2** | **Core Logic / Engine Architect** | Stock exhaustion forecast engine, reorder trigger algorithm, and inventory table in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated ERP REST gateway, supplier PO dispatch, and inventory local cache store. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: zero daily sales velocity (division by zero), negative stock quantities, decimal inventory for discrete items, and screen-reader accessibility. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define Inventory and SKU interfaces.
- Build schema validator for stock updates.
- Create Golden, Stockout Emergency Surge, and Negative Inventory payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement calculateDaysOfInventory(stock: number, velocity: number): number.
- Build InventoryLedgerTable and ReorderModal components.
- Manage purchase order generation state.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/inventory/reorder endpoint.
- Implement stock alert notifications.
- Persist SKU stock records locally.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for days-of-inventory calculation.
- Attack partner with division by zero and negative quantities.
- Audit accessible table markup.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "sku": "SKU-BEV-ORGANIC-TEA",
  "title": "Nilgiri Organic Black Tea 500g",
  "unitPrice": 450,
  "warehouseStock": 1400,
  "storeStocks": [
    {
      "storeId": "STORE-JAYANAGAR",
      "stock": 45
    },
    {
      "storeId": "STORE-IND-NAGAR",
      "stock": 60
    }
  ],
  "dailySalesVelocity": 35,
  "daysRemaining": 43,
  "status": "ADEQUATELY_STOCKED"
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "sku": "SKU-BEV-ORGANIC-TEA",
  "alert": "IMPENDING_STOCKOUT_CRITICAL",
  "daysRemaining": 1.2,
  "recommendedAction": "DISPATCH_EXPEDITED_PO_5000_UNITS"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "sku": "<script>alert('StockHacked')</script>",
  "warehouseStock": -9999,
  "dailySalesVelocity": 0
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| POS Barcode Scan &  | ----> | Ingestion & Schema    | ----> | Stock Exhaustion &     |
| Warehouse RFID Feed |       | Validator (Member 1)  |       | Reorder Engine (Memb 2)|
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Omnichannel Ledger &  | <---- | ERP Reorder REST &     |
| Div-By-Zero Fuzz(M4)|       | Restock Modal (Memb 2)|       | Alert Webhook (Memb 3) |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define inventory and SKU schemas.
- Min 10-25: Write days-of-inventory and reorder threshold logic.
- Min 25-45: Construct inventory ledger table, stockout indicators, and reorder modal.
- Min 45-55: Validate standard and stockout emergency scenarios.
- Min 55-60: Tag v1.0-inventory and prep swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with partner team (Team 18 or circular ring with 19).
- Min 05-25: Inject zero velocity, negative stock quantities, and script tags.
- Min 25-40: Defense implements division-by-zero checks and positive stock clamps.
- Min 40-50: Retest and verify proper fallbacks.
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
