// ============================================================================
// DAY 4 • MODULE 04 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod04_StudentWorkspace.tsx
//
// YOUR GOAL:
// Build a "Campus Wallet" powered by `useReducer`!
//
// FOLLOW THESE 4 STEPS:
// 1. Create a `walletReducer(state, action)` function with a `switch (action.type)` handling:
//    - 'DEPOSIT_100' -> adds 100 to balance & logs transaction
//    - 'SPEND_40'    -> subtracts 40 (only if balance >= 40!)
//    - 'RESET'       -> resets balance back to 0
// 2. Call `const [state, dispatch] = useReducer(walletReducer, { balance: 200, log: 'Started' })`.
// 3. Add 3 buttons calling `dispatch({ type: '...' })`.
// 4. Display the current `balance` and `log` cleanly!
// ============================================================================

// 1. Import React and the useReducer hook for predictable state management
import React, { useReducer } from 'react';

// 2. Define the TypeScript interface for the Campus Wallet state
interface WalletState {
  balance: number; // Current available wallet balance in ₹
  log: string;     // Latest transaction or status message
}

// 3. Define all allowed action types that can be dispatched to the reducer
type WalletAction =
  | { type: 'DEPOSIT_100' } // Adds ₹100 to the wallet balance
  | { type: 'SPEND_40' }    // Deducts ₹40 if balance is at least ₹40
  | { type: 'RESET' };      // Resets balance back to ₹0

// 4. Set the initial starting state required by the task
const INITIAL_WALLET_STATE: WalletState = {
  balance: 200,
  log: 'Started',
};

// 5. Pure reducer function: takes current state + action and returns a new state object
function walletReducer(state: WalletState, action: WalletAction): WalletState {
  switch (action.type) {
    case 'DEPOSIT_100':
      // Spread existing state and increment balance by 100
      return {
        ...state,
        balance: state.balance + 100,
        log: 'DEPOSIT_100 (+₹100)',
      };

    case 'SPEND_40':
      // Guard clause: prevent balance from dropping below 0
      if (state.balance < 40) {
        return {
          ...state,
          log: 'SPEND_40 blocked (Insufficient balance < ₹40)',
        };
      }
      // Deduct 40 and update the transaction log
      return {
        ...state,
        balance: state.balance - 40,
        log: 'SPEND_40 (-₹40)',
      };

    case 'RESET':
      // Reset balance to 0 and record the reset action
      return {
        ...state,
        balance: 0,
        log: 'RESET (Balance set to ₹0)',
      };

    default:
      // Return unchanged state for any unrecognized action
      return state;
  }
}

export const Mod04_StudentWorkspace: React.FC = () => {
  // 6. Initialize useReducer with walletReducer and the starting state
  const [state, dispatch] = useReducer(walletReducer, INITIAL_WALLET_STATE);

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '16px',
        backgroundColor: '#ffffff',
      }}
    >
      {/* 7. Action buttons dispatching wallet commands */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {/* Deposit ₹100 button */}
        <button
          onClick={() => dispatch({ type: 'DEPOSIT_100' })}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#16a34a',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          + Deposit ₹100
        </button>

        {/* Spend ₹40 button (guarded in reducer when balance < 40) */}
        <button
          onClick={() => dispatch({ type: 'SPEND_40' })}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          - Spend ₹40
        </button>

        {/* Reset balance to ₹0 button */}
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: '#fef2f2',
            color: '#b91c1c',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Reset
        </button>
      </div>

      {/* 8. Highlighted banner showing the latest log entry */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#38bdf8',
          padding: '8px 12px',
          borderRadius: '8px',
          fontFamily: 'Consolas, monospace',
          fontSize: '12.5px',
          marginBottom: '12px',
        }}
      >
        Latest Log: <strong style={{ color: '#fde047' }}>{state.log}</strong>
      </div>

      {/* 9. Clean summary card displaying current balance and log */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          padding: '14px',
        }}
      >
        <div style={{ fontWeight: 800, fontSize: '16px', marginBottom: '6px' }}>
          Current Balance: ₹{state.balance}
        </div>
        <div style={{ color: '#475569', fontSize: '13.5px' }}>
          Status Log: {state.log}
        </div>
      </div>
    </div>
  );
};
