import { ReactNode } from 'react';
import styled, { css } from 'styled-components';
import { color, value } from '../../../styles/tokens';

type Variant = 'primary' | 'ghost' | 'danger';

interface ButtonProps {
  children: string | ReactNode;
  margin?: string;
  width?: string;
  variant?: Variant;
  onClick: () => void;
}

const CustomButton = styled.button<{ margin?: string; width?: string; variant: Variant }>`
  height: 30px;

  padding: 0 14px;
  margin: ${props => props.margin || '0px'};
  width: ${props => props.width || 'auto'};

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;

  border: 1px solid transparent;
  border-radius: ${value('radiusSm')};

  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;

  transition: all 0.15s ease;

  &:active {
    transform: translateY(1px);
  }

  ${({ variant }) => {
    if (variant === 'primary') {
      return css`
        background: ${color('accent', 1)};
        color: ${color('accentContrast', 1)};

        &:hover {
          box-shadow: 0 0 0 3px ${color('accent', 0.22)};
        }
      `;
    }

    if (variant === 'danger') {
      return css`
        background: ${color('white', 0.03)};
        border-color: ${color('border', 1)};
        color: ${color('textMuted', 1)};

        &:hover {
          color: ${color('text', 1)};
          border-color: ${color('white', 0.25)};
          background: ${color('white', 0.08)};
        }
      `;
    }

    return css`
      background: ${color('white', 0.05)};
      border-color: ${color('border', 1)};
      color: ${color('text', 0.9)};

      &:hover {
        border-color: ${color('accent', 0.55)};
        color: ${color('accent', 1)};
      }
    `;
  }}
`;

const Button = ({ children, onClick, margin, width, variant = 'ghost' }: ButtonProps) => {
  return (
    <CustomButton type="button" onClick={onClick} margin={margin} width={width} variant={variant}>
      {children}
    </CustomButton>
  );
};

export default Button;
