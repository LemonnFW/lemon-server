import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { DndProvider } from 'react-dnd';
import { TouchBackend } from 'react-dnd-touch-backend';
import { store } from './store';
import App from './App';
// [LEMON PATCH] Lemon's fonts, bundled locally (no Google Fonts)
import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/public-sans';
import '@fontsource-variable/geist';
import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/share-tech-mono';
import './index.scss';
import { ItemNotificationsProvider } from './components/utils/ItemNotifications';
import { isEnvBrowser } from './utils/misc';
import { fetchNui } from './utils/fetchNui';

// [LEMON PATCH] the server's UI theme (lemon_ui's /uitheme): paper | modern | future, on <html data-theme>
const setTheme = (id?: unknown) => {
  document.documentElement.dataset.theme = id === 'modern' || id === 'future' ? id : 'paper';
};
setTheme(new URLSearchParams(location.search).get('theme'));
window.addEventListener('message', (e: MessageEvent) => {
  if (e.data?.action === 'lemonTheme') setTheme(e.data.data);
});
// ox's fetchNui keeps the real fetch (utils/fetchNui.ts blanks window.fetch on purpose); never let this
// stop the inventory from starting
Promise.resolve()
  .then(() => fetchNui<string>('lemonTheme'))
  .then((id) => { if (id) setTheme(id); })
  .catch(() => {});

const root = document.getElementById('root');

if (isEnvBrowser()) {
  // https://i.imgur.com/iPTAdYV.png - Night time img
  root!.style.backgroundImage = 'url("https://i.imgur.com/3pzRj9n.png")';
  root!.style.backgroundSize = 'cover';
  root!.style.backgroundRepeat = 'no-repeat';
  root!.style.backgroundPosition = 'center';
}

createRoot(root!).render(
  <React.StrictMode>
    <Provider store={store}>
      <DndProvider backend={TouchBackend} options={{ enableMouseEvents: true }}>
        <ItemNotificationsProvider>
          <App />
        </ItemNotificationsProvider>
      </DndProvider>
    </Provider>
  </React.StrictMode>
);
