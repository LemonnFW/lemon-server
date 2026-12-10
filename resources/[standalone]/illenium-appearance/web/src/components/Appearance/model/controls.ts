/**
 * A single editable value behind the radial picker.
 *
 * Every customization option in the game - a drawable index, a face feature
 * slider, a hair colour, a ped model - collapses into this one shape, which is
 * what lets a single dial drive the whole interface.
 */
export type ControlKind = 'number' | 'range' | 'color' | 'select';

export interface Control {
  id: string;
  label: string;
  kind: ControlKind;

  value: number;
  /** What is currently applied to the ped, when it differs from `value`. */
  savedValue?: number;

  min: number;
  max: number;
  step: number;

  /** Values the server has blacklisted; the dial skips straight past them. */
  blacklist?: number[];
  /** `color` controls: RGB triplets indexed by value. */
  colors?: number[][];
  /** `select` controls: labels indexed by value. */
  options?: string[];

  onChange: (value: number) => void;
}

export interface Slot {
  id: string;
  label: string;
  description: string;
  icon: JSX.Element;
  controls: Control[];
  /** Tattoos need an apply/remove action alongside their controls. */
  action?: {
    label: string;
    danger: boolean;
    onClick: () => void;
  };
}

export interface SlotGroup {
  id: string;
  label: string;
  slots: Slot[];
}

export interface Tab {
  id: string;
  label: string;
  icon: JSX.Element;
  groups: SlotGroup[];
}

const EPSILON = 1e-6;

/** Floating point steps (0.1 increments) need rounding to stay comparable. */
export const roundToStep = (value: number, step: number): number => {
  const decimals = Math.max(0, (String(step).split('.')[1] || '').length);
  return Number(value.toFixed(decimals));
};

export const isBlacklisted = (control: Control, value: number): boolean =>
  !!control.blacklist && control.blacklist.some(entry => Math.abs(entry - value) < EPSILON);

/** Total number of selectable positions, used for the "12 / 544" readout. */
export const controlCount = (control: Control): number =>
  Math.round((control.max - control.min) / control.step) + 1;

export const controlIndex = (control: Control, value: number): number =>
  Math.round((value - control.min) / control.step);

/**
 * Walks `offset` positions away from `value`, wrapping at both ends and
 * skipping blacklisted entries. Returns null when every candidate is
 * blacklisted, so callers can leave the dial slot empty.
 */
export const offsetValue = (control: Control, value: number, offset: number): number | null => {
  if (offset === 0) return value;

  const direction = offset > 0 ? 1 : -1;
  const span = control.max - control.min;
  const positions = Math.round(span / control.step) + 1;

  let current = value;
  let remaining = Math.abs(offset);
  let guard = positions + 1;

  while (remaining > 0 && guard > 0) {
    guard -= 1;

    current = roundToStep(current + direction * control.step, control.step);

    if (current > control.max + EPSILON) current = control.min;
    if (current < control.min - EPSILON) current = control.max;

    /* A full lap means the list is shorter than the dial - leave the
       remaining slots empty rather than repeating entries. */
    if (Math.abs(current - value) < EPSILON) return null;

    if (!isBlacklisted(control, current)) remaining -= 1;
  }

  if (remaining > 0) return null;

  return current;
};

/**
 * Resolves a number the player typed into one this control can actually take:
 * snapped to the step grid, clamped to the range, and moved off a blacklisted
 * entry to the closest allowed one. Returns null when nothing is selectable.
 */
export const nearestAllowed = (control: Control, requested: number): number | null => {
  if (Number.isNaN(requested)) return null;

  const clamped = Math.min(control.max, Math.max(control.min, requested));
  const steps = Math.round((clamped - control.min) / control.step);
  const snapped = roundToStep(control.min + steps * control.step, control.step);

  if (!isBlacklisted(control, snapped)) return snapped;

  const positions = Math.round((control.max - control.min) / control.step) + 1;

  for (let distance = 1; distance < positions; distance += 1) {
    const above = roundToStep(snapped + distance * control.step, control.step);
    if (above <= control.max + EPSILON && !isBlacklisted(control, above)) return above;

    const below = roundToStep(snapped - distance * control.step, control.step);
    if (below >= control.min - EPSILON && !isBlacklisted(control, below)) return below;
  }

  return null;
};

export interface Choice {
  value: number;
  label: string;
  /** CSS colour for `color` controls, rendered as a dot on the dial. */
  swatch?: string;
}

export const describe = (control: Control, value: number): Choice => {
  if (control.kind === 'color') {
    const rgb = control.colors?.[value];
    return {
      value,
      label: String(value),
      swatch: rgb ? `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})` : undefined,
    };
  }

  if (control.kind === 'select') {
    return { value, label: control.options?.[value] ?? String(value) };
  }

  if (control.kind === 'range') {
    return { value, label: roundToStep(value, control.step).toFixed(1) };
  }

  return { value, label: String(value) };
};

/**
 * The window of entries shown around the current value on the dial.
 *
 * Lists shorter than the dial would otherwise come round on themselves and
 * show the same entry twice, so the reach is capped to keep every slot unique
 * while staying symmetrical about the selection.
 */
export const buildWindow = (control: Control, radius: number): (Choice | null)[] => {
  const window: (Choice | null)[] = new Array(radius * 2 + 1).fill(null);

  window[radius] = describe(control, control.value);

  const available = controlCount(control) - (control.blacklist?.length ?? 0);
  const reach = Math.max(0, Math.min(radius, Math.floor((available - 1) / 2)));

  const seen = new Set<number>([control.value]);

  for (const direction of [1, -1]) {
    for (let step = 1; step <= reach; step += 1) {
      const value = offsetValue(control, control.value, direction * step);

      if (value === null || seen.has(value)) break;

      seen.add(value);
      window[radius + direction * step] = describe(control, value);
    }
  }

  return window;
};
