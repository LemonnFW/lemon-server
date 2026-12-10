import { brandTheme } from '../../../styles/tokens';

/**
 * react-select renders through a body portal, so it cannot inherit the styled
 * components theme - the palette is handed to it explicitly instead.
 */
export const buildSelectStyles = (theme: any = {}): any => {
  const t = { ...brandTheme, ...theme };
  const rgba = (triplet: string, alpha: number) => `rgba(${triplet}, ${alpha})`;

  return {
    control: (styles: any, { isFocused }: any) => ({
      ...styles,
      minHeight: '34px',
      background: rgba(t.black, 0.55),
      fontSize: '13px',
      fontWeight: 600,
      color: rgba(t.text, 1),
      border: `1px solid ${isFocused ? rgba(t.accent, 0.6) : rgba(t.border, 1)}`,
      borderRadius: t.radiusSm,
      outline: 'none',
      boxShadow: 'none',
      cursor: 'pointer',
      '&:hover': {
        border: `1px solid ${rgba(t.accent, 0.45)}`,
      },
    }),
    valueContainer: (styles: any) => ({
      ...styles,
      padding: '0 10px',
    }),
    placeholder: (styles: any) => ({
      ...styles,
      fontSize: '13px',
      color: rgba(t.textMuted, 0.6),
    }),
    input: (styles: any) => ({
      ...styles,
      fontSize: '13px',
      color: rgba(t.text, 1),
    }),
    singleValue: (styles: any) => ({
      ...styles,
      fontSize: '13px',
      fontWeight: 600,
      color: rgba(t.text, 1),
      border: 'none',
      outline: 'none',
    }),
    indicatorSeparator: (styles: any) => ({
      ...styles,
      backgroundColor: rgba(t.border, 1),
      marginTop: '8px',
      marginBottom: '8px',
    }),
    indicatorContainer: (styles: any) => ({
      ...styles,
      padding: '6px',
      color: rgba(t.textMuted, 0.8),
    }),
    dropdownIndicator: (styles: any) => ({
      ...styles,
      padding: '6px 8px',
      color: rgba(t.textMuted, 0.8),
      '&:hover': {
        color: rgba(t.accent, 1),
      },
    }),
    menuPortal: (styles: any) => ({
      ...styles,
      zIndex: 9999,
    }),
    menu: (styles: any) => ({
      ...styles,
      background: rgba(t.surface, 0.98),
      border: `1px solid ${rgba(t.border, 1)}`,
      borderRadius: t.radiusSm,
      boxShadow: `0 18px 40px ${rgba(t.black, 0.6)}`,
      overflow: 'hidden',
      marginTop: '6px',
      marginBottom: '6px',
    }),
    menuList: (styles: any) => ({
      ...styles,
      background: 'transparent',
      padding: '5px',
      '&::-webkit-scrollbar': {
        width: '6px',
      },
      '&::-webkit-scrollbar-track': {
        background: 'none',
      },
      '&::-webkit-scrollbar-thumb': {
        borderRadius: '999px',
        background: rgba(t.border, 1),
      },
      '&::-webkit-scrollbar-thumb:hover': {
        background: rgba(t.accent, 0.6),
      },
    }),
    option: (styles: any, { isFocused, isSelected }: any) => ({
      ...styles,
      borderRadius: '4px',
      padding: '8px 10px',
      fontSize: '12.5px',
      fontWeight: isSelected ? 700 : 500,
      cursor: 'pointer',
      color: isSelected ? rgba(t.accent, 1) : rgba(t.text, 0.85),
      background: isSelected
        ? rgba(t.accent, 0.12)
        : isFocused
        ? rgba(t.white, 0.06)
        : 'transparent',
      '&:active': {
        background: rgba(t.accent, 0.18),
      },
    }),
  };
};

export default buildSelectStyles;
