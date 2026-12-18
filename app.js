// Manager page (Supabase). Same look and labels as the live app, data from Supabase (mirrored by the laptop bridge).
// Answers go to Supabase (submit_card_action); the laptop worker applies them through the live app's own API, so the live rules,
// approvals, audit and team replies stay exactly as in the live app. Untrusted text is always set as text, never HTML.
(() => {
  'use strict';
  const L = window.PM_LABELS || { en: {}, ar: {} };
  // labels the TEST copy adds (the rest are the live app's own)
  const X = {
    en: { testNote: 'TEST copy. Answers here are applied on the laptop by the current app.', laptopSync: 'Laptop sync', notYetSync: 'not yet', syncOld: 'late',
      notInTest: 'Not in the TEST copy yet.', signIn: 'Sign in', email: 'Email', password: 'Password', signOut: 'Sign out', latestTasks: 'Latest tasks',
      moneyOnly: 'Money: display only', options: 'Choices', taskOpen: 'open', invLines: 'lines',
      tt_stock_check: 'Stock and rate check', tt_notebook_lookup: 'Shortage notebook', tt_status_read: 'Ordering status', tt_request_check: 'Request check',
      tt_chat_read: 'WhatsApp read in Chrome', tt_question: 'Eplus question', tt_owner_review: 'Review', tt_wa_send: 'WhatsApp message', doneTag: 'done',
      sending: 'Sending to the laptop…', applying: 'The laptop is doing it…', actFailed: 'Not done', laptopOn: 'Laptop connected', laptopOff: 'Laptop not connected: answers wait until it is back',
      workerOff: 'Laptop connected, answers not linked yet', handoff: 'Assistant: review and do it', moneyNote: 'Money card', confirmSendRun: 'This run sends WhatsApp messages. Start it?', chatEmpty: 'No messages yet. Ask about tasks, orders or suppliers.', aiTaskState: 'Task', eplusEmpty: 'No messages yet. Write to the Eplus session as if you were at the laptop.', itItems: 'Items', itStock: 'Stock', itRate: 'Rate', itInNb: 'in the notebook', itNotInNb: 'not in the notebook', itOrdered: 'Ordered tonight', itAsk: 'Ask the Eplus session', itNever: 'Never order again', itRecheck: 'Check again', itNeverMsg: 'Add {name} to the never-order list. My decision.', teamMsg: 'My message to the team (optional): sent exactly as written', itAskSup: 'Ask a supplier', supPick: 'Supplier', sendQ: 'Send the question', askSupConfirm: 'Send this question to {sup} on WhatsApp (through the Eplus session)?', errNoQty: 'No quantity', execBtn: 'Do it', execConfirm: 'Send these instructions?', off: 'off', estopAskOn: 'Turn emergency stop ON? Nothing new starts on the laptop until you turn it off.', estopAskOff: 'Turn emergency stop off? Work starts again as usual.', errLiveDown: 'the main app on the laptop was not running then. Tap again.', doEplusNote: 'Instructions for Eplus about this item (optional), e.g. do not order the rest', ignoreAsk: 'Ignore this card?', inboxDecide: 'Instruct Eplus', inboxNote: 'Instructions for Eplus about this message, e.g. check these two items', inboxDone: 'Handled by Eplus', inboxIgnored: 'Ignored', ovTitle: 'Office invoices', ovShow: 'Show', ovRefresh: 'Refresh', ovCash: 'Cash due', ovBank: 'Bank transfer due', ovWaiting: 'Transferred, waiting to be confirmed', ovUnder: 'Under sale', ovByOffice: 'Under sale by office', ovOldest: 'Oldest due lines', ovMissing: 'Missing codes', ovNoPhoto: 'Invoices without photos', ovAt: 'Read at', ovRO: 'Display only, nothing is changed from here', ovErr: 'Could not read the invoices', ovNone: 'None', ovTransferred: 'transferred', ovPayOpen: 'Pay', ovPayClose: 'Close payment', ovPayTitle: 'Due lines', ovPortal: 'Open the invoices portal', ovClear: 'Clear', ovDrawer: 'Drawer', ovRef: 'Transfer number', ovPayBtn: 'Pay', ovNeedDrawer: 'Choose the drawer first', ovNeedRef: 'Type the transfer number first', ovPayAsk: 'Pay {n} lines, total {x}', ovTrBtn: 'Transferred', ovTrAsk: 'Mark as transferred: {x}?', ovPayDone: 'Done', staleBridge: 'No link to the laptop since {t} ({m} min). What you see is old, and taps wait until the laptop is back.', staleLive: 'The main app on the laptop is not answering since {t}. What you see is old, and taps will not run until it starts again.', pcWarnExtra: 'It also stops every Claude session and the bridge that connects this page to the laptop, until someone turns the laptop on again. Until then this page shows old data and its buttons do nothing.', errOrdered: 'Already ordered tonight: {x}', ovBal: 'Match balances', ovBalAsk: 'Read the Eplus balances of the open items now? (read-only, takes a while)', ovBalWaiting: 'Waiting for Eplus', ovBalRunning: 'Eplus is reading', ovBalDone: 'Done', ovBalClosed: 'Eplus closed', ovBalFailed: 'Failed' },
    ar: { testNote: 'نسخة تجربة. الردود هنا بتتنفذ على اللابتوب بالتطبيق الحالي.', laptopSync: 'مزامنة اللابتوب', notYetSync: 'لسه', syncOld: 'متأخرة',
      notInTest: 'لسه مش موجودة في نسخة التجربة.', signIn: 'دخول', email: 'الإيميل', password: 'كلمة السر', signOut: 'خروج', latestTasks: 'آخر المهام',
      moneyOnly: 'فلوس: للعرض بس', options: 'الاختيارات', taskOpen: 'مفتوحة', invLines: 'سطر',
      tt_stock_check: 'فحص رصيد ومعدل', tt_notebook_lookup: 'كشكول النواقص', tt_status_read: 'حالة الطلبيات', tt_request_check: 'فحص طلب',
      tt_chat_read: 'قراءة واتساب في كروم', tt_question: 'سؤال من Eplus', tt_owner_review: 'مراجعة', tt_wa_send: 'رسالة واتساب', doneTag: 'خلص',
      sending: 'بيتبعت للابتوب…', applying: 'اللابتوب بينفذ…', actFailed: 'ما اتنفذش', laptopOn: 'اللابتوب متصل', laptopOff: 'اللابتوب مش متصل: الردود هتستنى لحد ما يرجع',
      workerOff: 'اللابتوب متصل، بس الردود لسه مش مربوطة', handoff: 'المساعد يراجعها وينفذ', moneyNote: 'كارت فلوس', confirmSendRun: 'التشغيل ده بيبعت رسايل واتساب. أبدأ؟', chatEmpty: 'لسه مفيش رسائل. اسأل عن المهام أو الطلبيات أو الموردين.', aiTaskState: 'المهمة', eplusEmpty: 'لسه مفيش رسائل. اكتب لجلسة EPlus كأنك على اللابتوب.', itItems: 'الأصناف', itStock: 'الرصيد', itRate: 'المعدل', itInNb: 'في الكشكول', itNotInNb: 'مش في الكشكول', itOrdered: 'اتطلب الليلة', itAsk: 'اسأل جلسة EPlus', itNever: 'متطلبش تاني', itRecheck: 'افحص تاني', itNeverMsg: 'ضيف {name} لقايمة متطلبش تاني — قراري', teamMsg: 'رسالتي للفريق (اختياري): تتبعت زي ما هي', itAskSup: 'اسأل المورد', supPick: 'المورد', sendQ: 'ابعت السؤال', askSupConfirm: 'تبعت السؤال ده لـ {sup} على واتساب (من خلال جلسة EPlus)؟', errNoQty: 'مفيش كمية', execBtn: 'نفّذ', execConfirm: 'تبعت التعليمات دي؟', off: 'مقفول', estopAskOn: 'تشغّل إيقاف الطوارئ؟ مفيش حاجة جديدة هتبدأ على اللابتوب لحد ما تقفله.', estopAskOff: 'تقفل إيقاف الطوارئ؟ الشغل هيرجع يبدأ عادي.', errLiveDown: 'التطبيق الأساسي على اللابتوب كان واقف ساعتها. اضغط تاني.', doEplusNote: 'تعليمات لـ Eplus على الصنف ده (اختياري)، مثلاً: منطلبش تكملة', ignoreAsk: 'تتجاهل الكارت ده؟', inboxDecide: 'تعليمات لـ Eplus', inboxNote: 'تعليماتك لـ Eplus على الرسالة دي، مثلاً: شوف الصنفين دول', inboxDone: 'اتعمل عن طريق Eplus', inboxIgnored: 'اتجاهل', ovTitle: 'فواتير المكاتب', ovShow: 'اعرض', ovRefresh: 'تحديث', ovCash: 'مستحق كاش', ovBank: 'مستحق تحويل', ovWaiting: 'اتحولت ومستنية تأكيد السداد', ovUnder: 'تحت البيع', ovByOffice: 'تحت البيع حسب المكتب', ovOldest: 'أقدم سطور مستحقة', ovMissing: 'أكواد ناقصة', ovNoPhoto: 'فواتير من غير صور', ovAt: 'اتقرت', ovRO: 'للعرض بس، مفيش أي تعديل من هنا', ovErr: 'ماقدرتش أقرا الفواتير', ovNone: 'مفيش', ovTransferred: 'اتحولت', ovPayOpen: 'سداد', ovPayClose: 'اقفل السداد', ovPayTitle: 'السطور المستحقة', ovPortal: 'افتح بوابة الفواتير', ovClear: 'شيل الاختيار', ovDrawer: 'الدرج', ovRef: 'رقم التحويل', ovPayBtn: 'سدّد', ovNeedDrawer: 'اختار الدرج الأول', ovNeedRef: 'اكتب رقم التحويل الأول', ovPayAsk: 'سداد {n} فواتير بإجمالي {x}', ovTrBtn: 'تم التحويل', ovTrAsk: 'تسجل تم التحويل: {x}؟', ovPayDone: 'اتسجل', staleBridge: 'مفيش اتصال باللابتوب من {t} ({m} دقيقة). اللي قدامك قديم، وأي أمر هيستنى لحد ما اللابتوب يرجع.', staleLive: 'التطبيق الأساسي على اللابتوب مش بيرد من {t}. اللي قدامك قديم، والأوامر مش هتتنفذ لحد ما يشتغل تاني.', pcWarnExtra: 'وكمان كل جلسات Claude والجسر اللي بيوصل الصفحة دي باللابتوب هيقفوا لحد ما حد يفتح اللابتوب تاني. لحد ساعتها الصفحة دي هتعرض بيانات قديمة وزرايرها مش هتعمل حاجة.', errOrdered: 'اتطلب خلاص الليلة: {x}', ovBal: 'مطابقة الأرصدة', ovBalAsk: 'أقرا أرصدة Eplus للأصناف المفتوحة دلوقتي؟ (قراءة بس، وهتاخد شوية)', ovBalWaiting: 'مستني Eplus', ovBalRunning: 'Eplus بيقرا', ovBalDone: 'خلصت', ovBalClosed: 'Eplus مقفول', ovBalFailed: 'حصل خطأ' },
  };
  let lang = localStorage.getItem('lang') || 'ar';
  const t = (k) => (X[lang] && X[lang][k]) || (L[lang] && L[lang][k]) || X.en[k] || (L.en && L.en[k]) || k;
  const $ = (s) => document.querySelector(s);
  const view = $('#view');
  const setTopH = () => { const tp = document.querySelector('.top'); if (tp) document.documentElement.style.setProperty('--toph', tp.offsetHeight + 'px'); }; setTopH(); window.addEventListener('resize', setTopH);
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
  const statePill = (s) => pill(s === 'completed' ? t('doneTag') : s === 'running' ? t('running') : s, s === 'completed' ? 'ok' : s === 'failed' || s === 'requires_manual_review' ? 'bad' : s === 'canceled' ? '' : 'warn');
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
  const openCards = () => q(sb.from('card').select('*').in('state', ['open', 'answered']).like('dedupe_key', 'live|%'));
  const syncInfo = () => q(sb.from('bridge_status').select('at,info').maybeSingle());
  const latestTasks = (n) => q(sb.from('task').select('id,type,state,session,summary,updated_at,items,from_team').order('updated_at', { ascending: false }).limit(n));
  const SECS = ['items', 'accounts', 'other'];
  const RANK = { question: 1, run: 2, invoices: 2, approval: 2, check: 2, held: 2, urgent: 3, missed: 3, dontorder: 3, request: 4 };
  const sortCards = (cs) => cs.sort((a, b) => (RANK[a.kind] || 9) - (RANK[b.kind] || 9) || String((b.context || {}).at || b.source_at || '').localeCompare(String((a.context || {}).at || a.source_at || '')));
  const syncPill = (s) => { if (!s) return pill(t('notYetSync'), 'warn'); const age = (Date.now() - new Date(s.at).getTime()) / 1000; return pill(fmtTime(s.at), age < 90 ? 'ok' : 'bad'); };
  function setDot(s) { const age = s ? (Date.now() - new Date(s.at).getTime()) / 1000 : 1e9; $('#dot').className = 'dot ' + (age < 90 ? 'ok' : age < 600 ? 'warn' : 'bad'); }
  function setBadge(n) { const b = $('#apprBadge'); if (n) { b.textContent = n; b.classList.remove('hidden'); } else b.classList.add('hidden'); }

  // ---------------- views ----------------
  const testNote = () => null;     // 17/12: the page is the daily app now (no TEST footer)
  // v14 (owner 17/12): the same home as the live app (GET /api/today, synced by the laptop as view 'today'), in the same
  // order: running now, system status, needs you, review, order, close, report, notifications, then the laptop card.
  async function today() {
    const [all, s, tasks, cmds, r] = await Promise.all([openCards(), syncInfo(), latestTasks(5), loadCmds(), viewData('today')]); const cards = all.filter((c) => c.state === 'open');
    setDot(s); setBadge(cards.length);
    const go = (hash) => (e) => { if (e.target.closest('button')) return; location.hash = hash; };
    const widget = (cls, hash, title, status, body, btn) => h('div', { class: 'card widget ' + (cls || ''), role: 'link', tabindex: '0', onclick: go(hash) },
      h('div', { class: 'whead' }, h('span', { class: 'wtitle' }, title), status || null), body, btn ? h('div', { class: 'wact' }, btn) : null);
    const sum = (txt) => (txt ? h('div', { class: 'wsum', dir: 'auto' }, txt) : null);
    const btn = (label, cls, hash) => h('button', { class: cls, type: 'button', onclick: (e) => { e.stopPropagation(); location.hash = hash; } }, label);
    const runStatus = (x) => (!x ? pill(t('notYet'), '') : x.state === 'completed' ? pill(t('doneTag'), 'ok') : statePill(x.state));
    const n = (k) => cards.filter((c) => c.kind === k).length;
    const parts = [[n('request') + n('check') + n('dontorder'), 'dReq'], [n('question'), 'dQ'], [n('approval'), 'dAppr'], [n('urgent') + n('missed') + n('held'), 'dMsg'], [n('run') + n('invoices'), 'dRun']]
      .filter(([c]) => c > 0).map(([c, k]) => c + ' ' + t(k)).join(' · ');
    const H = r.health || { ok: true, problems: [] }, P = arr(H.problems), ord = r.order, rep = r.report, push = r.push || {};
    const orderStatus = ord ? runStatus(ord) : (r.ordering && r.ordering.paused ? pill(t('orderingPaused'), 'warn') : pill(t('notYet'), ''));
    const has = r && r.at;
    return [
      h('div', { class: 'row' }, h('h1', {}, t('tToday')), h('span', { class: 'small muted' }, new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', tz({ weekday: 'long', day: '2-digit', month: '2-digit' })))),
      r.open ? h('div', { class: 'card widget wide running i-activity', role: 'link', onclick: go('#orders') },
        h('div', { class: 'whead' }, h('span', { class: 'wtitle' }, t('runningNow') + ': ' + t(SKILL_LABEL[r.open.skill] || r.open.skill)), statePill(r.open.state)),
        sum(r.open.summary || t('waitingEplus'))) : null,
      h('div', { class: 'widgets' },
        has ? widget((H.ok ? 'good' : 'alert') + ' i-monitor', '#more', t('systemStatus'), h('span', { class: 'dot ' + (H.ok ? 'ok' : 'bad') }),
          h('div', {}, h('div', { class: 'big' }, H.ok ? t('okShort') : P.length), sum(H.ok ? t('allOk') : P.map((k) => t('h' + k)).join(' · ')))) : null,
        widget((cards.length ? 'warn' : 'good') + ' i-bell', '#decide', t('needsYou'), null,
          h('div', {}, h('div', { class: 'big' }, cards.length), sum(cards.length ? (parts || t('decisions')) : t('nothingNeeds'))),
          cards.length ? btn(t('open'), 'primary', '#decide') : null),
        has ? widget((r.review && r.review.state === 'completed' ? 'done' : '') + ' i-clip', '#orders', t('wReview'), runStatus(r.review),
          sum(r.review ? r.review.summary : t('whenAfternoon')), btn(t('review'), r.review && r.review.state === 'completed' ? 'quiet' : 'primary', '#orders')) : null,
        has ? widget((ord && ord.state === 'completed' ? 'done' : '') + ' i-cart', '#orders', t('stepOrder'), orderStatus,
          [sum(ord ? ord.summary : t('whenEvening')), r.requests && Number(r.requests.tonight) > 0 ? h('div', { class: 'wsum' }, r.requests.tonight + ' ' + t('reqTonight')) : null],
          btn(t('startOrder'), ord ? 'quiet' : 'primary', '#orders')) : null,
        has ? widget((r.close && r.close.state === 'completed' ? 'done' : '') + ' i-check', '#orders', t('wClose'), runStatus(r.close),
          sum(r.close ? r.close.summary : t('whenNight')), btn(t('closeDay'), 'quiet', '#orders')) : null,
        has ? widget(' i-chart', '#report', t('stepReport'), null,
          rep ? h('div', { class: 'minis' },
            h('div', {}, h('b', {}, rep.shortages), h('span', {}, t('sShortages'))),
            h('div', {}, h('b', {}, rep.confirmed), h('span', {}, t('sConfirmed'))),
            h('div', {}, h('b', {}, rep.pendingDeliveries), h('span', {}, t('sPending')))) : null,
          btn(t('open'), 'quiet', '#report')) : null,
        has ? widget((push.live ? 'good' : 'warn') + ' i-bell', '#today', t('notifications'), pill(push.live ? t('on') : t('off'), push.live ? 'ok' : 'warn'),
          sum(push.live ? (push.devices + ' ' + t('devicesWord')) : t('notifSetup'))) : null,
        widget((s && (Date.now() - new Date(s.at).getTime()) < 90000 ? 'good' : 'alert') + ' i-monitor', '#more', t('laptopSync'), syncPill(s),
          sum(s && s.info ? (s.info.tasks + ' ' + t('tasks')) : null))),
      has ? pcCard(r.shutdownAt, r.laptop || {}, cmds) : null,
      h('h2', {}, t('latestTasks')), taskList(tasks, cmds),
      has ? h('p', { class: 'muted small center' }, t('generated') + ' ' + fmtTime(r.at)) : null,
      testNote(),
    ];
  }
  // v14: Lock and Shut down, as the live card: lock = one tap; shut down = the card's own "are you sure" (pcWarn) and,
  // when work is running, a second confirm listing it (live answers 409 busy). Cancel stays during the minute.
  // Through owner_command (pc_lock, pc_shutdown, pc_shutdown_cancel) -> the live /api/system/* endpoints.
  function pcCard(scheduledAt, laptop, cmds) {
    const box = h('div', { class: 'card widget wide pc i-laptop' }), out = h('div', { class: 'small' });
    const clock = (iso) => new Date(iso).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-GB', tz({ hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    const b = (label, cls, fn) => h('button', { class: cls, type: 'button', onclick: (e) => { e.stopPropagation(); fn(e.target); } }, label);
    const head = (status) => h('div', { class: 'whead' }, h('span', { class: 'wtitle' }, t('pcTitle')), status || null);
    const last = (v) => arr(cmds).find((c) => c.verb === v);
    const sd = last('pc_shutdown'), cn = last('pc_shutdown_cancel'), lk = last('pc_lock');
    // the newest command decides what the card shows until the laptop's next snapshot
    let at = scheduledAt && new Date(scheduledAt) > new Date() ? scheduledAt : null;
    if (!at && sd && sd.state === 'done' && sd.result && sd.result.at && new Date(sd.result.at) > new Date() && !(cn && cn.id > sd.id)) at = sd.result.at;
    if (at && cn && sd && cn.id > sd.id && cn.state === 'done') at = null;
    const locked = laptop.locked || (lk && lk.state === 'done' && Date.now() - new Date(lk.created_at).getTime() < 120000);
    const draw = () => {
      box.classList.toggle('alert', !!at);
      box.replaceChildren(head(at ? pill(t('pcAt') + ' ' + clock(at), 'bad') : (locked ? pill(t('lkLocked'), 'warn') : null)),
        h('div', { class: 'wsum', dir: 'auto' }, at ? t('pcScheduled') + ' ' + clock(at) + '.' : (locked ? t('lkLockedNote') : t('pcNote'))),
        h('div', { class: 'wact' }, at ? b(t('pcCancel'), 'primary', (el) => sendCmd('pc_shutdown_cancel', {}, out, el))
          : h('div', { class: 'actions' }, locked ? null : b(t('lkBtn'), 'quiet', (el) => sendCmd('pc_lock', {}, out, el)), b(t('pcBtn'), 'danger', arm))), out);
    };
    const arm = () => {     // confirmation 1: the card itself (as live)
      box.classList.add('alert');
      box.replaceChildren(head(null), h('p', { class: 'small', dir: 'auto' }, t('pcWarn')), h('p', { class: 'small bad', dir: 'auto' }, t('pcWarnExtra')),
        h('div', { class: 'actions' }, b(t('pcKeep'), 'quiet', draw), b(t('pcYes'), 'danger', (el) => sendCmd('pc_shutdown', { force: false }, out, el))), out);
    };
    draw();
    // live said busy: list what runs and ask once more (as live); yes -> force
    if (sd && sd.state === 'failed' && sd.error === 'busy' && !sd.payload.force && Date.now() - new Date(sd.created_at).getTime() < 120000 && !box.dataset.asked) {
      const d = sd.result || {};
      const lines = arr(d.running).map((q) => '- ' + t(SKILL_LABEL[q.skill] || q.skill) + ' (' + q.task + ')');
      if (d.watches) lines.push('- ' + d.watches + ' ' + t('pcWatches'));
      const key = 'pcAsked' + sd.id;
      if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, '1');
        setTimeout(() => { if (confirm(t('pcBusy') + '\n' + lines.join('\n') + '\n\n' + t('pcAnyway'))) sendCmd('pc_shutdown', { force: true }, out, null); }, 50); }
    }
    return box;
  }
  // v14: the live daily report's order part (GET /api/report, view 'report'): orders per vendor with confirmed counts and
  // rounds, what stayed missing, deliveries. Before tonight's order it shows last night's.
  async function report() {
    const r = await viewData('report');
    const sec = (title, n, cls, ...body) => h('div', { class: 'card rsec' }, h('div', { class: 'row' }, h('strong', {}, title), n === null || n === undefined ? null : pill(n, cls)), ...body);
    const note = (k) => h('div', { class: 'small muted' }, t(k));
    const ordTable = (o) => arr(o && o.vendors).length ? h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, t('rVendor')), h('th', { class: 'num' }, t('rAsked')), h('th', { class: 'num' }, t('rConfirmed')), h('th', {}, t('rRound')))),
      h('tbody', {}, ...arr(o.vendors).map((v) => h('tr', {}, h('td', { dir: 'auto' }, v.vendor), h('td', { class: 'num' }, v.asked), h('td', { class: 'num' }, v.confirmed), h('td', { class: 'small', dir: 'auto' }, arr(v.rounds).join(' · ')))))) : note('none');
    const missList = (list, total) => total ? h('details', { class: 'rdetails' }, h('summary', {}, t('rStillMissing') + ' (' + total + ')'),
      h('ul', { class: 'items' }, arr(list).map((x) => h('li', { dir: 'auto' }, (x.name || x.code) + (x.name && x.code ? ' · ' + x.code : '') + (arr(x.vendors).length ? ' — ' + t('rTried') + ': ' + arr(x.vendors).join(', ') : ''))))) : null;
    const o = r.orders || {}, L = r.last, sh = r.shortages || {}, d = r.deliveries;
    const out = [h('a', { href: '#today', class: 'muted' }, t('back')), h('h1', {}, t('report') + (r.date ? ' · ' + r.date : ''))];
    if (!arr(o.vendors).length && L) {
      out.push(sec(t('rOrders') + ' · ' + L.date, L.orders && L.orders.askedTotal ? L.orders.confirmedTotal + ' / ' + L.orders.askedTotal : null, 'info',
        L.orders && L.orders.ordering ? h('div', { class: 'small', dir: 'auto' }, h('span', { class: 'muted' }, t('rOrderingStatus') + ': '), L.orders.ordering) : null,
        ordTable(L.orders), missList(L.stillMissing, L.stillMissingTotal)));
    }
    out.push(sec(t('rOrders') + (r.date ? ' · ' + r.date : ''), o.askedTotal ? o.confirmedTotal + ' / ' + o.askedTotal : null, 'info',
      o.ordering ? h('div', { class: 'small', dir: 'auto' }, h('span', { class: 'muted' }, t('rOrderingStatus') + ': '), o.ordering) : null,
      ordTable(o), missList(sh.stillMissing, sh.stillMissingTotal)));
    const pend = d ? arr(d.pending) : [], unch = d ? arr(d.unchecked) : [];
    out.push(sec(t('rDeliveries'), !d ? null : pend.length, pend.length ? 'bad' : unch.length ? 'warn' : 'ok',
      !d ? note('rNoDeliveries') : [
        h('div', { class: 'small muted' }, t('rForOrders') + ' ' + d.orderDate + ' · ' + d.orderedItems),
        ...pend.map((x) => h('div', { class: 'rline row small' }, h('span', { dir: 'auto' }, x.vendor + ' · ' + (x.name || x.code)), pill((x.received || 0) + '/' + x.ordered, 'warn'))),
        d.receivedNotOrdered ? h('div', { class: 'rline small' }, pill(d.receivedNotOrdered, 'warn'), ' ', t('rNotOrdered')) : null,
        unch.length ? h('div', { class: 'rline small' }, h('span', { class: 'muted' }, t('rNotChecked') + ': '), unch.map((u) => u.vendor + ' (' + u.items + ')').join(', ')) : null,
        d.checkedVendors && !pend.length ? note('rAllArrived') : null]));
    out.push(testNote());
    return out;
  }
  // v8: a task with items (stock / request checks, manual orders: STRUCTURED data from the task itself) opens an item view
  const openTasks = new Set();
  const itemLabel = (it) => (it.name || it.asked || '') + (it.code ? ' (' + it.code + ')' : '');
  const toEplus = (text) => { sessionStorage.setItem('eplusDraft', text); location.hash = '#eplus'; };
  function itemEl(task, it, i, cmds) {
    const tn = 'T-' + task.id;
    const facts = [it.stock !== null && it.stock !== undefined ? t('itStock') + ' ' + it.stock : null, it.rate !== null && it.rate !== undefined ? t('itRate') + ' ' + it.rate : null,
      it.inNotebook === true ? t('itInNb') : it.inNotebook === false ? t('itNotInNb') : (it.inNotebook ? String(it.inNotebook) : null)].filter(Boolean).join(' · ');
    const out = h('div', { class: 'small' });
    const qty = h('input', { type: 'number', min: '1', max: '1000', step: '1', inputmode: 'numeric', class: 'qty', value: String(it.suggestedQty || it.qty || ''), 'aria-label': t('qty') });
    const note = h('textarea', { class: 'teammsg', rows: '3', dir: 'auto', maxlength: '1000', placeholder: t('noteForEplus'), 'aria-label': t('noteForEplus') });
    [qty, note].forEach((el) => el.addEventListener('input', () => { view.dataset.dirty = '1'; }));
    const ack = task.from_team ? ackBox(false) : null;
    const last = arr(cmds).find((c) => c.verb === 'item_add' && c.payload && c.payload.task === tn && Number(c.payload.i) === i);
    const retry = last && last.state === 'failed' && last.error === 'orderDone';
    const lastLine = last ? h('div', { class: 'small ' + (last.state === 'failed' ? 'bad' : 'muted'), dir: 'auto' }, last.state === 'failed' ? t('actFailed') + ': ' + errText(last.error, [it]) : last.state === 'done' ? t('doneTag') : t('applying')) : null;
    const add = (btn) => {
      const v = String(qty.value || '').trim(); if (!/^[0-9]{1,4}(\.[0-9]{1,2})?$/.test(v) || Number(v) <= 0) { qty.focus(); return; }
      let next = false; if (retry) { if (!confirm(nl(t('orderDoneQ')))) return; next = true; }
      const pl = { task: tn, i, qty: v }; if (note.value.trim()) pl.note = note.value.trim().slice(0, 200); if (ack) Object.assign(pl, ack.pl()); if (next) pl.nextNight = true;
      delete view.dataset.dirty; sendCmd('item_add', pl, out, btn);
    };
    const facts2 = [it.orderedTonight && it.orderedTonight !== false ? t('itOrdered') + ': ' + it.orderedTonight : null, it.verdict, it.note].filter(Boolean);
    return h('div', { class: 'proposal' },
      h('strong', { dir: 'auto' }, itemLabel(it)), facts ? h('div', { class: 'small' }, facts) : null,
      facts2.map((x) => h('div', { class: 'small muted', dir: 'auto' }, x)),
      h('div', { class: 'row' }, h('label', { class: 'small' }, t('qty')), qty), note, h('div', { class: 'actions' }, execBtn(note, it, tn, out)), ack ? ack.el : null,
      h('div', { class: 'actions' },
        h('button', { class: 'primary', type: 'button', onclick: (e) => add(e.target) }, t('addTonightList')),
        h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('stock_check', { item: it.code || it.name || it.asked }, out, e.target) }, t('itRecheck')),
        h('button', { class: 'quiet', type: 'button', onclick: () => toEplus(itemLabel(it) + (facts ? ': ' + facts : '') + '. ') }, t('itAsk')),
        h('button', { class: 'quiet', type: 'button', onclick: () => toEplus(t('itNeverMsg').replace('{name}', itemLabel(it))) }, t('itNever'))),
      lastLine, out);
  }
  // v12: the live "nothing to add" error in Arabic: already ordered tonight (from the check's own data) or no quantity
  // 17/12: a tap that failed because the main app on the laptop was not running shows one plain line (tap again), never a code error
  const isDownErr = (e) => /null-valued|unable to connect|actively refused|No connection could be made|timed out|liveDown|Unable to read data/i.test(String(e || ''));
  function errText(err, items) {
    if (err === 'orderDone') return nl(t('orderDoneQ')).split('\n')[0];
    if (isDownErr(err)) return t('errLiveDown');
    if (!/^nothing to add/i.test(String(err || ''))) return err || '';
    const ord = arr(items).map((it) => it && it.orderedTonight).filter((o) => o && o !== true && typeof o === 'string');
    if (!ord.length) return t('errNoQty');
    return ord.map((o) => { const m = o.match(/(\d+(?:\.\d+)?)\s+from\s+([^,(;]+)/i); return t('errOrdered').replace('{x}', m ? m[1] + ' من ' + m[2].trim() : o); }).join(' · ');
  }
  // v13 (owner 17/12): "نفّذ" sends the note box as a free instruction about this item to the Eplus chat (eplus_send):
  // a supplier question, an order, something for the team. The same box is still the Eplus note for "add to tonight".
  // v18: where = the reference for a card with no T-n (a "don't order again" card: its chat and message id); Eplus then looks up code, stock and rate itself
  // v19: after(text, btn), when given, sends the text itself (a "don't order again" card sends and then closes the card)
  function execBtn(box, it, taskRef, out, where, after) {
    return h('button', { class: 'quiet', type: 'button', onclick: (e) => {
      const v = box.value.trim(); if (!v) { box.focus(); return; }
      if (!confirm(t('execConfirm'))) return;
      const facts = [((it.name || it.asked || '') + (it.code ? ' ' + it.code : '')).trim(),
        it.stock !== null && it.stock !== undefined ? 'الرصيد ' + it.stock : null, it.rate !== null && it.rate !== undefined ? 'المعدل ' + it.rate : null,
        typeof it.orderedTonight === 'string' && it.orderedTonight ? it.orderedTonight : null].filter(Boolean).join('، ');
      const ref = taskRef || where || '';
      const look = where && !(it.code && it.stock !== null && it.stock !== undefined && it.rate !== null && it.rate !== undefined) ? ' — هات الكود والرصيد والمعدل من Eplus الأول' : '';
      const text = 'تعليماتي على ' + ref + ' (' + facts + ')' + look + ': ' + v + ' — نفّذ ورجّعلي النتيجة على ' + ref;
      delete view.dataset.dirty;
      if (after) after(text, e.target); else sendCmd('eplus_send', { text }, out, e.target);
    } }, t('execBtn'));
  }
  function taskList(rows, cmds) {
    if (!rows.length) return h('div', { class: 'card muted' }, t('none'));
    return rows.map((x) => {
      const its = arr(x.items), has = its.length > 0, open = has && openTasks.has(x.id);
      const panel = open ? h('div', { class: 'items-view' }, h('div', { class: 'sub' }, t('itItems') + ' · ' + its.length), its.map((it, i) => itemEl(x, it, i, cmds))) : null;
      return h('div', { class: 'card' + (has ? ' tappable' : '') },
        h('div', { class: 'row', role: has ? 'button' : null, tabindex: has ? '0' : null, 'aria-expanded': has ? String(open) : null,
          onclick: has ? () => { if (openTasks.has(x.id)) openTasks.delete(x.id); else openTasks.add(x.id); route(); } : null },
          h('strong', {}, 'T-' + x.id + ' · ' + taskName(x.type)), h('span', {}, has ? pill(t('itItems') + ' ' + its.length + (open ? ' ▴' : ' ▾'), 'info') : null, ' ', statePill(x.state))),
        h('div', { class: 'small muted' }, fmtTime(x.updated_at) + (x.session ? ' · ' + x.session : '')), x.summary ? h('div', { class: 'small', dir: 'auto' }, x.summary) : null, panel);
    });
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
  const money = (c) => (c.is_money ? pill(t('moneyNote'), 'warn') : null);

  // ---------------- answers (S3): Supabase queue -> laptop worker -> the live app's own API ----------------
  let recentActs = {};     // card id -> its latest action (last 6 h)
  const loadActs = async () => {
    const since = new Date(Date.now() - 6 * 3600000).toISOString();
    const rows = await q(sb.from('card_action').select('id,card_id,verb,state,error,payload,created_at').gte('created_at', since).order('id', { ascending: true }));
    recentActs = {}; rows.forEach((a) => { recentActs[a.card_id] = a; });
  };
  // v10: an optional box for his own words; with text, the team gets exactly that (through the Eplus chat) instead of the standard reply
  const ackBox = (withText = true) => {
    const cb = h('input', { type: 'checkbox', checked: true });
    const tx = h('textarea', { class: 'teammsg' + (withText ? '' : ' hidden'), dir: 'auto', rows: '2', maxlength: '500', placeholder: t('teamMsg'), 'aria-label': t('teamMsg') });
    tx.addEventListener('input', () => { view.dataset.dirty = '1'; });
    cb.addEventListener('change', () => tx.classList.toggle('hidden', !withText || !cb.checked));
    return { el: h('div', { class: 'ackwrap' }, h('label', { class: 'check small ack' }, cb, t('ackTeam')), tx), on: () => cb.checked,
      pl: () => { const o = { ack: cb.checked }; const v = tx.value.trim(); if (withText && cb.checked && v) o.teamText = v; return o; } };
  };
  const allListed = (names, on) => { const same = arr(on).filter((m) => m.match === 'same').map((m) => m.item); return names.length > 0 && names.every((n) => same.includes(n)); };
  const nl = (s) => String(s || '').replace(/\\n/g, '\n');
  async function act(c, verb, payload, btn, out) {
    const box = btn && btn.closest('.card'); if (box) box.querySelectorAll('button, input').forEach((e) => { e.disabled = true; });
    out.className = 'small muted'; out.textContent = t('sending');
    try { await q(sb.rpc('submit_card_action', { p_card: c.id, p_verb: verb, p_payload: payload || {} })); out.textContent = t('applying'); }
    catch (e) { out.className = 'small bad'; out.textContent = t('actFailed') + ': ' + e.message; if (box) box.querySelectorAll('button, input').forEach((x) => { x.disabled = false; }); }
  }
  function controls(c) {
    const x = c.context || {}, k = c.kind, out = h('div', { class: 'small' });
    const last = recentActs[c.id];
    if (c.state === 'answered') return h('div', { class: 'small muted' }, t('applying'));
    if (last && last.state === 'failed') { const cres = arr((x.check || {}).result), pk = arr(last.payload && last.payload.picks).map((p) => cres[Number(p.i)]).filter(Boolean); out.className = 'small bad'; out.textContent = t('actFailed') + ': ' + errText(last.error, pk.length ? pk : cres); }
    const b = (label, cls, fn) => h('button', { class: cls, type: 'button', onclick: (e) => fn(e.target) }, label);
    const dismissBtn = (label, ack) => b(t(label), 'quiet', (el) => act(c, 'dismiss', ack ? ack.pl() : { ack: false }, el, out));
    if (k === 'question') {
      const tb = h('input', { dir: 'auto', maxlength: '300', placeholder: t('yourAnswer'), 'aria-label': t('yourAnswer') });
      const send = (ans, el) => { if (ans) act(c, 'answer', { answer: ans }, el, out); };
      return [arr(x.options).length ? h('div', { class: 'actions' }, arr(x.options).map((o) => b(o, 'primary', (el) => send(o, el)))) : null,
        h('div', { class: 'row' }, tb, b(t('sendAnswer'), 'quiet', (el) => send(tb.value.trim(), el))), out];
    }
    if (k === 'approval') {
      const a = x.approval || {};
      return [h('div', { class: 'actions' }, b(t('reject'), 'quiet', (el) => act(c, 'reject', {}, el, out)),
        b(t('approve'), 'primary', (el) => { if (confirm(t('confirmApprove') + ' ' + (a.to || '') + '?\n\n' + (a.text || '') + '\n\n' + t('code') + ' ' + (a.code || ''))) act(c, 'approve', {}, el, out); })), out];
    }
    if (k === 'request') {
      const m = x.request || {}, ack = ackBox();
      return [ack.el, h('div', { class: 'actions' }, dismissBtn(allListed(arr(m.items).map((it) => it.name), x.onList) ? 'alreadyListed' : 'neglect', ack),
        b(t('checkEplusShort'), 'primary', (el) => act(c, 'check', {}, el, out))), out];
    }
    if (k === 'check') {
      const ck = x.check || {}, res = arr(ck.result).map((it) => ({ ...it, suggested: it.suggested ?? it.suggestedQty })), added = arr(ck.added).map(Number), structured = ck.structured !== false, ack = ck.messageId ? ackBox(false) : null;
      const boxes = [];
      const rows = res.map((it, i) => {
        if (added.includes(i)) return null;
        const qv = h('input', { class: 'qty', inputmode: 'numeric', value: it.suggested === null || it.suggested === undefined ? '' : String(it.suggested), 'aria-label': t('qty') });
        const cb = h('input', { type: 'checkbox', checked: Number(it.suggested) > 0 });
        const nt = h('textarea', { rows: '3', class: 'rnote teammsg', dir: 'auto', maxlength: '1000', placeholder: t('noteForEplus'), 'aria-label': t('noteForEplus') });
        if (!structured) qv.addEventListener('input', () => { cb.checked = !!qv.value.trim(); });
        boxes.push({ i, cb, qv, nt });
        return h('div', { class: 'rline' }, h('div', { class: 'row small' }, h('label', { class: 'check', dir: 'auto' }, cb, (it.name || '?') + (it.code ? ' · ' + it.code : '')), qv),
          structured ? h('div', { class: 'small muted' }, t('stock') + ' ' + (it.stock ?? '?') + ' · ' + t('rate') + ' ' + (it.rate ?? '?') + ' · ' + t('suggested') + ' ' + (it.suggested === 0 ? t('notNeeded') : (it.suggested ?? '?'))) : null,
          it.note && structured ? h('div', { class: 'small muted', dir: 'auto' }, it.note) : null, nt, h('div', { class: 'actions' }, execBtn(nt, it, ck.task || '', out)));
      });
      const leftNames = res.map((it, i) => (added.includes(i) ? null : (it.name || it.code || ''))).filter((n) => n !== null);
      const add = (el, nextNight) => {
        const picks = boxes.filter((y) => y.cb.checked).map((y) => ({ i: y.i, qty: y.qv.value.trim(), note: y.nt.value.trim().slice(0, 200) || undefined }));
        if (!picks.length) return;
        if (picks.some((p) => !p.qty && (res[p.i].suggested === null || res[p.i].suggested === undefined))) { out.textContent = t('qtyNeeded'); return; }
        const pl = { picks, ...(ack ? ack.pl() : { ack: false }) }; if (nextNight) pl.nextNight = true;
        act(c, 'add_tonight', pl, el, out);
      };
      const retry = last && last.state === 'failed' && last.error === 'orderDone';
      return [!structured ? h('div', { class: 'small muted' }, t('checkWordsOnly')) : null, rows, ack ? ack.el : null,
        h('div', { class: 'actions' }, dismissBtn(allListed(leftNames, x.onList) ? 'alreadyListed' : 'neglect', ack),
          b(t('addTonightList'), 'primary', (el) => { if (retry) { if (confirm(nl(t('orderDoneQ')))) add(el, true); } else add(el, false); })), out];
    }
    if (k === 'dontorder') {
      // v18 (owner 17/12): the box is an instruction to Eplus (e.g. "don't order the rest"), sent with its own button;
      // it never presses keep/never and never adds the item to never-order. The team-reply checkbox stays as it was.
      const ack = ackBox(false), tn = x.task || '', its = arr(x.items);
      const where = 'كارت متطلبهوش تاني' + (x.conversation ? ' من ' + x.conversation : '') + (x.messageId ? '، رسالة ' + x.messageId : '');
      const eb = its.map((it) => {
        const nt = h('textarea', { rows: '3', class: 'rnote teammsg', dir: 'auto', maxlength: '1000', placeholder: t('doEplusNote'), 'aria-label': t('doEplusNote') });
        nt.addEventListener('input', () => { view.dataset.dirty = '1'; });
        return h('div', { class: 'rline' }, its.length > 1 ? h('div', { class: 'small', dir: 'auto' }, it.name || '') : null, nt, h('div', { class: 'actions' }, execBtn(nt, it, tn, out, where, sendThenClose)));
      });
      // v19 (owner 17/12): a successful نفّذ also closes the card: send to Eplus, wait for the laptop to take it, then dismiss
      // (no never-order, no keep). The team gets the usual reply only if the box is ticked, and Eplus sends it, since the main app's dismiss never replies on these cards.
      async function sendThenClose(text, btn) {
        const full = text + ' — ' + (ack.on() ? 'وبعدها ابعت للفريق الرد المعتاد على رسالتهم' : 'ومن غير أي رد على الفريق');
        const box = btn.closest('.card'), lock = (on) => box && box.querySelectorAll('button, input, textarea').forEach((x) => { x.disabled = on; });
        lock(true); out.className = 'small muted'; out.textContent = t('sending');
        try {
          const row = await q(sb.rpc('submit_command', { p_verb: 'eplus_send', p_payload: { text: full } }));
          const id = (Array.isArray(row) ? row[0] : row || {}).id; out.textContent = t('applying');
          let cmd = null;
          for (let i = 0; i < 60 && id; i++) {
            await new Promise((r) => setTimeout(r, 3000));
            cmd = (await q(sb.from('owner_command').select('state,error,result').eq('id', id)))[0];
            if (cmd && (cmd.state === 'done' || cmd.state === 'failed')) break;
          }
          if (!cmd || cmd.state !== 'done') throw new Error(cmd && cmd.state === 'failed' ? errText(cmd.error) : t('errLiveDown'));
          lock(false); await act(c, 'dismiss', { ack: false, via: 'eplus_instruction', task: (cmd.result || {}).task || null, teamReply: ack.on() }, btn, out);
        } catch (e) { lock(false); out.className = 'small bad'; out.textContent = t('actFailed') + ': ' + (e.message || e); }
      }
      // v19 (owner 17/12): a misread card can be closed outright: dismiss with ack false (whatever the checkbox says),
      // so no never-order entry, no keep, no team reply and nothing to Eplus; the main app marks it seen so it does not come back
      const ignore = h('button', { class: 'linkbtn small', type: 'button', onclick: (e) => { if (confirm(t('ignoreAsk'))) act(c, 'dismiss', { ack: false }, e.target, out); } }, t('neglect'));
      return [eb, ack.el, h('div', { class: 'actions' }, b(t('keepOrdering'), 'quiet', (el) => act(c, 'keep', ack.pl(), el, out)),
        b(t('neverOrder'), 'primary', (el) => act(c, 'never', ack.pl(), el, out))), ignore, out];
    }
    if (k === 'invoices') {
      const rows = arr(x.finished).map((it) => {
        const cb = h('input', { type: 'checkbox', checked: true });
        return { it, cb, el: h('div', { class: 'rline' }, h('label', { class: 'check', dir: 'auto' }, cb, [it.company, it.serial, it.date].filter(Boolean).join(' · ')),
          h('div', { class: 'small', dir: 'auto' }, (it.item || '') + ' ×' + (it.qty ?? '') + (it.net ? ' · ' + it.net : ''))) };
      });
      return [rows.map((r) => r.el), h('div', { class: 'actions' }, dismissBtn('invLater', null),
        b(t('invQueue'), 'primary', (el) => { const picked = rows.filter((r) => r.cb.checked).map((r) => r.it.row); if (!picked.length) { out.textContent = t('invPick'); return; } act(c, 'inv_queue', { rows: picked }, el, out); })), out];
    }
    if (k === 'urgent') return [h('div', { class: 'actions' }, dismissBtn('dismiss', null), b(t('handoff'), 'primary', (el) => act(c, 'handoff', {}, el, out))), out];
    if (k === 'run' || k === 'missed') return [h('div', { class: 'actions' }, dismissBtn('dismiss', null)), out];
    return out;     // held: in the current app for now
  }
  const laptopLine = (s) => {
    const age = s ? (Date.now() - new Date(s.at).getTime()) / 1000 : 1e9;
    const on = age < 90, paired = !!(s && s.info && s.info.worker);
    return h('div', { class: 'small ' + (on && paired ? 'muted' : 'bad') }, on ? (paired ? t('laptopOn') : t('workerOff')) : t('laptopOff'));
  };

  // one Decide card
  function cardEl(c) {
    const x = c.context || {}; const k = c.kind;
    const head = (title, right) => h('div', { class: 'row small' }, h('strong', { dir: 'auto' }, title), right);
    let body = [];
    if (k === 'question') {
      body = [h('div', { class: 'row' }, h('strong', {}, (x.skill ? t(SKILL_LABEL[x.skill] || x.skill) : t('eplusAsks')) + ' · ' + (x.task || '')), pill(t('answer'), 'warn')),
        h('div', { class: 'qtext', dir: 'auto' }, x.question || c.body)];
    } else if (k === 'approval') {
      const a = x.approval || {};
      body = [h('div', { class: 'row' }, h('strong', {}, t('apprTitle') + ' · ' + (a.task || '')), pill(t('code') + ' ' + (a.code || ''), 'warn')),
        h('div', { class: 'small muted', dir: 'auto' }, a.to || ''), h('div', { class: 'qtext', dir: 'auto' }, a.text || '')];
    } else if (k === 'check') {
      const ck = x.check || {}; const res = arr(ck.result), added = arr(ck.added).map(Number), open = ck.state === 'completed';
      body = [head((open ? t('checkReady') : ck.state === 'failed' ? t('checkFailed') : t('checkNeedsYou')) + ' · ' + (ck.requestedBy || ck.conversation || ck.task || ''), pill(ck.task || '', open ? 'info' : 'warn')),
        (!open && (ck.summary || ck.error)) ? h('div', { class: 'qtext', dir: 'auto' }, ck.summary || ck.error) : null,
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
      body = [h('div', { class: 'row' }, h('strong', {}, t('invTitle') + ' · ' + arr(x.finished).length), pill(x.task || '', 'info')), rest ? h('div', { class: 'small muted' }, rest) : null];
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
    return h('div', { class: 'card rsec' }, body, money(c), controls(c));
  }

  async function decide() {
    const [cs, s] = await Promise.all([openCards(), syncInfo(), loadActs()]); const cards = sortCards(cs); setBadge(cards.filter((c) => c.state === 'open').length); setDot(s);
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
    return [h('h1', {}, t('tDecide') + (cards.length ? ' · ' + cards.length : '')), laptopLine(s),
      cards.length ? [h('div', { class: 'actions decidetabs', role: 'group', 'aria-label': t('tDecide') }, segBtns), list] : h('div', { class: 'card muted' }, t('nothingNeeds')), testNote()];
  }

  // ---------------- Orders + WhatsApp (S3): the live app's own data for these screens, copied by the bridge ----------------
  const viewData = async (name) => { const r = await q(sb.from('view_snapshot').select('data').eq('name', name).maybeSingle()); return (r && r.data) || {}; };
  const FINAL = ['completed', 'failed', 'canceled'];
  // ---------------- Orders screen commands (S3): the live app's "Tonight" form, sent through the worker to /api/skill ----------------
  // Same form, fields and defaults as the live app (supplier lists come from the live app at runtime); same confirmations:
  // none to start a run (owner 01/12, fewer popups), one before "stop and unsend".
  const loadCmds = async () => q(sb.from('owner_command').select('id,verb,payload,state,error,result,created_at').gte('created_at', new Date(Date.now() - 15 * 60000).toISOString()).order('id', { ascending: false }).limit(20));
  async function sendCmd(verb, payload, out, btn) {
    if (btn) btn.disabled = true; out.className = 'small muted'; out.textContent = t('sending');
    try { await q(sb.rpc('submit_command', { p_verb: verb, p_payload: payload })); out.textContent = t('applying'); }
    catch (e) { out.className = 'small bad'; out.textContent = t('actFailed') + ': ' + e.message; if (btn) btn.disabled = false; }
  }
  function cmdLine(c) {
    if (!c) return null;
    const what = c.verb === 'skill_start' ? t(SKILL_LABEL[{ order: 'Order', review: 'Review', close: 'Close', clean_notebook: 'Clean notebook', invoices: 'Invoices' }[(c.payload || {}).skill]] || 'open') : t('stopRun') + ' ' + ((c.payload || {}).task || '');
    const st = c.state === 'failed' ? t('actFailed') + ': ' + errText(c.error) : c.state === 'done' ? t('doneTag') + ((c.result || {}).task ? ' · ' + c.result.task : '') : t('applying');
    return h('div', { class: 'small ' + (c.state === 'failed' ? 'bad' : 'muted'), dir: 'auto' }, fmtTime(c.created_at) + ' · ' + what + ' · ' + st);
  }
  function stopBtn(x, out) {
    if (x.state === 'queued') return h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('skill_cancel', { task: x.task, unsend: false }, out, e.target) }, t('cancelRun'));
    const panel = h('div', { class: 'stopchoice hidden' }, h('div', { class: 'small' }, t('stopAsk')),
      h('button', { class: 'danger', type: 'button', onclick: (e) => { if (confirm(t('stopUnsend') + ' — ' + x.task + '?')) sendCmd('skill_cancel', { task: x.task, unsend: true }, out, e.target); } }, t('stopUnsend')),
      h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('skill_cancel', { task: x.task, unsend: false }, out, e.target) }, t('stopKeep')),
      h('div', { class: 'small muted' }, t('stopConfirm')));
    return h('div', { class: 'stopwrap' }, h('button', { class: 'danger', type: 'button', onclick: () => panel.classList.toggle('hidden') }, t('stopRun')), panel);
  }
  function runCard(x) {
    const p = x.params || {}, out = h('div', { class: 'small' }), seqs = arr(p.sequence).filter(Boolean);
    return h('div', { class: 'card rsec' },
      h('div', { class: 'row' }, h('strong', {}, x.task + ' · ' + t(SKILL_LABEL[x.skill] || x.skill || '')), h('span', {}, p.dryRun ? pill(t('testTag'), 'info') : null, ' ', statePill(x.state))),
      seqs.length ? h('div', { class: 'small muted' }, seqs.join(' → ') + (p.supplyDays ? ' · ' + p.supplyDays + ' ' + t('daysWord') : '')) : null,
      p.note ? h('div', { class: 'small muted', dir: 'auto' }, p.note) : null,
      arr(x.events).filter((e) => e.event !== 'created').map((e) => h('div', { class: 'rline small' }, h('span', { class: 'muted' }, fmtTime(e.at) + ' · '), h('span', { dir: 'auto' }, e.text || e.event))),
      x.summary && FINAL.includes(x.state) ? h('div', { class: 'small', dir: 'auto' }, x.summary) : null,
      arr(x.questions).length ? h('div', { class: 'proposal' }, h('strong', { class: 'small' }, t('questionsLabel')), h('ul', { class: 'items' }, arr(x.questions).map((qq) => h('li', { dir: 'auto' }, qq)))) : null,
      arr(x.plan).length ? h('details', { class: 'rdetails' }, h('summary', {}, t('planLabel') + ' (' + arr(x.plan).length + ')'), h('ol', { class: 'items' }, arr(x.plan).map((qq) => h('li', { dir: 'auto' }, qq)))) : null,
      !FINAL.includes(x.state) ? h('div', { class: 'actions' }, stopBtn(x, out)) : null, out);
  }
  function tonightSection(d, cmds) {
    const st = d.state || {}, runs = arr(d.runs);
    const isOpen = (x) => !FINAL.includes(x.state), isMain = (x) => x.skill !== 'Manual order';
    const open = runs.find((x) => isOpen(x) && isMain(x)) || runs.find(isOpen);
    const pending = arr(cmds).some((c) => c.verb === 'skill_start' && (c.state === 'queued' || c.state === 'taken'));
    const busy = runs.some((x) => isOpen(x) && isMain(x)) || d.emergencyStop || pending;
    const out = h('div', { class: 'small' });
    const note = h('textarea', { rows: '2', maxlength: '300', dir: 'auto', placeholder: t('skillNote'), 'aria-label': t('skillNote') });
    const dry = h('input', { type: 'checkbox' });
    const dirty = () => { view.dataset.dirty = '1'; };     // his choices on the form: a timed refresh waits (as the live app)
    note.addEventListener('input', dirty); dry.addEventListener('change', dirty);
    const SENDS = ['order', 'close'];
    const start = (skill, params, btn) => { if (SENDS.includes(skill) && !dry.checked && !confirm(t(skill === 'order' ? 'startOrder' : 'closeDay') + ': ' + t('confirmSendRun'))) return; delete view.dataset.dirty; params.note = note.value.trim(); params.dryRun = dry.checked; sendCmd('skill_start', { skill, params }, out, btn); };
    let days = 8;
    const DAYS = [3, 5, 8, 10];
    const dayBtns = DAYS.map((dd) => h('button', { type: 'button', class: dd === days ? 'primary' : 'quiet', 'aria-pressed': dd === days ? 'true' : 'false', onclick: () => { dirty(); days = dd; dayBtns.forEach((b, i) => { const on = DAYS[i] === dd; b.className = on ? 'primary' : 'quiet'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); } }, String(dd)));
    const daysRow = h('div', { class: 'daysrow' }, h('label', { class: 'small' }, t('supplyDays')), h('div', { class: 'daybtns', role: 'group', 'aria-label': t('supplyDays') }, dayBtns, h('span', { class: 'small muted' }, t('daysWord'))));
    const MAIN = arr(d.mainSup), ALL = arr(d.allOrder);
    const sunday = new Date().toLocaleDateString('en-US', tz({ weekday: 'long' })) === 'Sunday';
    let seq = arr(d.defaultSeq).filter((x) => !(sunday && x === d.sundaySkip));
    const preview = h('div', { class: 'small', dir: 'ltr' });
    const chipWrap = h('div', { class: 'seqchips', role: 'group', 'aria-label': t('seqLabel') });
    const startBtn = h('button', { class: 'primary', type: 'button', disabled: busy, onclick: (e) => {
      if (!seq.length) return; const sq = seq.slice();
      start('order', { firstSupplier: sq[0], sequence: sq, skip: MAIN.filter((x) => !sq.includes(x)), supplyDays: days }, e.target); } }, t('startOrder'));
    const draw = () => {
      chipWrap.replaceChildren(...ALL.map((sname) => {
        const n = seq.indexOf(sname) + 1;
        return h('button', { type: 'button', class: 'seqchip' + (n ? ' on' : ''), 'aria-pressed': n ? 'true' : 'false', onclick: () => { dirty(); const i = seq.indexOf(sname); if (i >= 0) seq.splice(i, 1); else seq.push(sname); draw(); } },
          h('span', { class: 'seqnum', 'aria-hidden': 'true' }, n ? String(n) : ''), h('span', {}, sname));
      }));
      preview.textContent = seq.length ? seq.join(' → ') : t('seqNone');
      startBtn.disabled = busy || !seq.length;
    };
    draw();
    const clearBtn = h('button', { class: 'ghost seqclear', type: 'button', onclick: () => { dirty(); seq = []; draw(); } }, t('seqClear'));
    const orderForm = h('details', { class: 'rdetails', open: !busy }, h('summary', {}, t('startOrder')), daysRow,
      h('div', { class: 'row' }, h('label', {}, t('seqLabel')), clearBtn), chipWrap, preview, h('div', { class: 'actions' }, startBtn));
    const simple = (skill, key) => h('button', { class: 'quiet', type: 'button', disabled: busy, onclick: (e) => start(skill, {}, e.target) }, t(key));
    return [
      h('h2', {}, t('tonight')),
      h('div', { class: 'card rsec' },
        h('div', { class: 'meta' }, pill(st.paused ? t('orderingPaused') : t('orderingActive'), st.paused ? 'warn' : 'ok'),
          st.freeze === null || st.freeze === undefined ? null : pill(st.freeze ? t('freezeOn') : t('freezeOff'), st.freeze ? 'warn' : 'ok'),
          d.emergencyStop ? pill(t('emergency') + ' ' + t('on'), 'bad') : null),
        st.latest ? h('div', { class: 'small muted', dir: 'auto' }, st.latest) : null,
        st.paused ? h('div', { class: 'small' }, t('pausedNote')) : null,
        orderForm,
        h('div', { class: 'actions' }, simple('review', 'review'), simple('clean_notebook', 'cleanNotebook'), simple('close', 'closeDay'), simple('invoices', 'invoicesBtn')),
        note, h('label', { class: 'check' }, dry, t('dryRun')),
        h('div', { class: 'small muted' }, t('skillsNote')), arr(cmds).filter((c) => c.verb.startsWith('skill_')).slice(0, 3).map(cmdLine), out),
      open ? [h('h2', {}, t('runningNow')), runCard(open)] : null,
      runs.filter((x) => x !== open).length ? h('details', { class: 'card' }, h('summary', {}, t('recentRuns')), runs.filter((x) => x !== open).map(runCard)) : null,
    ];
  }

  async function orders() {
    const [d, s, cmds] = await Promise.all([viewData('orders'), syncInfo(), loadCmds()]); setDot(s);
    if (d.error) return [h('h1', {}, t('ordersTitle')), h('div', { class: 'card bad' }, d.error)];
    const log = d.log || {}, rq = d.requests || {};
    const tonight = arr(rq.tonight);
    const reqCard = h('div', { class: 'card rsec' }, h('div', { class: 'row' }, h('strong', {}, t('tonightRequests')), pill(String(tonight.length), 'info')),
      tonight.length ? h('ul', { class: 'items' }, tonight.map((x) => h('li', { dir: 'auto' }, (x.name || x.code) + (x.qty ? ' ×' + x.qty : '') + (x.requestedBy ? ' · ' + x.requestedBy : '')))) : null);
    const byVendor = {}; for (const x of arr(log.rows)) (byVendor[x.vendor] = byVendor[x.vendor] || []).push(x);
    const blocks = Object.keys(byVendor).sort().map((v) => h('div', { class: 'card' }, h('div', { class: 'row' }, h('strong', {}, v), pill(byVendor[v].length + ' ' + t('items'), 'info')),
      h('table', {}, h('tbody', {}, ...byVendor[v].map((x) => h('tr', {}, h('td', { class: 'small muted' }, x.code), h('td', { dir: 'auto' }, x.name), h('td', { class: 'num' }, x.required)))))));
    return [h('h1', {}, t('ordersTitle')), laptopLine(s), tonightSection(d, cmds), reqCard, officeInvoicesCard(),
      h('h2', {}, t('ordersLog') + (log.date ? ' · ' + log.date : '')), blocks.length ? blocks : h('div', { class: 'card muted' }, t('noOrders')), testNote()];
  }
  // v22 (owner 18/12): office invoices, loaded only on tap, after login, from the Edge Function owner-invoices
  // (it checks this login is the owner). v23 (owner 18/12): payments. Every write = his own tap + exactly one confirm;
  // nothing runs by itself. Drawer names and the portal link come from Supabase at runtime (view_snapshot 'config').
  const ov = { open: false, loading: false, data: null, err: '', pay: false, payLoading: false, due: null, payErr: '', sel: new Set(), drawer: '', ref: '', busy: false, msg: null, cfg: null, bal: null, balBusy: false, balErr: '', balTimer: null };
  async function ovCall(body) {
    const { data, error } = await sb.functions.invoke('owner-invoices', { method: 'POST', body });
    if (error) {
      let m = '';
      try { const j = error.context && typeof error.context.json === 'function' ? await error.context.json() : null; m = j && j.error ? String(j.error) : ''; } catch (e) { /* not JSON */ }
      throw new Error(m || t('ovErr'));
    }
    if (!data) throw new Error(t('ovErr'));
    if (!Array.isArray(data) && data.error) throw new Error(String(data.error));
    return data;
  }
  function officeInvoicesCard() {
    const box = h('div', { class: 'card' });
    const money = (v) => (Number(v) || 0).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { maximumFractionDigits: 0 });
    const nt = (x) => money(x && x.n) + ' · ' + money(x && x.total);
    const flat = (x) => (x && typeof x === 'object' ? Object.values(x).filter((v) => v !== null && v !== '' && typeof v !== 'object').join(' · ') : String(x));
    const CASH = 'كاش', BANK = 'تحويل بنكي';
    const dirty = () => { if (ov.sel.size || ov.ref) view.dataset.dirty = '1'; else delete view.dataset.dirty; };
    const load = async () => {
      ov.open = true; ov.loading = true; ov.err = ''; draw();
      try { ov.data = await ovCall({ action: 'summary' }); } catch (e) { ov.err = e.message || t('ovErr'); ov.data = null; }
      ov.loading = false; draw(); if (!ov.balTimer) balStatus();
    };
    const loadCfg = async () => { if (!ov.cfg) { try { ov.cfg = await viewData('config'); } catch (e) { ov.cfg = {}; } } };
    const loadDue = async () => {
      ov.payLoading = true; ov.payErr = ''; draw();
      try { await loadCfg(); const d = await ovCall({ action: 'due' }); ov.due = arr(d); const ids = new Set(ov.due.map((x) => x.id)); for (const id of [...ov.sel]) if (!ids.has(id)) ov.sel.delete(id); }
      catch (e) { ov.payErr = e.message || t('ovErr'); ov.due = null; }
      ov.payLoading = false; dirty(); draw();
    };
    const togglePay = async () => { ov.pay = !ov.pay; ov.msg = null; if (ov.pay) { await loadCfg(); draw(); loadDue(); } else { ov.sel.clear(); ov.ref = ''; dirty(); draw(); } };
    const after = async (msg) => { ov.msg = msg; ov.sel.clear(); ov.ref = ''; dirty(); await loadDue(); load(); };
    const write = async (body, ask) => {
      if (ov.busy || !confirm(ask)) return;
      ov.busy = true; ov.msg = { cls: 'small muted', text: t('sending') }; draw();
      try { const r = await ovCall(body); ov.busy = false; await after({ cls: 'small ok', text: t('ovPayDone') + (r && r.n !== undefined ? ' · ' + money(r.n) + (r.total !== undefined ? ' · ' + money(r.total) : '') : '') }); }
      catch (e) { ov.busy = false; ov.msg = { cls: 'small bad', text: e.message || t('ovErr') }; draw(); }
    };
    // v24 (owner 18/12): "match balances": one tap + one confirm asks the laptop to read the open items' Eplus balances
    // (read-only); the status re-reads every 20 s until it ends, then the summary refreshes. Only his tap writes the request.
    const BAL_OPEN = ['waiting', 'running'];
    const balPoll = () => {
      clearInterval(ov.balTimer); ov.balTimer = null;
      if (!ov.bal || !BAL_OPEN.includes(ov.bal.status)) return;
      ov.balTimer = setInterval(async () => {
        if (!box.isConnected) { clearInterval(ov.balTimer); ov.balTimer = null; return; }
        try { const r = await ovCall({ action: 'balance_status' }); ov.bal = r && r.status ? r : ov.bal; ov.balErr = ''; } catch (e) { ov.balErr = e.message || t('ovErr'); }
        if (!ov.bal || !BAL_OPEN.includes(ov.bal.status)) { clearInterval(ov.balTimer); ov.balTimer = null; draw(); if (ov.bal && ov.bal.status === 'done') { if (ov.open) load(); if (ov.pay) loadDue(); } }
        else draw();
      }, 20000);
    };
    const balStatus = async () => { try { const r = await ovCall({ action: 'balance_status' }); ov.bal = r && r.status ? r : null; } catch (e) { /* not available yet */ } balPoll(); };
    const balAsk = async () => {
      if (ov.balBusy || !confirm(t('ovBalAsk'))) return;
      ov.balBusy = true; ov.balErr = ''; draw();
      try { const r = await ovCall({ action: 'balance_request' }); ov.bal = r && r.status ? r : null; } catch (e) { ov.balErr = e.message || t('ovErr'); }
      ov.balBusy = false; draw(); balPoll();
    };
    function balLine() {
      if (ov.balErr) return h('p', { class: 'small bad', dir: 'auto' }, ov.balErr);
      const b = ov.bal; if (!b || !b.status) return null;
      const lab = { waiting: ['ovBalWaiting', 'warn'], running: ['ovBalRunning', 'info'], done: ['ovBalDone', 'ok'], eplus_closed: ['ovBalClosed', 'bad'], failed: ['ovBalFailed', 'bad'] }[b.status] || [b.status, 'info'];
      const at = b.done_at || b.started_at || b.requested_at;
      return h('p', { class: 'small', dir: 'auto' }, pill(lab[0] === b.status ? b.status : t(lab[0]), lab[1]), ' ',
        [b.note, b.updated_count !== undefined && b.updated_count !== null && b.status === 'done' ? money(b.updated_count) : '', at ? (/^\d{1,2}\/\d{1,2} \d{1,2}:\d{2}$/.test(String(at)) ? String(at) : fmtTime(at)) : ''].filter(Boolean).join(' · '));
    }
    const sec = (title, kids) => h('details', {}, h('summary', {}, title), ...kids);
    function payPanel() {
      const kids = [h('div', { class: 'row' }, h('strong', {}, t('ovPayTitle')), h('button', { class: 'quiet', type: 'button', disabled: ov.payLoading || ov.busy ? '' : null, onclick: loadDue }, t('ovRefresh')))];
      if (ov.msg) kids.push(h('p', { class: ov.msg.cls, dir: 'auto' }, ov.msg.text));
      if (ov.payLoading && !ov.due) { kids.push(h('p', { class: 'small muted' }, t('loading'))); return kids; }
      if (ov.payErr) { kids.push(h('p', { class: 'small bad', dir: 'auto' }, ov.payErr)); return kids; }
      const due = arr(ov.due);
      if (!due.length) { kids.push(h('p', { class: 'small muted' }, t('ovNone'))); return kids; }
      const picked = due.filter((x) => ov.sel.has(x.id)), first = picked[0];
      const total = picked.reduce((s, x) => s + (Number(x.net) || 0), 0);
      // selection bar: count + total, then cash (drawer) or transfer (number), one confirm
      if (picked.length) {
        const m = first.method;
        const bar = [h('div', { class: 'row' }, h('strong', {}, money(picked.length) + ' ' + t('invLines') + ' · ' + money(total)), pill(m || '', 'info'),
          h('button', { class: 'linkbtn small', type: 'button', onclick: () => { ov.sel.clear(); dirty(); draw(); } }, t('ovClear')))];
        if (m === CASH) {
          const drawers = arr((ov.cfg || {}).payDrawers);
          const selEl = h('select', { 'aria-label': t('ovDrawer'), onchange: (e) => { ov.drawer = e.target.value; } }, h('option', { value: '' }, t('ovDrawer')),
            ...drawers.map((d) => h('option', { value: d, selected: ov.drawer === d ? '' : null }, d)));
          bar.push(h('div', { class: 'actions' }, selEl, h('button', { class: 'primary', type: 'button', disabled: ov.busy ? '' : null, onclick: () => {
            if (!ov.drawer) { ov.msg = { cls: 'small bad', text: t('ovNeedDrawer') }; draw(); return; }
            write({ action: 'pay', ids: picked.map((x) => x.id), method: CASH, drawer: ov.drawer }, t('ovPayAsk').replace('{n}', money(picked.length)).replace('{x}', money(total)) + ' ' + CASH + ' (' + ov.drawer + ')؟');
          } }, t('ovPayBtn'))));
        } else if (m === BANK) {
          const inp = h('input', { type: 'text', inputmode: 'numeric', dir: 'ltr', maxlength: '30', placeholder: t('ovRef'), 'aria-label': t('ovRef'), value: ov.ref, oninput: (e) => { ov.ref = e.target.value.trim(); dirty(); } });
          bar.push(h('div', { class: 'actions' }, inp, h('button', { class: 'primary', type: 'button', disabled: ov.busy ? '' : null, onclick: () => {
            if (!ov.ref) { ov.msg = { cls: 'small bad', text: t('ovNeedRef') }; draw(); return; }
            write({ action: 'pay', ids: picked.map((x) => x.id), method: BANK, ref: ov.ref }, t('ovPayAsk').replace('{n}', money(picked.length)).replace('{x}', money(total)) + ' ' + BANK + ' (' + ov.ref + ')؟');
          } }, t('ovPayBtn'))));
        } else bar.push(h('p', { class: 'small bad' }, t('ovErr')));
        kids.push(h('div', { class: 'card rsec' }, ...bar));
      }
      // lines grouped by office; after the first tick only the same payGroup + method can be ticked (server rule too), max 40
      const groups = {}; for (const x of due) (groups[x.office || ''] = groups[x.office || ''] || []).push(x);
      for (const office of Object.keys(groups)) {
        const rows = groups[office];
        kids.push(h('div', { class: 'rsec' }, h('div', { class: 'row' }, h('strong', { dir: 'auto' }, office), pill(money(rows.length) + ' · ' + money(rows.reduce((s, x) => s + (Number(x.net) || 0), 0)), 'info')),
          h('ul', { class: 'items', style: 'list-style:none;padding-inline-start:0' }, rows.map((x) => {
            const on = ov.sel.has(x.id);
            const ok = on || (!first ? true : (x.payGroup === first.payGroup && x.method === first.method && picked.length < 40));
            const cb = h('input', { type: 'checkbox', checked: on ? '' : null, disabled: ok && !ov.busy ? null : '', 'aria-label': (x.inv || '') + ' ' + (x.item || ''),
              onchange: (e) => { if (e.target.checked) ov.sel.add(x.id); else ov.sel.delete(x.id); dirty(); draw(); } });
            const tr = x.method === BANK && !x.transferred ? h('button', { class: 'quiet small', type: 'button', disabled: ov.busy ? '' : null,
              onclick: () => write({ action: 'transferred', ids: [x.id] }, t('ovTrAsk').replace('{x}', [x.office, x.inv, money(x.net)].filter(Boolean).join(' · '))) }, t('ovTrBtn')) : null;
            return h('li', { dir: 'auto', style: ok ? null : 'opacity:.45' }, h('label', {}, cb, ' ' + [x.inv, x.date, x.item].filter(Boolean).join(' · ') + ' · ' + money(x.net) + ' '),
              pill(x.method || '', x.method === CASH ? 'ok' : 'info'), x.transferred ? pill(t('ovTransferred'), 'warn') : null, tr);
          }))));
      }
      return kids;
    }
    function draw() {
      const portal = (ov.cfg || {}).portalUrl;
      const head = h('div', { class: 'row' }, h('strong', {}, t('ovTitle')),
        h('button', { class: 'quiet', type: 'button', disabled: ov.loading ? '' : null, onclick: load }, ov.open ? t('ovRefresh') : t('ovShow')));
      const kids = [head, h('div', { class: 'actions' },
        h('button', { class: ov.pay ? 'quiet' : 'primary', type: 'button', onclick: togglePay }, ov.pay ? t('ovPayClose') : t('ovPayOpen')),
        h('button', { class: 'quiet', type: 'button', disabled: ov.balBusy || (ov.bal && BAL_OPEN.includes(ov.bal.status)) ? '' : null, onclick: balAsk }, t('ovBal')),
        portal && /^https:\/\//.test(portal) ? h('a', { class: 'btn quiet', href: portal, target: '_blank', rel: 'noopener noreferrer' }, t('ovPortal')) : null), balLine()];
      if (ov.pay) kids.push(h('div', { class: 'rsecs' }, ...payPanel()));
      if (ov.loading) kids.push(h('p', { class: 'small muted' }, t('loading')));
      else if (ov.err) kids.push(h('p', { class: 'small bad', dir: 'auto' }, ov.err));
      else if (ov.open && ov.data) {
        const d = ov.data;
        const line = (k, v) => h('tr', {}, h('td', {}, t(k)), h('td', { class: 'num' }, nt(v)));
        kids.push(h('table', {}, h('tbody', {}, line('ovCash', d.cashDue), line('ovBank', d.bankDue), line('ovWaiting', d.transferWaiting), line('ovUnder', d.underSale))));
        const offices = arr(d.underSaleByOffice);
        if (offices.length) kids.push(sec(t('ovByOffice') + ' (' + offices.length + ')', [h('table', {}, h('tbody', {},
          ...offices.map((x) => h('tr', {}, h('td', { dir: 'auto' }, x.office || ''), h('td', { class: 'num' }, nt(x))))))]));
        const old = arr(d.oldestDue);
        if (old.length) kids.push(sec(t('ovOldest') + ' (' + old.length + ')', [h('ul', { class: 'items' }, old.map((x) => h('li', { dir: 'auto' },
          [x.office, x.invoiceNo, x.date, x.item].filter(Boolean).join(' · ') + ' · ' + money(x.amount) + (x.method ? ' · ' + x.method : '') + (x.transferred ? ' · ' + t('ovTransferred') : ''))))]));
        const mc = d.missingCodes || {}, np = d.noPhoto || {};
        kids.push(sec(t('ovMissing') + ' (' + (Number(mc.n) || 0) + ')', arr(mc.list).length ? [h('ul', { class: 'items' }, arr(mc.list).map((x) => h('li', { dir: 'auto' }, flat(x))))] : [h('p', { class: 'small muted' }, t('ovNone'))]));
        kids.push(sec(t('ovNoPhoto') + ' (' + (Number(np.n) || 0) + ')', arr(np.list).length ? [h('ul', { class: 'items' }, arr(np.list).map((x) => h('li', { dir: 'auto' },
          [x.office, x.invoiceNo, x.date].filter(Boolean).join(' · ') + (x.amount !== undefined ? ' · ' + money(x.amount) : '') + (x.lines !== undefined ? ' · ' + x.lines + ' ' + t('invLines') : ''))))] : [h('p', { class: 'small muted' }, t('ovNone'))]));
        kids.push(h('p', { class: 'small muted' }, (d.generatedAt ? t('ovAt') + ' ' + fmtTime(d.generatedAt) : '')));
      }
      box.replaceChildren(...kids.filter(Boolean));
    }
    if (!ov.cfg) loadCfg().then(draw);
    if (ov.bal && BAL_OPEN.includes(ov.bal.status)) balPoll();
    draw();
    return box;
  }
  // v21 (owner 17/12): a message marked "needs your decision" gets a box + نفّذ (an instruction to the Eplus chat with the chat,
  // time, summary and original text) and an ignore link. Both mark it handled in inbox_handled (Supabase only), so it drops the tag.
  const inboxOpen = new Set(), inboxBusy = {};
  async function inboxSend(m, text, rerender) {
    inboxBusy[m.id] = { cls: 'small muted', msg: t('sending') }; rerender();
    try {
      const row = await q(sb.rpc('submit_command', { p_verb: 'eplus_send', p_payload: { text } }));
      const id = (Array.isArray(row) ? row[0] : row || {}).id; inboxBusy[m.id] = { cls: 'small muted', msg: t('applying') }; rerender();
      let cmd = null;
      for (let i = 0; i < 60 && id; i++) {
        await new Promise((r) => setTimeout(r, 3000));
        cmd = (await q(sb.from('owner_command').select('state,error,result').eq('id', id)))[0];
        if (cmd && (cmd.state === 'done' || cmd.state === 'failed')) break;
      }
      if (!cmd || cmd.state !== 'done') throw new Error(cmd && cmd.state === 'failed' ? errText(cmd.error) : t('errLiveDown'));
      await q(sb.from('inbox_handled').insert({ message_id: m.id, via: 'eplus', task: (cmd.result || {}).task || null, cmd_id: id }));
      delete inboxBusy[m.id]; inboxOpen.delete(m.id);
    } catch (e) { inboxBusy[m.id] = { cls: 'small bad', msg: t('actFailed') + ': ' + (e.message || e), failed: true }; }
    rerender();
  }
  function inboxActions(m, done) {
    const rerender = () => { if ((location.hash || '').slice(1) === 'inbox') route(true); };
    if (done) return h('div', { class: 'meta' }, pill(done.via === 'eplus' ? t('inboxDone') + (done.task ? ' · ' + done.task : '') : t('inboxIgnored'), 'ok'));
    const busy = inboxBusy[m.id];
    if (busy && !busy.failed) return h('div', { class: busy.cls }, busy.msg);
    const ignore = h('button', { class: 'linkbtn small', type: 'button', onclick: async (e) => {
      if (!confirm(t('ignoreAsk'))) return; e.target.disabled = true;
      try { await q(sb.from('inbox_handled').insert({ message_id: m.id, via: 'ignore' })); inboxOpen.delete(m.id); delete inboxBusy[m.id]; }
      catch (er) { inboxBusy[m.id] = { cls: 'small bad', msg: t('actFailed') + ': ' + er.message, failed: true }; }
      rerender(); } }, t('neglect'));
    const err = busy ? h('div', { class: busy.cls }, busy.msg) : null;
    if (!inboxOpen.has(m.id)) {
      return [h('div', { class: 'actions' }, h('button', { class: 'quiet', type: 'button', onclick: () => { inboxOpen.add(m.id); rerender(); } }, t('inboxDecide')), ignore), err];
    }
    const box = h('textarea', { rows: '3', class: 'rnote teammsg', dir: 'auto', maxlength: '1000', placeholder: t('inboxNote'), 'aria-label': t('inboxNote') });
    box.addEventListener('input', () => { view.dataset.dirty = '1'; });
    const go = h('button', { class: 'quiet', type: 'button', onclick: () => {
      const v = box.value.trim(); if (!v) { box.focus(); return; }
      if (!confirm(t('execConfirm'))) return;
      const sum = String(m.summary || '').slice(0, 600), orig = String(m.preview || '').slice(0, 600);
      const text = 'تعليماتي على رسالة ' + (m.conversation || '') + ' (' + fmtTime(m.message_time || m.processed_at) + ')' + (sum ? ' — الملخص: ' + sum : '') +
        (orig ? ' — نص الرسالة: "' + orig + '"' : '') + ': ' + v + ' — نفّذ ورجّعلي النتيجة';
      delete view.dataset.dirty; inboxSend(m, text, rerender);
    } }, t('execBtn'));
    return [box, h('div', { class: 'actions' }, go, ignore), err];
  }
  async function inbox() {
    const [d, s, hd] = await Promise.all([viewData('inbox'), syncInfo(), q(sb.from('inbox_handled').select('message_id,via,task').gte('at', new Date(Date.now() - 4 * 86400000).toISOString())).catch(() => [])]); setDot(s);
    if (d.error) return [h('h1', {}, t('inboxTitle')), h('div', { class: 'card bad' }, d.error)];
    const handled = {}; arr(hd).forEach((r) => { handled[r.message_id] = r; });
    const items = arr(d.messages).map((m) => {
      const urg = (m.urgency || '').toLowerCase(), done = handled[m.id], need = m.needs_approval && !done;
      return h('div', { class: 'card msg' },
        h('div', { class: 'row' }, h('span', { class: 'who', dir: 'auto' }, m.conversation), h('span', { class: 'small muted' }, fmtTime(m.message_time || m.processed_at))),
        m.summary ? h('div', { class: 'sum', dir: 'auto' }, m.summary) : null,
        m.preview_issue ? h('div', { class: 'small muted', dir: 'auto' }, t('previewIssue') + ' ' + m.preview_issue) : null,
        h('div', { class: 'meta' }, m.category ? pill(m.category, 'info') : null, urg ? pill(urg, urg === 'high' ? 'bad' : urg === 'normal' ? 'warn' : '') : null,
          need ? pill(t('needApproval'), 'warn') : null, m.kind === 'group' ? pill(t('group')) : null),
        m.needs_approval ? inboxActions(m, done) : null);
    });
    return [h('h1', {}, t('inboxTitle')), h('div', { class: 'small muted' }, t('hours72')), items.length ? items : h('div', { class: 'card muted' }, t('noMessages')), testNote()];
  }

  // ---------------- AI Manager (S3): the live app's AI chat. The question goes through the worker to the live /api/chat,
  // which runs its own locked-down Claude (no tools) on the laptop with its own limits; history is the live app's own,
  // copied here by the worker. A proposal runs only on his tap, through the live /api/chat/act, as in the live app.
  const PROP_LABEL = { 'eplus.stock_check': 'propStock', 'eplus.notebook_lookup': 'propNotebook', 'eplus.status_read': 'propStatus', 'wa.send': 'propSend', 'eplus.message': 'propEplusMsg' };
  function proposalEl(turn, p, i) {
    const body = [], isMsg = p.type === 'eplus.message';
    if (p.type === 'wa.send') {
      body.push(h('div', { class: 'small muted' }, t('to') + ': ', h('strong', { dir: 'auto' }, p.to)));
      body.push(h('div', { class: 'quote', dir: 'auto' }, p.text));
      body.push(h('div', { class: 'small muted' }, t('needsApprovalNote')));
    } else if (isMsg) {
      body.push(h('div', { class: 'quote', dir: 'auto' }, p.text));
      body.push(h('div', { class: 'small muted' }, t('eplusMsgNote')));
    } else {
      if (arr(p.items).length) body.push(h('ul', { class: 'items' }, arr(p.items).map((x) => h('li', { dir: 'auto' }, x.name + (x.code ? ' (' + x.code + ')' : '')))));
      if (p.note) body.push(h('div', { class: 'small muted', dir: 'auto' }, p.note));
    }
    const out = h('div', { class: 'small' });
    const action = p.status === 'used'
      ? h('span', { class: 'pill ok' }, (isMsg ? t('sentToEplus') : t('createdAs')) + ' ' + (p.task || '') + (p.taskState ? ' · ' + p.taskState : ''))
      : [isMsg ? h('button', { class: 'quiet', type: 'button', onclick: () => { sessionStorage.setItem('eplusDraft', p.text); location.hash = '#eplus'; } }, t('editFirst')) : null,
        h('button', { class: 'primary', type: 'button', onclick: (e) => sendCmd('chat_act', { turn: turn.id, index: i }, out, e.target) },
          p.type === 'wa.send' ? t('prepareApproval') : isMsg ? t('sendToEplusBtn') : t('createTask'))];
    return h('div', { class: 'proposal' }, h('strong', {}, t(PROP_LABEL[p.type] || p.type)), body, h('div', { class: 'actions' }, action), out);
  }
  function turnEl(x) {
    if (x.role === 'owner') return h('div', { class: 'bubble me', dir: 'auto' }, x.text);
    if (x.state === 'pending') return h('div', { class: 'bubble ai muted' }, t('thinking') + ' ' + Math.max(0, Math.round((Date.now() - new Date(x.at).getTime()) / 1000)) + ' s');
    if (x.state === 'failed') return h('div', { class: 'bubble ai fail' }, t('chatFailed') + (x.error ? ': ' + x.error : ''));
    return h('div', { class: 'bubble ai' }, x.text ? h('div', { class: 'txt', dir: 'auto' }, x.text) : null, arr(x.proposals).map((p, i) => proposalEl(x, p, i)));
  }
  async function ai() {
    const [d, s, cmds] = await Promise.all([viewData('ai'), syncInfo(), loadCmds()]); setDot(s);
    const turns = arr(d.turns);
    const chatCmds = arr(cmds).filter((c) => c.verb.startsWith('chat_'));
    const waiting = chatCmds.some((c) => c.state === 'queued' || c.state === 'taken');
    const busy = d.pending || waiting;
    const out = h('div', { class: 'small' });
    const box = h('textarea', { dir: 'auto', rows: '3', maxlength: '2000', placeholder: t('chatPlaceholder'), 'aria-label': t('chatPlaceholder') });
    box.addEventListener('input', () => { view.dataset.dirty = box.value ? '1' : ''; if (!box.value) delete view.dataset.dirty; });
    const askBtn = h('button', { class: 'primary', type: 'button', disabled: busy }, t('ask'));
    const ask = () => { const text = box.value.trim(); if (!text || busy) return; delete view.dataset.dirty; sendCmd('chat_send', { text }, out, askBtn); };
    askBtn.addEventListener('click', ask);
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ask(); } });
    const newBtn = h('button', { class: 'quiet', type: 'button', disabled: busy, onclick: (e) => sendCmd('chat_new', {}, out, e.target) }, t('newChat'));
    const failed = chatCmds.find((c) => c.state === 'failed');
    const thread = h('div', { class: 'chat', 'aria-live': 'polite' }, turns.length ? turns.map(turnEl) : h('div', { class: 'card muted small' }, t('chatEmpty')));
    if (busy && location.hash === '#ai') setTimeout(() => { if (location.hash === '#ai') route(true); }, 3000);
    setTimeout(() => { if (thread.lastElementChild && turns.length) thread.lastElementChild.scrollIntoView({ block: 'nearest' }); }, 0);
    // stock and rate check (the live tab's box at the top): one box, digits only = an Eplus code, else a name
    const item = h('input', { dir: 'auto', placeholder: t('skPlaceholder'), 'aria-label': t('skPlaceholder'), maxlength: '120', enterkeyhint: 'search' });
    item.addEventListener('input', () => { if (item.value) view.dataset.dirty = '1'; else delete view.dataset.dirty; });
    const skOut = h('div', { class: 'small' });
    const skLast = arr(cmds).find((c) => c.verb === 'stock_check');
    const checkBtn = h('button', { class: 'primary', type: 'button', onclick: (e) => { const v = item.value.trim(); if (!v) { item.focus(); return; } delete view.dataset.dirty; sendCmd('stock_check', { item: v }, skOut, e.target); } }, t('skBtn'));
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); checkBtn.click(); } });
    const checks = arr(d.checks);
    const recent = h('div', { class: 'skrecent' }, h('div', { class: 'sub' }, t('skRecent')), checks.length ? checks.map((x) => h('div', { class: 'rline small tappable', role: 'button', tabindex: '0', onclick: () => { openTasks.add(Number(x.id)); location.hash = '#tasks'; } },
      h('div', { class: 'row' }, h('strong', {}, (x.type === 'eplus.stock_check' ? t('stockCheck') : t(PROP_LABEL[x.type] || x.type)) + ' · T-' + x.id), statePill(x.state)),
      x.result_summary ? h('div', { dir: 'auto' }, x.result_summary) : h('div', { class: 'muted' }, FINAL.includes(x.state) ? '' : t('skWaiting')),
      h('div', { class: 'muted' }, fmtTime(x.updated_at)))) : h('div', { class: 'small muted' }, t('skNone')));
    const skLine = skLast ? h('div', { class: 'small ' + (skLast.state === 'failed' ? 'bad' : 'muted'), dir: 'auto' }, skLast.state === 'failed' ? t('actFailed') + ': ' + errText(skLast.error) : skLast.state === 'done' ? t('sent') + ' ' + ((skLast.result || {}).task || '') : t('applying')) : null;
    return [aiSeg('ai'), h('div', { class: 'card stockq' }, h('div', { class: 'sqhead' }, t('skTitle')), h('div', { class: 'sqrow' }, item, checkBtn), h('div', { class: 'small muted' }, t('skNote')), skLine, skOut, recent),
      h('div', { class: 'row' }, h('h1', {}, t('aiTitle')), newBtn), h('p', { class: 'muted small' }, t('aiIntro')), laptopLine(s), thread,
      h('div', { class: 'card composer' }, box, h('div', { class: 'actions' }, askBtn), waiting ? h('div', { class: 'small muted' }, t('applying')) : null,
        failed && failed === chatCmds[0] ? h('div', { class: 'small bad', dir: 'auto' }, t('actFailed') + ': ' + (failed.error || '')) : null, out),
      testNote()];
  }
  // AI Manager | Eplus: two chats in the same tab, as in the live app
  const aiSeg = (on) => h('nav', { class: 'seg', 'aria-label': t('tAi') },
    h('a', { href: '#ai', class: on === 'ai' ? 'on' : null, 'aria-current': on === 'ai' ? 'page' : null }, t('aiTitle')),
    h('a', { href: '#eplus', class: on === 'eplus' ? 'on' : null, 'aria-current': on === 'eplus' ? 'page' : null }, t('tEplusChat')));
  // ---------------- Eplus chat: the live app's thread with the Eplus session (its /api/eplus), through the worker ----------------
  const fmtClock = (iso) => (iso ? new Date(iso).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-GB', tz({ hour: '2-digit', minute: '2-digit' })) : '');
  const tickEl = (state, ringFailed) => {
    const mk = (n, read, key) => h('span', { class: 'ticks' + (read ? ' read' : ''), role: 'img', title: t(key), 'aria-label': t(key) }, n === 2 ? '✓✓' : '✓');
    if (state === 'queued' && !ringFailed) return mk(1, false, 'eSending');
    if (state === 'waiting_for_agent') return mk(2, false, 'eDelivered');
    if (state === 'running') return mk(2, true, 'ePicked');
    if (state === 'completed') return mk(2, true, 'eReplied');
    return null;
  };
  function eStatus(m) {
    if (m.state === 'canceled') return [m.expired ? t('eExpired') : t('eCanceled'), ''];
    if (m.state === 'queued') return m.ringFailed ? [t('eNotDelivered'), 'bad'] : [t('eSending'), 'info'];
    if (m.state === 'waiting_for_agent') return [t('eDelivered'), 'info'];
    if (m.state === 'running') return [t('ePicked'), 'warn'];
    if (m.state === 'requires_manual_review') return [t('eNeedsYou'), 'bad'];
    if (m.state === 'failed') return [t('eFailed'), 'bad'];
    if (m.state === 'completed') return [t('eReplied'), 'ok'];
    return [m.state, ''];
  }
  function eQuestionEl(q) {
    if (q.state !== 'open') return h('div', { class: 'eq done' }, h('div', { class: 'small muted' }, t('eAsks')), h('div', { dir: 'auto' }, q.question),
      h('div', { class: 'small' }, t('eYouAnswered') + ': ', h('strong', { dir: 'auto' }, q.answer || '')));
    const box = h('input', { dir: 'auto', maxlength: '300', placeholder: t('yourAnswer'), 'aria-label': t('yourAnswer') });
    const out = h('div', { class: 'small' });
    const send = (ans, btn) => { if (ans) sendCmd('eplus_answer', { q: q.q, answer: ans }, out, btn); };
    return h('div', { class: 'eq' }, h('div', { class: 'small' }, h('strong', {}, t('eAsks'))), h('div', { class: 'qtext', dir: 'auto' }, q.question),
      arr(q.options).length ? h('div', { class: 'actions' }, arr(q.options).map((o) => h('button', { class: 'primary', type: 'button', onclick: (e) => send(o, e.target) }, o))) : null,
      h('div', { class: 'row' }, box, h('button', { class: 'quiet', type: 'button', onclick: (e) => send(box.value.trim(), e.target) }, t('sendAnswer'))), out);
  }
  function eplusMsgEl(m) {
    const [stTxt, stCls] = eStatus(m);
    const out = h('div', { class: 'small' });
    const canCancel = m.state === 'queued' || m.state === 'waiting_for_agent';
    const els = [h('div', { class: 'bubble me', dir: 'auto' }, m.text),
      h('div', { class: 'emeta' }, h('span', {}, fmtTime(m.at)), tickEl(m.state, m.ringFailed) || pill(stTxt, stCls), m.via === 'ai-draft' ? h('span', {}, t('eViaAi')) : m.via === 'decide-ack' ? h('span', {}, t('eViaAck')) : null,
        canCancel && m.ringFailed ? h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('eplus_ring', { task: m.task }, out, e.target) }, t('eRetry')) : null,
        canCancel ? h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('eplus_cancel', { task: m.task }, out, e.target) }, t('eCancel')) : null),
      out];
    const prog = arr(m.progress), qs = arr(m.questions);
    if (prog.length || qs.length || m.reply || m.state === 'running') {
      const parts = [h('div', { class: 'who' }, t('eplusName'))];
      const lines = m.reply ? prog.filter((p) => p.text !== m.reply) : prog;
      if (lines.length) parts.push(h('ul', { class: 'prog' }, lines.slice(-6).map((p) => h('li', { dir: 'auto' }, h('span', { class: 'muted' }, fmtClock(p.at) + ' '), p.text))));
      qs.forEach((qq) => parts.push(eQuestionEl(qq)));
      if (m.reply) parts.push(h('div', { class: 'txt', dir: 'auto' }, m.reply), h('div', { class: 'small muted' }, fmtClock(m.replyAt)));
      else if (!lines.length && !qs.length) parts.push(h('div', { class: 'small muted' }, t('ePicked') + '…'));
      els.push(h('div', { class: 'bubble ai' + (m.state === 'failed' ? ' fail' : '') }, parts));
    }
    return els;
  }
  async function eplusView() {
    const [d, s, cmds] = await Promise.all([viewData('eplus'), syncInfo(), loadCmds()]); setDot(s);
    const msgs = arr(d.messages), estop = !!d.emergencyStop;
    const eCmds = arr(cmds).filter((c) => c.verb.startsWith('eplus_'));
    const waiting = eCmds.some((c) => c.state === 'queued' || c.state === 'taken');
    const failed = eCmds[0] && eCmds[0].state === 'failed' ? eCmds[0] : null;
    const out = h('div', { class: 'small' });
    const box = h('textarea', { dir: 'auto', rows: '3', maxlength: '2000', placeholder: t('eplusPlaceholder'), 'aria-label': t('eplusPlaceholder') });
    const draft = sessionStorage.getItem('eplusDraft'); if (draft) { box.value = draft; sessionStorage.removeItem('eplusDraft'); view.dataset.dirty = '1'; }     // "Edit first" on an AI draft
    box.addEventListener('input', () => { if (box.value) view.dataset.dirty = '1'; else delete view.dataset.dirty; });
    const sendBtn = h('button', { class: 'primary', type: 'button', disabled: estop }, t('sendEplus'));
    const send = () => { const text = box.value.trim(); if (!text || estop) return; delete view.dataset.dirty; sendCmd('eplus_send', { text }, out, sendBtn); };
    sendBtn.addEventListener('click', send);
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });
    const clearBtn = h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('eplus_clear', {}, out, e.target) }, t('eClear'));
    const thread = h('div', { class: 'chat', 'aria-live': 'polite' }, msgs.length ? msgs.map(eplusMsgEl).flat() : h('div', { class: 'card muted small' }, t('eplusEmpty')));
    setTimeout(() => { if (thread.lastElementChild && msgs.length) thread.lastElementChild.scrollIntoView({ block: 'nearest' }); }, 0);
    if ((d.open || waiting) && location.hash === '#eplus') setTimeout(() => { if (location.hash === '#eplus') route(true); }, 3000);
    return [aiSeg('eplus'), h('div', { class: 'row' }, h('h1', {}, t('eplusTitle')), clearBtn), h('p', { class: 'muted small' }, t('eplusIntro')), laptopLine(s),
      thread, h('div', { class: 'card composer' }, box, estop ? h('div', { class: 'small warnline' }, t('eStopped')) : null, h('div', { class: 'actions' }, sendBtn),
        waiting ? h('div', { class: 'small muted' }, t('applying')) : null, failed ? h('div', { class: 'small bad', dir: 'auto' }, t('actFailed') + ': ' + (failed.error || '')) : null, out),
      testNote()];
  }
  const notYet = (key) => async () => [h('h1', {}, t(key)), h('div', { class: 'card muted' }, t('notInTest'))];
  async function tasks() { return [h('a', { href: '#more', class: 'muted' }, t('back')), h('h1', {}, t('tasks')), ...(await Promise.all([latestTasks(60), loadCmds()]).then(([r, c]) => [taskList(r, c)]))]; }
  async function more() {
    const [s, td, cmds] = await Promise.all([syncInfo(), viewData('today'), loadCmds()]); setDot(s);
    const link = (href, label) => h('a', { href }, h('span', {}, label), h('span', { class: 'muted' }, '›'));
    return [h('h1', {}, t('moreTitle')),
      estopCard(td, cmds),
      h('div', { class: 'card list' }, link('#tasks', t('tasks'))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('laptopSync')), syncPill(s))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('language')), h('button', { class: 'quiet', type: 'button', onclick: toggleLang }, lang === 'ar' ? 'English' : 'عربي'))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('signOut')), h('button', { class: 'quiet', type: 'button', onclick: () => sb.auth.signOut() }, t('signOut')))),
      testNote()];
  }

  // 17/12 (owner): the emergency stop switch, as live's Safety card: live POST /api/emergency {on} through owner_command
  // estop_set; a confirm both ways; the laptop refuses a tap older than 2 minutes. State = live /api/today emergencyStop.
  function estopCard(td, cmds) {
    const out = h('div', { class: 'small' }), last = arr(cmds).find((c) => c.verb === 'estop_set');
    let on = !!(td && td.emergencyStop);
    if (last && last.state === 'done' && last.result && typeof last.result.emergencyStop === 'boolean' && Date.now() - new Date(last.created_at).getTime() < 60000) on = last.result.emergencyStop;
    const pending = last && (last.state === 'queued' || last.state === 'taken');
    const btn = h('button', { class: on ? 'primary' : 'danger', type: 'button', disabled: pending ? '' : null,
      onclick: (e) => { if (!confirm(t(on ? 'estopAskOff' : 'estopAskOn'))) return; sendCmd('estop_set', { on: !on }, out, e.target); } }, on ? t('estopOff') : t('estopOn'));
    const lastLine = last && last.state === 'failed' ? h('div', { class: 'small bad', dir: 'auto' }, t('actFailed') + ': ' + errText(last.error)) : pending ? h('div', { class: 'small muted' }, t('applying')) : null;
    return h('div', { class: 'card' + (on ? ' alert' : '') }, h('div', { class: 'row' }, h('strong', {}, t('emergency')), pill(on ? t('on') : t('off'), on ? 'bad' : 'ok')),
      h('p', { class: 'small muted', dir: 'auto' }, t('estopText')), h('div', { class: 'actions' }, btn), lastLine, out);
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

  const routes = { today, decide, orders, inbox, ai, eplus: eplusView, more, tasks, report };
  let busy = false, again = false;
  async function route(soft) {
    if (busy) { again = true; return; }
    if (soft && ((view.contains(document.activeElement) && document.activeElement.matches('input, textarea')) || view.dataset.dirty)) { setTimeout(() => route(true), 4000); return; }
    if (!soft) delete view.dataset.dirty;
    busy = true;
    const name = (location.hash || '#today').slice(1);
    const fn = routes[name] || today;
    document.querySelectorAll('.tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === name || (name === 'tasks' && a.dataset.tab === 'more') || (name === 'eplus' && a.dataset.tab === 'ai')));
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
      .on('postgres_changes', { event: '*', schema: 'public', table: 'view_snapshot' }, () => { const n = (location.hash || '#today').slice(1); if (n === 'orders' || n === 'inbox' || n === 'ai' || n === 'eplus' || n === 'today' || n === 'report' || n === 'more') route(true); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'owner_command' }, () => { const n = (location.hash || '#today').slice(1); if (n === 'orders' || n === 'ai' || n === 'eplus' || n === 'today' || n === 'tasks' || n === 'more') route(true); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'card_action' }, () => { const n = (location.hash || '#today').slice(1); if (n === 'decide') route(true); })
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
  // 17/12: a clear banner when the laptop link is stale (bridge silent > 2 min) or the live app behind it stopped answering
  async function checkStale() {
    if (!chan) return;
    const [s, td] = await Promise.all([syncInfo(), q(sb.from('view_snapshot').select('data').eq('name', 'today').maybeSingle()).catch(() => null)]);
    setDot(s);
    const b = $('#offline'), now = Date.now(), age = (iso) => (iso ? (now - new Date(iso).getTime()) / 1000 : 1e9);
    const clock = (iso) => (iso ? fmtTime(iso) : '—');
    let msg = '';
    if (age(s && s.at) > 120) msg = t('staleBridge').replace('{t}', clock(s && s.at)).replace('{m}', s && s.at ? Math.round(age(s.at) / 60) : '?');
    else if (td && td.data && age(td.data.at) > 180) { msg = t('staleLive').replace('{t}', clock(td.data.at)); setDot({ at: td.data.at }); }
    b.textContent = msg; b.classList.toggle('hidden', !msg); b.classList.toggle('bad', !!msg);
  }
  setInterval(() => { checkStale().catch(() => {}); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkStale().catch(() => {}); });
  setTimeout(() => { checkStale().catch(() => {}); }, 1500);
})();
