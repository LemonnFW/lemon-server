import styled from 'styled-components';
import { color } from '../../styles/tokens';

/* Nothing is painted at this level: the scene stays fully visible and each
   control carries its own translucent background. */
export const Wrapper = styled.div`
  height: 100vh;
  width: 100vw;

  position: relative;

  overflow: hidden;
`;

export const Sidebar = styled.div`
  position: absolute;
  left: 34px;
  top: 34px;
  bottom: 34px;

  width: 348px;

  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Dial = styled.div`
  position: absolute;
  right: 34px;
  top: 50%;

  display: flex;
  align-items: center;
  gap: 4px;

  transform: translateY(-50%);
`;

export const GhostButton = styled.button`
  height: 32px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  border: 1px solid ${color('white', 0.1)};
  border-radius: 9px;

  background: ${color('black', 0.35)};
  color: ${color('textMuted', 0.85)};

  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  transition: all 0.15s ease;

  &:hover {
    color: ${color('white', 1)};
    border-color: ${color('white', 0.22)};
  }
`;

/* Kept so the pre-redesign section components still compile if they are used. */
export const Container = styled.div`
  width: 100%;
`;

export const FlexWrapper = styled.div`
  width: 100%;

  display: flex;
  gap: 8px;
`;
