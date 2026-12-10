import { useCallback, useRef } from 'react';
import styled from 'styled-components';
import { color } from '../../../styles/tokens';

interface RangeInputProps {
  title?: string;
  min: number;
  max: number;
  factor?: number;
  defaultValue?: number;
  clientValue?: number;
  onChange: (value: number) => void;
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

  > small {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > b {
    flex-shrink: 0;

    color: ${color('accent', 1)};
    font-size: 11px;
    font-weight: 700;

    em {
      margin-left: 5px;

      color: ${color('textMuted', 0.45)};
      font-size: 9px;
      font-style: normal;
      font-weight: 600;
    }
  }
`;

const Track = styled.div<{ percent: number }>`
  display: flex;
  align-items: center;
  gap: 8px;

  margin-top: 9px;

  > small {
    flex-shrink: 0;

    color: ${color('textMuted', 0.35)};
    font-size: 8px;
    font-weight: 600;
  }

  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;

    width: 100%;
    height: 4px;

    border-radius: 999px;
    outline: none;

    background: linear-gradient(
      to right,
      ${color('accent', 1)} 0%,
      ${color('accent', 1)} ${({ percent }) => percent}%,
      ${props => color('border', 1)(props)} ${({ percent }) => percent}%,
      ${props => color('border', 1)(props)} 100%
    );

    cursor: pointer;
  }

  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;

    width: 13px;
    height: 13px;

    border-radius: 50%;
    border: 2px solid ${color('black', 1)};
    background: ${color('accent', 1)};

    box-shadow: 0 0 0 1px ${color('accent', 0.5)};

    cursor: pointer;

    transition: box-shadow 0.15s ease;
  }

  input[type='range']:hover::-webkit-slider-thumb {
    box-shadow: 0 0 0 4px ${color('accent', 0.25)};
  }
`;

const RangeInput: React.FC<RangeInputProps> = ({
  min,
  max,
  factor = 1,
  title,
  defaultValue = 1,
  clientValue,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleContainerClick = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);

  const handleChange = useCallback(
    (e: { target: { value: string } }) => {
      const parsedValue = parseFloat(e.target.value);
      onChange(parsedValue);
    },
    [onChange],
  );

  const percent = max === min ? 0 : Math.min(100, Math.max(0, ((defaultValue - min) / (max - min)) * 100));

  return (
    <Container onClick={handleContainerClick}>
      <Label>
        <small>{title}</small>
        <b>
          {defaultValue}
          {/* only worth showing while it differs from what is saved on the ped */}
          {clientValue !== undefined && clientValue !== defaultValue && <em>({clientValue})</em>}
        </b>
      </Label>
      <Track percent={percent}>
        <small>{min}</small>
        <input
          type="range"
          ref={inputRef}
          value={defaultValue}
          min={min}
          max={max}
          step={factor}
          onChange={handleChange}
        />
        <small>{max}</small>
      </Track>
    </Container>
  );
};

export default RangeInput;
