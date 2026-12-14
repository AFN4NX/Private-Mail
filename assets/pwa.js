/* PrivateMail install and service worker controller. */
(() => {
  'use strict';

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  const addStyles = () => {
    if (document.getElementById('pm-pwa-ui-style')) return;
    const style = document.createElement('style');
    style.id = 'pm-pwa-ui-style';
    style.textContent = `
      #pm-pwa-notice{position:fixed;z-index:2147482000;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));max-width:520px;margin:auto;padding:12px 14px;border:1px solid #343a2b;border-radius:14px;background:#151711;color:#f5f5f6;box-shadow:0 12px 40px #0008;display:flex;align-items:center;gap:12px;font:13px/1.4 system-ui,-apple-system,sans-serif}
      #pm-pwa-notice[hidden]{display:none}#pm-pwa-notice .pm-pwa-copy{flex:1;min-width:0}#pm-pwa-notice strong{display:block;font-size:13px}#pm-pwa-notice button{border:0;border-radius:9px;padding:9px 12px;background:#a3e635;color:#17200b;font:700 12px system-ui;cursor:pointer;white-space:nowrap}#pm-pwa-notice .pm-pwa-close{background:transparent;color:#b8b8bf;padding:6px;font-size:18px}
    `;
    document.head.appendChild(style);
  };

  const showNotice = (title, actionLabel, action, canClose = true) => {
    addStyles();
    let notice = document.getElementById('pm-pwa-notice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'pm-pwa-notice';
      notice.hidden = true;
      notice.innerHTML = '<div class="pm-pwa-copy"><strong></strong><span></span></div><button type="button" class="pm-pwa-action"></button><button type="button" class="pm-pwa-close" aria-label="Dismiss">×</button>';
      document.body.appendChild(notice);
      notice.querySelector('.pm-pwa-close').addEventListener('click', () => { notice.hidden = true; });
    }
    notice.querySelector('strong').textContent = title;
    notice.querySelector('.pm-pwa-copy span').textContent = actionLabel === 'Update' ? 'A newer version is ready.' : 'Install PrivateMail for a faster app-like experience.';
    const button = notice.querySelector('.pm-pwa-action');
    button.textContent = actionLabel;
    button.onclick = action;
    notice.querySelector('.pm-pwa-close').hidden = !canClose;
    notice.hidden = false;
  };

  const setupInstall = () => {
    let installPrompt = null;
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      installPrompt = event;
      if (!isStandalone) showNotice('Install PrivateMail', 'Install', async () => {
        if (!installPrompt) return;
        installPrompt.prompt();
        await installPrompt.userChoice.catch(() => null);
        installPrompt = null;
        const n = document.getElementById('pm-pwa-notice'); if (n) n.hidden = true;
      });
    });
    window.addEventListener('appinstalled', () => {
      installPrompt = null;
      const n = document.getElementById('pm-pwa-notice'); if (n) n.hidden = true;
    });
  };

  const setupServiceWorker = () => {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    window.addEventListener('load', async () => {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' });
        registration.update().catch(() => {});
        const offerUpdate = worker => showNotice('Update available', 'Update', () => {
          worker.postMessage({ type: 'SKIP_WAITING' });
        });
        if (registration.waiting && navigator.serviceWorker.controller) offerUpdate(registration.waiting);
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(installing);
          });
        });
        let refreshing = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (refreshing) return;
          refreshing = true;
          window.location.reload();
        });
      } catch (_) { /* PWA enhancements must never interrupt the mail app. */ }
    }, { once: true });
  };

  setupInstall();
  setupServiceWorker();
})();
