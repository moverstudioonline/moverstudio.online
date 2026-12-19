/* MOVER Studio — Помощник за избор на сайт. Локално, без външни услуги. */
(function () {
  'use strict';
  var DEMO = 'https://moverstudioonline.github.io/vuichovanio1.github.io/demo/';
  var PACKS = {
    vizitka: { name: 'Пакет „Визитка“', price: '400 €', term: '3–5 дни', desc: '1–5 страници: услуги, цени, снимки и телефон на видно място. Плащаш веднъж и сайтът е твой.' },
    korporativen: { name: 'Корпоративен пакет', price: '1000 €', term: '10–14 дни', desc: '5–15 страници за фирма с няколко услуги: отделни страници за всяка услуга, екип, проекти и запитвания.' },
    migratsiya: { name: 'Миграция от WordPress', price: 'от 200 €', term: 'по уговорка', desc: 'Пренасяме съдържанието ти в бърз статичен сайт без WordPress — без плъгини, без месечни такси за поддръжка на системата.' }
  };
  var BRANCHES = [
    { keys: ['пътна помощ', 'репатрак', 'теглене', 'автовоз'], demo: 'patna-pomosht.html', label: 'пътна помощ' },
    { keys: ['водопровод', 'вик', 'канализац', 'отпушване', 'теч'], demo: 'vik-speshno.html', label: 'ВиК услуги' },
    { keys: ['електричар', 'електротехник', 'електро', 'ток'], demo: 'elektrotehnik.html', label: 'електро услуги' },
    { keys: ['климатик', 'климатици'], demo: 'klimatici-montazh.html', label: 'климатици' },
    { keys: ['къща за гости', 'хотел', 'нощувк', 'апартамент за гости'], demo: 'kashta-za-gosti.html', label: 'къща за гости' },
    { keys: ['счетовод', 'счетоводител'], demo: 'schetovodna-kantora.html', label: 'счетоводна кантора' },
    { keys: ['мебел', 'кухн', 'гардероб'], demo: 'mebeli-po-porachka.html', label: 'мебели по поръчка' },
    { keys: ['фризьор', 'салон', 'бръснар', 'козметик', 'маникюр'], demo: 'friziorski-salon.html', label: 'фризьорски салон' },
    { keys: ['ресторант', 'кафе', 'кафене', 'заведение', 'пицария', 'механа'], demo: 'restorant.html', label: 'ресторант' },
    { keys: ['камер', 'видеонаблюдение', 'охрана', 'аларм'], demo: 'videonablyudenie.html', label: 'видеонаблюдение' }
  ];
  var state = { business: 'uslugi', site: 'nyamam', need: 'google' };

  var css = [
    '.msa-btn{position:fixed;right:18px;bottom:18px;width:58px;height:58px;border-radius:50%;border:none;background:#8f4722;color:#fff;font-size:26px;cursor:pointer;box-shadow:0 6px 24px rgba(26,30,34,.25);z-index:9998}',
    '.msa-panel{position:fixed;right:18px;bottom:88px;width:370px;max-width:calc(100vw - 24px);max-height:calc(100vh - 110px);overflow:auto;background:#f4f0e8;color:#1a1e22;border:1px solid rgba(26,30,34,.15);border-radius:16px;box-shadow:0 12px 40px rgba(26,30,34,.25);z-index:9999;padding:18px;font-family:"Manrope","Segoe UI",system-ui,sans-serif;display:none}',
    '.msa-panel.open{display:block}',
    '@media(max-width:560px){.msa-panel{right:8px;left:8px;width:auto;bottom:84px;max-height:calc(100vh - 96px)}}',
    '.msa-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}',
    '.msa-kicker{font-size:11px;letter-spacing:.12em;color:#8f4722;font-weight:700}',
    '.msa-title{font-size:20px;font-weight:800;margin:2px 0}',
    '.msa-sub{font-size:14px;opacity:.75;margin-bottom:12px}',
    '.msa-close{background:none;border:none;font-size:24px;cursor:pointer;line-height:1;color:#1a1e22}',
    '.msa-quick{display:flex;gap:8px;margin-bottom:14px}',
    '.msa-quick button{flex:1;padding:9px;border-radius:10px;border:1px solid #8f4722;background:#fff;color:#8f4722;font-weight:700;cursor:pointer}',
    '.msa-q{font-weight:700;margin:12px 0 6px;font-size:15px}',
    '.msa-opts{display:flex;flex-wrap:wrap;gap:6px}',
    '.msa-opts button{padding:8px 11px;border-radius:999px;border:1px solid rgba(26,30,34,.25);background:#fff;cursor:pointer;font-size:13.5px;color:#1a1e22}',
    '.msa-opts button.sel{background:#8f4722;border-color:#8f4722;color:#fff;font-weight:700}',
    '.msa-go{width:100%;margin-top:16px;padding:13px;border:none;border-radius:12px;background:#8f4722;color:#fff;font-size:15px;font-weight:800;letter-spacing:.04em;cursor:pointer}',
    '.msa-or{text-align:center;font-size:11px;letter-spacing:.1em;opacity:.6;margin:14px 0 8px}',
    '.msa-free{display:flex;gap:6px}',
    '.msa-free input{flex:1;padding:10px;border-radius:10px;border:1px solid rgba(26,30,34,.25);font-size:14px;min-width:0}',
    '.msa-free button{padding:10px 14px;border:none;border-radius:10px;background:#1a1e22;color:#fff;cursor:pointer;font-size:16px}',
    '.msa-note{font-size:12px;opacity:.65;margin-top:8px}',
    '.msa-result{margin-top:16px}',
    '.msa-card{background:#fff;border:1px solid rgba(26,30,34,.12);border-radius:12px;padding:13px;margin-bottom:9px}',
    '.msa-tag{font-size:11px;font-weight:800;letter-spacing:.1em;color:#8f4722}',
    '.msa-card h4{margin:3px 0;font-size:17px}',
    '.msa-price{font-weight:800}.msa-card p{font-size:13.5px;opacity:.8;margin-top:4px}',
    '.msa-demo{display:block;margin:4px 0 10px;color:#8f4722;font-weight:700}',
    '.msa-cta{display:flex;gap:8px;margin-top:6px}',
    '.msa-cta a{flex:1;text-align:center;padding:12px;border-radius:12px;text-decoration:none;font-weight:800}',
    '.msa-call{background:#8f4722;color:#fff}.msa-viber{background:#fff;color:#1a1e22;border:1px solid rgba(26,30,34,.3)}'
  ].join('');

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  function recommend() {
    var best, alt;
    if (state.site === 'wordpress') { best = 'migratsiya'; alt = state.business === 'firma' ? 'korporativen' : 'vizitka'; }
    else if (state.business === 'firma' || state.need === 'prodazhbi') { best = 'korporativen'; alt = 'vizitka'; }
    else { best = 'vizitka'; alt = 'korporativen'; }
    return [best, alt];
  }

  function showResult(branch) {
    var box = document.getElementById('msa-result');
    box.innerHTML = '';
    box.className = 'msa-result';
    var intro = el('p', null, branch
      ? 'За бизнес като твоя (' + branch.label + ') ето какво препоръчвам:'
      : 'Ето какво препоръчвам за бизнеса ти:');
    intro.style.cssText = 'font-size:14px;margin-bottom:10px';
    box.appendChild(intro);
    var rec = recommend();
    [['НАЙ-ДОБРО СЪВПАДЕНИЕ', rec[0]], ['АЛТЕРНАТИВА', rec[1]]].forEach(function (pair) {
      var p = PACKS[pair[1]];
      var card = el('div', 'msa-card');
      card.appendChild(el('div', 'msa-tag', pair[0]));
      card.appendChild(el('h4', null, p.name));
      var pr = el('div'); pr.innerHTML = '<span class="msa-price"></span> · срок ';
      pr.querySelector('.msa-price').textContent = p.price;
      pr.appendChild(document.createTextNode(p.term));
      card.appendChild(pr);
      card.appendChild(el('p', null, p.desc));
      box.appendChild(card);
    });
    if (state.need === 'prodazhbi') {
      box.appendChild(el('p', 'msa-note', 'Честно: статичен сайт не е пълен онлайн магазин с количка и плащания. За продажби онлайн обсъждаме отделно какво точно ти трябва — обади се и ще го измислим без да ти продаваме излишно.'));
    }
    if (branch) {
      var a = el('a', 'msa-demo', 'Виж демо сайт за ' + branch.label + ' →');
      a.href = DEMO + branch.demo; a.target = '_blank'; a.rel = 'noopener';
      box.appendChild(a);
    }
    var cta = el('div', 'msa-cta');
    var call = el('a', 'msa-call', 'Обади се'); call.href = 'tel:+359877845569';
    var vib = el('a', 'msa-viber', 'Пиши във Viber'); vib.href = 'viber://chat?number=%2B359877845569';
    cta.appendChild(call); cta.appendChild(vib);
    box.appendChild(cta);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function question(panel, title, key, options) {
    panel.appendChild(el('div', 'msa-q', title));
    var wrap = el('div', 'msa-opts');
    options.forEach(function (o) {
      var b = el('button', state[key] === o[0] ? 'sel' : '', o[1]);
      b.type = 'button'; b.dataset.key = key; b.dataset.val = o[0];
      b.addEventListener('click', function () {
        state[key] = o[0];
        wrap.querySelectorAll('button').forEach(function (x) { x.classList.toggle('sel', x.dataset.val === o[0]); });
      });
      wrap.appendChild(b);
    });
    panel.appendChild(wrap);
  }

  function syncButtons(panel) {
    panel.querySelectorAll('.msa-opts button').forEach(function (b) {
      b.classList.toggle('sel', state[b.dataset.key] === b.dataset.val);
    });
  }

  function init() {
    var style = el('style'); style.textContent = css; document.head.appendChild(style);
    var btn = el('button', 'msa-btn', '💬');
    btn.type = 'button'; btn.setAttribute('aria-label', 'Помощник за избор на сайт');
    var panel = el('div', 'msa-panel');
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Помощник за избор');
    var head = el('div', 'msa-head');
    var titles = el('div');
    titles.appendChild(el('div', 'msa-kicker', 'ПОМОЩНИК ЗА ИЗБОР'));
    titles.appendChild(el('div', 'msa-title', 'Помощник за избор'));
    titles.appendChild(el('div', 'msa-sub', 'Ще ти помогна да избереш подходящия сайт за бизнеса ти.'));
    var close = el('button', 'msa-close', '×'); close.type = 'button';
    close.setAttribute('aria-label', 'Затвори');
    close.addEventListener('click', function () { panel.classList.remove('open'); });
    head.appendChild(titles); head.appendChild(close); panel.appendChild(head);

    var quick = el('div', 'msa-quick');
    [['Нямам сайт', { business: 'uslugi', site: 'nyamam', need: 'google' }],
     ['Имам стар сайт', { business: 'uslugi', site: 'star', need: 'google' }]].forEach(function (q) {
      var b = el('button', null, q[0]); b.type = 'button';
      b.addEventListener('click', function () { state = Object.assign({}, q[1]); syncButtons(panel); showResult(null); });
      quick.appendChild(b);
    });
    panel.appendChild(quick);

    question(panel, 'Какъв е бизнесът ти?', 'business', [
      ['uslugi', 'Услуги на място'], ['magazin', 'Магазин или заведение'],
      ['firma', 'Фирма с няколко услуги'], ['drugo', 'Друго']]);
    question(panel, 'Имаш ли сайт в момента?', 'site', [
      ['nyamam', 'Нямам'], ['star', 'Имам, но е стар или бавен'], ['wordpress', 'Имам WordPress']]);
    question(panel, 'Какво ти трябва най-много?', 'need', [
      ['google', 'Да ме намират в Google и да звънят'], ['seriozno', 'Да изглеждам сериозно'],
      ['prodazhbi', 'Да продавам онлайн']]);

    var go = el('button', 'msa-go', 'ПОКАЖИ МОЯ САЙТ'); go.type = 'button';
    go.addEventListener('click', function () { showResult(null); });
    panel.appendChild(go);

    panel.appendChild(el('div', 'msa-or', 'ИЛИ ОПИШИ БИЗНЕСА СИ С ЕДНО ИЗРЕЧЕНИЕ'));
    var free = el('div', 'msa-free');
    var input = el('input'); input.type = 'text';
    input.placeholder = 'Напр. имам автосервиз в София';
    input.setAttribute('aria-label', 'Опиши бизнеса си');
    var send = el('button', null, '→'); send.type = 'button';
    send.setAttribute('aria-label', 'Изпрати описанието');
    function submitFree() {
      var text = (input.value || '').toLowerCase();
      var found = null;
      for (var i = 0; i < BRANCHES.length && !found; i++) {
        for (var j = 0; j < BRANCHES[i].keys.length; j++) {
          if (text.indexOf(BRANCHES[i].keys[j]) !== -1) { found = BRANCHES[i]; break; }
        }
      }
      showResult(found);
    }
    send.addEventListener('click', submitFree);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitFree(); });
    free.appendChild(input); free.appendChild(send); panel.appendChild(free);
    panel.appendChild(el('div', 'msa-note', 'Препоръката се изчислява локално в сайта. Не изпращаме текста към външна AI услуга.'));

    var result = el('div'); result.id = 'msa-result'; panel.appendChild(result);

    btn.addEventListener('click', function () { panel.classList.toggle('open'); });
    document.body.appendChild(btn);
    document.body.appendChild(panel);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
