// 1. Import React and useReducer
import React, { useReducer } from 'react';

// 2. Define the shape of our Cart state
interface CartState {
  items: Array<{ id: number; name: string; price: number }>;
  discount: number;
  lastAction: string;
}

// 3. List all allowed button commands (Actions) for our Vending Machine
type CartAction =
  | { type: 'ADD_ITEM'; payload: { id: number; name: string; price: number } }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'APPLY_COUPON' }
  | { type: 'RESET' };

// 4. Initial starting state
const INITIAL_STATE: CartState = {
  items: [{ id: 1, name: 'Masala Dosa', price: 40 }],
  discount: 0,
  lastAction: 'Waiting for action...'
};

// 5. PURE REDUCER FUNCTION: receives current state + action, returns brand-new state
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, { ...action.payload, id: Date.now() }],
        lastAction: `ADD_ITEM (${action.payload.name})`
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
        lastAction: 'REMOVE_ITEM'
      };
    case 'APPLY_COUPON':
      return { ...state, discount: 20, lastAction: 'APPLY_COUPON (-₹20)' };
    case 'RESET':
      return { items: [], discount: 0, lastAction: 'RESET (Cart Cleared)' };
    default:
      return state;
  }
}

export const Mod04_ReducerCartApp: React.FC = () => {
  // 6. Hook up useReducer: gives us [state, dispatch]
  const [state, dispatch] = useReducer(cartReducer, INITIAL_STATE);

  // 7. Compute total bill cleanly from state
  const subtotal = state.items.reduce((sum, i) => sum + i.price, 0);
  const finalTotal = Math.max(0, subtotal - state.discount);

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', backgroundColor: '#ffffff' }}>
      {/* 8. Vending Machine Action Buttons */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <button
          onClick={() => dispatch({ type: 'ADD_ITEM', payload: { id: 0, name: 'Cold Coffee', price: 35 } })}
          style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          + Add Coffee (₹35)
        </button>
        <button
          onClick={() => dispatch({ type: 'ADD_ITEM', payload: { id: 0, name: 'Veg Biryani', price: 90 } })}
          style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#7c3aed', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          + Add Biryani (₹90)
        </button>
        <button
          onClick={() => dispatch({ type: 'APPLY_COUPON' })}
          style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
        >
          🎟️ Apply ₹20 Coupon
        </button>
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #fca5a5', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: 700, cursor: 'pointer' }}
        >
          Reset Cart
        </button>
      </div>

      {/* 9. Live Action Dispatched Banner */}
      <div style={{ backgroundColor: '#0f172a', color: '#38bdf8', padding: '8px 12px', borderRadius: '8px', fontFamily: 'Consolas, monospace', fontSize: '12.5px', marginBottom: '12px' }}>
        Last Dispatched: <strong style={{ color: '#fde047' }}>{state.lastAction}</strong>
      </div>

      {/* 10. Cart Items + Total */}
      <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px' }}>
        {state.items.length === 0 ? (
          <div style={{ color: '#64748b' }}>Cart is empty.</div>
        ) : (
          state.items.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span>{item.name} — ₹{item.price}</span>
              <button
                onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                style={{ padding: '3px 8px', borderRadius: '6px', border: 'none', backgroundColor: '#fee2e2', color: '#b91c1c', fontWeight: 700, cursor: 'pointer' }}
              >
                Remove
              </button>
            </div>
          ))
        )}
        <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #cbd5e1', fontWeight: 800, fontSize: '15px' }}>
          Total: ₹{finalTotal} {state.discount > 0 && <span style={{ color: '#16a34a', fontSize: '12px' }}>(₹{state.discount} coupon applied)</span>}
        </div>
      </div>
    </div>
  );
};
