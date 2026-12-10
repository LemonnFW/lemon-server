import { Inventory, SlotWithItem } from '../../typings';
import React, { Fragment, useMemo } from 'react';
import { Items } from '../../store/items';
import { Locale } from '../../store/locale';
import { useAppSelector } from '../../store';
import ClockIcon from '../utils/icons/ClockIcon';
import { getItemUrl } from '../../helpers';
import Divider from '../utils/Divider';
import Markdown from '../utils/Markdown';

const SlotTooltip: React.ForwardRefRenderFunction<
  HTMLDivElement,
  { item: SlotWithItem; inventoryType: Inventory['type']; style: React.CSSProperties }
> = ({ item, inventoryType, style }, ref) => {
  const additionalMetadata = useAppSelector((state) => state.inventory.additionalMetadata);
  const itemData = useMemo(() => Items[item.name], [item]);
  const ingredients = useMemo(() => {
    if (!item.ingredients) return null;
    return Object.entries(item.ingredients).sort((a, b) => a[1] - b[1]);
  }, [item]);
  const description = item.metadata?.description || itemData?.description;
  const ammoName = itemData?.ammoName && Items[itemData?.ammoName]?.label;

  return (
    <>
      {!itemData ? (
        <div className="tooltip-wrapper" ref={ref} style={style}>
          <div className="tooltip-header-wrapper">
            <p>{item.name}</p>
          </div>
          <Divider />
        </div>
      ) : (
        <div style={{ ...style }} className="tooltip-wrapper" ref={ref}>
          <div className="tooltip-header-wrapper">
            <p>{item.metadata?.label || itemData.label || item.name}</p>
            {inventoryType === 'crafting' ? (
              <div className="tooltip-crafting-duration">
                <ClockIcon />
                <p>{(item.duration !== undefined ? item.duration : 3000) / 1000}s</p>
              </div>
            ) : (
              <p>{item.metadata?.type}</p>
            )}
          </div>
          <Divider />
          {description && (
            <div className="tooltip-description">
              <Markdown content={description} className="tooltip-markdown" />
            </div>
          )}
          {inventoryType !== 'crafting' ? (
            <>
              {/* [LEMON PATCH] ledger rows: label left, value right (same conditions and values as ox) */}
              {item.durability !== undefined && (
                <p className="ledger-row">
                  <span>{Locale.ui_durability}</span>
                  <span>{Math.trunc(item.durability)}</span>
                </p>
              )}
              {item.metadata?.ammo !== undefined && (
                <p className="ledger-row">
                  <span>{Locale.ui_ammo}</span>
                  <span>{item.metadata.ammo}</span>
                </p>
              )}
              {ammoName && (
                <p className="ledger-row">
                  <span>{Locale.ammo_type}</span>
                  <span>{ammoName}</span>
                </p>
              )}
              {item.metadata?.serial && (
                <p className="ledger-row">
                  <span>{Locale.ui_serial}</span>
                  <span>{item.metadata.serial}</span>
                </p>
              )}
              {item.metadata?.components && item.metadata?.components[0] && (
                <p className="ledger-row">
                  <span>{Locale.ui_components}</span>
                  <span>
                    {(item.metadata?.components).map((component: string, index: number, array: []) =>
                      index + 1 === array.length ? Items[component]?.label : Items[component]?.label + ', '
                    )}
                  </span>
                </p>
              )}
              {item.metadata?.weapontint && (
                <p className="ledger-row">
                  <span>{Locale.ui_tint}</span>
                  <span>{item.metadata.weapontint}</span>
                </p>
              )}
              {additionalMetadata.map((data: { metadata: string; value: string }, index: number) => (
                <Fragment key={`metadata-${index}`}>
                  {item.metadata && item.metadata[data.metadata] && (
                    <p className="ledger-row">
                      <span>{data.value}</span>
                      <span>{item.metadata[data.metadata]}</span>
                    </p>
                  )}
                </Fragment>
              ))}
            </>
          ) : (
            <div className="tooltip-ingredients">
              {ingredients &&
                ingredients.map((ingredient) => {
                  const [item, count] = [ingredient[0], ingredient[1]];
                  return (
                    <div className="tooltip-ingredient" key={`ingredient-${item}`}>
                      <img src={item ? getItemUrl(item) : 'none'} alt="item-image" />
                      <p>
                        {count >= 1
                          ? `${count}x ${Items[item]?.label || item}`
                          : count === 0
                            ? `${Items[item]?.label || item}`
                            : count < 1 && `${count * 100}% ${Items[item]?.label || item}`}
                      </p>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default React.forwardRef(SlotTooltip);
