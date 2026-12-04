/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 04: Complex State Management with the useReducer Hook
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Interface 'TriageState' - A strict contract declaring the required data fields and types.
export interface TriageState {
  patients: { id: string; name: string; priority: string }[];
  totalAdmitted: number;
}

// [Step 6]: Type Alias 'TriageAction' - Restricts allowed values to prevent runtime invalid states.
export type TriageAction =
  | { type: 'ADMIT'; payload: { id: string; name: string; priority: string } }
  | { type: 'DISCHARGE'; payload: { id: string } };

export function triageReducer(state: TriageState, action: TriageAction): TriageState {
  switch (action.type) {
    case 'ADMIT':
      return {
        ...state,
        patients: [...state.patients, action.payload],
        totalAdmitted: state.totalAdmitted + 1
      };
    case 'DISCHARGE':
      return {
        ...state,
        patients: state.patients.filter(p => p.id !== action.payload.id)
      };
    default:
      return state;
  }
}