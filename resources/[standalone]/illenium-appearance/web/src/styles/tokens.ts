import { css } from 'styled-components';

/**
 * Design tokens for the appearance UI.
 *
 * Colours are stored as bare "R, G, B" triplets so they can be composed with an
 * alpha channel at the call site (and so a server owner can override any of them
 * from shared/theme.lua without touching the bundle).
 */

export const palette = {
  /* Lemon Yellow  #FDD903 */
  accent: '253, 217, 3',
  /* Jet Black     #000000 */
  black: '0, 0, 0',
  /* Charcoal      #0A0A0A */
  charcoal: '10, 10, 10',
  /* Graphite      #1A1A1A */
  graphite: '26, 26, 26',
  /* Pure White    #FFFFFF */
  white: '255, 255, 255',
  /* Light Gray    #BDBDBD */
  gray: '189, 189, 189',
};

export const brandTheme = {
  id: 'lemon',

  fontFamily: "Inter, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",

  accent: palette.accent,
  accentContrast: palette.black,

  black: palette.black,
  white: palette.white,
  background: palette.black,
  surface: palette.charcoal,
  surfaceRaised: '18, 18, 18',
  border: palette.graphite,

  text: palette.white,
  textMuted: palette.gray,

  radius: '14px',
  radiusSm: '9px',
  radiusPill: '999px',
};

export type BrandTheme = typeof brandTheme;

type ThemedProps = { theme?: Partial<BrandTheme> };

const token = (key: keyof BrandTheme) => (props: ThemedProps) =>
  (props.theme && props.theme[key]) || brandTheme[key];

/** `color('accent', 0.5)` -> `rgba(253, 217, 3, 0.5)`, honouring theme overrides. */
export const color =
  (key: keyof BrandTheme, alpha: number = 1) =>
  (props: ThemedProps) =>
    `rgba(${token(key)(props)}, ${alpha})`;

/** Raw token lookup, for non-colour values such as radii and the font stack. */
export const value = token;

/**
 * Flat translucent panel.
 *
 * Deliberately no `backdrop-filter`: NUI composites the page over the finished
 * game frame, so the filter has no backdrop to sample and CEF renders it as an
 * opaque black rectangle. A plain alpha fill lets the scene show through and
 * costs nothing to composite.
 */
export const panel = (opacity: number = 0.5) => css`
  background: ${color('surface', opacity)};

  border: 1px solid ${color('white', 0.08)};

  box-shadow: 0 14px 34px ${color('black', 0.35)};
`;

/** Thin, accent-tinted scrollbar shared by every scrollable surface. */
export const scrollbar = (props: ThemedProps) => `
  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(${token('white')(props)}, 0.14);
    border-radius: 999px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(${token('accent')(props)}, 0.7);
  }
`;
