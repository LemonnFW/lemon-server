import { useCallback, useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { color, panel, value } from '../../../styles/tokens';
import { Slot, controlCount, controlIndex, describe, nearestAllowed } from '../model/controls';

interface FocusCardProps {
  slot: Slot;
  focusedId: string;
  /** Control the alt modifier drives; highlighted so the hint is obvious. */
  altId?: string;
  onFocus: (controlId: string) => void;
}

const Card = styled.div`
  width: 250px;

  flex-shrink: 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 22px 18px 16px;

  ${panel(0.5)}
  border-radius: ${value('radius')};

  user-select: none;
`;

const Icon = styled.div`
  width: 54px;
  height: 54px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  color: ${color('accent', 1)};
  background: ${color('accent', 0.1)};
  border: 1px solid ${color('accent', 0.3)};

  font-size: 24px;

  box-shadow: 0 0 26px ${color('accent', 0.18)}, inset 0 0 18px ${color('accent', 0.08)};
`;

const Title = styled.strong`
  margin-top: 12px;

  color: ${color('white', 1)};
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-align: center;
`;

const Controls = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 8px;

  margin-top: 18px;
`;

const Row = styled.div<{ focused: boolean; secondary: boolean }>`
  position: relative;

  width: 100%;

  display: flex;
  flex-direction: column;

  padding: 9px 12px 10px;

  border: 1px solid transparent;
  border-radius: ${value('radiusSm')};

  cursor: pointer;

  transition: all 0.15s ease;

  &:hover {
    background: ${color('white', 0.05)};
  }

  ${({ secondary }) =>
    secondary &&
    css`
      border-color: ${color('accent', 0.18)};
      background: ${color('accent', 0.04)};
    `}

  ${({ focused }) =>
    focused &&
    css`
      background: linear-gradient(90deg, ${color('accent', 0.14)}, ${color('accent', 0.03)});
      border-color: ${color('accent', 0.35)};

      &:hover {
        background: linear-gradient(90deg, ${color('accent', 0.18)}, ${color('accent', 0.04)});
      }
    `}
`;

const RowLabel = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;

  color: ${color('textMuted', 0.7)};
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`;

const Value = styled.div<{ swatch?: string }>`
  min-width: 0;
  height: 26px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;

  margin-top: 4px;
  padding: 0 8px;

  border: 1px dashed transparent;
  border-radius: 6px;

  color: ${color('white', 1)};
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.04em;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  cursor: text;

  transition: border-color 0.15s ease, background 0.15s ease;

  /* reads as an editable field on hover */
  &:hover {
    border-color: ${color('white', 0.22)};
    background: ${color('black', 0.35)};
  }

  small {
    color: ${color('textMuted', 0.45)};
    font-size: 10px;
    font-weight: 600;
  }

  ${({ swatch }) =>
    swatch &&
    css`
      &::before {
        content: '';

        width: 14px;
        height: 14px;

        flex-shrink: 0;

        border-radius: 50%;
        background: ${swatch};
        box-shadow: 0 0 0 1px ${color('white', 0.25)};
      }
    `}
`;

/** Shown in place of the value while a number is being typed. */
const Editor = styled.div`
  height: 26px;

  display: flex;
  align-items: center;
  gap: 6px;

  margin-top: 4px;
  padding: 0 8px;

  border: 1px solid ${color('accent', 0.75)};
  border-radius: 6px;
  background: ${color('black', 0.55)};

  box-shadow: 0 0 0 3px ${color('accent', 0.12)};

  input {
    min-width: 0;

    flex: 1;

    border: 0;
    background: transparent;

    color: ${color('accent', 1)};
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-align: center;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
  }

  small {
    flex-shrink: 0;

    color: ${color('textMuted', 0.5)};
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.04em;
  }
`;

const Action = styled.button<{ danger: boolean }>`
  width: 100%;
  height: 34px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-top: 14px;

  border: 1px solid transparent;
  border-radius: ${value('radiusSm')};

  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  transition: all 0.15s ease;

  ${({ danger }) =>
    danger
      ? css`
          background: ${color('white', 0.05)};
          border-color: ${color('white', 0.14)};
          color: ${color('white', 0.85)};

          &:hover {
            background: ${color('white', 0.1)};
          }
        `
      : css`
          background: ${color('accent', 1)};
          color: ${color('accentContrast', 1)};

          &:hover {
            box-shadow: 0 0 0 3px ${color('accent', 0.25)};
          }
        `}
`;

/* ------------------------------------------------------------------ hints */

const Hints = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 6px;

  margin-top: 16px;
  padding-top: 13px;

  border-top: 1px solid ${color('white', 0.08)};
`;

const Hint = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  > b {
    flex-shrink: 0;

    padding: 3px 7px;

    border: 1px solid ${color('white', 0.16)};
    border-radius: 4px;

    color: ${color('white', 0.75)};
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    box-shadow: inset 0 -1px 0 ${color('black', 0.5)};
  }

  > span {
    min-width: 0;

    color: ${color('accent', 0.85)};
    font-size: 8.5px;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const FocusCard = ({ slot, focusedId, altId, onFocus }: FocusCardProps) => {
  const focused = slot.controls.find(control => control.id === focusedId) ?? slot.controls[0];
  const alt = slot.controls.find(control => control.id === altId);

  /* Typing a number straight into a value, for players who know the drawable
     they want rather than scrolling to it. */
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const editingRef = useRef<string | null>(null);

  const startEditing = useCallback((controlId: string, current: number) => {
    editingRef.current = controlId;
    setEditingId(controlId);
    setDraft(String(current));
  }, []);

  const stopEditing = useCallback(
    (commit: boolean) => {
      const target = editingRef.current;
      if (!target) return;

      editingRef.current = null;
      setEditingId(null);

      if (!commit) return;

      const control = slot.controls.find(entry => entry.id === target);
      if (!control) return;

      const parsed = Number.parseFloat(draft.replace(',', '.'));
      const next = nearestAllowed(control, parsed);

      if (next !== null && next !== control.value) control.onChange(next);
    },
    [draft, slot.controls],
  );

  /* Picking a different row from the sidebar closes any open editor. */
  useEffect(() => {
    editingRef.current = null;
    setEditingId(null);
  }, [slot.id]);

  return (
    <Card onWheel={() => stopEditing(false)}>
      <Icon>{slot.icon}</Icon>
      <Title>{slot.label}</Title>

      <Controls>
        {slot.controls.map(control => {
          const choice = describe(control, control.value);
          const editing = control.id === editingId;

          return (
            <Row
              key={control.id}
              focused={control.id === focused?.id}
              secondary={control.id !== focused?.id && control.id === alt?.id}
              onClick={() => {
                onFocus(control.id);
                if (!editing) startEditing(control.id, control.value);
              }}
            >
              <RowLabel>{control.label}</RowLabel>

              {editing ? (
                <Editor onClick={event => event.stopPropagation()}>
                  <input
                    autoFocus
                    type="text"
                    inputMode="decimal"
                    value={draft}
                    onChange={event => setDraft(event.target.value)}
                    onFocus={event => event.target.select()}
                    onBlur={() => stopEditing(true)}
                    /* keep the dial's arrow-key shortcuts out of the field */
                    onKeyDown={event => {
                      event.stopPropagation();

                      if (event.key === 'Enter') stopEditing(true);
                      if (event.key === 'Escape') stopEditing(false);
                    }}
                  />
                  <small>
                    {control.min}-{control.max}
                  </small>
                </Editor>
              ) : (
                <Value swatch={choice.swatch} title={`${control.min} - ${control.max}`}>
                  {control.kind === 'color' ? '' : choice.label}
                  <small>
                    {controlIndex(control, control.value) + 1}/{controlCount(control)}
                  </small>
                </Value>
              )}
            </Row>
          );
        })}
      </Controls>

      {slot.action && (
        <Action type="button" danger={slot.action.danger} onClick={slot.action.onClick}>
          {slot.action.label}
        </Action>
      )}

      <Hints>
        <Hint>
          <b>Scroll</b>
          <span>{focused?.label}</span>
        </Hint>
        {alt && alt.id !== focused?.id && (
          <Hint>
            <b>Alt + Scroll</b>
            <span>{alt.label}</span>
          </Hint>
        )}
      </Hints>
    </Card>
  );
};

export default FocusCard;
