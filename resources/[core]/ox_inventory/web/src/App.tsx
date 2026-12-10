import InventoryComponent from './components/inventory';
import useNuiEvent from './hooks/useNuiEvent';
import { Items } from './store/items';
import { Locale } from './store/locale';
import { setImagePath } from './store/imagepath';
import { setupInventory } from './store/inventory';
import { Inventory } from './typings';
import { useAppDispatch } from './store';
import { debugData } from './utils/debugData';
import DragPreview from './components/utils/DragPreview';
import { fetchNui } from './utils/fetchNui';
import { useDragDropManager } from 'react-dnd';
import KeyPress from './components/utils/KeyPress';

// [LEMON PATCH] Browser preview (`npm start`) with Lemon sample data. Dev only: Vite drops this block from the build.
if (import.meta.env.DEV) {
  const item = (label: string, image?: string, extra: Record<string, unknown> = {}) => ({
    label,
    stack: true,
    usable: true,
    close: true,
    count: 0,
    ...(image ? { image: `images/${image}` } : {}),
    ...extra,
  });

  const items = {
    phone: item('Phone', undefined, { stack: false }),
    WEAPON_PISTOL: item('Pistol', undefined, { stack: false, ammoName: 'ammo-9' }),
    'ammo-9': item('9mm'),
    bandage: item('Bandage'),
    vehicle_key: item('Vehicle key', 'vehicle_key.svg', { stack: false }),
    radio: item('Radio', undefined, { stack: false }),
    sandwich: item('Sandwich', 'sandwich.svg'),
    water: item('Water'),
    bank_card: item('Bank card', 'bank_card.svg', { stack: false }),
    black_money: item('Marked bills', 'black_money.svg', { description: 'Banks, ATMs and tills will not take these.' }),
    cigar: item('Cigar'),
    tv: item('TV', 'tv.svg', { stack: false }),
    WEAPON_PETROLCAN: item('Jerry can', undefined, { stack: false }),
  };

  const leftInventory = {
    id: 'dev',
    type: 'player',
    slots: 50,
    label: 'Marcus Hale',
    maxWeight: 30000,
    items: [
      { slot: 1, name: 'phone', weight: 190, count: 1 },
      {
        slot: 2,
        name: 'WEAPON_PISTOL',
        weight: 1130,
        count: 1,
        metadata: { durability: 82, serial: 'LS-48213', ammo: 12 },
      },
      { slot: 3, name: 'bandage', weight: 460, count: 4 },
      { slot: 4, name: 'vehicle_key', weight: 20, count: 1, metadata: { label: 'Key: 7KXR215' } },
      { slot: 5, name: 'radio', weight: 240, count: 1 },
      { slot: 6, name: 'sandwich', weight: 400, count: 2 },
      { slot: 7, name: 'water', weight: 1500, count: 3 },
      { slot: 8, name: 'bank_card', weight: 10, count: 1 },
      { slot: 9, name: 'black_money', weight: 125, count: 1250 },
      {
        slot: 10,
        name: 'cigar',
        weight: 30,
        count: 1,
        metadata: { label: 'Russian Cream Backwoods Cigarillo' },
      },
    ],
  };

  const rightInventory = {
    id: 'trunk-7KXR215',
    type: 'trunk',
    slots: 20,
    label: 'Sultan · 7KXR215',
    maxWeight: 60000,
    items: [
      { slot: 1, name: 'tv', weight: 18000, count: 1 },
      { slot: 2, name: 'WEAPON_PETROLCAN', weight: 8000, count: 2 },
    ],
  };

  import('../../locales/en.json').then(({ default: locale }) => {
    debugData([
      // Each NUI message is fresh JSON in game, so each event gets its own copy (the store freezes what it receives).
      { action: 'init', data: { locale, items, imagepath: 'images', leftInventory: structuredClone(leftInventory) } },
      {
        action: 'setupInventory',
        data: { leftInventory: structuredClone(leftInventory), rightInventory: structuredClone(rightInventory) },
      },
    ]);
    debugData([{ action: 'toggleHotbar', data: undefined }], 1200);
    debugData(
      [
        {
          action: 'itemNotify',
          data: [{ name: 'bandage', slot: 3, count: 4, weight: 460, metadata: {} }, 'ui_added', 4],
        },
      ],
      1500
    );
  });
}

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const manager = useDragDropManager();

  useNuiEvent<{
    locale: { [key: string]: string };
    items: typeof Items;
    leftInventory: Inventory;
    imagepath: string;
  }>('init', ({ locale, items, leftInventory, imagepath }) => {
    for (const name in locale) Locale[name] = locale[name];
    for (const name in items) Items[name] = items[name];

    setImagePath(imagepath);
    dispatch(setupInventory({ leftInventory }));
  });

  fetchNui('uiLoaded', {});

  useNuiEvent('closeInventory', () => {
    manager.dispatch({ type: 'dnd-core/END_DRAG' });
  });

  return (
    <div className="app-wrapper">
      <InventoryComponent />
      <DragPreview />
      <KeyPress />
    </div>
  );
};

addEventListener('dragstart', function (event) {
  event.preventDefault();
});

export default App;
