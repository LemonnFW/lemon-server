import { ReactNode } from 'react';
import styled, { css } from 'styled-components';
import {
  FaStreetView,
  FaUndo,
  FaRedo,
  FaSmile,
  FaMale,
  FaShoePrints,
  FaTshirt,
  FaHatCowboy,
  FaSocks,
  FaSave,
  FaTimes,
} from 'react-icons/fa';

import { CameraState, ClothesState, RotateState } from './interfaces';
import { color, panel, value } from '../../styles/tokens';

interface OptionsProps {
  camera: CameraState;
  rotate: RotateState;
  clothes: ClothesState;
  handleSetClothes: (key: keyof ClothesState) => void;
  handleSetCamera: (key: keyof CameraState) => void;
  handleTurnAround: () => void;
  handleRotateLeft: () => void;
  handleRotateRight: () => void;
  handleSave: () => void;
  handleExit: () => void;
  enableExit: boolean;
  saveLabel: string;
  exitLabel: string;
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  user-select: none;
`;

const Strip = styled.div`
  display: flex;
  align-items: center;
  gap: 3px;

  padding: 6px;

  ${panel(0.45)}
  border-radius: ${value('radiusSm')};
`;

const Divider = styled.span`
  width: 1px;
  height: 18px;

  margin: 0 5px;

  background: ${color('white', 0.12)};
`;

const iconButton = css`
  height: 30px;
  width: 30px;

  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  border: 0;
  border-radius: 7px;

  background: transparent;
  color: ${color('white', 0.6)};

  transition: all 0.14s ease;

  svg {
    font-size: 13px;
  }

  &:hover {
    color: ${color('white', 1)};
    background: ${color('white', 0.1)};
  }

  &:active {
    transform: scale(0.9);
  }
`;

const Toggle = styled.button<{ active: boolean }>`
  ${iconButton}

  ${({ active }) =>
    active &&
    css`
      color: ${color('accentContrast', 1)};
      background: ${color('accent', 1)};

      &:hover {
        color: ${color('accentContrast', 1)};
        background: ${color('accent', 1)};
      }
    `}
`;

const Action = styled.button`
  ${iconButton}

  &:hover {
    color: ${color('accent', 1)};
    background: ${color('accent', 0.14)};
  }
`;

const Commit = styled.div`
  display: flex;
  gap: 8px;
`;

const CommitButton = styled.button<{ primary: boolean }>`
  height: 40px;

  flex: 1;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  border: 1px solid transparent;
  border-radius: ${value('radiusSm')};

  padding: 0 10px;

  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;

  transition: all 0.15s ease;

  &:active {
    transform: translateY(1px);
  }

  ${({ primary }) =>
    primary
      ? css`
          background: ${color('accent', 1)};
          color: ${color('accentContrast', 1)};

          box-shadow: 0 10px 30px ${color('accent', 0.25)};

          &:hover {
            box-shadow: 0 10px 34px ${color('accent', 0.4)};
          }
        `
      : css`
          ${panel(0.4)}
          color: ${color('white', 0.8)};

          &:hover {
            color: ${color('white', 1)};
            border-color: ${color('white', 0.22)};
          }
        `}
`;

const ToggleOption = ({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children?: ReactNode;
}) => (
  <Toggle type="button" title={label} active={active} onClick={onClick}>
    {children}
  </Toggle>
);

const Options: React.FC<OptionsProps> = ({
  camera,
  rotate,
  clothes,
  handleSetClothes,
  handleSetCamera,
  handleTurnAround,
  handleRotateLeft,
  handleRotateRight,
  handleSave,
  handleExit,
  enableExit,
  saveLabel,
  exitLabel,
}) => {
  return (
    <Wrapper>
      <Strip>
        <ToggleOption label="Head" active={camera.head} onClick={() => handleSetCamera('head')}>
          <FaSmile />
        </ToggleOption>
        <ToggleOption label="Body" active={camera.body} onClick={() => handleSetCamera('body')}>
          <FaMale />
        </ToggleOption>
        <ToggleOption label="Legs" active={camera.bottom} onClick={() => handleSetCamera('bottom')}>
          <FaShoePrints />
        </ToggleOption>

        <Divider />

        <ToggleOption label="Hat" active={clothes.head} onClick={() => handleSetClothes('head')}>
          <FaHatCowboy />
        </ToggleOption>
        <ToggleOption label="Top" active={clothes.body} onClick={() => handleSetClothes('body')}>
          <FaTshirt />
        </ToggleOption>
        <ToggleOption label="Shoes" active={clothes.bottom} onClick={() => handleSetClothes('bottom')}>
          <FaSocks />
        </ToggleOption>

        <Divider />

        <Action type="button" title="Turn around" onClick={handleTurnAround}>
          <FaStreetView />
        </Action>
        <ToggleOption label="Rotate right" active={rotate.left} onClick={handleRotateLeft}>
          <FaRedo />
        </ToggleOption>
        <ToggleOption label="Rotate left" active={rotate.right} onClick={handleRotateRight}>
          <FaUndo />
        </ToggleOption>
      </Strip>

      <Commit>
        {enableExit && (
          <CommitButton type="button" primary={false} onClick={handleExit}>
            <FaTimes />
            {exitLabel}
          </CommitButton>
        )}
        <CommitButton type="button" primary onClick={handleSave}>
          <FaSave />
          {saveLabel}
        </CommitButton>
      </Commit>
    </Wrapper>
  );
};

export default Options;
