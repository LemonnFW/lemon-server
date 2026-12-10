import { useCallback, useRef } from 'react';
import styled from 'styled-components';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { color, value as token } from '../../../styles/tokens';

interface InputProps {
  title?: string;
  min?: number;
  max?: number;
  blacklisted?: number[];
  defaultValue: number;
  clientValue: number;
  onChange: (value: number) => void;
}

const Container = styled.div`
  min-width: 0;

  display: flex;
  flex-direction: column;
  flex-grow: 1;
  flex-basis: 0;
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

    color: ${color('textMuted', 0.45)};
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.04em;
  }
`;

const Stepper = styled.div`
  min-width: 0;
  height: 32px;

  display: flex;
  align-items: stretch;

  margin-top: 7px;

  border: 1px solid ${color('border', 1)};
  border-radius: ${token('radiusSm')};
  background: ${color('black', 0.55)};

  overflow: hidden;

  transition: border-color 0.15s ease;

  &:focus-within {
    border-color: ${color('accent', 0.6)};
  }

  button {
    width: 30px;

    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;

    border: 0;
    background: transparent;
    color: ${color('textMuted', 0.85)};

    transition: background 0.12s ease, color 0.12s ease;

    svg {
      font-size: 13px;
    }

    &:hover {
      background: ${color('accent', 1)};
      color: ${color('accentContrast', 1)};
    }

    &:active {
      background: ${color('accent', 0.75)};
    }
  }

  input {
    min-width: 0;
    height: 100%;

    flex-grow: 1;
    flex-shrink: 1;

    text-align: center;
    font-size: 13px;
    font-weight: 600;
    color: ${color('text', 1)};

    border: 0;
    border-left: 1px solid ${color('border', 1)};
    border-right: 1px solid ${color('border', 1)};

    background: transparent;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
  }
`;

const Input: React.FC<InputProps> = ({
  title,
  min = 0,
  max = 255,
  blacklisted = [],
  defaultValue,
  clientValue,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleContainerClick = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);

  const isBlacklisted = function (_value: number, blacklisted: number[]) {
    for (var i = 0; i < blacklisted.length; i++) {
      if (blacklisted[i] == _value) {
        return true
      }
    }
    return false
  }

  const normalize = function (_value: number) {
    if (_value < min) {
      _value = max;
    } else if (_value > max) {
      _value = min;
    }

    return _value;
  }

  const checkBlacklisted = function (_value: number, blacklisted: number[], factor: number) {
    if(factor === 0) {
      if(!isBlacklisted(_value, blacklisted)) {
        return normalize(_value);
      }
      factor = _value > defaultValue ? 1 : -1;
    }

    do {
      _value = normalize(_value + factor);
    } while (isBlacklisted(_value, blacklisted))
    return _value;
  };

  const getSafeValue = useCallback(
    (_value: number, factor: number) => {
      let safeValue = _value;

      return checkBlacklisted(safeValue, blacklisted, factor);
    },
    [min, max, blacklisted],
  );

  const handleChange = useCallback(
    (_value: any, factor: number) => {
      let parsedValue;

      if (!_value && _value !== 0) return;

      if (Number.isNaN(_value)) return;

      if (typeof _value === 'string') {
        parsedValue = parseInt(_value);
      } else {
        parsedValue = _value;
      }

      const safeValue = getSafeValue(parsedValue, factor);

      onChange(safeValue);
    },
    [getSafeValue, onChange],
  );

  return (
    <Container onClick={handleContainerClick}>
      <Label>
        <small>{title}</small>
        <b>
          {clientValue} / {max}
        </b>
      </Label>
      <Stepper>
        <button type="button" onClick={() => handleChange(defaultValue, -1)}>
          <FiChevronLeft strokeWidth={3} />
        </button>
        <input type="number" ref={inputRef} value={defaultValue} onChange={e => handleChange(e.target.value, 0)} />
        <button type="button" onClick={() => handleChange(defaultValue, 1)}>
          <FiChevronRight strokeWidth={3} />
        </button>
      </Stepper>
    </Container>
  );
};

export default Input;
