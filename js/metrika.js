/* Статистика «АвтоПульса»: их прежний счётчик Яндекс Метрики 48767306 (на старом сайте с 2018), вернули 25.12.2026 (Сергей, KATE 7cb63995).
   До нажатия «Разрешить» с mc.yandex.ru не грузится ничего (Анализ 25.12); запись экрана, карта кликов и сбор внешних ссылок выключены: в ссылке на письмо бывают имя и телефон.
   Каждое нажатие уходит целью (латиницей) и параметром визита «Нажали → <название>»: параметры видны и до того, как цели заведены в счётчике.
   Считает только avtopuls46.ru; на пробном адресе — с ?metrika=1. Выбор посетителя хранится в его браузере с датой и редакцией, через год спрашиваем снова. */
(function () {
  var ID = 48767306, RED = '25.12.2026', K = 'ap_cookie', GOD = 31536e6, d = document, w = window, on = false, q = [];
  var BASE = (d.currentScript && d.currentScript.src || '').replace(/js\/metrika\.js.*$/, '');
  var mozhno = /^(www\.)?avtopuls46\.ru$/.test(location.hostname) || /[?&]metrika=1/.test(location.search);
  function vybor() { try { var v = JSON.parse(localStorage.getItem(K)); return v && v.r === RED && Date.now() - v.t < GOD ? v.v : null; } catch (e) { return null; } }
  function start() {
    if (on || !mozhno) return; on = true;
    w.ym = w.ym || function () { (w.ym.a = w.ym.a || []).push(arguments); }; w.ym.l = +new Date();
    var s = d.createElement('script'); s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js'; d.head.appendChild(s);
    w.ym(ID, 'init', { webvisor: false, clickmap: false, trackLinks: false, accurateTrackBounce: true });
    q.splice(0).forEach(function (x) { send(x[0], x[1]); });
  }
  function stop() {   /* отозвали: cookie Метрики стираем, страница открывается заново уже без счётчика */
    d.cookie.split(';').forEach(function (c) { var n = c.split('=')[0].trim(); if (/^_ym/.test(n)) ['', '; domain=.' + location.hostname.replace(/^(www|proba)\./, ''), '; domain=' + location.hostname].forEach(function (g) { d.cookie = n + '=; path=/; max-age=0' + g; }); });
    try { Object.keys(localStorage).forEach(function (k) { if (/^_ym/.test(k)) localStorage.removeItem(k); }); } catch (e) { }
    if (on) location.reload();
  }
  function send(id, n) {
    (w.apStat = w.apStat || []).push(id);
    if (!on) { if (q.length < 30) q.push([id, n]); return; }
    var p = {}; p[n] = 1; w.ym(ID, 'reachGoal', id); w.ym(ID, 'params', { 'Нажали': p });
  }
  var M = { bookModal: ['zapisatsya', 'Записаться'], mailModal: ['napisat', 'Написать'], hoursModal: ['chasy', 'Часы работы'] };
  function chto(a) {
    var u = a.getAttribute('href') || '', m = a.getAttribute('data-modal'), t;
    if (a.hasAttribute('data-tg') || /^(https:\/\/t\.me|tg:)/.test(u)) return ['telegram', 'Telegram'];
    if (a.hasAttribute('data-nomax') || /^https:\/\/max\.ru/.test(u)) return ['max', 'MAX'];
    if (/^mailto:/.test(u)) return ['pochta', 'Почта'];
    if (/^sms:/.test(u)) return ['sms', 'СМС'];
    if (/^tel:/.test(u)) { t = u.replace(/\D/g, ''); return /4712312012$/.test(t) ? ['zvonok_312012', 'Звонок 31-20-12'] : /9107312012$/.test(t) ? ['zvonok_7312012', 'Звонок 731-20-12'] : ['zvonok', 'Звонок, другой номер']; }
    if (/yandex\.ru\/maps/.test(u)) return ['marshrut', 'Маршрут и карта'];
    if (/\.pdf(\?|$)/.test(u)) return ['dokument', 'Документ'];
    if (/(^|\/)sveden\//.test(u)) return ['svedeniya', 'Сведения о школе'];
    if (m) return M[m];
    if (a.getAttribute('data-go') === 'book') return M.bookModal;
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button'); if (!a || a.closest('.ck')) return;
    if (a.hasAttribute('data-cookie')) { e.preventDefault(); plashka(); return; }
    var c = chto(a); if (c) send(c[0], c[1]);
  }, true);
  /* заявка: проверки формы стоят раньше, отмечаем только прошедшую их; что в полях — не читаем */
  w.addEventListener('submit', function (e) { var f = e.target; if (f && f.matches && f.matches('form.fg')) setTimeout(function () { if (!f.querySelector('.err')) send('zayavka', 'Отправка заявки'); }, 0); });
  function ceny() { var s = d.querySelector('section.sec.active'); if (s && s.id === 'services' && !ceny.b) { ceny.b = 1; send('ceny', 'Открыли цены'); } }
  function plashka() {
    if (d.querySelector('.ck')) return;
    if (!d.getElementById('ck-css')) {
      var c = d.createElement('style'); c.id = 'ck-css'; c.textContent = '.ck{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:340;max-width:560px;margin:0 auto;box-sizing:border-box;padding:12px 14px;border-radius:14px;background:#fff;color:#1b2a3d;border:1px solid rgba(31,95,168,.28);box-shadow:0 6px 24px rgba(20,40,70,.22);font:400 14px/1.4 Inter,Arial,sans-serif;text-align:left}.ck p{margin:0 0 10px;overflow-wrap:anywhere}.ck a{color:#1f5fa8;text-decoration:underline}.ck div{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ck button{min-width:0;min-height:42px;padding:0 6px;border-radius:999px;border:1px solid #1f5fa8;background:#1f5fa8;color:#fff;font:700 15px/1 Inter,Arial,sans-serif;cursor:pointer}.ck button.n{background:#fff;color:#1f5fa8}html[data-theme="dark"] .ck{background:#14243a;color:#e6eef8;border-color:rgba(255,255,255,.24)}html[data-theme="dark"] .ck a{color:#9cc4f5}body.modal-open .ck,body.menu-open .ck{display:none}@media (min-width:768px){.ck{left:auto;right:64px;width:520px}}';
      d.head.appendChild(c);
    }
    var b = d.createElement('div'); b.className = 'ck'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Настройки cookie');
    b.innerHTML = '<p>Разрешите школе «АвтоПульс» через Яндекс Метрику обрабатывать cookie, IP-адрес и данные о посещении для статистики сайта? Отказ не мешает пользоваться сайтом. <a href="' + BASE + 'svedeniya/politika_konfidencialnosti.pdf?v=25122026p#page=5" target="_blank" rel="noopener">Подробнее</a></p><div><button type="button">Разрешить</button><button type="button" class="n">Отказаться</button></div>';
    d.body.appendChild(b);
    function mesto() {   /* первый экран телефона: внизу кнопки «Позвонить» и «Записаться», плашка — наверху; дальше — над нижней полосой */
      if (d.body.getAttribute('data-sec') === '0' && w.matchMedia('(max-width:767px)').matches) { b.style.top = 'calc(12px + env(safe-area-inset-top,0px))'; b.style.bottom = 'auto'; return; }
      b.style.top = ''; var n = d.querySelector('.bar'), r = n && getComputedStyle(n).visibility !== 'hidden' ? n.getBoundingClientRect() : null; b.style.bottom = r && r.height && r.top < innerHeight ? Math.round(innerHeight - r.top + 8) + 'px' : ''; }
    mesto(); w.addEventListener('resize', mesto); var o = new MutationObserver(function () { setTimeout(mesto, 550); }); o.observe(d.body, { attributes: true, attributeFilter: ['data-sec'] });
    b.addEventListener('click', function (e) {
      var k = e.target.closest('button'); if (!k) return; var da = !k.classList.contains('n');
      try { localStorage.setItem(K, JSON.stringify({ v: da ? 1 : 0, t: Date.now(), r: RED })); } catch (x) { }
      o.disconnect(); w.removeEventListener('resize', mesto); b.remove(); if (da) start(); else stop();
    });
  }
  function go() {
    var v = vybor(); if (v === 1) start(); else if (v === null) plashka();
    ceny(); new MutationObserver(ceny).observe(d.body, { attributes: true, attributeFilter: ['data-sec'] });
  }
  function posle() { (w.requestIdleCallback || setTimeout)(go, w.requestIdleCallback ? { timeout: 1500 } : 300); }   /* после загрузки страницы: скорость сайта не меняется */
  if (d.readyState === 'complete') posle(); else w.addEventListener('load', posle);
})();
