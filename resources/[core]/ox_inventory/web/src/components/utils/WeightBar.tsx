import React from 'react';

// [LEMON PATCH] Lemon ledger skin: ox's colour mixer is replaced by a level the stylesheet colours.
// Weight: 'over' above 90%. Durability: 'low' below 25%. The fill is clamped to 0–100%.
const WeightBar: React.FC<{ percent: number; durability?: boolean }> = ({ percent, durability }) => {
  const level = durability ? (percent < 25 ? 'low' : 'ok') : percent > 90 ? 'over' : 'ok';
  const fill = Math.min(100, Math.max(0, percent));

  return (
    <div className={durability ? 'durability-bar' : 'weight-bar'} data-level={level}>
      <div
        className="bar-fill"
        style={{
          visibility: percent > 0 ? 'visible' : 'hidden',
          width: `${fill}%`,
        }}
      ></div>
    </div>
  );
};
export default WeightBar;
