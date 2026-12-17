// Manager TEST (Supabase copy). Same look and labels as the live app, data from Supabase (mirrored by the laptop bridge).
// DISPLAY ONLY: nothing here answers, dismisses, orders or sends. Untrusted text is always set as text, never HTML.
(() => {
  'use strict';
  const L = window.PM_LABELS || { en: {}, ar: {} };
  // labels the TEST copy adds (the rest are the live app's own)
  const X = {
    en: { testNote: 'TEST copy: display only. Decisions are made in the current app.', laptopSync: 'Laptop sync', notYetSync: 'not yet', syncOld: 'late',
      notInTest: 'Not in the TEST copy yet.', signIn: 'Sign in', email: 'Email', password: 'Password', signOut: 'Sign out', latestTasks: 'Latest tasks',
      moneyOnly: 'Money: display only', options: 'Choices', taskOpen: 'open', invLines: 'lines',
      tt_stock_check: 'Stock and rate check', tt_notebook_lookup: 'Shortage notebook', tt_status_read: 'Ordering status', tt_request_check: 'Request check',
      tt_chat_read: 'WhatsApp read in Chrome', tt_question: 'Eplus question', tt_owner_review: 'Review', tt_wa_send: 'WhatsApp message', doneTag: 'done' },
    ar: { testNote: 'نسخة تجربة: للعرض بس. القرارات في التطبيق الحالي.', laptopSync: 'مزامنة اللابتوب', notYetSync: 'لسه', syncOld: 'متأخرة',
      notInTest: 'لسه مش موجودة في نسخة التجربة.', signIn: 'دخول', email: 'الإيميل', password: 'كلمة السر', signOut: 'خروج', latestTasks: 'آخر المهام',
      moneyOnly: 'فلوس: للعرض بس', options: 'الاختيارات', taskOpen: 'مفتوحة', invLines: 'سطر',
      tt_stock_check: 'فحص رصيد ومعدل', tt_notebook_lookup: 'كشكول النواقص', tt_status_read: 'حالة الطلبيات', tt_request_check: 'فحص طلب',
      tt_chat_read: 'قراءة واتساب في كروم', tt_question: 'سؤال من Eplus', tt_owner_review: 'مراجعة', tt_wa_send: 'رسالة واتساب', doneTag: 'خلص' },
  };
  let lang = localStorage.getItem('lang') || 'ar';
  const t = (k) => (X[lang] && X[lang][k]) || (L[lang] && L[lang][k]) || X.en[k] || (L.en && L.en[k]) || k;
  const $ = (s) => document.querySelector(s);
  const view = $('#view');
  const sb = supabase.createClient(PM_TEST.url, PM_TEST.anonKey);

  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(Infinity)) { if (c === null || c === undefined || c === false) continue; e.append(c instanceof Node ? c : document.createTextNode(String(c))); }
    return e;
  }
  const pill = (txt, cls) => h('span', { class: 'pill ' + (cls || '') }, txt);
  const arr = (v) => (Array.isArray(v) ? v : (v === null || v === undefined ? [] : [v]));
  const statePill = (s) => pill(s === 'completed' ? t('doneTag') : s, s === 'completed' ? 'ok' : s === 'failed' || s === 'requires_manual_review' ? 'bad' : s === 'canceled' ? '' : 'warn');
  const LOCAL_TZ = 'Africa/Cairo';
  const TZ_OK = (() => { try { new Intl.DateTimeFormat('en-GB', { timeZone: LOCAL_TZ }); return true; } catch (e) { return false; } })();
  const tz = (o) => (TZ_OK ? Object.assign({ timeZone: LOCAL_TZ }, o) : o);
  const fmtTime = (iso) => { if (!iso) return ''; const d = new Date(iso); return d.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', tz({ day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })); };
  const SKILL_LABEL = { Order: 'startOrder', Review: 'review', Close: 'closeDay', 'Clean notebook': 'cleanNotebook', 'Manual order': 'manualOrderLabel', Message: 'eplusMsgLabel', Invoices: 'invoicesBtn', 'Queue for payment': 'invTickLabel' };
  const TYPE_SKILL = { 'eplus.skill_order': 'Order', 'eplus.skill_review': 'Review', 'eplus.skill_close': 'Close', 'eplus.skill_manual_order': 'Manual order', 'eplus.skill_clean_notebook': 'Clean notebook',
    'eplus.skill_invoices': 'Invoices', 'eplus.skill_invoice_tick': 'Queue for payment', 'eplus.owner_message': 'Message' };
  // friendly task name from its type (no raw "eplus.chat_read" on screen)
  const taskName = (type) => {
    if (TYPE_SKILL[type]) return t(SKILL_LABEL[TYPE_SKILL[type]]);
    const k = 'tt_' + String(type || '').replace(/^(eplus|owner|wa)\./, (m, p) => (p === 'eplus' ? '' : p + '_')).replace(/\./g, '_');
    return X.en[k] ? t(k) : String(type || '');
  };

  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t(e.getAttribute('data-t')); });
  }
  function toggleLang() { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('lang', lang); applyLang(); route(); }

  // ---------------- data (Supabase, read only) ----------------
  async function q(p) { const { data, error } = await p; if (error) throw new Error(error.message); return data; }
  const openCards = () => q(sb.from('card').select('*').eq('state', 'open').like('dedupe_key', 'live|%'));
  const syncInfo = () => q(sb.from('bridge_status').select('at,info').maybeSingle());
  const latestTasks = (n) => q(sb.from('task').select('id,type,state,session,summary,updated_at').order('updated_at', { ascending: false }).limit(n));
  const SECS = ['items', 'accounts', 'other'];
  const RANK = { question: 1, run: 2, invoices: 2, approval: 2, check: 2, held: 2, urgent: 3, missed: 3, dontorder: 3, request: 4 };
  const sortCards = (cs) => cs.sort((a, b) => (RANK[a.kind] || 9) - (RANK[b.kind] || 9) || String((b.context || {}).at || b.source_at || '').localeCompare(String((a.context || {}).at || a.source_at || '')));
  const syncPill = (s) => { if (!s) return pill(t('notYetSync'), 'warn'); const age = (Date.now() - new Date(s.at).getTime()) / 1000; return pill(fmtTime(s.at), age < 90 ? 'ok' : 'bad'); };
  function setDot(s) { const age = s ? (Date.now() - new Date(s.at).getTime()) / 1000 : 1e9; $('#dot').className = 'dot ' + (age < 90 ? 'ok' : age < 600 ? 'warn' : 'bad'); }
  function setBadge(n) { const b = $('#apprBadge'); if (n) { b.textContent = n; b.classList.remove('hidden'); } else b.classList.add('hidden'); }

  // ---------------- views ----------------
  const testNote = () => h('p', { class: 'muted small center' }, t('testNote'));
  async function today() {
    const [cards, s, tasks] = await Promise.all([openCards(), syncInfo(), latestTasks(5)]);
    setDot(s); setBadge(cards.length);
    const go = (hash) => () => { location.hash = hash; };
    const widget = (cls, hash, title, status, body) => h('div', { class: 'card widget ' + (cls || ''), role: 'link', tabindex: '0', onclick: go(hash) },
      h('div', { class: 'whead' }, h('span', { class: 'wtitle' }, title), status || null), body);
    const sum = (txt) => (txt ? h('div', { class: 'wsum', dir: 'auto' }, txt) : null);
    const n = (k) => cards.filter((c) => c.kind === k).length;
    const parts = [[n('request') + n('check'), 'dReq'], [n('question'), 'dQ'], [n('approval'), 'dAppr'], [n('urgent') + n('missed') + n('dontorder'), 'dMsg'], [n('run'), 'dRun']]
      .filter(([c]) => c > 0).map(([c, k]) => c + ' ' + t(k)).join(' · ');
    return [
      h('div', { class: 'row' }, h('h1', {}, t('tToday')), h('span', { class: 'small muted' }, new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', tz({ weekday: 'long', day: '2-digit', month: '2-digit' })))),
      h('div', { class: 'widgets' },
        widget((cards.length ? 'warn' : 'good') + ' i-bell', '#decide', t('needsYou'), null,
          h('div', {}, h('div', { class: 'big' }, cards.length), sum(cards.length ? (parts || t('decisions')) : t('nothingNeeds')))),
        widget((s && (Date.now() - new Date(s.at).getTime()) < 90000 ? 'good' : 'alert') + ' i-monitor', '#more', t('laptopSync'), syncPill(s),
          sum(s && s.info ? (s.info.tasks + ' ' + t('tasks')) : null))),
      h('h2', {}, t('latestTasks')), taskList(tasks),
      testNote(),
    ];
  }

  function taskList(rows) {
    if (!rows.length) return h('div', { class: 'card muted' }, t('none'));
    return rows.map((x) => h('div', { class: 'card' }, h('div', { class: 'row' }, h('strong', {}, 'T-' + x.id + ' · ' + taskName(x.type)), statePill(x.state)),
      h('div', { class: 'small muted' }, fmtTime(x.updated_at) + (x.session ? ' · ' + x.session : '')), x.summary ? h('div', { class: 'small', dir: 'auto' }, x.summary) : null));
  }

  const itemList = (list, fmt, n = 8) => {
    const all = arr(list);
    const fill = (ul, rows) => { ul.textContent = ''; rows.forEach((it) => ul.append(h('li', { dir: 'auto' }, fmt(it)))); };
    const ul = h('ul', { class: 'items' }); fill(ul, all.slice(0, n));
    if (all.length <= n) return [ul];
    const label = () => '+' + (all.length - n) + ' ' + t('more');
    const btn = h('button', { class: 'linkbtn small', type: 'button', 'aria-expanded': 'false', onclick: () => {
      const open = btn.getAttribute('aria-expanded') === 'true'; fill(ul, open ? all.slice(0, n) : all);
      btn.setAttribute('aria-expanded', open ? 'false' : 'true'); btn.textContent = open ? label() : t('showFewer'); } }, label());
    return [ul, btn];
  };
  const onListBox = (on) => {
    const ls = arr(on); if (!ls.length) return null;
    const where = (m) => (m.where === 'ordered' ? t('onOrdered') + (m.vendor ? ' · ' + m.vendor : '') : m.where === 'tomorrow' ? t('onTomorrow') : t('onTonight'));
    return h('div', { class: 'onlist small' }, h('div', { class: 'muted' }, t('onListTitle')),
      ls.map((m) => h('div', { dir: 'auto' }, (m.match === 'similar' ? t('similarOn') + ': ' : '') + m.name + (m.qty ? ' ×' + m.qty : '') + ' · ' + where(m) + (m.approved ? ' (' + m.approved + ')' : ''))));
  };
  const money = (c) => (c.is_money ? pill(t('moneyOnly'), 'warn') : null);

  // one Decide card, drawn like the live app's but without its buttons
  function cardEl(c) {
    const x = c.context || {}; const k = c.kind;
    const head = (title, right) => h('div', { class: 'row small' }, h('strong', { dir: 'auto' }, title), right);
    let body = [];
    if (k === 'question') {
      body = [h('div', { class: 'row' }, h('strong', {}, (x.skill ? t(SKILL_LABEL[x.skill] || x.skill) : t('eplusAsks')) + ' · ' + (x.task || '')), pill(t('answer'), 'warn')),
        h('div', { class: 'qtext', dir: 'auto' }, x.question || c.body), arr(x.options).length ? h('div', { class: 'small muted', dir: 'auto' }, t('options') + ': ' + arr(x.options).join(' · ')) : null];
    } else if (k === 'approval') {
      const a = x.approval || {};
      body = [h('div', { class: 'row' }, h('strong', {}, t('apprTitle') + ' · ' + (a.task || '')), pill(t('code') + ' ' + (a.code || ''), 'warn')),
        h('div', { class: 'small muted', dir: 'auto' }, a.to || ''), h('div', { class: 'qtext', dir: 'auto' }, a.text || '')];
    } else if (k === 'check') {
      const ck = x.check || {}; const res = arr(ck.result), added = arr(ck.added).map(Number), open = ck.state === 'completed';
      body = [head((open ? t('checkReady') : ck.state === 'failed' ? t('checkFailed') : t('checkNeedsYou')) + ' · ' + (ck.requestedBy || ck.conversation || ck.task || ''), pill(ck.task || '', open ? 'info' : 'warn')),
        (!open && (ck.summary || ck.error)) ? h('div', { class: 'qtext', dir: 'auto' }, ck.summary || ck.error) : null,
        res.map((it, i) => (added.includes(i) ? null : h('div', { class: 'rline' }, h('div', { class: 'small', dir: 'auto' }, (it.name || '?') + (it.code ? ' · ' + it.code : '')),
          h('div', { class: 'small muted' }, t('stock') + ' ' + (it.stock ?? '?') + ' · ' + t('rate') + ' ' + (it.rate ?? '?') + ' · ' + t('suggested') + ' ' + (it.suggested === 0 ? t('notNeeded') : (it.suggested ?? '?')))))),
        onListBox(x.onList)];
    } else if (k === 'request') {
      const m = x.request || {};
      body = [head(t('newRequest') + ' · ' + (m.conversation || ''), h('span', { class: 'muted' }, fmtTime(m.at))),
        itemList(m.items, (it) => it.name + (it.qty !== null && it.qty !== undefined && it.qty !== '' ? ' — ' + it.qty + (it.unit ? ' ' + it.unit : '') : '')), onListBox(x.onList)];
    } else if (k === 'dontorder') {
      body = [head(t('dontOrderTitle') + ' · ' + (x.conversation || ''), h('span', { class: 'muted' }, fmtTime(x.at))), h('div', { class: 'small muted' }, t('dontOrderNote')),
        h('ul', { class: 'items' }, arr(x.items).map((it) => h('li', { dir: 'auto' }, it.name)))];
    } else if (k === 'invoices') {
      const rest = [x.selling ? x.selling + ' ' + t('invSelling') : '', x.unmatched ? x.unmatched + ' ' + t('invUnmatched') : ''].filter(Boolean).join(' · ');
      body = [h('div', { class: 'row' }, h('strong', {}, t('invTitle') + ' · ' + arr(x.finished).length), pill(x.task || '', 'info')), rest ? h('div', { class: 'small muted' }, rest) : null,
        itemList(x.finished, (it) => [it.company, it.serial, it.date].filter(Boolean).join(' · ') + ' — ' + (it.item || '') + ' ×' + (it.qty ?? '') + (it.net ? ' · ' + it.net : ''), 6)];
    } else if (k === 'run') {
      body = [h('div', { class: 'row' }, h('strong', {}, t(SKILL_LABEL[x.skill] || x.skill || '') + ' · ' + (x.task || '')), statePill(x.state || '')), h('div', { class: 'small', dir: 'auto' }, x.summary || '')];
    } else if (k === 'urgent' || k === 'missed') {
      body = [head(t(k === 'urgent' ? 'urgentMsg' : 'missedMsg') + ' · ' + (x.conversation || ''), h('span', { class: 'muted' }, fmtTime(x.at))), h('div', { class: 'small', dir: 'auto' }, x.summary || c.body || '')];
    } else if (k === 'held') {
      body = [head(t('heldTitle'), h('span', { class: 'muted' }, fmtTime(x.at))), h('p', { class: 'small muted' }, t('heldNote')),
        h('ul', { class: 'items' }, arr(x.held).map((m) => h('li', { dir: 'auto' }, m.conversation + (m.company ? ' (' + m.company + ')' : '') + ' — ' + m.unread + ' ' + t('heldUnread') + ' · ' + fmtTime(m.at))))];
    } else {
      body = [head(c.title, null), h('div', { class: 'small', dir: 'auto' }, c.body || '')];
    }
    return h('div', { class: 'card rsec' }, body, money(c));
  }

  async function decide() {
    const cards = sortCards(await openCards()); setBadge(cards.length);
    const shown = cards.map((c) => ({ el: cardEl(c), sec: SECS.includes(c.section) ? c.section : 'other' }));
    const counts = {}; SECS.forEach((s) => { counts[s] = shown.filter((x) => x.sec === s).length; });
    let tab = sessionStorage.getItem('decideTab') || 'items';
    if (!counts[tab]) tab = SECS.find((s) => counts[s]) || tab;
    const list = h('div', { class: 'decidelist' });
    const segBtns = SECS.map((s) => h('button', { type: 'button', class: s === tab ? 'primary' : 'quiet', 'aria-pressed': s === tab ? 'true' : 'false', onclick: () => { tab = s; sessionStorage.setItem('decideTab', s); draw(); } }, t('sec_' + s) + (counts[s] ? ' · ' + counts[s] : '')));
    const draw = () => {
      segBtns.forEach((b, i) => { const on = SECS[i] === tab; b.className = on ? 'primary' : 'quiet'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      const mine = shown.filter((x) => x.sec === tab).map((x) => x.el);
      list.replaceChildren(...(mine.length ? mine : [h('div', { class: 'card muted' }, t('secEmpty'))]));
    };
    draw();
    return [h('h1', {}, t('tDecide') + (cards.length ? ' · ' + cards.length : '')),
      cards.length ? [h('div', { class: 'actions decidetabs', role: 'group', 'aria-label': t('tDecide') }, segBtns), list] : h('div', { class: 'card muted' }, t('nothingNeeds')), testNote()];
  }

  const notYet = (key) => async () => [h('h1', {}, t(key)), h('div', { class: 'card muted' }, t('notInTest'))];
  async function tasks() { return [h('a', { href: '#more', class: 'muted' }, t('back')), h('h1', {}, t('tasks')), taskList(await latestTasks(60))]; }
  async function more() {
    const s = await syncInfo(); setDot(s);
    const link = (href, label) => h('a', { href }, h('span', {}, label), h('span', { class: 'muted' }, '›'));
    return [h('h1', {}, t('moreTitle')),
      h('div', { class: 'card list' }, link('#tasks', t('tasks'))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('laptopSync')), syncPill(s))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('language')), h('button', { class: 'quiet', type: 'button', onclick: toggleLang }, lang === 'ar' ? 'English' : 'عربي'))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('signOut')), h('button', { class: 'quiet', type: 'button', onclick: () => sb.auth.signOut() }, t('signOut')))),
      testNote()];
  }

  function showLogin(msg) {
    $('#tabs').classList.add('hidden');
    const em = h('input', { type: 'email', autocomplete: 'username', 'aria-label': t('email'), placeholder: t('email') });
    const pw = h('input', { type: 'password', autocomplete: 'current-password', 'aria-label': t('password'), placeholder: t('password') });
    const err = h('p', { class: 'muted small' }, msg || '');
    const go = async () => { const { error } = await sb.auth.signInWithPassword({ email: em.value.trim(), password: pw.value }); if (error) err.textContent = error.message; };
    view.replaceChildren(h('div', { class: 'card pair' }, h('h1', {}, t('signIn')), em, pw, err,
      h('div', { class: 'actions' }, h('button', { class: 'primary', type: 'button', onclick: go }, t('signIn')))), testNote());
  }

  const routes = { today, decide, orders: notYet('tOrders'), inbox: notYet('tInbox'), ai: notYet('tAi'), more, tasks };
  let busy = false, again = false;
  async function route(soft) {
    if (busy) { again = true; return; } busy = true;
    const name = (location.hash || '#today').slice(1);
    const fn = routes[name] || today;
    document.querySelectorAll('.tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === name || (name === 'tasks' && a.dataset.tab === 'more')));
    const y = window.scrollY;
    if (!soft) view.replaceChildren(h('p', { class: 'muted' }, t('loading')));
    try { const out = await fn(); view.replaceChildren(...[out].flat(Infinity).filter((x) => x !== null && x !== undefined && x !== false)); if (soft) window.scrollTo(0, y); }
    catch (e) { if (!soft) view.replaceChildren(h('div', { class: 'card' }, e.message)); }
    busy = false; if (again) { again = false; route(true); }
  }
  window.addEventListener('hashchange', () => route());

  // live: any card change redraws at once; the sync heartbeat only refreshes Today / More (and the dot)
  let chan = null;
  function subscribe() {
    if (chan) sb.removeChannel(chan);
    chan = sb.channel('live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'card' }, () => route(true))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'task' }, () => { const n = (location.hash || '#today').slice(1); if (n === 'today' || n === 'tasks') route(true); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bridge_status' }, (p) => { setDot(p.new); const n = (location.hash || '#today').slice(1); if (n === 'today' || n === 'more') route(true); })
      .subscribe();
  }
  applyLang();
  sb.auth.onAuthStateChange((ev, session) => {
    if (!session) { if (chan) { sb.removeChannel(chan); chan = null; } showLogin(); return; }
    if (ev === 'TOKEN_REFRESHED') return;
    $('#tabs').classList.remove('hidden'); subscribe(); route();
  });
  setInterval(async () => { if (!chan) return; try { setDot(await syncInfo()); } catch (e) { /* offline */ } }, 30000);
})();
