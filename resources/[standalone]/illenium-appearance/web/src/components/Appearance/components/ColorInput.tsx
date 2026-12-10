import { useCallback } from 'react';
import styled, { css } from 'styled-components';
import { color } from '../../../styles/tokens';

interface ColorInputProps {
  title?: string;
  colors?: number[][];
  defaultValue?: number;
  clientValue?: number;
  onChange: (value: number) => void;
}

interface SwatchProps {
  selected: boolean;
}

const Container = styled.div`
  width: 100%;
`;

const Label = styled.span`
  width: 100%;

  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;

  color: ${color('textMuted', 0.8)};
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  > b {
    flex-shrink: 0;

    color: ${color('accent', 1)};
    font-size: 11px;
    font-weight: 700;
  }
`;

const Swatches = styled.div`
  width: 100%;

  display: flex;
  flex-wrap: wrap;
  gap: 5px;

  margin-top: 9px;
`;

const Swatch = styled.button<SwatchProps>`
  height: 19px;
  width: 19px;

  border: 0;
  border-radius: 4px;

  position: relative;

  box-shadow: inset 0 0 0 1px ${color('white', 0.12)};

  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:hover {
    transform: scale(1.14);
    box-shadow: inset 0 0 0 1px ${color('white', 0.5)};
  }

  ${({ selected }) =>
    selected &&
    css`
      box-shadow: 0 0 0 2px ${color('accent', 1)}, 0 0 0 4px ${color('black', 0.85)};

      &:hover {
        box-shadow: 0 0 0 2px ${color('accent', 1)}, 0 0 0 4px ${color('black', 0.85)};
      }
    `}
`;

const ColorInput: React.FC<ColorInputProps> = ({ title, colors = [], defaultValue, clientValue, onChange }) => {
  const selectColor = useCallback(
    (value: number) => {
      onChange(value);
    },
    [onChange],
  );

  return (
    <Container>
      <Label>
        <small>{title}</small>
        <b>{defaultValue}</b>
      </Label>
      <Swatches>
        {colors.map((swatch, index) => (
          <Swatch
            key={index}
            type="button"
            style={{ backgroundColor: `rgb(${swatch[0]}, ${swatch[1]}, ${swatch[2]})` }}
            selected={defaultValue === index}
            title={clientValue === index ? `${index} (saved)` : `${index}`}
            onClick={() => selectColor(index)}
          />
        ))}
      </Swatches>
    </Container>
  );
};

export default ColorInput;
