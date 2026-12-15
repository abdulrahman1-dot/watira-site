// The laptop version opened in a plain browser tab (2026-12-15, his «احسه كتطبيق امن اكثر»): Watira on a laptop is an
// installed app only (Edge's «Install», later the Microsoft Store), so a tab gets this page instead of the app. The
// page written by scripts/web-export.mjs loads the app itself only in an app window, and this file otherwise. It is a
// matter of how Watira is used, not a lock: the data is guarded by the server the same way in both.
(function () {
  var dir = document.currentScript.src.replace(/gate\.js(\?.*)?$/, '');
  var phone = /iPhone|iPad|Android/i.test(navigator.userAgent) && matchMedia('(pointer: coarse)').matches;
  var STORE = 'https://apps.apple.com/app/id6821022797';
  var T = {
    ar: {
      title: phone ? 'وتيرة على جوالك' : 'وتيرة على لابتوبك',
      body: phone
        ? 'وتيرة على الجوال تنزل من App Store، وتدخل فيها بنفس حسابك.'
        : 'وتيرة على اللابتوب تشتغل كتطبيق بنافذة لحالها. ثبّتها مرة وحدة، وبعدها تفتحها من أيقونتها مثل أي برنامج.',
      install: 'ثبّت وتيرة',
      done: 'انثبتت. وتيرة انفتحت بنافذتها، وتقدر تسكّر هالصفحة.',
      none: 'ثبّتها قبل؟ افتحها من أيقونتها. وما ظهر لك زر التثبيت؟ افتح هالصفحة من Edge أو Chrome.',
      store: phone ? 'حمّلها من App Store' : 'على الجوال؟ وتيرة في App Store',
      other: 'English',
    },
    en: {
      title: phone ? 'Watira on your phone' : 'Watira on your laptop',
      body: phone
        ? 'On a phone, Watira comes from the App Store. Sign in with the same account.'
        : 'On a laptop, Watira runs as an app in its own window. Install it once, then open it from its icon like any program.',
      install: 'Install Watira',
      done: 'Installed. Watira opened in its own window, you can close this page.',
      none: 'Installed it before? Open it from its icon. No install button? Open this page in Edge or Chrome.',
      store: phone ? 'Get it on the App Store' : 'On your phone? Watira is on the App Store',
      other: 'العربية',
    },
  };
  var lang = 'ar';
  var state = 'wait';

  var css =
    '#root{display:none!important}' +
    '.wg{position:fixed;inset:0;display:flex;flex-direction:row;background:#EEE7DD;color:#362108;font-family:WSans,"Segoe UI",Tahoma,sans-serif}' +
    '.wg .panel{width:max(440px,38%);box-sizing:border-box;padding:48px 56px;display:flex;flex-direction:column;justify-content:center;gap:18px;align-items:flex-start}' +
    '.wg .pic{flex:1;background:url(' + dir + 'door.webp) center/cover no-repeat}' +
    '.wg img{width:72px;height:72px}' +
    '.wg h1{font-family:WSerif,WSans,serif;font-weight:700;font-size:38px;line-height:1.35;margin:4px 0 0}' +
    '.wg p{font-size:17px;line-height:1.75;color:#5A4630;margin:0;max-width:360px}' +
    '.wg .go{font:inherit;font-weight:700;font-size:17px;border:0;border-radius:14px;padding:13px 28px;background:#AE6141;color:#FBF6EE;cursor:pointer;text-decoration:none;display:inline-block}' +
    '.wg .go[hidden]{display:none}' +
    '.wg .note{font-size:15px}' +
    '.wg .store{color:#AE6141;font-size:15px;text-decoration:none}' +
    '.wg .lang{font:inherit;font-size:14px;background:none;border:0;padding:0;color:#5A4630;cursor:pointer;margin-top:8px}' +
    '@media (prefers-color-scheme: dark){.wg{background:rgb(28,23,18);color:rgb(238,231,221)}.wg p,.wg .lang{color:rgb(201,185,163)}}' +
    '@media (max-width: 820px){.wg{flex-direction:column-reverse}.wg .panel{width:auto;padding:28px 26px 34px;justify-content:flex-start}.wg h1{font-size:30px}.wg .pic{min-height:38vh}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.className = 'wg';
  root.innerHTML =
    '<section class="panel">' +
    '<img alt="" src="' + dir + 'icons/icon-192.png">' +
    '<h1></h1><p class="body"></p>' +
    '<button class="go" type="button" hidden></button>' +
    '<a class="go storego" hidden></a>' +
    '<p class="note" hidden></p>' +
    '<a class="store"></a>' +
    '<button class="lang" type="button"></button>' +
    '</section><div class="pic" role="presentation"></div>';
  document.body.appendChild(root);
  var $ = function (q) { return root.querySelector(q); };

  function draw() {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('h1').textContent = t.title;
    $('.body').textContent = t.body;
    var go = $('button.go');
    go.textContent = t.install;
    go.hidden = phone || state !== 'ready';
    var storego = $('.storego');
    storego.textContent = t.store;
    storego.href = STORE;
    storego.hidden = !phone;
    var store = $('.store');
    store.textContent = t.store;
    store.href = STORE;
    store.hidden = phone;
    var note = $('.note');
    note.hidden = phone || (state !== 'none' && state !== 'done');
    note.textContent = state === 'done' ? t.done : t.none;
    $('.lang').textContent = t.other;
  }

  function ready() {
    if (state === 'wait' || state === 'none') state = 'ready';
    draw();
  }
  if (window.watiraInstall) ready();
  addEventListener('watira-install', ready);
  addEventListener('appinstalled', function () {
    state = 'done';
    draw();
  });
  // Chrome and Edge offer the install within a moment; none by then means it is installed already, or the browser
  // has no install (Firefox, Safari).
  setTimeout(function () {
    if (state === 'wait') {
      state = 'none';
      draw();
    }
  }, 2500);

  $('button.go').addEventListener('click', function () {
    var ask = window.watiraInstall;
    if (!ask) return;
    ask.prompt();
    ask.userChoice.then(function (r) {
      window.watiraInstall = null;
      state = r && r.outcome === 'accepted' ? 'done' : 'none';
      draw();
    });
  });
  $('.lang').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    draw();
  });
  draw();
})();
