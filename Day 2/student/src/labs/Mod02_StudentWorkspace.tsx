import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 02: STUDENT WORKSPACE
// Props Contracts, Destructuring, Composition, and Live State
// ============================================================================

interface CustomButtonProps {
  label: string;
  color?: 'blue' | 'green' | 'orange' | 'red';
  disabled?: boolean;
  onPress: () => void;
}

const CUSTOM_BUTTON_COLORS: Record<NonNullable<CustomButtonProps['color']>, string> = {
  blue: '#2563eb',
  green: '#16a34a',
  orange: '#ea580c',
  red: '#dc2626'
};

const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  color = 'blue',
  disabled = false,
  onPress
}) => (
  <button
    onClick={onPress}
    disabled={disabled}
    style={{
      padding: '9px 15px',
      borderRadius: '999px',
      border: 'none',
      backgroundColor: disabled ? '#cbd5e1' : CUSTOM_BUTTON_COLORS[color],
      color: disabled ? '#64748b' : '#ffffff',
      fontWeight: 700,
      fontSize: '13px',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }}
  >
    {label}
  </button>
);

const OrderBox: React.FC<{
  title: string;
  itemCount: number;
  totalPayable: number;
  children: React.ReactNode;
}> = ({ title, itemCount, totalPayable, children }) => (
  <div
    style={{
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '14px',
      padding: '18px 20px',
      boxShadow: '0 8px 20px rgba(15, 23, 42, 0.06)',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px'
    }}
  >
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '10px'
      }}
    >
      <strong style={{ color: '#0f172a', fontSize: '16px' }}>
        🍕 {title} <span style={{ color: '#64748b' }}>({itemCount} items)</span>
      </strong>
      <span style={{ color: '#16a34a', fontSize: '18px', fontWeight: 800 }}>
        Payable: ₹{totalPayable}
      </span>
    </div>
    {children}
  </div>
);

interface RechargeButtonProps {
  label: string;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
  disabled?: boolean;
  onPress: () => void;
}

const RECHARGE_BUTTON_COLORS: Record<NonNullable<RechargeButtonProps['color']>, string> = {
  blue: '#2563eb',
  green: '#16a34a',
  orange: '#ea580c',
  red: '#dc2626',
  purple: '#7c3aed'
};

const RechargeButton: React.FC<RechargeButtonProps> = ({
  label,
  color = 'orange',
  disabled = false,
  onPress
}) => (
  <button
    onClick={onPress}
    disabled={disabled}
    style={{
      padding: '9px 15px',
      borderRadius: '8px',
      border: 'none',
      backgroundColor: disabled ? '#475569' : RECHARGE_BUTTON_COLORS[color],
      color: disabled ? '#94a3b8' : '#ffffff',
      fontWeight: 700,
      fontSize: '13px',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }}
  >
    {label}
  </button>
);

const RechargeSummaryCard: React.FC<{
  planTitle: string;
  totalPayable: number;
  children: React.ReactNode;
}> = ({ planTitle, totalPayable, children }) => (
  <div
    style={{
      backgroundColor: '#0f172a',
      border: '1px solid #334155',
      borderRadius: '14px',
      padding: '18px 20px',
      boxShadow: '0 10px 24px rgba(15, 23, 42, 0.18)',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px'
    }}
  >
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        borderBottom: '1px solid #334155',
        paddingBottom: '10px'
      }}
    >
      <strong style={{ fontSize: '16px', color: '#f8fafc' }}>📱 {planTitle}</strong>
      <span style={{ fontSize: '18px', fontWeight: 800, color: '#22c55e' }}>
        Payable: ₹{totalPayable}
      </span>
    </div>
    {children}
  </div>
);

export const Mod02_StudentWorkspace: React.FC = () => {
  const [orderItems, setOrderItems] = useState<string[]>([
    'Classic Margherita Pizza (₹199)'
  ]);
  const [orderAmount, setOrderAmount] = useState<number>(199);
  const [couponUsed, setCouponUsed] = useState<boolean>(false);

  const addFoodItem = (itemName: string, price: number) => {
    setOrderItems((prev) => [...prev, `${itemName} (+₹${price})`]);
    setOrderAmount((prev) => prev + price);
  };

  const applyFoodCoupon = () => {
    if (couponUsed) return;
    setOrderItems((prev) => [...prev, '🎟️ Coupon Discount (-₹30)']);
    setOrderAmount((prev) => Math.max(0, prev - 30));
    setCouponUsed(true);
  };

  const resetOrder = () => {
    setOrderItems(['Classic Margherita Pizza (₹199)']);
    setOrderAmount(199);
    setCouponUsed(false);
  };

  const [packItems, setPackItems] = useState<string[]>([
    'Unlimited 5G Plan - 28 Days (₹299)'
  ]);
  const [rechargeAmount, setRechargeAmount] = useState<number>(299);
  const [cashbackUsed, setCashbackUsed] = useState<boolean>(false);

  const addRechargePack = (packName: string, price: number) => {
    setPackItems((prev) => [...prev, `${packName} (+₹${price})`]);
    setRechargeAmount((prev) => prev + price);
  };

  const applyCashback = () => {
    if (cashbackUsed) return;
    setPackItems((prev) => [...prev, '🎁 UPI Cashback Discount (-₹50)']);
    setRechargeAmount((prev) => Math.max(0, prev - 50));
    setCashbackUsed(true);
  };

  const resetRecharge = () => {
    setPackItems(['Unlimited 5G Plan - 28 Days (₹299)']);
    setRechargeAmount(299);
    setCashbackUsed(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <OrderBox
        title="QuickBite Food Order Customizer"
        itemCount={orderItems.length}
        totalPayable={orderAmount}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {orderItems.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#f8fafc',
                color: '#0f172a',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '13.5px',
                fontWeight: 600
              }}
            >
              • {item}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <CustomButton
            label="+ Extra Cheese (₹40)"
            onPress={() => addFoodItem('Extra Cheese', 40)}
          />
          <CustomButton
            label="+ Cold Drink (₹50)"
            color="green"
            onPress={() => addFoodItem('Cold Drink', 50)}
          />
          <CustomButton
            label={couponUsed ? '✓ ₹30 Coupon Applied' : 'Apply ₹30 Coupon'}
            color="orange"
            disabled={couponUsed}
            onPress={applyFoodCoupon}
          />
          <CustomButton
            label="Reset Order"
            color="red"
            onPress={resetOrder}
          />
        </div>
      </OrderBox>

      <RechargeSummaryCard
        planTitle="QuickPay Mobile Recharge"
        totalPayable={rechargeAmount}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {packItems.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#f8fafc',
                color: '#0f172a',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '13.5px',
                fontWeight: 600
              }}
            >
              • {item}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <RechargeButton
            label="+ 2GB Data Booster (₹29)"
            onPress={() => addRechargePack('2GB Data Booster', 29)}
          />
          <RechargeButton
            label="+ International Roaming (₹149)"
            color="orange"
            onPress={() => addRechargePack('International Roaming Pack', 149)}
          />
          <RechargeButton
            label={cashbackUsed ? '✓ ₹50 Cashback Applied' : 'Apply ₹50 UPI Cashback'}
            color="green"
            disabled={cashbackUsed}
            onPress={applyCashback}
          />
          <RechargeButton
            label="Reset Plan"
            color="red"
            onPress={resetRecharge}
          />
        </div>

        {rechargeAmount >= 400 && (
          <div
            style={{
              backgroundColor: '#dcfce7',
              color: '#166534',
              border: '1px solid #86efac',
              borderRadius: '8px',
              padding: '10px 12px',
              fontSize: '13px',
              fontWeight: 800,
              textAlign: 'center'
            }}
          >
            📶 Free 5G Hotspot Data eligible
          </div>
        )}
      </RechargeSummaryCard>
    </div>
  );
};