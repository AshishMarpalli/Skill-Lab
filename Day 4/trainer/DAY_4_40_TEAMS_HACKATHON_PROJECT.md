# ==============================================================================
# SJB INSTITUTE OF TECHNOLOGY (AUTONOMOUS)
# Department of Computer Science & Engineering
# 5-Day Intensive Bootcamp: Advanced Frontend Engineering (React + TypeScript)
# Delivered in Partnership with ParvaM Consul-tech Pvt. Ltd.
# ==============================================================================
# DAY 1 CAPSTONE HACKATHON: 40-TEAM ENTERPRISE ARCHITECTURE CHALLENGE
# Time Allotted: Exactly 2 Hours (120 Minutes)
# Participants: 40 Student Teams (2 Members Per Team | Pair Engineering Model | 80 Students Total)
# Allowed Tools: VS Code, Node.js, Vite, TypeScript, Git, AI Assistants (ChatGPT, Claude, Copilot, Gemini)
# ==============================================================================

## 📌 Executive Summary & Challenge Rules

### The Reality: You Will Use AI — And That Is Exactly the Test!
In modern software engineering, professional developers use AI tools every day. However, **AI frequently produces shallow, buggy code with subtle edge-case failures, illegal mutations, and runtime crashes** when faced with strict architectural constraints.

Your team will be evaluated not on whether you typed every character by hand, but on your **architectural mastery, TypeScript strictness, immutability guarantees, and ability to debug and verify enterprise code under a strict 2-hour deadline.**

---

## ⏱️ 2-Hour Time Budget & Sprint Milestones

| Sprint Phase | Time Allotted | Target Deliverable | Verification Check |
|---|---|---|---|
| **Phase 1: Architecture & Contracts** | 00:00 - 00:20 (20 min) | Define strict TypeScript `interface`, `type` unions, and `enum`s. Zero `any` allowed! | `npx tsc --noEmit` exits with 0 errors |
| **Phase 2: Immutable Data Engine** | 00:20 - 00:50 (30 min) | Implement pure functions using `...spread`, `.map()`, `.filter()`. Zero `.push()` or mutations! | Verify original state object remains untouched in memory |
| **Phase 3: Async Engine & Error Handling** | 00:50 - 01:15 (25 min) | Build Promise-based asynchronous fetcher with simulated network latency & error handling. | Handles both 200 SUCCESS and 500 ERROR states cleanly |
| **Phase 4: Component Tree & Virtual DOM** | 01:15 - 01:40 (25 min) | Build the Component Node Tree structure (`layout` → `widget` → `atom`) and `renderToString()`. | Indented hierarchy printed to console or rendered to screen |
| **Phase 5: Build, Test & Live Demo** | 01:40 - 02:00 (20 min) | Run production build (`npm run build`), verify terminal output, and stage Git commit. | Live demo ready for the Lead Corporate Trainer |

---

## 📊 Evaluation Rubric (100 Points Total)

| Evaluation Criteria | Maximum Points | Passing Standard |
|---|---|---|
| **1. Strict Type Safety** | 20 Points | All domain entities modeled with strict TypeScript interfaces and union types. **Zero usage of `any`**; strict compiler checks pass. |
| **2. Pure Functions & Immutability** | 20 Points | State modifications strictly use `[...spread]`, `{...spread}`, `.map()`, and `.filter()`. Original state arrays remain byte-identical before and after updates. |
| **3. Asynchronous Pipeline & Error States** | 20 Points | Non-blocking execution using `async/await` and Promises. Clean error handling with `try/catch` and UI fallback states during network latency. |
| **4. Component Hierarchy & Atomic Design** | 20 Points | Clean parent-child composition adhering to Atomic Design (`layout` container, `widget` sections, `atom` metric indicators). |
| **5. Live Execution, Terminal & Build** | 20 Points | Project builds cleanly with `npm run build` in under 5 seconds. Working terminal demo executed via `npx tsx` during viva review. |

---

## 🛡️ The AI Trap: 3 Critical Edge Cases to Watch Out For!
When asking AI to write this code, AI typically creates these **3 fatal bugs** that will cost your team marks:
1. **The Shallow Copy Mutation Trap:** When updating nested arrays inside an object (e.g. `student.skills`), doing `{ ...student, skills: student.skills }` DOES NOT clone the inner array! Modifying it mutates the original data. You MUST do `{ ...student, skills: [...student.skills, newSkill] }`.
2. **The Missing Await Trap:** AI frequently omits `await` inside loops or chained operations, causing functions to return unresolved `Promise { <pending> }` objects instead of the actual data payload.
3. **The Loose Union Trap:** AI defaults to `string` instead of strict string literal unions (e.g., using `status: string` instead of `status: 'HEALTHY' | 'CRITICAL' | 'OBSERVATION'`). Strict typing is mandatory!

---

## 🚀 The 40 Team Project Assignments

Every team has a unique enterprise domain, required data model, business logic challenge, and AI-resistant edge-case twist. Find your assigned team number below:

---

### 🏥 Sector 1: Healthcare & Biomedical Telemetry (Teams 01 – 05)

#### 🔹 TEAM 01: SJBIT Smart ICU Vitals & Triage Telemetry
- **Domain:** Real-time patient telemetry monitoring in emergency care.
- **Data Model:**
  ```typescript
  export type TriageLevel = 'IMMEDIATE' | 'URGENT' | 'STABLE';
  export interface VitalTelemetry {
    patientId: string;
    bedNumber: string;
    heartRate: number;      // BPM (e.g. 78)
    oxygenSaturation: number; // Percentage (e.g. 98)
    triageLevel: TriageLevel;
    readingTimestamp: Date;
    alertFlags: string[];
  }
  ```
- **Business Logic Requirement:** Write an immutable pure function `evaluateTriage(vitals: VitalTelemetry[]): VitalTelemetry[]` that immutably updates `triageLevel` to `'IMMEDIATE'` and appends `'HYPOXIA_ALERT'` to `alertFlags` if `oxygenSaturation < 90`.
- **Async Requirement:** `simulateTelemetryStream(): Promise<VitalTelemetry[]>` with 800ms simulated latency and 15% probability of sensor network disconnection (`SENSOR_OFFLINE_503`).
- **AI-Resistant Twist:** Ensure `alertFlags` is deeply copied; pushing directly into `vital.alertFlags` is strictly penalized!

#### 🔹 TEAM 02: Neonatal Incubator Micro-Climate Controller
- **Domain:** Precision temperature, humidity, and oxygen control for premature infants.
- **Data Model:**
  ```typescript
  export type IncubatorMode = 'HEATING' | 'COOLING' | 'STEADY';
  export interface IncubatorPod {
    podId: string;
    infantId: string;
    chamberTempCelsius: number; // e.g. 36.5
    humidityPercent: number;    // e.g. 65
    targetTempCelsius: number;  // e.g. 37.0
    mode: IncubatorMode;
    safetyInterlocksPassed: boolean;
  }
  ```
- **Business Logic Requirement:** Write `adjustClimate(pods: IncubatorPod[], podId: string): IncubatorPod[]` using `.map()` that computes `targetTempCelsius - chamberTempCelsius` and sets `mode` to `'HEATING'` if difference > 0.5°C.
- **Async Requirement:** `fetchIncubatorStatus(): Promise<IncubatorPod[]>` with 600ms latency and timeout error handling.
- **AI-Resistant Twist:** Guard against temperature values exceeding 40.0°C; throw a typed `ThermalRunawayError`.

#### 🔹 TEAM 03: Automated Cardiac Defibrillator Readiness Sentinel
- **Domain:** IoT battery and capacitor charge tracking across hospital AED units.
- **Data Model:**
  ```typescript
  export type CapacitorStatus = 'FULLY_CHARGED' | 'CHARGING' | 'DEPLETED';
  export interface DefibrillatorUnit {
    serialNumber: string;
    locationWing: 'NORTH_WING' | 'SOUTH_WING' | 'EMERGENCY_ICU';
    batteryPercent: number;
    capacitorStatus: CapacitorStatus;
    selfTestPassed: boolean;
    lastInspectionDate: string;
  }
  ```
- **Business Logic Requirement:** Write `flagDefibrillatorsForService(units: DefibrillatorUnit[]): DefibrillatorUnit[]` that returns only units requiring immediate maintenance (`batteryPercent < 20 || !selfTestPassed`).
- **Async Requirement:** Asynchronously fetch telemetry from all 3 hospital wings concurrently using `Promise.all()`.
- **AI-Resistant Twist:** If any wing rejects, the system must not crash; use `Promise.allSettled()` to preserve data from the remaining wings.

#### 🔹 TEAM 04: Hospital Cryogenic Oxygen Tank Telemetry
- **Domain:** Monitoring liquid oxygen reserves and pipeline pressure across campus wards.
- **Data Model:**
  ```typescript
  export type ValvePosition = 'OPEN' | 'THROTTLED' | 'CLOSED';
  export interface CryoTank {
    tankId: string;
    liquidVolumeLitres: number;
    headPressureBar: number;
    flowRateLitresPerMin: number;
    valvePosition: ValvePosition;
    daysOfReserveRemaining: number;
  }
  ```
- **Business Logic Requirement:** Immutably calculate `daysOfReserveRemaining = liquidVolumeLitres / (flowRateLitresPerMin * 60 * 24)` and update `valvePosition` to `'THROTTLED'` if `headPressureBar > 15.0`.
- **Async Requirement:** Simulate telemetry polling every 1000ms with error state recovery.
- **AI-Resistant Twist:** Prevent division by zero if `flowRateLitresPerMin === 0`; return `Infinity` or safe fallback.

#### 🔹 TEAM 05: Robotic Surgical Suite Arm Calibration Sentinel
- **Domain:** Multi-axis joint alignment and latency telemetry for laparoscopic surgical robots.
- **Data Model:**
  ```typescript
  export type ArmHealth = 'OPTIMAL' | 'DEGRADED' | 'LOCKED';
  export interface RobotJoint {
    jointIndex: 1 | 2 | 3 | 4 | 5 | 6;
    angularDeviationMicrons: number;
    motorTempCelsius: number;
    hapticFeedbackLatencyMs: number;
    jointHealth: ArmHealth;
  }
  ```
- **Business Logic Requirement:** Write `calibrateJoints(joints: RobotJoint[]): RobotJoint[]` that locks any joint (`jointHealth: 'LOCKED'`) if `hapticFeedbackLatencyMs > 12ms` or `motorTempCelsius > 65°C`.
- **Async Requirement:** Simulate real-time optical tracking calibration with `async/await`.
- **AI-Resistant Twist:** Joint indices are strictly typed as `1 | 2 | 3 | 4 | 5 | 6`. Enforce bounds checking.

---

### 🚌 Sector 2: Smart Campus & Autonomous Mobility (Teams 06 – 10)

#### 🔹 TEAM 06: SJBIT Autonomous Electric Shuttle Fleet Manager
- **Domain:** Live telemetry, battery state of charge (SoC), and passenger stops for autonomous campus shuttles.
- **Data Model:**
  ```typescript
  export type ShuttleStatus = 'IN_TRANSIT' | 'CHARGING' | 'MAINTENANCE_REQUIRED';
  export interface CampusShuttle {
    shuttleId: string;
    currentStation: 'CAMPUS_GATE_1' | 'ADMIN_BLOCK' | 'CSE_BLOCK' | 'CENTRAL_LIBRARY' | 'HOSTEL_MESS';
    batterySoC: number; // 0 to 100
    passengerCount: number;
    maxCapacity: number;
    status: ShuttleStatus;
    gpsCoordinates: { latitude: number; longitude: number };
  }
  ```
- **Business Logic Requirement:** Write `dispatchShuttle(fleet: CampusShuttle[], shuttleId: string, nextStation: CampusShuttle['currentStation']): CampusShuttle[]` that immutably moves the shuttle, deducts 3% battery, and updates status to `'CHARGING'` if `batterySoC < 15%`.
- **Async Requirement:** `simulateGpsStream(): Promise<CampusShuttle[]>` with random passenger boarding.
- **AI-Resistant Twist:** Ensure `gpsCoordinates` nested object is spread immutably `{ ...shuttle, gpsCoordinates: { ...shuttle.gpsCoordinates } }`.

#### 🔹 TEAM 07: Smart Campus Solar Microgrid & BESS Dispatcher
- **Domain:** Tracking rooftop solar generation, battery energy storage (BESS), and hostel power load.
- **Data Model:**
  ```typescript
  export type GridMode = 'ISLANDED' | 'GRID_TIED' | 'DIESEL_BACKUP';
  export interface MicrogridNode {
    substationId: string;
    solarGenerationKw: number;
    campusDemandKw: number;
    batteryBankKwH: number;
    gridMode: GridMode;
    netExportKw: number;
  }
  ```
- **Business Logic Requirement:** Immutably calculate `netExportKw = solarGenerationKw - campusDemandKw`. If negative and battery < 20%, switch mode to `'DIESEL_BACKUP'`.
- **Async Requirement:** Asynchronous solar irradiance data feed with random cloud cover fluctuation simulation.
- **AI-Resistant Twist:** Prevent floating point precision errors (e.g. `0.1 + 0.2 === 0.30000000000000004`) using `Math.round(val * 100) / 100`.

#### 🔹 TEAM 08: Autonomous Campus Delivery Drone Fleet Sentinel
- **Domain:** Payload delivery, wind drift telemetry, and geofencing between campus laboratories.
- **Data Model:**
  ```typescript
  export type FlightState = 'IDLE' | 'CRUISING' | 'HOVERING' | 'RETURN_TO_HOME';
  export interface DeliveryDrone {
    droneTag: string;
    altitudeMeters: number;
    payloadWeightKg: number;
    remainingFlightTimeMinutes: number;
    flightState: FlightState;
    geofenceBreached: boolean;
  }
  ```
- **Business Logic Requirement:** Write `verifyFlightSafety(drones: DeliveryDrone[]): DeliveryDrone[]` that immediately triggers `'RETURN_TO_HOME'` if `remainingFlightTimeMinutes < 5` or `geofenceBreached === true`.
- **Async Requirement:** Simulate live telemetry updates with asynchronous Promise intervals.
- **AI-Resistant Twist:** Altitude cannot be negative; enforce invariant constraints in the updater.

#### 🔹 TEAM 09: Campus RFID Smart Parking Allocation Engine
- **Domain:** Multi-level parking slot detection, EV charger reservations, and faculty/student access gates.
- **Data Model:**
  ```typescript
  export type SlotTier = 'FACULTY_RESERVED' | 'EV_CHARGING' | 'GENERAL_STUDENT';
  export interface ParkingSlot {
    slotNumber: string;
    tier: SlotTier;
    isOccupied: boolean;
    vehiclePlateNumber?: string;
    occupiedSince?: Date;
    hourlyRateInr: number;
  }
  ```
- **Business Logic Requirement:** Write `allocateSlot(slots: ParkingSlot[], tier: SlotTier, plateNumber: string): ParkingSlot[]` that immutably finds the first vacant slot of matching tier and mounts the vehicle plate.
- **Async Requirement:** Simulate gate barrier sensor with Promise resolving in 500ms.
- **AI-Resistant Twist:** If all slots of a tier are full, throw a typed `NoSlotAvailableException` without modifying the array.

#### 🔹 TEAM 10: Smart Hostel Dining Waste & Nutrition Telemetry
- **Domain:** Measuring daily food waste, student footfall, and calorie metrics across mess counters.
- **Data Model:**
  ```typescript
  export interface MessCounter {
    counterId: string;
    mealType: 'BREAKFAST' | 'LUNCH' | 'SNACKS' | 'DINNER';
    dishesServedCount: number;
    organicWasteKg: number;
    averageMealRating: number;
    targetWasteThresholdKg: number;
    isAlertTriggered: boolean;
  }
  ```
- **Business Logic Requirement:** Write an immutable analyzer that compares `organicWasteKg` against `targetWasteThresholdKg` and flags counters needing chef intervention.
- **Async Requirement:** Asynchronous ingestion of scale sensor data across 4 campus dining halls.
- **AI-Resistant Twist:** Rating must be strictly clamped between 1.0 and 5.0.

---

### 🎓 Sector 3: VTU Academic & Examination Ledger (Teams 11 – 15)

#### 🔹 TEAM 11: VTU Autonomous Examination Hall Seating & Barcode Allocator
- **Domain:** Cryptographic seating arrangement and question paper barcode mapping for semester exams.
- **Data Model:**
  ```typescript
  export type ExamStatus = 'SEATED' | 'PAPER_ISSUED' | 'COLLECTED' | 'MALPRACTICE_FLAGGED';
  export interface ExamDeskRecord {
    usn: string;               // e.g. '1JB24CS001'
    deskCode: string;          // e.g. 'LH-201-D14'
    subjectCode: string;       // e.g. '21CS32'
    bookletBarcode: string;    // e.g. 'VTU-BC-99214'
    examStatus: ExamStatus;
    invigilatorSignature: boolean;
  }
  ```
- **Business Logic Requirement:** Write `flagMalpractice(desks: ExamDeskRecord[], usn: string): ExamDeskRecord[]` that immutably updates status and invalidates `invigilatorSignature`.
- **Async Requirement:** Simulate biometric USN verification with network latency and 10% timeout.
- **AI-Resistant Twist:** USN must strictly match regex `/^1JB[0-9]{2}[A-Z]{2}[0-9]{3}$/`. Reject invalid USNs at the interface boundary.

#### 🔹 TEAM 12: Faculty Appraisal & CIE Rubric Score Engine
- **Domain:** Continuous Internal Evaluation (CIE) calculation, laboratory marks, and attendance criteria.
- **Data Model:**
  ```typescript
  export interface StudentCieScore {
    usn: string;
    studentName: string;
    ia1Marks: number; // 0 to 20
    ia2Marks: number; // 0 to 20
    assignmentScore: number; // 0 to 10
    attendancePercentage: number;
    eligibilityStatus: 'ELIGIBLE' | 'SHORTAGE_CONDONABLE' | 'DETAINED';
    totalCie: number; // 0 to 50
  }
  ```
- **Business Logic Requirement:** Write `computeCieAndEligibility(records: StudentCieScore[]): StudentCieScore[]` that immutably calculates `totalCie = ia1Marks + ia2Marks + assignmentScore` and sets status to `'DETAINED'` if attendance < 75%.
- **Async Requirement:** Asynchronously fetch marks from college database mock.
- **AI-Resistant Twist:** Individual marks must be validated so `ia1Marks` never exceeds 20.

#### 🔹 TEAM 13: Campus Placements & Eligibility Shortlisting Sentinel
- **Domain:** Filtering 500 student profiles for Tier-1 company campus drives based on backlogs and CGPA.
- **Data Model:**
  ```typescript
  export interface PlacementCandidate {
    usn: string;
    name: string;
    department: 'CSE' | 'ISE' | 'ECE' | 'AIML';
    cgpa: number;
    activeBacklogsCount: number;
    dreamTierEligible: boolean;
    appliedCompanies: string[];
  }
  ```
- **Business Logic Requirement:** Write `filterAndTagCandidates(candidates: PlacementCandidate[], minCgpa: number, maxBacklogs: number): PlacementCandidate[]` that updates `dreamTierEligible` immutably.
- **Async Requirement:** Simulate company API candidate submission with `Promise`.
- **AI-Resistant Twist:** When adding a company to `appliedCompanies`, never mutate the array in-place.

#### 🔹 TEAM 14: VTU National Academic Depository (NAD) Certificate Issuer
- **Domain:** Issuing digital degree certificates with SHA-256 hash digests and verification status.
- **Data Model:**
  ```typescript
  export interface AcademicDegree {
    degreeId: string;
    graduateUsn: string;
    graduationYear: number;
    major: string;
    certificateHash: string;
    isVerifiedByRegistrar: boolean;
    blockchainTxId?: string;
  }
  ```
- **Business Logic Requirement:** Immutably sign and verify student degrees, stamping simulated blockchain transaction hashes.
- **Async Requirement:** Simulate cryptographic hashing with 500ms delay.
- **AI-Resistant Twist:** Enforce valid 64-character hexadecimal check on `certificateHash`.

#### 🔹 TEAM 15: Central Library RFID Book Circulation & Overdue Ledger
- **Domain:** Book checkout, auto-calculated overdue fines, and reservation queuing.
- **Data Model:**
  ```typescript
  export interface BookCirculationRecord {
    isbn: string;
    title: string;
    borrowerUsn: string;
    checkoutDate: Date;
    dueDate: Date;
    fineInr: number;
    isOverdue: boolean;
  }
  ```
- **Business Logic Requirement:** Write `calculateOverdueFines(records: BookCirculationRecord[], currentDate: Date): BookCirculationRecord[]` that calculates `fineInr = overdueDays * 5` immutably.
- **Async Requirement:** Simulate RFID gate scanner stream.
- **AI-Resistant Twist:** Handle dates safely without timezone skew bugs.

---

### 💳 Sector 4: FinTech & Campus Micro-Payments (Teams 16 – 20)

#### 🔹 TEAM 16: SJBIT Campus NFC Smart Card Wallet & UPI Gateway
- **Domain:** Cashless payments across canteen, stationery store, and reprographic centers.
- **Data Model:**
  ```typescript
  export type TxStatus = 'SUCCESS' | 'FAILED' | 'REVERSED';
  export interface WalletTransaction {
    txId: string;
    cardUid: string;
    amountInr: number;
    merchantId: 'CANTEEN_COUNTER_1' | 'LIBRARY_FINE' | 'STATIONERY_SHOP' | 'HOSTEL_MESS';
    timestamp: Date;
    status: TxStatus;
    remainingBalanceInr: number;
  }
  ```
- **Business Logic Requirement:** Write `deductBalance(currentBalance: number, amount: number, tx: WalletTransaction): { updatedBalance: number; newTx: WalletTransaction }` ensuring balance never drops below zero.
- **Async Requirement:** Simulate 2-second bank payment gateway handshake with 20% random network drop simulation.
- **AI-Resistant Twist:** Double-spend prevention: ensure duplicate `txId` is rejected.

#### 🔹 TEAM 17: Autonomous Micro-ATM & Hostel Cash Ledger
- **Domain:** Tracking emergency cash dispersals, student daily withdrawal caps, and vault cash reserves.
- **Data Model:**
  ```typescript
  export interface MicroAtmSession {
    terminalId: string;
    studentUsn: string;
    requestedAmountInr: number;
    vaultCashAvailableInr: number;
    dailyLimitRemainingInr: number;
    dispenseApproved: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably validate withdrawal requests against daily limits and vault balances.
- **Async Requirement:** PIN verification simulation with 3-attempt lock.
- **AI-Resistant Twist:** Withdrawal amount must be a multiple of 100.

#### 🔹 TEAM 18: Campus Event Ticketing & QR Pass Anti-Counterfeit Engine
- **Domain:** College fest ticket sales, VIP passes, and cryptographic QR code anti-duplication.
- **Data Model:**
  ```typescript
  export interface FestTicket {
    ticketId: string;
    eventName: string;
    attendeeUsn: string;
    tier: 'STUDENT_PASS' | 'VIP_BACKSTAGE' | 'FACULTY_GUEST';
    qrSignature: string;
    isScannedAtGate: boolean;
    gateEntryTimestamp?: Date;
  }
  ```
- **Business Logic Requirement:** Write `scanTicketAtTurnstile(tickets: FestTicket[], qrSig: string): FestTicket[]` that marks ticket as scanned and rejects already scanned tickets with an error message.
- **Async Requirement:** Turnstile optical scanner simulation.
- **AI-Resistant Twist:** Prevent multiple entries with the same `qrSignature`.

#### 🔹 TEAM 19: Student Startup Micro-Incubation Grant Ledger
- **Domain:** Tracking R&D seed grants, phase milestones, and expenditure invoices for student startups.
- **Data Model:**
  ```typescript
  export interface StartupGrant {
    projectId: string;
    startupName: string;
    totalSanctionedInr: number;
    disbursedInr: number;
    milestonePhase: 1 | 2 | 3;
    isAuditCleared: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably disburse funds upon verified milestone phase completion.
- **Async Requirement:** Faculty mentor review approval simulation.
- **AI-Resistant Twist:** Total disbursed cannot exceed total sanctioned.

#### 🔹 TEAM 20: Campus Peer-to-Peer Book & Calculator Lending Escrow
- **Domain:** Micro-deposits for engineering textbook and scientific calculator loans between students.
- **Data Model:**
  ```typescript
  export interface EscrowAgreement {
    agreementId: string;
    lenderUsn: string;
    borrowerUsn: string;
    depositAmountInr: number;
    itemDescription: string;
    state: 'FUNDS_LOCKED' | 'ITEM_RETURNED' | 'DISPUTED';
  }
  ```
- **Business Logic Requirement:** Write state transition machine from `FUNDS_LOCKED` to `ITEM_RETURNED` immutably.
- **Async Requirement:** Peer acknowledgment handshake simulation.
- **AI-Resistant Twist:** Escrow state transitions must be strictly unidirectional.

---

### 🌐 Sector 5: IoT & Environmental Sensor Networks (Teams 21 – 25)

#### 🔹 TEAM 21: SJBIT Campus Air Quality Index (AQI) Sentinel
- **Domain:** Real-time PM2.5, PM10, CO2, and temperature monitoring across campus intersections.
- **Data Model:**
  ```typescript
  export type AqiCategory = 'GOOD' | 'MODERATE' | 'POOR' | 'HAZARDOUS';
  export interface AqiSensorNode {
    sensorId: string;
    locationZone: 'CAMPUS_GATE' | 'PLAYGROUND' | 'CHEMISTRY_LAB' | 'CLASSROOM_BLOCK';
    pm25Level: number; // mcg/m3
    co2Ppm: number;
    calculatedAqi: number;
    category: AqiCategory;
    exhaustFansTriggered: boolean;
  }
  ```
- **Business Logic Requirement:** Calculate `calculatedAqi` and update `category` to `'HAZARDOUS'` if `co2Ppm > 1200`, setting `exhaustFansTriggered: true`.
- **Async Requirement:** Ingest sensor telemetry stream asynchronously with jitter simulation.
- **AI-Resistant Twist:** Calibration offset calculation must handle negative baseline drifts without crashing.

#### 🔹 TEAM 22: Smart Campus Water Sump & Overhead Tank Telemetry
- **Domain:** Ultrasonic water depth sensors, pump motor automation, and overflow prevention.
- **Data Model:**
  ```typescript
  export interface WaterTankNode {
    tankId: string;
    capacityLitres: number;
    currentVolumeLitres: number;
    inflowLitresPerSec: number;
    pumpMotorActive: boolean;
    overflowWarning: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably calculate fill percentage and turn off pump motor if volume exceeds 95% capacity.
- **Async Requirement:** Simulate motor relay communication with delay.
- **AI-Resistant Twist:** Guard against negative volume readings caused by sensor echo bounces.

#### 🔹 TEAM 23: Earthquake Early Warning & Structural Health Accelerometer
- **Domain:** Seismic vibration telemetry on campus multi-story buildings and bridge walkways.
- **Data Model:**
  ```typescript
  export interface AccelerometerNode {
    nodeId: string;
    buildingBlock: 'CSE_BLOCK' | 'CIVIL_LAB' | 'BOYS_HOSTEL';
    vibrationGForce: number;
    frequencyHz: number;
    structuralStressIndex: number;
    sirenActivated: boolean;
  }
  ```
- **Business Logic Requirement:** Write `evaluateSeismicThreat(nodes: AccelerometerNode[]): AccelerometerNode[]` that activates siren if `vibrationGForce > 0.35g`.
- **Async Requirement:** Real-time waveform telemetry stream.
- **AI-Resistant Twist:** Accelerometer reading requires absolute value computation `Math.abs()`.

#### 🔹 TEAM 24: Smart Agriculture Greenhouse & Soil Moisture Controller
- **Domain:** Botanical garden soil moisture, drip irrigation solenoid valves, and UV spectrum lighting.
- **Data Model:**
  ```typescript
  export interface GreenhouseZone {
    zoneId: string;
    soilMoisturePercent: number;
    ambientHumidity: number;
    solenoidValveOpen: boolean;
    waterConsumptionLitresToday: number;
  }
  ```
- **Business Logic Requirement:** Immutably trigger solenoid valves when soil moisture drops below 30%.
- **Async Requirement:** Weather forecast API simulation to avoid watering before expected rain.
- **AI-Resistant Twist:** Cumulative water counter must accurately increment without string concatenation bugs.

#### 🔹 TEAM 25: Campus Noise Pollution & Silent Zone Sentinel
- **Domain:** Decibel level tracking in library reading rooms, examination halls, and hospital clinics.
- **Data Model:**
  ```typescript
  export interface DecibelSensor {
    sensorId: string;
    roomTag: 'LIBRARY_READING_ROOM' | 'EXAM_HALL_1' | 'AUDITORIUM';
    soundPressureDb: number;
    violationCount: number;
    visualStrobeWarning: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably increment `violationCount` and activate strobe warning if decibels exceed 65 dB in silent zones.
- **Async Requirement:** Sound meter sampling stream.
- **AI-Resistant Twist:** Peak hold measurement algorithm across 5-second sampling windows.

---

### 📦 Sector 6: Supply Chain & Emergency Logistics (Teams 26 – 30)

#### 🔹 TEAM 26: Vaccine Cold-Chain Logistics & Temperature Logger
- **Domain:** Tracking polio, rabies, and COVID vaccine temperature compliance in transit.
- **Data Model:**
  ```typescript
  export type ColdChainBreach = 'NONE' | 'OVER_TEMP' | 'FREEZE_BREACH';
  export interface VaccineConsignment {
    batchNumber: string;
    vaccineType: 'RABIES' | 'COVAXIN' | 'INSULIN';
    currentTempCelsius: number;
    allowedMinCelsius: number; // e.g. 2.0
    allowedMaxCelsius: number; // e.g. 8.0
    breachStatus: ColdChainBreach;
    isSpoiled: boolean;
  }
  ```
- **Business Logic Requirement:** Write `inspectColdChain(batches: VaccineConsignment[]): VaccineConsignment[]` that marks batch as `isSpoiled: true` if temperature breaches threshold for 2 consecutive readings.
- **Async Requirement:** GPS and thermal sensor logger simulation.
- **AI-Resistant Twist:** Temperature limits must handle negative temperatures for mRNA vaccines (-20.0°C).

#### 🔹 TEAM 27: Campus Emergency Fire Extinguisher Pressure Sentinel
- **Domain:** Barometric pressure gauges on chemical fire extinguishers across laboratory floors.
- **Data Model:**
  ```typescript
  export interface FireExtinguisher {
    unitId: string;
    chemicalType: 'CO2' | 'DRY_POWDER' | 'WATER_MIST';
    pressurePsi: number;
    isUnderCharged: boolean;
    lastHydroTestYear: number;
    requiresImmediateService: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably flag extinguishers if pressure drops below 195 PSI or test year is older than 5 years.
- **Async Requirement:** Wireless mesh network sensor sweep simulation.
- **AI-Resistant Twist:** PSI and Bar unit conversion helper must be strictly typed.

#### 🔹 TEAM 28: Hazardous Chemistry Lab Fume Hood Airflow Monitor
- **Domain:** Face velocity airflow monitoring in organic chemistry synthesis laboratories.
- **Data Model:**
  ```typescript
  export interface FumeHood {
    hoodId: string;
    sashHeightCm: number;
    faceVelocityFeetPerMin: number;
    blowerMotorRpm: number;
    toxicGasAlarm: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably alarm and increase blower RPM if sash is too high and airflow drops below 100 FPM.
- **Async Requirement:** Gas sensor reading simulation with `Promise`.
- **AI-Resistant Twist:** RPM clamp between 0 and 3600 RPM.

#### 🔹 TEAM 29: Disaster Relief Food Packet Airdrop Pallet Tracker
- **Domain:** Parachute deploy altitude, payload shock telemetry, and beacon signals in flood relief.
- **Data Model:**
  ```typescript
  export interface ReliefPallet {
    palletId: string;
    weightKg: number;
    altitudeGpsMeters: number;
    impactDecelerationG: number;
    beaconTransmitting: boolean;
    landingStatus: 'DROPPED' | 'TOUCHDOWN_VERIFIED' | 'DAMAGED';
  }
  ```
- **Business Logic Requirement:** Immutably evaluate impact sensors and update landing status.
- **Async Requirement:** Satellite beacon ping with high latency simulation (1500ms).
- **AI-Resistant Twist:** Deceleration threshold analysis must ignore sensor noise spikes.

#### 🔹 TEAM 30: Autonomous Material Transport Rover Fleet
- **Domain:** Heavy engineering material transfer between mechanical workshops and foundry labs.
- **Data Model:**
  ```typescript
  export interface TransportRover {
    roverId: string;
    carryingLoadKg: number;
    batteryLevel: number;
    lidarObstacleDetected: boolean;
    emergencyEStop: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably trip emergency E-Stop if LiDAR detects an obstacle closer than 1.5 meters.
- **Async Requirement:** LiDAR point cloud mock stream.
- **AI-Resistant Twist:** E-Stop must take precedence over all navigation commands.

---

### 🛰️ Sector 7: Aerospace & Drone Telemetry Systems (Teams 31 – 35)

#### 🔹 TEAM 31: Student Nano-Satellite Ground Station Downlink
- **Domain:** LEO satellite telemetry: solar panel voltage, battery temp, and tumbling gyro rates.
- **Data Model:**
  ```typescript
  export interface CubeSatTelemetry {
    satelliteCallsign: 'SJB-SAT-1';
    orbitalPassNumber: number;
    solarArrayVoltage: number;
    magnetorquerCurrentMa: number;
    gyroRateDegPerSec: number;
    beaconAcknowledge: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably calculate power budget and trigger detumbling algorithm if gyro rate > 5.0 deg/sec.
- **Async Requirement:** Doppler shift telemetry downlink simulation.
- **AI-Resistant Twist:** Call sign is a string literal union restricted strictly to `'SJB-SAT-1'`.

#### 🔹 TEAM 32: High-Altitude Weather Balloon Radiosonde Telemetry
- **Domain:** Stratospheric balloon telemetry: barometric pressure, UV radiation, and burst predictor.
- **Data Model:**
  ```typescript
  export interface RadiosondePayload {
    flightId: string;
    altitudeKm: number;
    externalTempCelsius: number; // e.g. -55.0 C
    pressureHpa: number;
    parachuteDeployed: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably detect balloon burst when pressure < 10 hPa and set `parachuteDeployed: true`.
- **Async Requirement:** Telemetry packet loss simulation (packet drop recovery).
- **AI-Resistant Twist:** Handle extreme negative temperatures without math inversion bugs.

#### 🔹 TEAM 33: Autonomous Drone Swarm Collision Avoidance Mesh
- **Domain:** Relative distance vectoring between 5 drones flying in synchronized V-formation.
- **Data Model:**
  ```typescript
  export interface SwarmMember {
    droneId: number; // 1 | 2 | 3 | 4 | 5
    positionX: number;
    positionY: number;
    positionZ: number;
    velocityVector: { vx: number; vy: number; vz: number };
    collisionWarning: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably calculate Euclidean distance `Math.sqrt(dx*dx + dy*dy + dz*dz)` between all pairs and flag collision warnings.
- **Async Requirement:** Mesh radio packet broadcast simulation.
- **AI-Resistant Twist:** 3D Euclidean distance calculation must not mutate original coordinate vectors.

#### 🔹 TEAM 34: Rocket Propulsion Test Bench Thrust Stand Logger
- **Domain:** Solid rocket motor static firing test: chamber pressure, load cell thrust, and nozzle temp.
- **Data Model:**
  ```typescript
  export interface RocketTestFiring {
    burnSecond: number;
    thrustNewtons: number;
    chamberPressurePsi: number;
    nozzleTempKelvin: number;
    autoAbortArmed: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably check for over-pressure condition (> 800 PSI) and trigger test abort.
- **Async Requirement:** High-frequency 100Hz telemetry ingestion simulation.
- **AI-Resistant Twist:** Specific impulse calculation formula integration.

#### 🔹 TEAM 35: Planetary Exploration Rover Drill Core Sample Sentinel
- **Domain:** Rock hardness sensor, drill bit torque, and mineral spectrometer analyzer.
- **Data Model:**
  ```typescript
  export interface CoreSample {
    sampleIndex: number;
    rockHardnessMohs: number;
    drillTorqueNm: number;
    mineralIdentified: 'SILICA' | 'BASALT' | 'HEMATITE' | 'ICE_DEPOSIT';
    sampleStoredSafely: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably throttle drill torque when Mohs hardness exceeds 7.0 to prevent diamond bit fracture.
- **Async Requirement:** Deep-space signal delay simulation (2000ms latency).
- **AI-Resistant Twist:** Drill torque must never exceed 150 Nm.

---

### 🔒 Sector 8: Cyber Security & Zero-Trust Access Sentinel (Teams 36 – 40)

#### 🔹 TEAM 36: Campus Zero-Trust Biometric Access Sentinel
- **Domain:** Server room access logs, RFID + biometric multi-factor authentication, and tailgating detection.
- **Data Model:**
  ```typescript
  export type AuthResult = 'GRANTED' | 'DENIED' | 'FLAGGED_TAILGATING';
  export interface AccessEvent {
    eventId: string;
    badgeId: string;
    doorLocation: 'DATA_CENTER_VAULT' | 'AI_LAB_GPU_ROOM' | 'EXAM_SECTION';
    facialRecognitionConfidence: number; // 0 to 1
    twoFactorPinVerified: boolean;
    authResult: AuthResult;
    timestamp: Date;
  }
  ```
- **Business Logic Requirement:** Write `processAuthEntry(events: AccessEvent[], newEvent: AccessEvent): AccessEvent[]` that grants access only if `facialRecognitionConfidence > 0.95 && twoFactorPinVerified`.
- **Async Requirement:** Biometric server handshake simulation with latency.
- **AI-Resistant Twist:** Strict threshold validation on confidence score (must be clamped 0.0 to 1.0).

#### 🔹 TEAM 37: Web Application DDoS Attack Rate Limiter & IP Ban Pool
- **Domain:** Tracking HTTP request frequency per IP address to detect SYN floods and brute-force logins.
- **Data Model:**
  ```typescript
  export interface IpRateRecord {
    ipAddress: string;
    requestCountPastMinute: number;
    endpointTarget: string;
    isBanned: boolean;
    banExpiresAt?: Date;
  }
  ```
- **Business Logic Requirement:** Immutably ban IPs that exceed 120 requests/minute and set a 15-minute expiration timestamp.
- **Async Requirement:** Network firewall packet inspection stream simulation.
- **AI-Resistant Twist:** IPv4 address string validation regex.

#### 🔹 TEAM 38: Student Wi-Fi Rogue Access Point Detection Engine
- **Domain:** Scanning campus Wi-Fi SSIDs for evil-twin spoofing attacks and rogue BSSIDs.
- **Data Model:**
  ```typescript
  export interface WifiBeacon {
    bssid: string;
    ssid: string;
    signalRssiDb: number;
    isAuthorizedCampusAp: boolean;
    encryptionType: 'WPA3_ENTERPRISE' | 'WPA2_PSK' | 'OPEN';
    alertTriggered: boolean;
  }
  ```
- **Business Logic Requirement:** Flag any open network broadcasting the official SSID 'SJBIT-CAMPUS-WIFI' as an evil twin.
- **Async Requirement:** Wi-Fi channel spectrum scan simulation.
- **AI-Resistant Twist:** BSSID MAC address formatting validation.

#### 🔹 TEAM 39: Cloud GPU Cluster Resource Quota & Crypto-Mining Detector
- **Domain:** Detecting unauthorized crypto-mining workloads on campus AI lab GPU servers.
- **Data Model:**
  ```typescript
  export interface GpuWorkload {
    podId: string;
    studentUsn: string;
    gpuComputeUtilizationPercent: number;
    vramAllocatedGb: number;
    detectedInstructionSignature: 'TENSORFLOW_TRAINING' | 'PYTORCH_INFERENCE' | 'SUSPECT_CRYPTO_HASH';
    isTerminated: boolean;
  }
  ```
- **Business Logic Requirement:** Immutably kill workload (`isTerminated: true`) if instruction signature matches `'SUSPECT_CRYPTO_HASH'`.
- **Async Requirement:** NVIDIA SMI container telemetry stream simulation.
- **AI-Resistant Twist:** VRAM allocation cannot exceed physical GPU capacity (24 GB).

#### 🔹 TEAM 40: Central College Database SQL Injection & WAF Filter
- **Domain:** Web Application Firewall (WAF) analyzing incoming login queries for SQL injection signatures.
- **Data Model:**
  ```typescript
  export interface HttpQueryPayload {
    requestId: string;
    httpMethod: 'GET' | 'POST';
    queryParamString: string;
    threatDetected: boolean;
    threatType?: 'SQL_INJECTION' | 'XSS_ATTACK' | 'PATH_TRAVERSAL';
    blockedByWaf: boolean;
  }
  ```
- **Business Logic Requirement:** Write `inspectPayload(payload: HttpQueryPayload): HttpQueryPayload` that checks for strings like `' OR '1'='1` or `<script>` and blocks requests immutably.
- **Async Requirement:** WAF proxy forwarding simulation with delay.
- **AI-Resistant Twist:** Case-insensitive threat pattern matching (`SELECT`, `select`, `SeLeCt`).

---

## 🛠️ Mandatory Technical Architecture Required in Every Submission

Every team must deliver a project containing the following **4 mandatory code sections**:

### 1. File Location & Naming Standard
Every team creates their project in their student pack:
```
src/modules/day1_hackathon/team_<XX>_project.ts
```
*(Where `<XX>` is your 2-digit team number: `team_01_project.ts` to `team_40_project.ts`)*

### 2. Mandatory Code Structure Template
```typescript
/**
 * ============================================================================
 * SJBIT ADVANCED FRONTEND BOOTCAMP - DAY 1 HACKATHON
 * Team Number: Team <XX>
 * Project: <Team Project Name>
 * Domain: <Sector Name>
 * ============================================================================
 */

// 🟢 SECTION 1: STRICT TYPE CONTRACTS & UNIONS (Zero 'any')
export interface MainRecord {
  // Model your team's assigned fields here
}

// 🟢 SECTION 2: IMMUTABLE DATA ENGINE
// Must use [...spread], {...spread}, .map(), or .filter()
export const updateStateImmutably = (list: MainRecord[]): MainRecord[] => {
  // Pure logic here with zero mutations
};

// 🟢 SECTION 3: ASYNCHRONOUS ENGINE WITH ERROR RECOVERY
export const fetchTelemetryDataAsync = async (): Promise<MainRecord[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 80% Success, 20% Simulated Failure
      if (Math.random() > 0.2) {
        resolve([ /* sample records */ ]);
      } else {
        reject(new Error('NETWORK_TIMEOUT_504: Simulated Server Drop'));
      }
    }, 800);
  });
};

// 🟢 SECTION 4: COMPONENT NODE TREE HIERARCHY (Atomic Design)
export interface UiNode {
  id: string;
  name: string;
  type: 'layout' | 'widget' | 'atom';
  state: Record<string, unknown>;
  children?: UiNode[];
}

export const appComponentTree: UiNode = {
  id: 'root-app',
  name: 'TelemetryWorkspaceRoot',
  type: 'layout',
  state: { theme: 'light', activeTeam: '<XX>' },
  children: [
    // Include at least one widget and one atom child
  ]
};

// 🟢 SECTION 5: LIVE VERIFICATION & TERMINAL EXECUTION
export const runLiveDemo = async () => {
  console.log('========================================================');
  console.log('SJBIT HACKATHON LIVE DEMO: TEAM <XX>');
  console.log('========================================================');
  try {
    const rawData = await fetchTelemetryDataAsync();
    console.log('1. Asynchronous Data Ingested:', rawData.length, 'records');
    
    const processed = updateStateImmutably(rawData);
    console.log('2. Immutable Processing Complete. Samples:', processed[0]);
    
    console.log('3. Virtual DOM Component Tree Ready.');
    console.log('========================================================');
    console.log('✓ ALL DAY 1 VERIFICATION CHECKS PASSED WITH ZERO ERRORS');
    console.log('========================================================');
  } catch (error: any) {
    console.log('Graceful Fallback Caught:', error.message);
  }
};

runLiveDemo();
```

---

## 🏆 Submission & Viva Verification Procedure

At the end of the 2-hour sprint (120 minutes):
1. **Compile Verification:** The team must run in terminal:
   ```bash
   npx tsx src/modules/day1_hackathon/team_<XX>_project.ts
   ```
   The terminal must print the live telemetry demo cleanly with **zero crashes**.
2. **Production Build Verification:**
   ```bash
   npm run build
   ```
   Must compile TypeScript into `/dist` with **0 compiler errors**.
3. **Trainer Viva (1 Minute per Team):**
   - The Lead Corporate Trainer will ask: *"Show me where you performed the immutable clone, and explain why a shallow object spread would fail if your array has nested items."*
   - Any team answering correctly receives the full **100/100 Hackathon Score**!

---
**SJBIT Department of Computer Science & Engineering**  
*In Academic Partnership with ParvaM Consul-tech Pvt. Ltd.*
