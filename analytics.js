// Google Analytics 4 con consentimiento previo: nada se carga hasta que el visitante acepta.
(function(){
  var GA_ID = 'G-HGCKJS39NP'; // ID de medición de GA4 (flujo "Sitio web")
  var KEY = 'wc_analitica'; // 'si' | 'no'

  function leer(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function guardar(v){ try{ localStorage.setItem(KEY, v); }catch(e){} }

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }

  function activar(){
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

    // Formulario enviado (Web3Forms redirige a ?enviado=1)
    if(/[?&]enviado=1/.test(location.search)) gtag('event', 'generate_lead', { method: 'formulario' });

    // Clics en WhatsApp y descargas de la ficha técnica
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a[href]');
      if(!a) return;
      var href = a.getAttribute('href');
      if(href.indexOf('wa.me/') !== -1) gtag('event', 'clic_whatsapp');
      else if(/\.pdf$/i.test(href)) gtag('event', 'descarga_ficha', { archivo: href.split('/').pop() });
    });
  }

  function aviso(){
    var d = document.createElement('div');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookies de analítica');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:100;max-width:640px;margin:0 auto;background:#092833;color:#eaf4f7;border-radius:14px;padding:18px 20px;box-shadow:0 10px 30px rgba(0,0,0,.3);font-size:.9rem;line-height:1.5;display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:flex-end';
    var enlace = location.pathname.indexOf('/legal/') !== -1 ? 'cookies.html' : 'legal/cookies.html';
    var btn = 'font:inherit;font-weight:600;padding:9px 20px;border-radius:999px;cursor:pointer;border:1.5px solid #3fa7c4;';
    d.innerHTML = '<span style="flex:1 1 100%">Usamos cookies de Google Analytics para medir las visitas, solo si las aceptas. <a href="' + enlace + '" style="color:#8fd3e6;text-decoration:underline">Política de Cookies</a></span>' +
      '<button type="button" data-v="no" style="' + btn + 'background:transparent;color:#eaf4f7">Rechazar</button>' +
      '<button type="button" data-v="si" style="' + btn + 'background:#3fa7c4;color:#092833">Aceptar</button>';
    d.addEventListener('click', function(e){
      var v = e.target.getAttribute('data-v');
      if(!v) return;
      guardar(v);
      d.remove();
      if(v === 'si') activar();
    });
    document.body.appendChild(d);
  }

  // Botón "cambiar mi preferencia" de la Política de Cookies
  var cambiar = document.getElementById('cambiarCookies');
  if(cambiar) cambiar.addEventListener('click', function(){
    try{ localStorage.removeItem(KEY); }catch(e){}
    // Borra las cookies _ga* ya creadas
    document.cookie.split(';').forEach(function(c){
      var n = c.split('=')[0].trim();
      if(n.indexOf('_ga') !== 0) return;
      var base = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
      document.cookie = base;
      document.cookie = base + ';domain=.' + location.hostname.replace(/^www\./, '');
    });
    location.reload();
  });

  var v = leer();
  if(v === 'si') activar();
  else if(v !== 'no') aviso();
})();
