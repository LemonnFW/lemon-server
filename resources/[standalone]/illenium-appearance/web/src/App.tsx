import { NuiStateProvider } from './hooks/nuiState';
import GlobalStyles from './styles/global';
import { brandTheme } from './styles/tokens';

import Appearance from './components/Appearance';
import { ThemeProvider } from 'styled-components';
import Nui from './Nui';
import { useCallback, useEffect, useState } from 'react';

const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<any>(brandTheme);

  const getCurrentTheme = (themeData: any) => {
    if (!themeData || !themeData.themes) return undefined;

    for (let index = 0; index < themeData.themes.length; index++) {
      if (themeData.themes[index].id === themeData.currentTheme) {
        return themeData.themes[index];
      }
    }

    return undefined;
  };

  /**
   * Themes written against the pre-redesign token names still describe a valid
   * palette - they are aliased onto the new tokens so they keep tinting the UI.
   */
  const normalizeTheme = (theme: any) => {
    if (!theme) return {};

    const mapped: any = { ...theme };

    const alias = (target: string, source: string) => {
      if (mapped[target] === undefined && theme[source] !== undefined) {
        mapped[target] = theme[source];
      }
    };

    alias('accent', 'primaryBackgroundSelected');
    alias('accent', 'primaryBackground');
    alias('accentContrast', 'fontColorSelected');
    alias('text', 'fontColor');
    alias('surface', 'secondaryBackground');
    alias('surfaceRaised', 'secondaryBackground');
    alias('radius', 'borderRadius');

    return mapped;
  };

  const loadTheme = useCallback(async () => {
    const themeData = await Nui.post('get_theme_configuration');

    // Anything the configured theme does not define falls back to the brand
    // tokens, so older theme definitions keep working after the redesign.
    setCurrentTheme({ ...brandTheme, ...normalizeTheme(getCurrentTheme(themeData)) });
  }, []);

  useEffect(() => {
    loadTheme().catch(console.error);
  }, [loadTheme]);

  return (
    <NuiStateProvider>
      <ThemeProvider theme={currentTheme}>
        <Appearance />
        <GlobalStyles />
      </ThemeProvider>
    </NuiStateProvider>
  );
};

export default App;
