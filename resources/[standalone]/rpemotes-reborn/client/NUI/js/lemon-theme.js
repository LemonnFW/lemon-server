// Lemon: the server's UI theme (lemon_ui /uitheme) on <html data-theme>; ?theme= in a browser preview.
const setTheme = (id) => { document.documentElement.dataset.theme = id === 'modern' || id === 'future' ? id : 'paper'; };
setTheme(new URLSearchParams(location.search).get('theme'));
window.addEventListener('message', (e) => { if (e.data && e.data.action === 'lemonTheme') setTheme(e.data.data); });
if (window.GetParentResourceName) {
    // never let the theme stop the menu from loading
    Promise.resolve()
        .then(() => fetch(`https://${GetParentResourceName()}/lemonTheme`, { method: 'POST', body: '{}' }))
        .then((r) => r.json())
        .then((id) => { if (id) setTheme(id); })
        .catch(() => {});
}
