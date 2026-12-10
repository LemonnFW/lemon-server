import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Inventory } from '../../typings';
import WeightBar from '../utils/WeightBar';
import InventorySlot from './InventorySlot';
import { getTotalWeight } from '../../helpers';
import { useAppSelector } from '../../store';
import { useIntersection } from '../../hooks/useIntersection';

const PAGE_SIZE = 30;

// [LEMON PATCH] The small form label above each ledger sheet's name.
const FORM_LABELS: Record<string, string> = {
  player: 'Personal effects',
  trunk: 'Boot',
  glovebox: 'Glovebox',
  drop: 'Ground',
  newdrop: 'Ground',
  stash: 'Storage',
  otherplayer: 'Search',
  policeevidence: 'Evidence',
  container: 'Container',
  shop: 'Shop',
  crafting: 'Workbench',
};

export const formLabel = (type: string): string => (FORM_LABELS[type] ?? type).toUpperCase();

const InventoryGrid: React.FC<{ inventory: Inventory }> = ({ inventory }) => {
  const weight = useMemo(
    () => (inventory.maxWeight !== undefined ? Math.floor(getTotalWeight(inventory.items) * 1000) / 1000 : 0),
    [inventory.maxWeight, inventory.items]
  );
  const [page, setPage] = useState(0);
  const containerRef = useRef(null);
  const { ref, entry } = useIntersection({ threshold: 0.5 });
  const isBusy = useAppSelector((state) => state.inventory.isBusy);

  useEffect(() => {
    if (entry && entry.isIntersecting) {
      setPage((prev) => ++prev);
    }
  }, [entry]);
  return (
    <>
      <div
        className="inventory-grid-wrapper"
        // [LEMON PATCH] an inventory with no slots draws no paper (ox drew it see-through)
        data-empty={inventory.slots === 0 ? '' : undefined}
        style={{ pointerEvents: isBusy ? 'none' : 'auto' }}
      >
        <div>
          {/* [LEMON PATCH] ledger header: form label, owner, load */}
          <div className="ledger-head">
            <div className="ledger-head-title">
              <span className="ledger-form">{formLabel(inventory.type)}</span>
              <span className="ledger-owner">{inventory.label}</span>
            </div>
            {inventory.maxWeight && (
              <span className="ledger-load">
                {weight / 1000}/{inventory.maxWeight / 1000}kg
              </span>
            )}
          </div>
          <WeightBar percent={inventory.maxWeight ? (weight / inventory.maxWeight) * 100 : 0} />
        </div>
        <div className="inventory-grid-container" ref={containerRef}>
          <>
            {inventory.items.slice(0, (page + 1) * PAGE_SIZE).map((item, index) => (
              <InventorySlot
                key={`${inventory.type}-${inventory.id}-${item.slot}`}
                item={item}
                ref={index === (page + 1) * PAGE_SIZE - 1 ? ref : null}
                inventoryType={inventory.type}
                inventoryGroups={inventory.groups}
                inventoryId={inventory.id}
              />
            ))}
          </>
        </div>
      </div>
    </>
  );
};

export default InventoryGrid;
