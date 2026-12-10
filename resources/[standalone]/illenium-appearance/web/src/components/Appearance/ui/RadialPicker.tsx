import { useCallback, useMemo } from 'react';
import styled, { css } from 'styled-components';
import { color } from '../../../styles/tokens';
import { Choice, Control, buildWindow, offsetValue } from '../model/controls';

interface RadialPickerProps {
  control: Control;
}

/** Entries within this distance of the selection are visible. */
const RADIUS = 5;
/**
 * Two further entries are rendered past that on each side. They sit at zero
 * opacity off the ends of the arc, so when the ring turns there is always a
 * real element to travel inwards rather than one popping into existence.
 */
const BUFFER = 2;
const RENDER_RADIUS = RADIUS + BUFFER;

/**
 * Geometry of the dial. Entries sit on a circle whose centre is off-stage to
 * the right, so the arc bulges towards the ped and its ends sweep back around
 * the detail card.
 */
const STAGE_W = 420;
const STAGE_H = 620;
const ARC_RADIUS = 329;
const ARC_STEP = 12;
const CENTER_X = 529;
const CENTER_Y = 310;

const toPoint = (offset: number) => {
  const angle = (offset * ARC_STEP * Math.PI) / 180;

  return {
    x: CENTER_X - ARC_RADIUS * Math.cos(angle),
    y: CENTER_Y + ARC_RADIUS * Math.sin(angle),
  };
};

const opacityAt = (distance: number, selected: boolean) =>
  selected ? 1 : Math.max(0, 0.78 - distance * 0.13);

const Stage = styled.div`
  position: relative;

  width: ${STAGE_W}px;
  height: ${STAGE_H}px;

  flex-shrink: 0;

  /* the buffer entries live outside the box */
  overflow: hidden;

  user-select: none;
`;

const Guide = styled.svg`
  position: absolute;
  inset: 0;

  overflow: visible;
  pointer-events: none;
`;

const Entry = styled.button<{ selected: boolean }>`
  position: absolute;
  left: 0;
  top: 0;

  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 9px;

  padding: 0;
  border: 0;
  background: transparent;

  /* Positioned entirely through transform so the travel along the arc can be
     animated on the compositor. */
  transition: transform 0.28s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.24s ease;

  will-change: transform, opacity;
`;

const EntryLabel = styled.span<{ selected: boolean }>`
  max-width: 168px;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  font-size: ${({ selected }) => (selected ? '15px' : '11.5px')};
  font-weight: ${({ selected }) => (selected ? 800 : 600)};
  letter-spacing: 0.05em;

  color: ${({ selected }) => (selected ? color('accent', 1) : color('white', 0.8))};

  text-shadow: 0 2px 10px ${color('black', 0.9)};

  transition: font-size 0.24s ease, color 0.24s ease;
`;

const Dot = styled.span<{ selected: boolean; swatch?: string }>`
  width: 9px;
  height: 9px;

  flex-shrink: 0;

  border-radius: 50%;

  background: ${props =>
    props.swatch ||
    (props.selected ? `rgba(${props.theme.accent || '253, 217, 3'}, 1)` : 'rgba(255, 255, 255, 0.85)')};

  transform: scale(${({ selected }) => (selected ? 1.6 : 1)});

  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s ease, box-shadow 0.24s ease;

  ${({ selected }) =>
    selected &&
    css`
      box-shadow: 0 0 0 3px ${color('accent', 0.16)}, 0 0 13px ${color('accent', 0.65)};
    `}
`;

const RadialPicker = ({ control }: RadialPickerProps) => {
  const entries = useMemo(() => buildWindow(control, RENDER_RADIUS), [control]);

  const select = useCallback(
    (offset: number) => {
      if (offset === 0) return;

      const next = offsetValue(control, control.value, offset);
      if (next !== null) control.onChange(next);
    },
    [control],
  );

  /* Guide line traced through every visible entry position. */
  const guide = useMemo(() => {
    const points: string[] = [];

    for (let offset = -RADIUS - 0.7; offset <= RADIUS + 0.7; offset += 0.2) {
      const { x, y } = toPoint(offset);
      points.push(`${points.length === 0 ? 'M' : 'L'} ${x} ${y}`);
    }

    return points.join(' ');
  }, []);

  return (
    <Stage>
      <Guide width={STAGE_W} height={STAGE_H} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}>
        <defs>
          <linearGradient id="dial-guide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(253, 217, 3)" stopOpacity="0" />
            <stop offset="50%" stopColor="rgb(253, 217, 3)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="rgb(253, 217, 3)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={guide} fill="none" stroke="url(#dial-guide)" strokeWidth="1.5" />
      </Guide>

      {entries.map((entry: Choice | null, index) => {
        const offset = index - RENDER_RADIUS;

        if (!entry) return null;

        const { x, y } = toPoint(offset);
        const selected = offset === 0;
        const opacity = opacityAt(Math.abs(offset), selected);

        return (
          /* Keyed by value, not by position: as the ring turns each element
             keeps its identity and slides to its new place on the arc. */
          <Entry
            key={entry.value}
            type="button"
            selected={selected}
            style={{
              transform: `translate(${x}px, ${y}px) translate(-100%, -50%)`,
              opacity,
              pointerEvents: opacity === 0 ? 'none' : 'auto',
            }}
            onClick={() => select(offset)}
          >
            <EntryLabel selected={selected}>{entry.label}</EntryLabel>
            <Dot selected={selected} swatch={entry.swatch} />
          </Entry>
        );
      })}
    </Stage>
  );
};

export default RadialPicker;
