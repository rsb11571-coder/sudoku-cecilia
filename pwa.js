(() => {
 const button = document.getElementById('installPwa');
 const status = document.getElementById('offlineStatus');
 let prompt = null;
 window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; button.hidden = false; });
 button.addEventListener('click', async () => { if (!prompt) return; const event = prompt; prompt = null; button.hidden = true; await event.prompt(); });
 window.addEventListener('appinstalled', () => { button.hidden = true; prompt = null; });
 if ('serviceWorker' in navigator && window.isSecureContext) {
   navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => { status.textContent = 'Listo para jugar sin conexión.'; }).catch(() => { status.textContent = 'No se pudo preparar el modo sin conexión.'; });
 } else { status.textContent = 'Abre el sitio HTTPS para activar el modo sin conexión.'; }
})();
