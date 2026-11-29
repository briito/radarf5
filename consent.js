(function () {
  'use strict';
  const key = 'radarf5-consent-v1';
  let choice = null;
  try { const v = JSON.parse(localStorage.getItem(key)); if (v && typeof v.analytics === 'boolean' && typeof v.ads === 'boolean') choice = v; } catch (_) {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  function signals(v) { return {analytics_storage: v.analytics ? 'granted' : 'denied', ad_storage: v.ads ? 'granted' : 'denied', ad_user_data: v.ads ? 'granted' : 'denied', ad_personalization: 'denied'}; }
  gtag('consent', 'default', signals({analytics:false,ads:false}));
  let loaded = false;
  function apply(v) {
    gtag('consent', 'update', signals(v));
    if (!loaded && (v.analytics || v.ads)) {
      loaded = true;
      gtag('js', new Date());
      window.dataLayer.push({'gtm.start': Date.now(), event:'gtm.js'});
      const s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-K337RDZ9';
      document.head.appendChild(s);
    }
  }
  if (choice) apply(choice);
  document.addEventListener('DOMContentLoaded', function () {
    const box = document.createElement('section'); box.className = 'cookie-panel'; box.hidden = true;
    box.setAttribute('aria-label','Preferências de cookies');
    box.innerHTML = '<h2>Privacidade e cookies</h2><p>Utilizamos cookies para medir acessos e campanhas, mediante sua autorização. <a href="politica-de-privacidade.html">Política de Privacidade</a>.</p><div class="cookie-details" hidden><label><input type="checkbox" name="analytics"> Medição de visitas</label><label><input type="checkbox" name="ads"> Publicidade e conversões</label></div><div class="cookie-actions"><button type="button" data-choice="accept">Aceitar</button><button type="button" data-choice="reject">Rejeitar</button><button type="button" data-choice="custom" aria-expanded="false">Personalizar</button><button type="button" data-choice="save" hidden>Salvar escolhas</button></div>';
    document.body.appendChild(box);
    const details = box.querySelector('.cookie-details');
    const custom = box.querySelector('[data-choice=custom]');
    const save = box.querySelector('[data-choice=save]');
    function expand(v) { details.hidden = !v; save.hidden = !v; custom.setAttribute('aria-expanded', String(v)); }
    function open(personalize = false) { box.querySelector('[name=analytics]').checked = !!(choice && choice.analytics); box.querySelector('[name=ads]').checked = !!(choice && choice.ads); expand(personalize); box.hidden = false; }
    document.querySelectorAll('.cookie-settings').forEach(b => b.addEventListener('click', () => open(true)));
    box.addEventListener('click', function(e) {
      const action = e.target.dataset.choice; if (!action) return;
      if (action === 'custom') { expand(details.hidden); return; }
      const next = {analytics: action === 'accept' || (action === 'save' && box.querySelector('[name=analytics]').checked), ads: action === 'accept' || (action === 'save' && box.querySelector('[name=ads]').checked)};
      const reload = loaded && choice && ((choice.analytics && !next.analytics) || (choice.ads && !next.ads));
      choice = next; let saved = false; try { localStorage.setItem(key, JSON.stringify(next)); saved = true; } catch (_) {}
      apply(next); box.hidden = true;
      if (reload && saved) location.reload();
    });
    if (!choice) open();
  });
})();
