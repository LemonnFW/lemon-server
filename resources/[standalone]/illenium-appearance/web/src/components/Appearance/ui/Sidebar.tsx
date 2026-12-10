import styled, { css } from 'styled-components';
import { GiClothes } from 'react-icons/gi';
import { color, panel, scrollbar, value } from '../../../styles/tokens';
import { Slot, Tab } from '../model/controls';

/* ------------------------------------------------------------ title block */

const TitleWrap = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;

  user-select: none;
`;

const Logo = styled.div`
  width: 44px;
  height: 44px;

  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: ${value('radiusSm')};

  color: ${color('accent', 1)};
  background: ${color('accent', 0.08)};
  border: 1px solid ${color('accent', 0.25)};

  font-size: 22px;
`;

const Headings = styled.div`
  min-width: 0;

  /* a slight lean gives the wordmark momentum without shipping a font file */
  transform: skewX(-7deg);

  > small {
    display: block;

    color: ${color('accent', 1)};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.34em;
    text-transform: uppercase;
  }

  > strong {
    display: block;

    margin-top: 1px;

    color: ${color('white', 1)};
    font-size: 30px;
    font-weight: 900;
    letter-spacing: 0.02em;
    line-height: 1;
    text-transform: uppercase;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    text-shadow: 0 4px 22px ${color('black', 0.9)};
  }

  > span {
    display: block;

    margin-top: 7px;

    color: ${color('textMuted', 0.65)};
    font-size: 10.5px;
    font-weight: 500;
    letter-spacing: 0.08em;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

interface TitleBlockProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const TitleBlock = ({ eyebrow, title, subtitle }: TitleBlockProps) => (
  <TitleWrap>
    <Logo>
      <GiClothes />
    </Logo>
    <Headings>
      <small>{eyebrow}</small>
      <strong>{title}</strong>
      <span>{subtitle}</span>
    </Headings>
  </TitleWrap>
);

/* -------------------------------------------------------------- tab pills */

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;

  user-select: none;
`;

const Pill = styled.button<{ active: boolean }>`
  height: 30px;

  display: flex;
  align-items: center;
  gap: 7px;

  padding: 0 13px;

  border: 1px solid ${color('white', 0.08)};
  border-radius: ${value('radiusSm')};

  background: ${color('black', 0.35)};
  color: ${color('textMuted', 0.75)};

  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  transition: all 0.15s ease;

  svg {
    font-size: 12px;
  }

  &:hover {
    color: ${color('white', 1)};
    border-color: ${color('white', 0.2)};
  }

  ${({ active }) =>
    active &&
    css`
      background: ${color('accent', 1)};
      border-color: ${color('accent', 1)};
      color: ${color('accentContrast', 1)};

      box-shadow: 0 6px 20px ${color('accent', 0.28)};

      &:hover {
        color: ${color('accentContrast', 1)};
        border-color: ${color('accent', 1)};
      }
    `}
`;

interface TabPillsProps {
  tabs: Tab[];
  activeId: string;
  onSelect: (id: string) => void;
}

export const TabPills = ({ tabs, activeId, onSelect }: TabPillsProps) => (
  <Pills>
    {tabs.map(tab => (
      <Pill key={tab.id} type="button" active={tab.id === activeId} onClick={() => onSelect(tab.id)}>
        {tab.icon}
        {tab.label}
      </Pill>
    ))}
  </Pills>
);

/* -------------------------------------------------------------- slot list */

const List = styled.div`
  flex: 1;
  min-height: 0;

  display: flex;
  flex-direction: column;
  gap: 5px;

  padding-right: 6px;

  overflow-y: auto;
  ${scrollbar}

  user-select: none;
`;

const GroupLabel = styled.small`
  margin: 12px 0 3px 2px;

  color: ${color('textMuted', 0.4)};
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.26em;
  text-transform: uppercase;

  &:first-child {
    margin-top: 0;
  }
`;

const Row = styled.button<{ active: boolean }>`
  position: relative;

  width: 100%;

  display: flex;
  align-items: center;
  gap: 12px;

  padding: 10px 14px;

  ${panel(0.42)}
  border-radius: ${value('radiusSm')};

  text-align: left;

  transition: all 0.15s ease;

  /* accent bar */
  &::before {
    content: '';

    position: absolute;
    left: 0;
    top: 12%;
    bottom: 12%;

    width: 3px;

    border-radius: 0 3px 3px 0;
    background: ${color('accent', 1)};

    opacity: 0;
    transition: opacity 0.15s ease;
  }

  > svg {
    flex-shrink: 0;

    color: ${color('textMuted', 0.6)};
    font-size: 16px;

    transition: color 0.15s ease;
  }

  &:hover {
    border-color: ${color('white', 0.16)};

    > svg {
      color: ${color('white', 0.9)};
    }
  }

  ${({ active }) =>
    active &&
    css`
      /* accent tint layered over the panel fill, not replacing it */
      background: linear-gradient(90deg, ${color('accent', 0.16)} 0%, ${color('accent', 0.02)} 100%),
        ${color('surface', 0.42)};
      border-color: ${color('accent', 0.4)};

      &::before {
        opacity: 1;
      }

      > svg {
        color: ${color('accent', 1)};
      }
    `}
`;

const RowText = styled.span<{ active: boolean }>`
  min-width: 0;

  display: flex;
  flex-direction: column;

  > strong {
    color: ${({ active }) => (active ? color('white', 1) : color('white', 0.88))};
    font-size: 12.5px;
    font-weight: 700;
    letter-spacing: 0.02em;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > small {
    margin-top: 2px;

    color: ${({ active }) => (active ? color('accent', 0.9) : color('textMuted', 0.5))};
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.04em;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

interface SlotListProps {
  tab: Tab;
  activeSlotId: string;
  onSelect: (slot: Slot) => void;
}

export const SlotList = ({ tab, activeSlotId, onSelect }: SlotListProps) => (
  <List>
    {tab.groups.map(group => (
      <div key={group.id}>
        {tab.groups.length > 1 && <GroupLabel>{group.label}</GroupLabel>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {group.slots.map(slot => (
            <Row key={slot.id} type="button" active={slot.id === activeSlotId} onClick={() => onSelect(slot)}>
              {slot.icon}
              <RowText active={slot.id === activeSlotId}>
                <strong>{slot.label}</strong>
                <small>{slot.description}</small>
              </RowText>
            </Row>
          ))}
        </div>
      </div>
    ))}
  </List>
);
