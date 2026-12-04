/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 05: React Performance Profiling & React.memo Optimization
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { memo } from 'react';

// [Step 3]: Interface 'MetricItemProps' - A strict contract declaring the required data fields and types.
export interface MetricItemProps {
  title: string;
  value: number;
}

export const ExpensiveMetricCard = memo<MetricItemProps>(({ title, value }) => {
  // [Step 9]: Console Log - Prints execution milestones to developer tools for verification.
  console.log(`[Render] Rendering Metric: ${title}`);
  // [Step 10]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '12px', borderRadius: '6px' }}>
      <span style={{ fontSize: '12px', color: '#64748b' }}>{title}</span>
      <h3 style={{ margin: '4px 0 0 0' }}>{value}</h3>
    </div>
  );
});