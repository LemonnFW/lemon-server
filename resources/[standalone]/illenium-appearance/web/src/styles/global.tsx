import { createGlobalStyle } from 'styled-components';
import { brandTheme } from './tokens';

export default createGlobalStyle<{ theme: any }>`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    outline: 0;
    font-family: ${props => props.theme.fontFamily || brandTheme.fontFamily}, sans-serif;
  }

  body {
    background: transparent;
    -webkit-font-smoothing: antialiased;
    overflow: hidden;
    letter-spacing: 0.01em;
  }

  button {
    cursor: pointer;
    outline: 0;
    font-family: inherit;
  }
`;
