# DAY 4 ENTERPRISE GROUP CHALLENGE 09: HIGH-CONCURRENCY FLASH-SALE INVENTORY RESERVATION & ANTI-BOT SENTINEL

**Target Domain:** Retail E-Commerce & High-Volume Transaction Systems  
**Curriculum Alignment:** Day 4 Advanced Frontend Engineering (SJBIT / ParvaM)  
**Deliverable Directory:** `Day 4/group_challenges/GROUP_09_ECOMMERCE_FLASH.md`

---

## 1. ENTERPRISE SCENARIO & BUSINESS CONTEXT

During mega flash sales (such as Diwali or Black Friday), 50,000 shoppers attempt to purchase 1,000 limited-edition electronics items simultaneously. Concurrency collisions, inventory overselling, race conditions in cart reservation, and automated scalper bot scripts threaten checkout stability.

The Flash-Sale Operations Console provides inventory managers with live SKU stock counters, cart hold expirations (300-second reservation timers), bot detection challenge metrics, and immediate order fulfillment throttling.

Frontend requirements:
1. Live inventory counter with millisecond updates and optimistic reservation deductions.
2. 5-minute countdown reservation timer per item added to cart.
3. Bot traffic heuristics indicator (keystroke velocity, click interval entropy).
4. Checkout drawer with simulated payment authorization.

---

## 2. FOUR-MEMBER ACCOUNTABILITY MATRIX

| Member | Professional Title | Primary Architectural Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Ingestion & Schema Architect** | TypeScript definitions for FlashProduct, InventoryReservation, CartItem, and BotTelemetry. |
| **Member 2** | **Core Logic / Engine Architect** | Inventory reservation state machine, cart timer expiry engine, and checkout UI components in React. |
| **Member 3** | **Integration & Persistence Lead** | Simulated checkout REST API, idempotency key generation, and reservation sync in sessionStorage. |
| **Member 4** | **QA, Edge-Case & Red-Team Lead** | Edge cases: duplicate submit clicks, expired timer race conditions, negative quantity carts, and scalper bot emulation. |

### Specific Member Deliverables:

#### Member 1 – Ingestion & Schema Architect
- Define FlashSale types and cart interfaces.
- Build schema validator for checkout payloads.
- Generate Golden, Oversell Surge, and Bot Attack payloads.

#### Member 2 – Core Logic / Engine Architect
- Implement reserveItemWithLock(sku: string): boolean.
- Build FlashProductCard and CartReservationDrawer components.
- Manage countdown timers and automatic stock releases.

#### Member 3 – Integration & Persistence Lead
- Build simulated POST /api/v1/cart/reserve with idempotency keys.
- Implement timer recovery on page reload via sessionStorage.
- Dispatch out-of-stock toast notifications.

#### Member 4 – QA, Edge-Case & Red-Team Lead
- Write unit tests for inventory counter decrement limits.
- Attack partner with multi-tab rapid checkout requests.
- Verify accessible countdown announcements for screen readers.

---

## 3. THREE MANDATORY TEST PAYLOADS

### A. Golden-Path Production Payload (Nominal Operational State)
```json
{
  "sku": "PHONE-PRO-2026-TITANIUM",
  "title": "Ultra Smartphone 256GB - Flash Edition",
  "originalPrice": 89999,
  "salePrice": 49999,
  "availableStock": 420,
  "reservedStock": 180,
  "cartReservation": {
    "reservationId": "RSV-99214",
    "reservedUntil": "2026-11-30T11:35:00Z",
    "quantity": 1
  }
}
```

### B. High-Volume / Emergency Surge Payload (Stress State)
```json
{
  "sku": "PHONE-PRO-2026-TITANIUM",
  "alert": "INVENTORY_EXHAUSTION_CRITICAL",
  "availableStock": 2,
  "pendingCartRequests": 18400,
  "recommendedAction": "ENGAGE_VIRTUAL_WAITING_ROOM"
}
```

### C. Malformed / Adversarial Red-Team Attack Payload (Penetration State)
```json
{
  "sku": "PHONE-PRO-2026-TITANIUM",
  "cartReservation": {
    "reservationId": "BOT-SPAM-ATTACK",
    "reservedUntil": "1970-01-01T00:00:00Z",
    "quantity": -500,
    "clientToken": "<script>stealSession()</script>"
  }
}
```

---

## 4. DOMAIN ARCHITECTURE & DATA FLOW

```text
+---------------------+       +-----------------------+       +------------------------+
| Customer Cart &     | ----> | Ingestion & Schema    | ----> | Inventory Lock & Timer |
| Reservation Requests|       | Validator (Member 1)  |       | Engine (Member 2)      |
+---------------------+       +-----------------------+       +------------------------+
                                                                          |
                                                                          v
+---------------------+       +-----------------------+       +------------------------+
| Red-Team QA & Audit | <---- | Product Flash Page &  | <---- | Idempotent Checkout    |
| Race Conditions (M4)|       | Cart Drawer (Member 2)|       | REST API (Member 3)    |
+---------------------+       +-----------------------+       +------------------------+
```

---

## 5. HOUR 1 – BUILD & DEPLOY PROTOCOL (60 MINUTES)

- Min 00-10: Define flash sale and cart interfaces.
- Min 10-25: Implement inventory locking and 5-min expiration countdown.
- Min 25-45: Construct flash sale item card, real-time counter, and cart drawer.
- Min 45-55: Validate normal reservations and stock exhaustion behavior.
- Min 55-60: Build v1.0-flash release and prepare swap.

---

## 6. HOUR 2 – RED-TEAM SWAP & PENETRATION PROTOCOL (60 MINUTES)

- Min 00-05: Swap codebase with red-team partner.
- Min 05-25: Attempt negative cart quantities, double checkout clicks, and timer freeze hacks.
- Min 25-40: Defense implements strict positive bounds and idempotent checkout checks.
- Min 40-50: Retest and verify zero overselling.
- Min 50-60: Final review.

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
