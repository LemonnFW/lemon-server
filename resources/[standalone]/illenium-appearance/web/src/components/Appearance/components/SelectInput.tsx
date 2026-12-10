import { useContext, useMemo, useRef } from 'react';
import styled, { ThemeContext } from 'styled-components';
import Select from 'react-select';
import { color } from '../../../styles/tokens';
import buildSelectStyles from './selectStyles';

interface SelectInputProps {
  title: string;
  items: string[];
  defaultValue: string;
  clientValue: string;
  onChange: (value: string) => void;
}

const Container = styled.div`
  min-width: 0;

  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const Label = styled.span`
  width: 100%;

  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;

  margin-bottom: 8px;

  color: ${color('textMuted', 0.8)};
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  > b {
    flex-shrink: 0;
    max-width: 55%;

    color: ${color('textMuted', 0.45)};
    font-size: 9px;
    font-weight: 600;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const SelectInput = ({ title, items, defaultValue, clientValue, onChange }: SelectInputProps) => {
  const selectRef = useRef<any>(null);
  const themeContext = useContext(ThemeContext);

  const styles = useMemo(() => buildSelectStyles(themeContext), [themeContext]);

  const handleChange = (event: any, { action }: any): void => {
    if (action === 'select-option') {
      onChange(event.value);
    }
  };

  const onMenuOpen = () => {
    setTimeout(() => {
      const selectedEl = document.getElementsByClassName('Select' + title + '__option--is-selected')[0];
      if (selectedEl) {
        selectedEl.scrollIntoView({ behavior: 'auto', block: 'start', inline: 'nearest' });
      }
    }, 100);
  };

  return (
    <Container>
      <Label>
        <small>{title}</small>
        <b>{clientValue}</b>
      </Label>
      <Select
        ref={selectRef}
        styles={styles}
        options={items.map(item => ({ value: item, label: item }))}
        value={{ value: defaultValue, label: defaultValue }}
        onChange={handleChange}
        onMenuOpen={onMenuOpen}
        className={'Select' + title}
        classNamePrefix={'Select' + title}
        menuPortalTarget={document.body}
      />
    </Container>
  );
};

export default SelectInput;
