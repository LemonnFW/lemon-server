import styled from 'styled-components';
import { color, panel, value } from '../../styles/tokens';

export const Wrapper = styled.div`
  width: 100vw;
  height: 100vh;

  position: absolute;

  left: 0;
  top: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  user-select: none;

  background: radial-gradient(circle at 50% 50%, ${color('black', 0.6)} 0%, ${color('black', 0.85)} 100%);
`;

export const Card = styled.div`
  width: 400px;
  max-width: 88vw;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 30px 30px 22px;

  text-align: center;

  ${panel(0.82)}
  border-radius: ${value('radius')};

  /* accent hairline along the top edge */
  &::before {
    content: '';

    width: 46px;
    height: 3px;

    margin-bottom: 22px;

    border-radius: 999px;
    background: ${color('accent', 1)};
  }

  > p {
    color: ${color('text', 1)};
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  > span {
    margin-top: 10px;

    color: ${color('textMuted', 0.85)};
    font-size: 12.5px;
    font-weight: 400;
    line-height: 1.5;
  }
`;

export const Buttons = styled.div`
  width: 100%;

  display: flex;
  align-items: center;
  gap: 10px;

  margin-top: 26px;

  button {
    height: 40px;

    flex: 1;

    display: flex;
    justify-content: center;
    align-items: center;

    border: 1px solid transparent;
    border-radius: ${value('radiusSm')};

    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;

    transition: all 0.15s ease;

    &:active {
      transform: translateY(1px);
    }
  }

  button.accept {
    background: ${color('accent', 1)};
    color: ${color('accentContrast', 1)};

    &:hover {
      box-shadow: 0 0 0 3px ${color('accent', 0.22)};
    }
  }

  button.decline {
    background: ${color('white', 0.04)};
    border-color: ${color('border', 1)};
    color: ${color('textMuted', 1)};

    &:hover {
      color: ${color('text', 1)};
      border-color: ${color('white', 0.2)};
      background: ${color('white', 0.08)};
    }
  }
`;
