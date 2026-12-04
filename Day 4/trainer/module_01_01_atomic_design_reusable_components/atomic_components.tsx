/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 01: Enterprise Design Systems & Atomic Component Architecture
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>' - A strict contract declaring the required data fields and types.
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

// [Step 8]: Declares React Functional Component 'EnterpriseButton' with typed props.
export const EnterpriseButton: React.FC<ButtonProps> = ({
  variant = 'solid',
  size = 'md',
  children,
  style,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    borderRadius: '6px',
    fontWeight: 600,
    cursor: 'pointer',
    border: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...style
  };
  // [Step 25]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return <button style={baseStyle} {...props}>{children}</button>;
};