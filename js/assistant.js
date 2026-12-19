/* MOVER Studio — Помощник за избор на сайт. 3 въпроса, бутони, без AI, без външни услуги.
   Уроци от Monze, Nespresso, Warby Parker, Casper, IKEA, Lemonade, Typeform и др.:
   рамка преди старта, защо питаме, „не знам“ е валиден отговор, резултат с причина. */
(function () {
  'use strict';
  var DEMO = 'https://moverstudioonline.github.io/vuichovanio1.github.io/demo/';
  var BRANCHES = [
    { id: 'patna', label: 'Пътна помощ', demo: 'patna-pomosht.html', demoLabel: 'пътна помощ',
      real: [
        { name: 'Борисови Ауто — пътна помощ София', url: 'https://roadassistancesofia.bg/', kind: 'клиент' },
        { name: 'MatiyHelp — пътна помощ Годеч и Петрохан', url: 'https://matiyhelp.bg/', kind: 'клиент' },
        { name: 'Пътна помощ Костинброд', url: 'https://patna-pomosht-kostinbrod.bg/', kind: 'собствен бизнес' }
      ] },
    { id: 'avtoserviz', label: 'Автосервиз', demo: null,
      real: [{ name: 'Niko Auto Gaz — автосервиз и газови уредби', url: 'https://nikoautogaz.github.io/', kind: 'клиент' }] },
    { id: 'vik', label: 'ВиК', demo: 'vik-speshno.html', demoLabel: 'ВиК услуги' },
    { id: 'elektro', label: 'Електро', demo: 'elektrotehnik.html', demoLabel: 'електро услуги' },
    { id: 'klimatici', label: 'Климатици', demo: 'klimatici-montazh.html', demoLabel: 'климатици' },
    { id: 'salon', label: 'Салон', demo: 'friziorski-salon.html', demoLabel: 'фризьорски салон' },
    { id: 'restorant', label: 'Ресторант / пицария', demo: 'restorant.html', demoLabel: 'ресторант' },
    { id: 'magazin', label: 'Магазин', demo: null,
      real: [{ name: 're-peat — дрехи втора употреба', url: 'https://re-peat.store/', kind: 'клиент' }] },
    { id: 'kashta', label: 'Къща за гости', demo: 'kashta-za-gosti.html', demoLabel: 'къща за гости' },
    { id: 'schetovodstvo', label: 'Счетоводство', demo: 'schetovodna-kantora.html', demoLabel: 'счетоводна кантора' },
    { id: 'mebeli', label: 'Мебели', demo: 'mebeli-po-porachka.html', demoLabel: 'мебели по поръчка' },
    { id: 'video', label: 'Видеонаблюдение', demo: 'videonablyudenie.html', demoLabel: 'видеонаблюдение' },
    { id: 'drugo', label: 'Друго', demo: null }
  ];
  var PACKS = {
    vizitka: {
      name: 'Пакет „Визитка“', price: '400 €', term: 'готов за 3–5 дни',
      includes: ['1–5 страници: услуги, цени и снимки', 'Телефон на видно място, бутон за обаждане', 'Панел за редакции — сам сменяш текстове, снимки и цени', 'Домейн и хостинг на твое име, плащаш веднъж'],
      alt: 'По-големият пакет има смисъл само ако имаш много услуги, няколко района или езици.'
    },
    korporativen: {
      name: 'Корпоративен пакет', price: '1000 €', term: 'готов за 10–14 дни',
      includes: ['5–15 страници, отделна за всяка услуга', 'Екип, проекти и запитвания', 'Панел за редакции — сам сменяш текстове, снимки и цени', 'Домейн и хостинг на твое име, плащаш веднъж'],
      alt: 'Ако услугите са малко и продаваш по телефона, „Визитка“ за 400 € ще ти свърши същата работа.'
    },
    migratsiya: {
      name: 'Миграция от WordPress', price: 'от 200 €', term: 'срок по уговорка',
      includes: ['Пренасяме съдържанието ти в бърз статичен сайт', 'Без WordPress, без плъгини, без месечни такси за системата', 'Панел за редакции — сам сменяш текстове, снимки и цени', 'Домейн и хостинг остават на твое име'],
      alt: 'Ако сайтът ти е малък и съдържанието е малко, понякога нов сайт „Визитка“ излиза по-чисто — ще го преценим заедно.'
    }
  };
  var SITE_LABEL = { nyamam: 'нямаш сайт', star: 'имаш стар или бавен сайт', wordpress: 'имаш WordPress', neznam: 'не си сигурен за сегашния сайт' };
  var NEED_LABEL = { google: 'да те намират в Google и да ти звънят', seriozno: 'да изглеждаш сериозно пред клиентите', prodazhbi: 'да продаваш онлайн', neznam: 'още не знаеш кое е най-важното' };

  var state = { step: 1, branch: null, branchText: '', site: null, need: null };
  try {
    var saved = sessionStorage.getItem('msa-state-v3');
    if (saved) { var s = JSON.parse(saved); if (s && s.step >= 1 && s.step <= 4) state = s; }
  } catch (e) {}
  function save() { try { sessionStorage.setItem('msa-state-v3', JSON.stringify(state)); } catch (e) {} }

  var css = [
    '.msa-btn{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));width:58px;height:58px;border-radius:50%;border:none;background:#8f4722;color:#fff;font-size:26px;cursor:pointer;box-shadow:0 6px 24px rgba(26,30,34,.28);z-index:9998;transition:transform .18s}',
    '.msa-btn:hover{transform:scale(1.06)}',
    '.msa-btn:focus-visible,.msa-panel button:focus-visible,.msa-panel a:focus-visible,.msa-panel input:focus-visible{outline:3px solid #8f4722;outline-offset:2px}',
    '.msa-panel{position:fixed;right:18px;bottom:calc(88px + env(safe-area-inset-bottom,0px));width:380px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 110px);overflow:auto;background:#f4f0e8;color:#1a1e22;border:1px solid rgba(26,30,34,.15);border-radius:18px;box-shadow:0 16px 48px rgba(26,30,34,.28);z-index:9999;padding:20px;font-family:"Manrope","Segoe UI",system-ui,sans-serif;display:none}',
    '.msa-panel.open{display:block;animation:msa-in .22s ease-out}',
    '@keyframes msa-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}',
    '@keyframes msa-step{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:none}}',
    '.msa-anim{animation:msa-step .18s ease-out}',
    '@media(max-width:560px){.msa-panel{right:8px;left:8px;width:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px));max-height:calc(100dvh - 96px);padding:18px}}',
    '@media(prefers-reduced-motion:reduce){.msa-panel.open,.msa-anim{animation:none}.msa-btn{transition:none}.msa-bar i{transition:none}}',
    '.msa-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}',
    '.msa-kicker{font-size:11px;letter-spacing:.12em;color:#8f4722;font-weight:800}',
    '.msa-title{font-size:21px;font-weight:800;margin:2px 0}',
    '.msa-frame{font-size:13px;opacity:.72;margin-top:2px}',
    '.msa-close{background:none;border:none;font-size:26px;cursor:pointer;line-height:1;color:#1a1e22;padding:4px 6px}',
    '.msa-progress{font-size:12.5px;font-weight:700;opacity:.65;margin:14px 0 5px}',
    '.msa-bar{height:6px;border-radius:99px;background:rgba(26,30,34,.12);overflow:hidden;margin-bottom:16px}',
    '.msa-bar i{display:block;height:100%;background:#8f4722;border-radius:99px;transition:width .3s ease}',
    '.msa-q{font-size:18px;font-weight:800;line-height:1.3;margin-bottom:6px}',
    '.msa-q:focus{outline:none}',
    '.msa-why{font-size:13.5px;opacity:.72;line-height:1.45;margin-bottom:14px}',
    '.msa-msg{font-size:15.5px;line-height:1.5;margin-bottom:14px}',
    '.msa-opts{display:flex;flex-direction:column;gap:8px}',
    '.msa-opts button{min-height:52px;padding:13px 15px;border-radius:13px;border:1.5px solid rgba(26,30,34,.25);background:#fff;cursor:pointer;font-size:15.5px;color:#1a1e22;text-align:left;font-weight:600;transition:border-color .15s,background .15s}',
    '.msa-opts button:hover{border-color:#8f4722}',
    '.msa-opts button.sel,.msa-grid button.sel{background:#8f4722;border-color:#8f4722;color:#fff}',
    '.msa-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.msa-grid button{min-height:52px;padding:12px 8px;border-radius:13px;border:1.5px solid rgba(26,30,34,.25);background:#fff;cursor:pointer;font-size:15px;color:#1a1e22;font-weight:600;text-align:center;transition:border-color .15s,background .15s}',
    '.msa-grid button:hover{border-color:#8f4722}',
    '.msa-free{display:flex;gap:6px;margin-top:10px}',
    '.msa-free input{flex:1;padding:12px;border-radius:11px;border:1.5px solid rgba(26,30,34,.25);font-size:16px;min-width:0;background:#fff;color:#1a1e22}',
    '.msa-free button{padding:12px 18px;border:none;border-radius:11px;background:#1a1e22;color:#fff;cursor:pointer;font-size:17px}',
    '.msa-back{margin-top:16px;background:none;border:none;color:#8f4722;font-weight:800;cursor:pointer;font-size:14.5px;padding:8px 4px}',
    '.msa-recap{font-size:14.5px;line-height:1.55;background:rgba(143,71,34,.08);border-radius:12px;padding:12px 14px;margin-bottom:12px}',
    '.msa-card{background:#fff;border:1.5px solid rgba(143,71,34,.35);border-radius:14px;padding:16px;margin-bottom:12px}',
    '.msa-tag{font-size:11px;font-weight:800;letter-spacing:.12em;color:#8f4722}',
    '.msa-card h4{margin:4px 0;font-size:19px}',
    '.msa-price{font-size:24px;font-weight:800}.msa-term{font-weight:700;opacity:.75}',
    '.msa-inc{margin:12px 0 2px;padding:0;list-style:none}',
    '.msa-inc li{font-size:14.5px;line-height:1.45;padding:5px 0 5px 26px;position:relative}',
    '.msa-inc li:before{content:"✓";position:absolute;left:2px;color:#8f4722;font-weight:800}',
    '.msa-note{font-size:13.5px;opacity:.82;margin:10px 0;line-height:1.5}',
    '.msa-demo{display:block;margin:10px 0 4px;color:#8f4722;font-weight:800;font-size:15.5px;padding:6px 0}',
    '.msa-cta{display:flex;gap:8px;margin-top:12px}',
    '.msa-cta a{flex:1;text-align:center;padding:15px 8px;border-radius:13px;text-decoration:none;font-weight:800;font-size:15.5px}',
    '.msa-call{background:#8f4722;color:#fff}.msa-viber{background:#fff;color:#1a1e22;border:1.5px solid rgba(26,30,34,.3)}',
    '.msa-restart{width:100%;margin-top:12px;padding:12px;border-radius:13px;border:1.5px solid rgba(26,30,34,.25);background:none;cursor:pointer;font-weight:700;color:#1a1e22;font-size:14.5px}',
    '.msa-trust{font-size:12.5px;opacity:.65;text-align:center;margin-top:12px;line-height:1.5}'
  ].join('');

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var panel, body, launcher;

  function progress(step) {
    var wrap = el('div');
    wrap.appendChild(el('div', 'msa-progress', 'Въпрос ' + step + ' от 3'));
    var bar = el('div', 'msa-bar'); bar.setAttribute('aria-hidden', 'true');
    var fill = el('i'); fill.style.width = (step / 3 * 100) + '%';
    bar.appendChild(fill); wrap.appendChild(bar);
    return wrap;
  }
  function question(text) {
    var q = el('div', 'msa-q', text); q.tabIndex = -1; q.id = 'msa-question';
    return q;
  }
  function backBtn(toStep) {
    var b = el('button', 'msa-back', '← Назад'); b.type = 'button';
    b.addEventListener('click', function () { state.step = toStep; save(); render(); });
    return b;
  }
  function choose(btn, fn) {
    btn.addEventListener('click', function () {
      btn.classList.add('sel');
      btn.setAttribute('aria-pressed', 'true');
      setTimeout(fn, 260);
    });
  }

  function renderStep1() {
    body.appendChild(progress(1));
    body.appendChild(el('p', 'msa-msg', 'Здравей! Три кратки въпроса и ще ти кажа кой сайт ти пасва и колко струва. Без имейл, без регистрация.'));
    body.appendChild(question('Какъв е бизнесът ти?'));
    body.appendChild(el('p', 'msa-why', 'Питаме, за да ти покажем истински сайт или демо за твоя бранш, ако имаме такова.'));
    var grid = el('div', 'msa-grid');
    grid.setAttribute('role', 'group'); grid.setAttribute('aria-labelledby', 'msa-question');
    BRANCHES.forEach(function (br) {
      var b = el('button', state.branch && state.branch.id === br.id ? 'sel' : '', br.label);
      b.type = 'button';
      choose(b, function () { state.branch = br; state.branchText = ''; state.step = 2; save(); render(); });
      grid.appendChild(b);
    });
    body.appendChild(grid);
    var free = el('div', 'msa-free');
    var input = el('input'); input.type = 'text';
    input.placeholder = 'Друг бизнес? Напиши го тук';
    input.setAttribute('aria-label', 'Друг бизнес');
    if (state.branchText) input.value = state.branchText;
    var send = el('button', null, '→'); send.type = 'button';
    send.setAttribute('aria-label', 'Продължи');
    function submit() {
      var t = (input.value || '').trim();
      if (!t) { input.focus(); return; }
      state.branch = null; state.branchText = t.slice(0, 60); state.step = 2; save(); render();
    }
    send.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    free.appendChild(input); free.appendChild(send);
    body.appendChild(free);
  }

  function optionsStep(step, qText, why, options, key, next) {
    body.appendChild(progress(step));
    body.appendChild(question(qText));
    body.appendChild(el('p', 'msa-why', why));
    var opts = el('div', 'msa-opts');
    opts.setAttribute('role', 'group'); opts.setAttribute('aria-labelledby', 'msa-question');
    options.forEach(function (o) {
      var b = el('button', state[key] === o[0] ? 'sel' : '', o[1]);
      b.type = 'button';
      choose(b, function () { state[key] = o[0]; state.step = next; save(); render(); });
      opts.appendChild(b);
    });
    body.appendChild(opts);
    body.appendChild(backBtn(step - 1));
  }

  function recommend() {
    if (state.site === 'wordpress') return 'migratsiya';
    if (state.need === 'prodazhbi') return 'korporativen';
    return 'vizitka';
  }
  function whyLines() {
    var lines = [];
    if (state.site === 'wordpress') lines.push('Имаш WordPress — пренасянето е по-евтино и по-бързо от нов сайт, а се отърваваш от плъгините и поддръжката.');
    else if (state.site === 'nyamam') lines.push('Нямаш сайт — започваме от нулата с точно толкова страници, колкото ти трябват.');
    else if (state.site === 'star') lines.push('Старият сайт ти пречи повече, отколкото помага — нов, бърз и четим от телефон ще го замени.');
    else lines.push('Не си сигурен за сегашния сайт — ще го погледнем заедно, преди да решиш каквото и да е.');
    if (state.need === 'google') lines.push('Най-важно ти е да те намират и да ти звънят — затова телефонът и услугите са на преден план.');
    else if (state.need === 'seriozno') lines.push('Искаш да изглеждаш сериозно — чист дизайн и реални снимки вършат тази работа.');
    else if (state.need === 'prodazhbi') lines.push('Искаш онлайн продажби — затова препоръчваме по-големия пакет с място за продукти и запитвания.');
    else lines.push('Още не знаеш кое е най-важното — започваме с най-малкия пакет, който върши работа, без да плащаш за излишно.');
    return lines;
  }

  function renderResult() {
    var p = PACKS[recommend()];
    var who = state.branch ? state.branch.label.toLowerCase() : state.branchText;
    body.appendChild(question('Ето какво ти пасва'));
    var recap = el('p', 'msa-recap', 'Каза: ' + who + ', ' + (SITE_LABEL[state.site] || '') + ', и искаш ' + (NEED_LABEL[state.need] || '') + '.');
    body.appendChild(recap);
    var card = el('div', 'msa-card');
    card.appendChild(el('div', 'msa-tag', 'ПРЕПОРЪКА ЗА ТЕБ'));
    card.appendChild(el('h4', null, p.name));
    var pr = el('div');
    pr.appendChild(el('span', 'msa-price', p.price));
    pr.appendChild(el('span', 'msa-term', '  ·  ' + p.term));
    card.appendChild(pr);
    var inc = el('ul', 'msa-inc');
    p.includes.forEach(function (t) { inc.appendChild(el('li', null, t)); });
    card.appendChild(inc);
    body.appendChild(card);
    whyLines().forEach(function (t) { body.appendChild(el('p', 'msa-note', t)); });
    body.appendChild(el('p', 'msa-note', p.alt));
    if (state.need === 'prodazhbi') {
      body.appendChild(el('p', 'msa-note', 'Честно: статичен сайт не е пълен онлайн магазин с количка и плащания. За малко артикули поръчките идват по телефона и Viber. За истински магазин ще го обсъдим отделно — без да ти продаваме излишно.'));
    }
    if (state.branch && state.branch.real && state.branch.real.length) {
      body.appendChild(el('p', 'msa-note', 'Виж истински сайт, който сме направили:'));
      state.branch.real.forEach(function (r) {
        var ra = el('a', 'msa-demo', r.name + ' (' + r.kind + ') →');
        ra.href = r.url; ra.target = '_blank'; ra.rel = 'noopener';
        body.appendChild(ra);
      });
    }
    if (state.branch && state.branch.demo) {
      var a = el('a', 'msa-demo', 'Виж демо сайт за ' + state.branch.demoLabel + ' →');
      a.href = DEMO + state.branch.demo; a.target = '_blank'; a.rel = 'noopener';
      body.appendChild(a);
    }
    var demoPanel = el('a', 'msa-demo', 'Виж как работи панелът за редакции →');
    demoPanel.href = 'https://demo.moverstudio.online/kalkulator-demo/';
    demoPanel.target = '_blank'; demoPanel.rel = 'noopener';
    body.appendChild(demoPanel);
    body.appendChild(el('p', 'msa-note', 'Искаш да го обсъдим? Звънни или пиши — отговаря Иван лично, не кол център.'));
    var cta = el('div', 'msa-cta');
    var call = el('a', 'msa-call', 'Обади се'); call.href = 'tel:+359877845569';
    var vib = el('a', 'msa-viber', 'Пиши във Viber'); vib.href = 'viber://chat?number=%2B359877845569';
    cta.appendChild(call); cta.appendChild(vib);
    body.appendChild(cta);
    body.appendChild(el('p', 'msa-trust', 'Плащане 50/50 · домейн и хостинг на твое име · сайтът е твой'));
    var restart = el('button', 'msa-restart', 'Започни отначало'); restart.type = 'button';
    restart.addEventListener('click', function () {
      state = { step: 1, branch: null, branchText: '', site: null, need: null };
      save(); render();
    });
    body.appendChild(restart);
    body.appendChild(backBtn(3));
  }

  function render() {
    body.innerHTML = '';
    body.className = 'msa-anim';
    if (state.step <= 1) renderStep1();
    else if (state.step === 2) optionsStep(2, 'Имаш ли сайт в момента?',
      'Питаме, защото от това зависи дали започваме от нулата, или пренасяме готово съдържание.',
      [['nyamam', 'Нямам сайт'], ['star', 'Имам, но е стар или бавен'], ['wordpress', 'Имам WordPress'], ['neznam', 'Не знам / не съм сигурен']], 'site', 3);
    else if (state.step === 3) optionsStep(3, 'Какво ти трябва най-много?',
      'Питаме за целта, не за страници — страниците са следствие, не обратното.',
      [['google', 'Да ме намират в Google и да ми звънят'], ['seriozno', 'Да изглеждам сериозно пред клиентите'], ['prodazhbi', 'Да продавам онлайн'], ['neznam', 'Не знам, прецени ти']], 'need', 4);
    else renderResult();
    panel.scrollTop = 0;
    var q = document.getElementById('msa-question');
    if (q && panel.classList.contains('open')) q.focus({ preventScroll: true });
  }

  function setOpen(open) {
    panel.classList.toggle('open', open);
    launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var q = document.getElementById('msa-question');
      if (q) q.focus({ preventScroll: true });
    } else {
      launcher.focus({ preventScroll: true });
    }
  }

  function init() {
    var style = el('style'); style.textContent = css; document.head.appendChild(style);
    launcher = el('button', 'msa-btn', '💬');
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Помощник за избор на сайт — 3 въпроса');
    launcher.setAttribute('aria-expanded', 'false');
    panel = el('div', 'msa-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Помощник за избор на сайт');
    var head = el('div', 'msa-head');
    var titles = el('div');
    titles.appendChild(el('div', 'msa-kicker', 'MOVER STUDIO'));
    titles.appendChild(el('div', 'msa-title', 'Помощник за избор'));
    titles.appendChild(el('div', 'msa-frame', '3 въпроса · около 30 секунди · без имейл'));
    var close = el('button', 'msa-close', '×'); close.type = 'button';
    close.setAttribute('aria-label', 'Затвори помощника');
    close.addEventListener('click', function () { setOpen(false); });
    head.appendChild(titles); head.appendChild(close); panel.appendChild(head);
    body = el('div'); panel.appendChild(body);
    render();
    launcher.addEventListener('click', function () { setOpen(!panel.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) setOpen(false);
    });
    document.body.appendChild(launcher);
    document.body.appendChild(panel);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
