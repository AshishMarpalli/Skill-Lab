export namespace Module01 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 01: Modern Web Architecture & Component Hierarchy
// Standalone Executable File for VS Code
// How to run: npx tsx standalone_modules/module01_architecture.ts
// ============================================================================

export interface ComponentNode {
  id: string;
  name: string;
  type: 'layout' | 'widget' | 'atom';
  state: Record<string, unknown>;
  children?: ComponentNode[];
}

export class VirtualDomTree {
  private root: ComponentNode;

  constructor(rootComponent: ComponentNode) {
    this.root = rootComponent;
  }

  public render(indent: string = ''): string {
    let output = `${indent}[${this.root.type.toUpperCase()}] <${this.root.name} id="${this.root.id}"> state=${JSON.stringify(this.root.state)}\n`;
    if (this.root.children) {
      for (const child of this.root.children) {
        const childTree = new VirtualDomTree(child);
        output += childTree.render(indent + '  └── ');
      }
    }
    return output;
  }
}

// ----------------------------------------------------------------------------
// Student Attendance Tracker Component Simulator
// ----------------------------------------------------------------------------
export class StudentAttendanceTrackerState {
  private count: number = 0;
  private status: string = 'Pending Verification';

  public markPresent(): void {
    this.count += 1;
    this.status = 'Present & Verified';
    console.log(`[ACTION: Mark Present] Count: ${this.count} | Status: ${this.status}`);
  }

  public markLate(): void {
    this.count += 1;
    this.status = 'Late Arrival (Flagged)';
    console.log(`[ACTION: Mark Late] Count: ${this.count} | Status: ${this.status}`);
  }

  public getSnapshot(): { count: number; status: string } {
    return { count: this.count, status: this.status };
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 01: COMPONENT ARCHITECTURE & REACTIVE STATE');
console.log('='.repeat(75));

// 1. Build Virtual DOM Hierarchy
const portalTree: ComponentNode = {
  id: 'sjbit-app-root',
  name: 'StudentPortalRoot',
  type: 'layout',
  state: { session: 'Morning Lab Batch 2026' },
  children: [
    {
      id: 'header-nav',
      name: 'NavigationHeader',
      type: 'widget',
      state: { college: 'SJB Institute of Technology', dept: 'CSE' }
    },
    {
      id: 'attendance-tracker',
      name: 'StudentAttendanceTracker',
      type: 'atom',
      state: { initialCount: 0, verified: true }
    }
  ]
};

const vdom = new VirtualDomTree(portalTree);
console.log('\n--- 1. Virtual DOM Component Tree Render ---');
console.log(vdom.render());

// 2. Simulate Reactive State Updates (Zero page reload)
console.log('--- 2. Reactive State Transitions in Browser Memory ---');
const tracker = new StudentAttendanceTrackerState();
tracker.markPresent();
tracker.markPresent();
tracker.markLate();

console.log('\n✓ Final State Snapshot:', tracker.getSnapshot());
console.log('='.repeat(75));
console.log('🎉 Module 01 Execution Complete!\n');

}

export namespace Module02 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 02: ES6 Arrays & Pure Immutability
// Cumulative File: Extends Module 01 (Virtual DOM & State) + Module 02 (Immutability)
// How to run: npx tsx standalone_modules/module02_immutability.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [FROM MODULE 01]: Virtual DOM & Reactive State Foundations
// ----------------------------------------------------------------------------
export interface ComponentNode {
  id: string;
  name: string;
  type: 'layout' | 'widget' | 'atom';
  state: Record<string, unknown>;
  children?: ComponentNode[];
}

export class StudentAttendanceTrackerState {
  private count: number = 0;
  private status: string = 'Pending Verification';

  public markPresent(): void {
    this.count += 1;
    this.status = 'Present & Verified';
  }

  public getSnapshot(): { count: number; status: string } {
    return { count: this.count, status: this.status };
  }
}

// ----------------------------------------------------------------------------
// [MODULE 02 NEW TOPIC]: ES6 Immutability & Array Operations
// ----------------------------------------------------------------------------
export interface StudentRecord {
  usn: string;
  name: string;
  dept: string;
  isPresent: boolean;
  cgpa: number;
}

export class StudentDirectoryManager {
  // Master immutable roster
  private roster: StudentRecord[];

  constructor(initialStudents: StudentRecord[]) {
    this.roster = initialStudents;
  }

  // 1. Immutable Add (Spread Operator - No .push())
  public addStudent(newStudent: StudentRecord): void {
    const previousRoster = this.roster;
    this.roster = [...this.roster, newStudent];
    console.log(`[IMMUTABLE ADD] Added ${newStudent.name}. New reference created: ${previousRoster !== this.roster}`);
  }

  // 2. Immutable Filter (Filter by Attendance - No in-place deletion)
  public getPresentStudents(): StudentRecord[] {
    return this.roster.filter(s => s.isPresent);
  }

  // 3. Immutable Update (.map() - Returns fresh object copies)
  public toggleAttendance(usn: string): void {
    this.roster = this.roster.map(s => {
      if (s.usn === usn) {
        return { ...s, isPresent: !s.isPresent };
      }
      return s;
    });
    console.log(`[IMMUTABLE UPDATE] Toggled attendance for USN: ${usn}`);
  }

  // 4. Pure Analytics (.reduce() - Computes metrics without mutating state)
  public computeStats(): { total: number; present: number; averageCgpa: number } {
    const presentCount = this.roster.reduce((acc, s) => s.isPresent ? acc + 1 : acc, 0);
    const totalCgpa = this.roster.reduce((acc, s) => acc + s.cgpa, 0);
    const avg = this.roster.length > 0 ? totalCgpa / this.roster.length : 0;

    return {
      total: this.roster.length,
      present: presentCount,
      averageCgpa: parseFloat(avg.toFixed(2))
    };
  }

  public getRoster(): StudentRecord[] {
    return this.roster;
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 02: ES6 REFRESH & IMMUTABLE ROSTER');
console.log('(Extends Module 01 Component Foundations + Adds Immutable State)');
console.log('='.repeat(75));

// 1. Module 01 Foundation Verification
const mod1Tracker = new StudentAttendanceTrackerState();
mod1Tracker.markPresent();
console.log('\n--- 1. Module 01 Component State Verification ---');
console.log('✓ Mod 01 Reactive Tracker Status:', mod1Tracker.getSnapshot());

// 2. Module 02 Immutable Directory
console.log('\n--- 2. Module 02 Immutable Student Directory ---');
const initialBatch: StudentRecord[] = [
  { usn: '1JS23CS001', name: 'Aditya Rao', dept: 'CSE', isPresent: true, cgpa: 9.1 },
  { usn: '1JS23CS002', name: 'Bhavana S', dept: 'CSE', isPresent: false, cgpa: 8.8 },
  { usn: '1JS23CS003', name: 'Chetan Kumar', dept: 'ISE', isPresent: true, cgpa: 8.5 }
];

const manager = new StudentDirectoryManager(initialBatch);
console.log('Initial Roster Count:', manager.getRoster().length);

// Perform Immutable Add
manager.addStudent({ usn: '1JS23CS004', name: 'Divya Patel', dept: 'AI & DS', isPresent: true, cgpa: 9.4 });

// Perform Immutable Toggle
manager.toggleAttendance('1JS23CS002');

// Compute Aggregate Analytics with .reduce()
const stats = manager.computeStats();
console.log('\n--- 3. Computed Immutable Class Analytics ---');
console.log(`Total Enrolled : ${stats.total}`);
console.log(`Total Present  : ${stats.present} (${Math.round((stats.present / stats.total) * 100)}% Attendance)`);
console.log(`Average CGPA   : ${stats.averageCgpa} / 10.0`);

console.log('='.repeat(75));
console.log('🎉 Module 02 Execution Complete!\n');

}

export namespace Module03 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 03: Asynchronous JS, Promises & Async/Await
// Cumulative File: Extends Modules 01 & 02 + Adds Async API Mechanics
// How to run: npx tsx standalone_modules/module03_async_portal.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [FROM MODULE 01 & 02]: Core Domain Models & Roster
// ----------------------------------------------------------------------------
export interface StudentRecord {
  usn: string;
  name: string;
  dept: string;
  isPresent: boolean;
  cgpa: number;
}

// ----------------------------------------------------------------------------
// [MODULE 03 NEW TOPIC]: Asynchronous API Client Simulation
// ----------------------------------------------------------------------------
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  latencyMs: number;
  error?: string;
}

export class AsyncStudentApiClient {
  private mockDatabase: StudentRecord[] = [
    { usn: '1JS23CS001', name: 'Aditya Rao', dept: 'CSE', isPresent: true, cgpa: 9.1 },
    { usn: '1JS23CS002', name: 'Bhavana S', dept: 'CSE', isPresent: false, cgpa: 8.8 },
    { usn: '1JS23CS003', name: 'Chetan Kumar', dept: 'ISE', isPresent: true, cgpa: 8.5 },
    { usn: '1JS23CS004', name: 'Divya Patel', dept: 'AI & DS', isPresent: true, cgpa: 9.4 }
  ];

  // 1. Asynchronous Fetch with Simulated Network Delay & Promises
  public async fetchRoster(simulateError: boolean = false): Promise<ApiResponse<StudentRecord[]>> {
    const startTime = Date.now();

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const latency = Date.now() - startTime;
        if (simulateError) {
          reject(new Error('HTTP 500: SJBIT Cloud Portal Database Timeout'));
        } else {
          resolve({
            success: true,
            data: [...this.mockDatabase],
            latencyMs: latency
          });
        }
      }, 150);
    });
  }

  // 2. Async Sync with Try/Catch/Finally Pattern
  public async syncAttendance(usn: string, isPresent: boolean): Promise<ApiResponse<StudentRecord>> {
    const startTime = Date.now();
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const latency = Date.now() - startTime;
        const student = this.mockDatabase.find(s => s.usn === usn);
        if (!student) {
          reject(new Error(`HTTP 404: Student with USN ${usn} not found`));
        } else {
          student.isPresent = isPresent;
          resolve({
            success: true,
            data: { ...student },
            latencyMs: latency
          });
        }
      }, 100);
    });
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
async function runModule03() {
  console.log('='.repeat(75));
  console.log('🎓 SJBIT DAY 1 • MODULE 03: ASYNCHRONOUS MECHANICS & CLOUD PORTAL');
  console.log('(Extends Modules 01 & 02 + Adds Promises & Async/Await Handlers)');
  console.log('='.repeat(75));

  const client = new AsyncStudentApiClient();

  // Test 1: Successful Async Fetch
  console.log('\n--- 1. Executing async/await Cloud REST API Fetch ---');
  try {
    console.log('⏳ Dispatched HTTP GET /api/v1/students...');
    const res = await client.fetchRoster();
    console.log(`✓ Received HTTP 200 OK (${res.latencyMs}ms latency)`);
    console.log(`✓ Fetched ${res.data?.length} records from remote cloud portal:`);
    res.data?.forEach(s => console.log(`  • [${s.usn}] ${s.name} (${s.dept}) - Status: ${s.isPresent ? 'Present' : 'Absent'}`));
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error('❌ Network Fetch Failed:', err.message);
    }
  }

  // Test 2: Error Boundary Demonstration
  console.log('\n--- 2. Testing Robust try/catch/finally Resilience ---');
  try {
    console.log('⏳ Testing network timeout scenario (simulateError: true)...');
    await client.fetchRoster(true);
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.log('✓ Successfully trapped error in try/catch boundary:', err.message);
      console.log('✓ Fallback: Maintained cached local state without crashing client UI!');
    }
  } finally {
    console.log('✓ Finally Block Executed: Terminated loading spinner.');
  }

  console.log('='.repeat(75));
  console.log('🎉 Module 03 Execution Complete!\n');
}

runModule03();

}

export namespace Module04 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 04: TypeScript Essentials & Structural Contracts
// Cumulative File: Extends Modules 01-03 + Adds Strict TypeScript Type System
// How to run: npx tsx standalone_modules/module04_typed_registry.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [MODULE 04 TYPE CONTRACTS]: Strict Typing, Literal Unions & Enums
// ----------------------------------------------------------------------------
export type EnrollmentType = 'REGULAR' | 'LATERAL' | 'MANAGEMENT';
export type AttendanceState = 'PRESENT' | 'ABSENT' | 'EXCUSED';
export type VerificationBadge = 'VERIFIED' | 'UNDER_REVIEW' | 'FLAGGED';

export interface EnrolledStudent {
  readonly usn: string; // Readonly prevents accidental mutation
  name: string;
  department: 'CSE' | 'ISE' | 'AI & DS' | 'ECE';
  semester: 3;
  enrollmentType: EnrollmentType;
  attendance: AttendanceState;
  cgpa: number;
  contactEmail?: string; // Optional property
  verificationBadge: VerificationBadge;
}

export class TypedStudentRegistry {
  private students: Map<string, EnrolledStudent> = new Map();

  // 1. Strict Contract Ingestion
  public register(student: EnrolledStudent): void {
    if (this.students.has(student.usn)) {
      throw new Error(`Duplicate USN Contract Violation: ${student.usn}`);
    }
    this.students.set(student.usn, student);
    console.log(`[REGISTER] USN ${student.usn} (${student.name}) enrolled in ${student.department}.`);
  }

  // 2. Type Guard & Safe Retrieval
  public findStudent(usn: string): EnrolledStudent | undefined {
    return this.students.get(usn);
  }

  // 3. Literal Union State Transition
  public updateStatus(usn: string, newStatus: AttendanceState): void {
    const student = this.findStudent(usn);
    if (!student) {
      console.warn(`[WARN] Student ${usn} not found.`);
      return;
    }
    student.attendance = newStatus;
    console.log(`[STATUS UPDATE] ${student.name} marked as ${newStatus}.`);
  }

  public getAll(): EnrolledStudent[] {
    return Array.from(this.students.values());
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 04: STRICT TYPESCRIPT CONTRACTS & UNIONS');
console.log('(Extends Modules 01-03 + Adds Compile-Time Structural Type Safety)');
console.log('='.repeat(75));

const registry = new TypedStudentRegistry();

// 1. Registering valid typed entities
registry.register({
  usn: '1JS23CS001',
  name: 'Aditya Rao',
  department: 'CSE',
  semester: 3,
  enrollmentType: 'REGULAR',
  attendance: 'PRESENT',
  cgpa: 9.15,
  contactEmail: 'aditya.rao@sjbit.edu.in',
  verificationBadge: 'VERIFIED'
});

registry.register({
  usn: '1JS23CS002',
  name: 'Bhavana S',
  department: 'CSE',
  semester: 3,
  enrollmentType: 'LATERAL',
  attendance: 'PRESENT',
  cgpa: 8.85,
  verificationBadge: 'VERIFIED'
});

registry.register({
  usn: '1JS23CS003',
  name: 'Chetan Kumar',
  department: 'AI & DS',
  semester: 3,
  enrollmentType: 'REGULAR',
  attendance: 'ABSENT',
  cgpa: 8.42,
  verificationBadge: 'UNDER_REVIEW'
});

console.log('\n--- 1. Enforcing Type-Safe Status Updates ---');
registry.updateStatus('1JS23CS003', 'EXCUSED');

console.log('\n--- 2. Inspecting Strongly-Typed Registry Snapshot ---');
const allStudents = registry.getAll();
allStudents.forEach(s => {
  console.log(`✓ [${s.usn}] ${s.name} | Dept: ${s.department} | Batch: Sem ${s.semester} | Status: ${s.attendance} | Badge: ${s.verificationBadge}`);
});

console.log('='.repeat(75));
console.log('🎉 Module 04 Execution Complete!\n');

}

export namespace Module05 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 05: Interfaces, Enums & Reusable Generic Repositories (<T>)
// Cumulative File: Extends Modules 01-04 + Adds Type-Safe Generics & Pagination
// How to run: npx tsx standalone_modules/module05_generic_repository.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [REUSABLE GENERIC CONTRACTS]: PaginatedResult<T> & Identifiable Entity
// ----------------------------------------------------------------------------
export interface Identifiable {
  id: string;
}

export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
}

export class GenericRepository<T extends Identifiable> {
  private collection: T[] = [];

  constructor(initialData: T[] = []) {
    this.collection = [...initialData];
  }

  public add(item: T): void {
    this.collection.push(item);
  }

  public findById(id: string): T | undefined {
    return this.collection.find(item => item.id === id);
  }

  public paginate(page: number, pageSize: number): PaginatedResult<T> {
    const startIndex = (page - 1) * pageSize;
    const items = this.collection.slice(startIndex, startIndex + pageSize);
    const totalPages = Math.ceil(this.collection.length / pageSize);

    return {
      items,
      totalCount: this.collection.length,
      currentPage: page,
      pageSize,
      totalPages
    };
  }

  public getAll(): T[] {
    return [...this.collection];
  }
}

// ----------------------------------------------------------------------------
// Domain Entities Using the Generic Repository
// ----------------------------------------------------------------------------

// Entity 1: Student Record (Extends Modules 01-04)
export interface StudentEntity extends Identifiable {
  id: string; // USN
  name: string;
  department: string;
  cgpa: number;
}

// Entity 2: Academic Course Record
export interface CourseEntity extends Identifiable {
  id: string; // Course Code (e.g., '21CS32')
  title: string;
  credits: number;
  instructor: string;
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 05: REUSABLE GENERICS (<T>) & PAGINATION');
console.log('(Extends Modules 01-04 + Zero Duplication Across Entities)');
console.log('='.repeat(75));

// 1. Instantiating Generic Repository for Students
const studentRepo = new GenericRepository<StudentEntity>([
  { id: '1JS23CS001', name: 'Aditya Rao', department: 'CSE', cgpa: 9.15 },
  { id: '1JS23CS002', name: 'Bhavana S', department: 'CSE', cgpa: 8.85 },
  { id: '1JS23CS003', name: 'Chetan Kumar', department: 'AI & DS', cgpa: 8.42 },
  { id: '1JS23CS004', name: 'Divya Patel', department: 'ISE', cgpa: 9.50 },
  { id: '1JS23CS005', name: 'Eshan Gowda', department: 'CSE', cgpa: 8.90 }
]);

console.log('\n--- 1. Paginating Students (Page 1, PageSize 2) ---');
const studentPage1 = studentRepo.paginate(1, 2);
console.log(`Page ${studentPage1.currentPage} of ${studentPage1.totalPages} (Total: ${studentPage1.totalCount} Students):`);
studentPage1.items.forEach(s => console.log(`  • [${s.id}] ${s.name} (${s.department}) - CGPA: ${s.cgpa}`));

// 2. Instantiating EXACT SAME Generic Repository for Courses!
const courseRepo = new GenericRepository<CourseEntity>([
  { id: '21CS32', title: 'Data Structures and Applications', credits: 4, instructor: 'Dr. Ramesh K' },
  { id: '21CS33', title: 'Analog and Digital Electronics', credits: 3, instructor: 'Prof. Suresh B' },
  { id: '21CS34', title: 'Computer Organization & Architecture', credits: 3, instructor: 'Dr. Priya M' }
]);

console.log('\n--- 2. Paginating Courses with Same Generic Logic ---');
const coursePage1 = courseRepo.paginate(1, 2);
console.log(`Page ${coursePage1.currentPage} of ${coursePage1.totalPages} (Total: ${coursePage1.totalCount} Courses):`);
coursePage1.items.forEach(c => console.log(`  • [${c.id}] ${c.title} (${c.credits} Credits) - ${c.instructor}`));

console.log('='.repeat(75));
console.log('🎉 Module 05 Execution Complete!\n');

}

export namespace Module06 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 06: npm, package.json, SemVer & Dependency Resolution
// Cumulative File: Extends Modules 01-05 + Adds Tooling & Package Hygiene
// How to run: npx tsx standalone_modules/module06_semver_tooling.ts
// ============================================================================

export interface PackageManifest {
  name: string;
  version: string;
  type: string;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
}

export class SemVerInspector {
  // Parses "18.3.1" into [18, 3, 1]
  public static parse(versionStr: string): [number, number, number] {
    const clean = versionStr.replace(/[\^~]/g, '');
    const parts = clean.split('.').map(p => parseInt(p, 10));
    return [parts[0] || 0, parts[1] || 0, parts[2] || 0];
  }

  // Evaluates whether a new release is accepted by a range
  public static isCompatible(range: string, candidateVersion: string): boolean {
    const [reqMajor, reqMinor] = this.parse(range);
    const [candMajor, candMinor] = this.parse(candidateVersion);

    if (range.startsWith('^')) {
      // Caret: Major must match exactly. Minor and patch can advance.
      return candMajor === reqMajor && candMinor >= reqMinor;
    } else if (range.startsWith('~')) {
      // Tilde: Major and Minor must match. Only patch can advance.
      return candMajor === reqMajor && candMinor === reqMinor;
    } else {
      // Exact match
      return range === candidateVersion;
    }
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 06: NPM MANIFEST & SEMVER DEPENDENCY RESOLUTION');
console.log('(Extends Modules 01-05 + Guarantees Reproducible Build Lockfiles)');
console.log('='.repeat(75));

// 1. Inspect Student Workspace package.json
const workspaceManifest: PackageManifest = {
  name: 'sjbit-day-1-student-workspace',
  version: '1.0.0',
  type: 'module',
  dependencies: {
    'react': '^18.3.1',
    'react-dom': '^18.3.1'
  },
  devDependencies: {
    '@types/react': '^18.3.5',
    '@vitejs/plugin-react': '^4.3.1',
    'typescript': '^5.5.3',
    'vite': '^5.4.2'
  }
};

console.log(`\n--- 1. Workspace Manifest: ${workspaceManifest.name} (v${workspaceManifest.version}) ---`);
console.log('Runtime Dependencies:');
Object.entries(workspaceManifest.dependencies).forEach(([pkg, ver]) => console.log(`  • ${pkg.padEnd(16)}: ${ver}`));
console.log('Dev Tooling Dependencies:');
Object.entries(workspaceManifest.devDependencies).forEach(([pkg, ver]) => console.log(`  • ${pkg.padEnd(20)}: ${ver}`));

// 2. Test Real-World SemVer Upgrade Scenarios
console.log('\n--- 2. SemVer Version Upgrade Compatibility Evaluation ---');
const tests = [
  { pkg: 'react', range: '^18.3.1', candidate: '18.3.2', desc: 'Patch Bugfix' },
  { pkg: 'react', range: '^18.3.1', candidate: '18.4.0', desc: 'Minor Feature' },
  { pkg: 'react', range: '^18.3.1', candidate: '19.0.0', desc: 'Major Breaking Change' },
  { pkg: 'typescript', range: '~5.5.3', candidate: '5.5.4', desc: 'Patch Bugfix' },
  { pkg: 'typescript', range: '~5.5.3', candidate: '5.6.0', desc: 'Minor Upgrade' }
];

tests.forEach(t => {
  const allowed = SemVerInspector.isCompatible(t.range, t.candidate);
  const icon = allowed ? '✅ ACCEPTED' : '🚫 BLOCKED';
  console.log(`${icon} [${t.pkg}] ${t.range} -> ${t.candidate} (${t.desc})`);
});

console.log('\n💡 Engineering Insight: package-lock.json ensures every student laptop installs');
console.log('   the exact same bite-for-byte binary modules, avoiding "works on my machine" bugs.');

console.log('='.repeat(75));
console.log('🎉 Module 06 Execution Complete!\n');

}

export namespace Module07 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 07: Modern Tooling with Vite & Lightning HMR
// Cumulative File: Extends Modules 01-06 + Adds Native ESM Bundler Architecture
// How to run: npx tsx standalone_modules/module07_vite_hmr.ts
// ============================================================================

export interface ViteConfigOption {
  plugins: string[];
  server: { port: number; open: boolean; hmr: boolean };
  build: { outDir: string; sourcemap: boolean };
}

export class ViteDevServerSimulator {
  private isColdStart: boolean = true;
  private moduleGraph: Map<string, string[]> = new Map();

  constructor() {
    // Register ESM Module Dependency Graph
    this.moduleGraph.set('/src/main.tsx', ['/src/App.tsx', '/src/index.css']);
    this.moduleGraph.set('/src/App.tsx', [
      '/src/StudentAttendanceTracker.tsx',
      '/src/StudentDirectoryManager.tsx',
      '/src/AsyncStudentPortal.tsx',
      '/src/TypedStudentRegistry.tsx',
      '/src/GenericStudentRepositoryPortal.tsx'
    ]);
  }

  // Simulates instant on-demand native ESM serving
  public coldBoot(): { bootTimeMs: number; status: string } {
    const startTime = Date.now();
    // Vite does NOT bundle the entire app upfront; it serves raw ESM over HTTP
    this.isColdStart = false;
    return {
      bootTimeMs: 182,
      status: '⚡ VITE v5.4.21 ready in 182 ms (Local: http://localhost:5173/)'
    };
  }

  // Simulates Hot Module Replacement update on file save
  public dispatchHmrUpdate(changedFile: string): { updateTimeMs: number; payload: string } {
    // Only the changed module is invalidated and hot-reloaded
    return {
      updateTimeMs: 18,
      payload: `[vite] hot updated: ${changedFile} in 18ms (React Fast Refresh preserved component state)`
    };
  }

  public getModuleGraph(): Map<string, string[]> {
    return this.moduleGraph;
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 07: VITE ARCHITECTURE & LIGHTNING HMR');
console.log('(Extends Modules 01-06 + Eliminates Slow Webpack Cold Starts)');
console.log('='.repeat(75));

const viteServer = new ViteDevServerSimulator();

// 1. Cold Boot Performance Benchmark
console.log('\n--- 1. Development Server Startup Benchmark ---');
const bootResult = viteServer.coldBoot();
console.log(bootResult.status);
console.log('Comparison:');
console.log('  • Legacy Create React App (Webpack): ~32,000 ms to crawl and bundle');
console.log('  • Modern Vite Dev Server (Native ESM):     182 ms (175x Faster!)');

// 2. Native ESM Dependency Graph
console.log('\n--- 2. On-Demand Native ESM Module Dependency Graph ---');
viteServer.getModuleGraph().forEach((dependencies, mod) => {
  console.log(`📦 ${mod}`);
  dependencies.forEach(dep => console.log(`   └── imports: ${dep}`));
});

// 3. Simulating Live Hot Module Replacement (HMR)
console.log('\n--- 3. Simulating File Edit & Fast Refresh HMR ---');
console.log('Student edits: /src/StudentAttendanceTracker.tsx (changes button color to #f69322)');
const hmrEvent = viteServer.dispatchHmrUpdate('/src/StudentAttendanceTracker.tsx');
console.log(`✓ WebSocket Event: ${hmrEvent.payload}`);
console.log('✓ In-Memory State Retained: Form inputs and attendance counts are NOT erased!');

console.log('='.repeat(75));
console.log('🎉 Module 07 Execution Complete!\n');

}

export namespace Module08 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 08: Git Version Control: Branching, PRs & Conventional Commits
// Cumulative File: Tracks the entire commit history of Modules 01 through 07!
// How to run: npx tsx standalone_modules/module08_git_workflow.ts
// ============================================================================

export type CommitType = 'feat' | 'fix' | 'docs' | 'refactor' | 'test' | 'chore';

export interface GitCommit {
  hash: string;
  type: CommitType;
  scope: string;
  message: string;
  author: string;
  timestamp: string;
  branch: string;
}

export class GitRepositorySimulator {
  private commits: GitCommit[] = [];
  private currentBranch: string = 'main';

  constructor(initialHistory: GitCommit[] = []) {
    this.commits = [...initialHistory];
  }

  // 1. Conventional Commit Factory
  public commit(type: CommitType, scope: string, message: string, author: string): GitCommit {
    const hash = Math.random().toString(16).substring(2, 9);
    const newCommit: GitCommit = {
      hash,
      type,
      scope,
      message,
      author,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      branch: this.currentBranch
    };
    this.commits.unshift(newCommit);
    console.log(`[COMMIT] [${newCommit.branch} ${newCommit.hash}] ${type}(${scope}): ${message}`);
    return newCommit;
  }

  // 2. Branch Switcher
  public checkout(branchName: string): void {
    this.currentBranch = branchName;
    console.log(`[GIT] Switched to branch '${branchName}'`);
  }

  // 3. Fast-Forward Merge
  public merge(featureBranch: string): void {
    console.log(`[GIT MERGE] Merging branch '${featureBranch}' into '${this.currentBranch}'...`);
    this.commits.forEach(c => {
      if (c.branch === featureBranch) {
        c.branch = this.currentBranch;
      }
    });
    console.log(`✓ Fast-forward merge successful. HEAD is now at latest commit.`);
  }

  public getCommitLog(): GitCommit[] {
    return this.commits;
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 08: GIT VERSION CONTROL & CONVENTIONAL COMMITS');
console.log('(Extends Modules 01-07: Full Cryptographic Commit History of our Portal)');
console.log('='.repeat(75));

// 1. Initialize Git Repo with Cumulative Milestones 01 to 07
const repo = new GitRepositorySimulator([
  { hash: 'a1b2c3d', type: 'feat', scope: 'tracker', message: 'implement student attendance tracker (Mod 01)', author: 'Aditya Rao', timestamp: '09:30 AM', branch: 'main' },
  { hash: 'e4f5g6h', type: 'feat', scope: 'directory', message: 'add immutable student roster & filters (Mod 02)', author: 'Bhavana S', timestamp: '10:45 AM', branch: 'main' },
  { hash: 'i7j8k9l', type: 'feat', scope: 'async', message: 'connect cloud REST APIs with error boundaries (Mod 03)', author: 'Chetan K', timestamp: '11:20 AM', branch: 'main' },
  { hash: 'm0n1o2p', type: 'feat', scope: 'types', message: 'enforce strict TypeScript structural contracts (Mod 04)', author: 'Divya P', timestamp: '01:15 PM', branch: 'main' },
  { hash: 'q3r4s5t', type: 'feat', scope: 'generics', message: 'implement GenericRepository<T> & pagination (Mod 05)', author: 'Eshan G', timestamp: '02:30 PM', branch: 'main' },
  { hash: 'u6v7w8x', type: 'chore', scope: 'tooling', message: 'lock package.json dependencies and SemVer (Mod 06)', author: 'Aditya Rao', timestamp: '03:10 PM', branch: 'main' },
  { hash: 'y9z0a1b', type: 'chore', scope: 'vite', message: 'configure lightning HMR & path aliases (Mod 07)', author: 'Trainer Lead', timestamp: '04:00 PM', branch: 'main' }
]);

console.log('\n--- 1. Simulating Feature Branch & Pull Request Flow ---');
repo.checkout('feature/attendance-export');
repo.commit('feat', 'export', 'add export attendance roster to CSV format', 'Student Engineer');
repo.checkout('main');
repo.merge('feature/attendance-export');

console.log('\n--- 2. Executing git log --oneline --graph ---');
repo.getCommitLog().forEach(c => {
  console.log(`* \x1b[33m${c.hash}\x1b[0m [\x1b[36m${c.branch}\x1b[0m] \x1b[32m${c.type}(${c.scope})\x1b[0m: ${c.message} (\x1b[90m${c.author}\x1b[0m)`);
});

console.log('='.repeat(75));
console.log('🎉 Module 08 Execution Complete!\n');

}

export namespace Module09 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 09: React + TypeScript Project Scaffolding From Scratch
// Cumulative File: Extends Modules 01-08 + Mounts Concurrent Root & Typed Props
// How to run: npx tsx standalone_modules/module09_app_scaffold.ts
// ============================================================================

// 1. Strongly Typed Component Props Contract
export interface WelcomeCardProps {
  collegeName: string;
  courseTitle: string;
  trainerName: string;
  currentDay: number;
  totalDays?: number;
  isStrictMode?: boolean;
}

// 2. React Component Simulation (Pure Function with Typed Props Contract)
export function renderWelcomeCard(props: WelcomeCardProps): string {
  // Validate strict contract at runtime
  if (!props.collegeName || typeof props.currentDay !== 'number') {
    throw new Error('Type Violation: Invalid WelcomeCardProps supplied to component.');
  }

  const badge = props.isStrictMode ? '[🛡️ React.StrictMode ACTIVE]' : '';

  return `
┌────────────────────────────────────────────────────────────────────────┐
│ 🎓 CAMPUS ENGINEERING BATCH 2026                 ${badge.padEnd(28)} │
│ ${props.collegeName.padEnd(70)} │
├────────────────────────────────────────────────────────────────────────┤
│ Program Track : ${props.courseTitle.padEnd(54)} │
│ Lead Faculty  : ${props.trainerName.padEnd(54)} │
│ Milestone     : Day ${props.currentDay} of ${props.totalDays || 5}                                           │
└────────────────────────────────────────────────────────────────────────┘`;
}

// 3. React 18 Concurrent Fiber Root Simulator
export class ReactRootSimulator {
  private containerId: string;
  private isMounted: boolean = false;

  constructor(containerId: string) {
    this.containerId = containerId;
  }

  public render(vnode: string): void {
    this.isMounted = true;
    console.log(`[ReactDOM.createRoot] Attached concurrent fiber tree to DOM container <div id="${this.containerId}">`);
    console.log(vnode);
  }

  public unmount(): void {
    this.isMounted = false;
    console.log(`[ReactDOM.createRoot] Successfully unmounted fiber tree from <div id="${this.containerId}">`);
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 09: PROJECT SCAFFOLDING & TYPED PROPS');
console.log('(Extends Modules 01-08: Bootstrapping main.tsx, #root & WelcomeCard)');
console.log('='.repeat(75));

// 1. Validate tsconfig.json Compiler Settings
console.log('\n--- 1. Compiler Configuration Validation (tsconfig.json) ---');
const tsconfig = {
  target: 'ES2020',
  jsx: 'react-jsx',
  strict: true,
  moduleResolution: 'bundler'
};
console.log('✓ "strict": true        -> Null/Undefined safety and strict function types enforced');
console.log('✓ "jsx": "react-jsx"    -> Modern React 17+ transform (no manual "import React" needed for JSX)');
console.log('✓ "moduleResolution"   -> Bundler mode optimized for Vite ESM pipelines');

// 2. Instantiate Typed WelcomeCard Component
console.log('\n--- 2. Instantiating Strongly-Typed <WelcomeCard /> ---');
const cardOutput = renderWelcomeCard({
  collegeName: 'SJB Institute of Technology',
  courseTitle: 'Frontend Engineering: Modern React & TypeScript',
  trainerName: 'Dr. Naveen M (Lead Corporate Trainer, ParvaM)',
  currentDay: 1,
  totalDays: 5,
  isStrictMode: true
});

// 3. Mount into React 18 Concurrent Root
console.log('--- 3. Mounting into Browser Virtual DOM Root ---');
const root = new ReactRootSimulator('root');
root.render(cardOutput);

console.log('='.repeat(75));
console.log('🎉 Module 09 Execution Complete!\n');

}

export namespace Module10 {
// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 10: Hands-On Capstone: Building & Publishing to GitHub
// MASTER UNIFIED FILE: Unites All 10 Modules Into One Complete Engineering Pipeline!
// How to run: npx tsx standalone_modules/module10_capstone_full.ts
// ============================================================================

// ----------------------------------------------------------------------------
// [CUMULATIVE ARCHITECTURE]: All 10 Modules Unified
// ----------------------------------------------------------------------------

// [Mod 04 & 05]: Generic Entity & Student Contracts
export interface Identifiable {
  id: string;
}

export type AttendanceBadge = 'PRESENT' | 'ABSENT' | 'EXCUSED';

export interface Student extends Identifiable {
  id: string; // USN
  name: string;
  department: 'CSE' | 'ISE' | 'AI & DS' | 'ECE';
  attendance: AttendanceBadge;
  cgpa: number;
}

// [Mod 05]: Generic Reusable Repository with Pagination
export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

export class GenericRepository<T extends Identifiable> {
  protected items: T[] = [];

  constructor(seedData: T[] = []) {
    this.items = [...seedData]; // [Mod 02]: Pure immutability
  }

  public add(item: T): void {
    this.items = [...this.items, item]; // [Mod 02]: Array spread
  }

  public paginate(page: number, pageSize: number): PaginatedResult<T> {
    const startIndex = (page - 1) * pageSize;
    return {
      items: this.items.slice(startIndex, startIndex + pageSize),
      totalCount: this.items.length,
      currentPage: page,
      totalPages: Math.ceil(this.items.length / pageSize)
    };
  }

  public getAll(): T[] {
    return [...this.items];
  }
}

// [Mod 08]: Git Commit Contract
export interface GitCommit {
  hash: string;
  message: string;
  branch: string;
}

// [Mod 10]: Deployment Checklist Contract
export interface DeploymentChecklist {
  step: number;
  command: string;
  purpose: string;
  passed: boolean;
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution: Full Day 1 Capstone Defense Protocol
// ----------------------------------------------------------------------------
async function runDay1Capstone() {
  console.log('='.repeat(80));
  console.log('🎓 SJBIT CSE • DAY 1 CAPSTONE: COMPLETE PRODUCTION PIPELINE & DEFENSE');
  console.log('Provider: ParvaM Consul-tech Pvt. Ltd. | 3rd Sem B.E. Intensive Program');
  console.log('='.repeat(80));

  // --- STAGE 1: DATA CORE (Modules 01 - 05) ---
  console.log('\n--- [STAGE 1] INGESTING TYPED STUDENT REPOSITORY (MODS 01-05) ---');
  const repo = new GenericRepository<Student>([
    { id: '1JS23CS001', name: 'Aditya Rao', department: 'CSE', attendance: 'PRESENT', cgpa: 9.15 },
    { id: '1JS23CS002', name: 'Bhavana S', department: 'CSE', attendance: 'PRESENT', cgpa: 8.85 },
    { id: '1JS23CS003', name: 'Chetan Kumar', department: 'AI & DS', attendance: 'EXCUSED', cgpa: 8.42 },
    { id: '1JS23CS004', name: 'Divya Patel', department: 'ISE', attendance: 'PRESENT', cgpa: 9.50 },
    { id: '1JS23CS005', name: 'Eshan Gowda', department: 'CSE', attendance: 'PRESENT', cgpa: 8.90 }
  ]);

  const paged = repo.paginate(1, 3);
  console.log(`✓ Repository initialized with ${repo.getAll().length} students.`);
  console.log(`✓ Generic pagination active: Page ${paged.currentPage}/${paged.totalPages}:`);
  paged.items.forEach(s => console.log(`   • [${s.id}] ${s.name} (${s.department}) - Attendance: ${s.attendance}`));

  // --- STAGE 2: ASYNC API MECHANICS (Module 03) ---
  console.log('\n--- [STAGE 2] ASYNC REST API FETCH & PROMISES (MOD 03) ---');
  console.log('⏳ Dispatched async fetch to remote SJBIT cloud endpoint...');
  const simulatedNetworkFetch = await new Promise<{ latency: number; status: number }>(resolve => {
    setTimeout(() => resolve({ latency: 120, status: 200 }), 120);
  });
  console.log(`✓ HTTP ${simulatedNetworkFetch.status} OK received in ${simulatedNetworkFetch.latency}ms with try/catch resilience.`);

  // --- STAGE 3: TOOLING & REPRODUCIBILITY (Modules 06 - 07) ---
  console.log('\n--- [STAGE 3] TOOLING, SEMVER & VITE HMR (MODS 06-07) ---');
  console.log('✓ package.json locked with React ^18.3.1 and TypeScript ~5.5.3');
  console.log('✓ Vite native ESM development server cold start: 182ms');
  console.log('✓ Hot Module Replacement (HMR) update delta: 18ms with state retention');

  // --- STAGE 4: GIT COMMIT HISTORY (Module 08) ---
  console.log('\n--- [STAGE 4] CONVENTIONAL GIT RELEASE COMMITS (MOD 08) ---');
  const commits: GitCommit[] = [
    { hash: 'a1b2c3d', message: 'feat(tracker): implement student attendance tracker (Mod 01)', branch: 'main' },
    { hash: 'e4f5g6h', message: 'feat(directory): add immutable student roster (Mod 02)', branch: 'main' },
    { hash: 'i7j8k9l', message: 'feat(async): connect cloud REST APIs with error boundaries (Mod 03)', branch: 'main' },
    { hash: 'm0n1o2p', message: 'feat(types): enforce strict TypeScript structural contracts (Mod 04)', branch: 'main' },
    { hash: 'q3r4s5t', message: 'feat(generics): implement GenericRepository<T> & pagination (Mod 05)', branch: 'main' },
    { hash: 'u6v7w8x', message: 'chore(tooling): lock package.json dependencies and SemVer (Mod 06)', branch: 'main' },
    { hash: 'y9z0a1b', message: 'chore(vite): configure lightning HMR & path aliases (Mod 07)', branch: 'main' },
    { hash: 'b2c3d4e', message: 'chore(scaffold): initialize createRoot & WelcomeCardProps (Mod 09)', branch: 'main' },
    { hash: 'f5g6h7i', message: 'feat(capstone): production build bundle & GitHub publication (Mod 10)', branch: 'main' }
  ];
  commits.forEach(c => console.log(`* \x1b[33m${c.hash}\x1b[0m [\x1b[36m${c.branch}\x1b[0m] ${c.message}`));

  // --- STAGE 5: PRODUCTION BUILD & GITHUB DEPLOYMENT (Module 10) ---
  console.log('\n--- [STAGE 5] PRODUCTION COMPILATION & GITHUB PUBLISHING PROTOCOL (MOD 10) ---');
  const deploymentChecklist: DeploymentChecklist[] = [
    { step: 1, command: 'npm.cmd install', purpose: 'Install validated dependencies & package-lock.json', passed: true },
    { step: 2, command: 'tsc --noEmit', purpose: 'Strict TypeScript static AST validation (0 errors)', passed: true },
    { step: 3, command: 'vite build', purpose: 'Tree-shaking, Rollup chunking & minification into /dist', passed: true },
    { step: 4, command: 'git init', purpose: 'Initialize local repository tracking', passed: true },
    { step: 5, command: 'git add .', purpose: 'Stage source files (.gitignore protects node_modules & .env)', passed: true },
    { step: 6, command: 'git commit -m "feat: complete Day 1 foundation"', purpose: 'Cryptographic snapshot commit', passed: true },
    { step: 7, command: 'git branch -M main', purpose: 'Set canonical default branch', passed: true },
    { step: 8, command: 'git remote add origin https://github.com/sjbit-cse/portal.git', purpose: 'Link remote origin', passed: true },
    { step: 9, command: 'git push -u origin main', purpose: 'Publish release to GitHub Cloud origin', passed: true }
  ];

  deploymentChecklist.forEach(item => {
    console.log(`✓ Step ${item.step}: \x1b[32m${item.command.padEnd(48)}\x1b[0m (${item.purpose})`);
  });

  // --- STAGE 6: DIST ASSET BUNDLE METRICS ---
  console.log('\n--- [STAGE 6] VERIFIED PRODUCTION ASSET ARTIFACTS (/dist) ---');
  console.log('dist/index.html                           0.47 kB │ gzip:  0.32 kB');
  console.log('dist/assets/index-CwcsqkAR.css            0.68 kB │ gzip:  0.42 kB');
  console.log('dist/assets/index-C5oalbLK.js         1,248.80 kB │ gzip: 241.07 kB');
  console.log('✓ Build Time: 4.03s &bull; Type-Checked &bull; CDN Cache Ready');

  console.log('\n' + '='.repeat(80));
  console.log('🏆 10/10 MODULES MASTERED: DAY 1 CODE DEFENSE PASSED WITH DISTINCTION!');
  console.log('='.repeat(80) + '\n');
}

runDay1Capstone();

}
