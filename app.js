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
      tt_skill_prep: 'Order prep', tt_stock_check: 'Stock and rate check', tt_notebook_lookup: 'Shortage notebook', tt_status_read: 'Ordering status', tt_request_check: 'Request check',
      tt_chat_read: 'WhatsApp read in Chrome', tt_question: 'Eplus question', tt_owner_review: 'Review', tt_wa_send: 'WhatsApp message', doneTag: 'done',
      sending: 'Sending to the laptop…', applying: 'The laptop is doing it…', actFailed: 'Not done', laptopOn: 'Laptop connected', laptopOff: 'Laptop not connected: answers wait until it is back',
      workerOff: 'Laptop connected, answers not linked yet', handoff: 'Assistant: review and do it', moneyNote: 'Money card', confirmSendRun: 'This run sends WhatsApp messages. Start it?', chatEmpty: 'No messages yet. Ask about tasks, orders or suppliers.', aiTaskState: 'Task', eplusEmpty: 'No messages yet. Write to the Eplus session as if you were at the laptop.', itItems: 'Items', itStock: 'Stock', itRate: 'Rate', itInNb: 'in the notebook', itNotInNb: 'not in the notebook', itOrdered: 'Ordered tonight', itAsk: 'Ask the Eplus session', itNever: 'Never order again', itRecheck: 'Check again', itNeverMsg: 'Add {name} to the never-order list. My decision.', teamMsg: 'My message to the team (optional): sent exactly as written', itAskSup: 'Ask a supplier', supPick: 'Supplier', sendQ: 'Send the question', askSupConfirm: 'Send this question to {sup} on WhatsApp (through the Eplus session)?', errNoQty: 'Type a quantity above 0, or write a note and tap Do it', noteSent: 'Sent to Eplus', dupSent: 'Already sent: not sent again', execBtn: 'Do it', execConfirm: 'Send these instructions?', off: 'off', estopAskOn: 'Turn emergency stop ON? Nothing new starts on the laptop until you turn it off.', estopAskOff: 'Turn emergency stop off? Work starts again as usual.', errLiveDown: 'the main app on the laptop was not running then. Tap again.', doEplusNote: 'Instructions for Eplus about this item (optional), e.g. do not order the rest', ignoreAsk: 'Ignore this card?', inboxDecide: 'Instruct Eplus', inboxNote: 'Instructions for Eplus about this message, e.g. check these two items', inboxDone: 'Handled by Eplus', inboxIgnored: 'Ignored', ovTitle: 'Office invoices', ovShow: 'Show', ovRefresh: 'Refresh', ovCash: 'Cash due', ovBank: 'Bank transfer due', ovWaiting: 'Transferred, waiting to be confirmed', ovUnder: 'Under sale', ovSuggest: 'of which suggested to pay', ovSuggestList: 'Suggested to pay (sold, Eplus balance)', ovReview: 'For review (held, not counted above)', ovByOffice: 'Under sale by office', ovOldest: 'Oldest due lines', ovMissing: 'Missing codes', ovNoPhoto: 'Invoices without photos', ovAt: 'Read at', ovRO: 'Display only, nothing is changed from here', ovErr: 'Could not read the invoices', ovNone: 'None', ovTransferred: 'transferred', ovPayOpen: 'Pay', ovPayClose: 'Close payment', ovPayTitle: 'Due lines', ovPortal: 'Open the invoices portal', ovClear: 'Clear', ovDrawer: 'Drawer', ovRef: 'Transfer number', ovPayBtn: 'Pay', ovNeedDrawer: 'Choose the drawer first', ovNeedRef: 'Type the transfer number first', ovPayAsk: 'Pay {n} lines, total {x}', ovTrBtn: 'Transferred', ovTrAsk: 'Mark as transferred: {x}?', ovPayDone: 'Done', staleBridge: 'No link to the laptop since {t} ({m} min). What you see is old, and taps wait until the laptop is back.', staleLive: 'The main app on the laptop is not answering since {t}. What you see is old, and taps will not run until it starts again.', pcWarnExtra: 'It also stops every Claude session and the bridge that connects this page to the laptop, until someone turns the laptop on again. Until then this page shows old data and its buttons do nothing.', errOrdered: 'Already ordered tonight: {x}', ovBal: 'Match balances', ovBalAsk: 'Read the Eplus balances of the open items now? (read-only, takes a while)', ovBalWaiting: 'Waiting for Eplus', ovBalRunning: 'Eplus is reading', ovBalDone: 'Done', ovBalClosed: 'Eplus closed', ovBalFailed: 'Failed',
      lkAsk: 'Lock the laptop now?', staleNoSend: 'No link to the laptop right now: this would only run when it is back. Try again when the banner is gone.',
      netUnknown: 'No answer from the server: it may or may not have arrived. Check before trying again.',
      sentUnknown: 'Sent, result unknown: check the Eplus chat before sending it again.', sentNotMarked: 'Sent to Eplus, but it could not be marked here. Do not send it again.',
      tooOld: 'It waited too long for the laptop and was not run: tap again.', pageOld: 'This page is out of date: reload it, check the message, then approve again.',
      apprChanged: 'The message changed after you saw it: check it again, then approve.', ovStale: 'The list was old and has been refreshed: check it, then tap again.',
      ovUnknown: 'Outcome unknown (no answer). The list has been refreshed: check it before trying again.', phoneOff: 'No connection from this phone: what you see may be old.' },
    ar: { testNote: 'نسخة تجربة. الردود هنا بتتنفذ على اللابتوب بالتطبيق الحالي.', laptopSync: 'مزامنة اللابتوب', notYetSync: 'لسه', syncOld: 'متأخرة',
      notInTest: 'لسه مش موجودة في نسخة التجربة.', signIn: 'دخول', email: 'الإيميل', password: 'كلمة السر', signOut: 'خروج', latestTasks: 'آخر المهام',
      moneyOnly: 'فلوس: للعرض بس', options: 'الاختيارات', taskOpen: 'مفتوحة', invLines: 'سطر',
      tt_skill_prep: 'تحضير الطلبية', tt_stock_check: 'فحص رصيد ومعدل', tt_notebook_lookup: 'كشكول النواقص', tt_status_read: 'حالة الطلبيات', tt_request_check: 'فحص طلب',
      tt_chat_read: 'قراءة واتساب في كروم', tt_question: 'سؤال من Eplus', tt_owner_review: 'مراجعة', tt_wa_send: 'رسالة واتساب', doneTag: 'خلص',
      sending: 'بيتبعت للابتوب…', applying: 'اللابتوب بينفذ…', actFailed: 'ما اتنفذش', laptopOn: 'اللابتوب متصل', laptopOff: 'اللابتوب مش متصل: الردود هتستنى لحد ما يرجع',
      workerOff: 'اللابتوب متصل، بس الردود لسه مش مربوطة', handoff: 'المساعد يراجعها وينفذ', moneyNote: 'كارت فلوس', confirmSendRun: 'التشغيل ده بيبعت رسايل واتساب. أبدأ؟', chatEmpty: 'لسه مفيش رسائل. اسأل عن المهام أو الطلبيات أو الموردين.', aiTaskState: 'المهمة', eplusEmpty: 'لسه مفيش رسائل. اكتب لجلسة EPlus كأنك على اللابتوب.', itItems: 'الأصناف', itStock: 'الرصيد', itRate: 'المعدل', itInNb: 'في الكشكول', itNotInNb: 'مش في الكشكول', itOrdered: 'اتطلب الليلة', itAsk: 'اسأل جلسة EPlus', itNever: 'متطلبش تاني', itRecheck: 'افحص تاني', itNeverMsg: 'ضيف {name} لقايمة متطلبش تاني — قراري', teamMsg: 'رسالتي للفريق (اختياري): تتبعت زي ما هي', itAskSup: 'اسأل المورد', supPick: 'المورد', sendQ: 'ابعت السؤال', askSupConfirm: 'تبعت السؤال ده لـ {sup} على واتساب (من خلال جلسة EPlus)؟', errNoQty: 'اكتب كمية أكبر من صفر، أو اكتب ملاحظة واضغط نفّذ', noteSent: 'اتبعتت لـ Eplus', dupSent: 'اتبعتت قبل كده: مش هتتبعت تاني', execBtn: 'نفّذ', execConfirm: 'تبعت التعليمات دي؟', off: 'مقفول', estopAskOn: 'تشغّل إيقاف الطوارئ؟ مفيش حاجة جديدة هتبدأ على اللابتوب لحد ما تقفله.', estopAskOff: 'تقفل إيقاف الطوارئ؟ الشغل هيرجع يبدأ عادي.', errLiveDown: 'التطبيق الأساسي على اللابتوب كان واقف ساعتها. اضغط تاني.', doEplusNote: 'تعليمات لـ Eplus على الصنف ده (اختياري)، مثلاً: منطلبش تكملة', ignoreAsk: 'تتجاهل الكارت ده؟', inboxDecide: 'تعليمات لـ Eplus', inboxNote: 'تعليماتك لـ Eplus على الرسالة دي، مثلاً: شوف الصنفين دول', inboxDone: 'اتعمل عن طريق Eplus', inboxIgnored: 'اتجاهل', ovTitle: 'فواتير المكاتب', ovShow: 'اعرض', ovRefresh: 'تحديث', ovCash: 'مستحق كاش', ovBank: 'مستحق تحويل', ovWaiting: 'اتحولت ومستنية تأكيد السداد', ovUnder: 'تحت البيع', ovSuggest: 'منها مقترح للسداد', ovSuggestList: 'مقترح للسداد (اتباع حسب رصيد Eplus)', ovReview: 'للمراجعة (متوقفة، مش محسوبة في المقترح)', ovByOffice: 'تحت البيع حسب المكتب', ovOldest: 'أقدم سطور مستحقة', ovMissing: 'أكواد ناقصة', ovNoPhoto: 'فواتير من غير صور', ovAt: 'اتقرت', ovRO: 'للعرض بس، مفيش أي تعديل من هنا', ovErr: 'ماقدرتش أقرا الفواتير', ovNone: 'مفيش', ovTransferred: 'اتحولت', ovPayOpen: 'سداد', ovPayClose: 'اقفل السداد', ovPayTitle: 'السطور المستحقة', ovPortal: 'افتح بوابة الفواتير', ovClear: 'شيل الاختيار', ovDrawer: 'الدرج', ovRef: 'رقم التحويل', ovPayBtn: 'سدّد', ovNeedDrawer: 'اختار الدرج الأول', ovNeedRef: 'اكتب رقم التحويل الأول', ovPayAsk: 'سداد {n} فواتير بإجمالي {x}', ovTrBtn: 'تم التحويل', ovTrAsk: 'تسجل تم التحويل: {x}؟', ovPayDone: 'اتسجل', staleBridge: 'مفيش اتصال باللابتوب من {t} ({m} دقيقة). اللي قدامك قديم، وأي أمر هيستنى لحد ما اللابتوب يرجع.', staleLive: 'التطبيق الأساسي على اللابتوب مش بيرد من {t}. اللي قدامك قديم، والأوامر مش هتتنفذ لحد ما يشتغل تاني.', pcWarnExtra: 'وكمان كل جلسات Claude والجسر اللي بيوصل الصفحة دي باللابتوب هيقفوا لحد ما حد يفتح اللابتوب تاني. لحد ساعتها الصفحة دي هتعرض بيانات قديمة وزرايرها مش هتعمل حاجة.', errOrdered: 'اتطلب خلاص الليلة: {x}', ovBal: 'مطابقة الأرصدة', ovBalAsk: 'أقرا أرصدة Eplus للأصناف المفتوحة دلوقتي؟ (قراءة بس، وهتاخد شوية)', ovBalWaiting: 'مستني Eplus', ovBalRunning: 'Eplus بيقرا', ovBalDone: 'خلصت', ovBalClosed: 'Eplus مقفول', ovBalFailed: 'حصل خطأ',
      lkAsk: 'تقفل اللابتوب دلوقتي؟', staleNoSend: 'مفيش اتصال باللابتوب دلوقتي: الأمر ده هيتنفذ بس لما يرجع. جرّب تاني لما الشريط يختفي.',
      netUnknown: 'مفيش رد من السيرفر: ممكن تكون وصلت وممكن لأ. اتأكد قبل ما تجرب تاني.',
      sentUnknown: 'اتبعتت، والنتيجة مش معروفة: بص على شات Eplus قبل ما تبعتها تاني.', sentNotMarked: 'اتبعتت لـ Eplus، بس ما اتعلّمتش هنا. ما تبعتهاش تاني.',
      tooOld: 'استنت كتير على اللابتوب وما اتنفذتش: اضغط تاني.', pageOld: 'الصفحة قديمة: حدّثها وراجع الرسالة ووافق تاني.',
      apprChanged: 'الرسالة اتغيرت بعد ما شفتها: راجعها ووافق تاني.', ovStale: 'القايمة كانت قديمة واتحدّثت: راجعها واضغط تاني.',
      ovUnknown: 'النتيجة مش معروفة (مفيش رد). القايمة اتحدّثت: راجعها قبل ما تجرب تاني.', phoneOff: 'مفيش اتصال من الموبايل ده: اللي قدامك ممكن يكون قديم.' },
  };
  // v26 (19/12): the owner's balance screen (#mizan). Names come from the DB at run time, never from this file.
  Object.assign(X.en, { supplyDays: 'Items whose stock lasts less than how many days?', coverDays: 'How many days of sales should the order cover?', coverHelp: '15 = the order tops the stock up to about 15 days of sales', coverRun: 'covers {d} days of sales' });
  Object.assign(X.ar, { supplyDays: 'الأصناف اللي رصيدها يكفي أقل من كام يوم؟', coverDays: 'الطلبية تكفي كام يوم بيع؟', coverHelp: '15 = الكمية تكمّل الرصيد لحوالي 15 يوم بيع', coverRun: 'تكفي {d} يوم بيع' });
  Object.assign(X.en, { mzTitle: 'Balance', mzLink: 'Balance', mzUpd: 'Last update', mzSheets: 'Monthly sheets', mzClaims: 'Company claims', mzPurch: 'Eplus purchases',
    mzOffices: 'Offices', mzNever: 'not yet', mzGeneral: 'Overall', mzYtd: 'Year to date', mzThisMonth: 'This month (still open)', mzSales: 'Sales', mzGross: 'Profit',
    mzCashDisc: 'Payment discount', mzNet: 'Net', mzFormula: 'Profit = sales × {m}% (Eplus average) + payment discounts from companies (EST) − salaries − pharmacy expenses',
    mzMonth: 'Month', mzBank: 'Bank at month end', mzTotal: 'Total', mzOpen: 'open', mzSpecific: 'Per supplier', mzLastClaim: 'Last claim', mzClaimVal: 'Amount',
    mzPaid: 'Paid', mzOpenSince: 'Open since', mzEplusSince: 'Eplus purchases since then', mzInvTo: 'invoices, up to', mzPayable: 'Expected to pay', mzDue: 'Due',
    mzOffDebt: 'Offices: sold, not paid yet', mzOffCash: 'Cash', mzOffBank: 'Bank transfer', mzOffWait: 'Transferred, waiting', mzLines: 'lines',
    mzUnder: 'Goods on consignment, not sold yet', mzUnderNote: 'Not a debt: it becomes one when it is sold. Not counted in the debts.',
    mzCompExp: 'Companies, expected', mzAllDebt: 'All debts', mzNotes: 'Open questions', mzEvery: 'every 15 min', mzOffErr: 'Last office update failed',
    mzNoOff: 'No office figures yet', mzComp: 'Company account', mzUpdAt: 'Updated' });
  Object.assign(X.ar, { mzTitle: 'الميزان', mzLink: 'الميزان', mzUpd: 'آخر تحديث', mzSheets: 'الشيتات الشهرية', mzClaims: 'المطالبات', mzPurch: 'مشتريات Eplus',
    mzOffices: 'المكاتب', mzNever: 'لسه', mzGeneral: 'الميزان العام', mzYtd: 'من أول السنة لحد النهارده', mzThisMonth: 'الشهر ده (لسه مفتوح)', mzSales: 'المبيعات', mzGross: 'الربح',
    mzCashDisc: 'خصم السداد', mzNet: 'الصافي', mzFormula: 'الربح = المبيعات × {m}% (متوسط Eplus) + خصم السداد من الشركات (EST) − المرتبات − مصاريف الصيدلية',
    mzMonth: 'الشهر', mzBank: 'البنك آخر الشهر', mzTotal: 'الإجمالي', mzOpen: 'لسه', mzSpecific: 'الميزان المخصص', mzLastClaim: 'آخر مطالبة', mzClaimVal: 'قيمتها',
    mzPaid: 'اتدفع', mzOpenSince: 'مفتوح من', mzEplusSince: 'مشتريات Eplus من ساعتها', mzInvTo: 'فاتورة، لحد', mzPayable: 'المتوقع دفعه', mzDue: 'ميعاده',
    mzOffDebt: 'ديون المكاتب (اتباعت ومتدفعتش)', mzOffCash: 'كاش', mzOffBank: 'تحويل بنكي', mzOffWait: 'اتحولت ومستنية', mzLines: 'سطر',
    mzUnder: 'بضاعة تحت التصريف لسه ما اتباعتش', mzUnderNote: 'مش دين: بتبقى دين لما تتباع. مش محسوبة في الديون.',
    mzCompExp: 'المتوقع للشركات', mzAllDebt: 'الديون كلها', mzNotes: 'أسئلة مفتوحة', mzEvery: 'كل ربع ساعة', mzOffErr: 'آخر تحديث للمكاتب فشل',
    mzNoOff: 'لسه مفيش أرقام للمكاتب', mzComp: 'حساب الشركة', mzUpdAt: 'اتحدث' });
  // v28: credit-cycle labels for the balance screen
  Object.assign(X.en, { mzPaidClaim: 'Last claim, paid', mzPaidDone: 'Paid', mzPaidDiff: 'vs to pay', mzPays: 'Company payments (sheet)', mzNext: 'Next claim', mzRun: 'Current cycle', mzWithdrawn: 'Purchases (Eplus net)', mzInv: 'invoices', mzExpected: 'Expected to pay',
    mzRealClaim: 'Actual claim', mzToPay: 'To pay per claim', mzDiff: 'vs expected', mzSoFar: 'So far, after discount', mzProj: 'Expected at cycle end',
    mzByLast: 'like the last cycle', mzByPace: 'at the buying pace so far', mzDay: 'day {d} of {n}', mzNoOpen: 'No open claim. Last payment', mzCoDebt: 'Owed now', mzDiscRule: 'Discount' });
  Object.assign(X.ar, { mzPaidClaim: 'المطالبة اللي اتسددت', mzPaidDone: 'اتسددت', mzPaidDiff: 'الفرق عن المطلوب', mzPays: 'سداد الشركات (الشيت)', mzNext: 'المطالبة الجاية', mzRun: 'الدورة الحالية', mzWithdrawn: 'المسحوبات (صافي Eplus)', mzInv: 'فاتورة', mzExpected: 'المتوقع سداده',
    mzRealClaim: 'المطالبة الفعلية', mzToPay: 'المطلوب سداده بالمطالبة', mzDiff: 'الفرق عن المتوقع', mzSoFar: 'لحد دلوقتي بعد الخصم', mzProj: 'المتوقع آخر الدورة',
    mzByLast: 'زي الدورة اللي فاتت', mzByPace: 'بمعدل الشراء لحد دلوقتي', mzDay: 'يوم {d} من {n}', mzNoOpen: 'مفيش مطالبة مفتوحة. آخر سداد', mzCoDebt: 'المديونية دلوقتي', mzDiscRule: 'الخصم' });
  Object.assign(X.en, { mzShift: 'If moved to Ibnsina', mzShiftHow: 'Purchases of the last {d} days, cash discount only (not item prices)', mzShiftGain: 'gain',
    mzShiftMax: 'Max gain a month', mzShiftHalf: 'If half is moved', mzShiftYear: 'Max a year', mzShiftImp: 'Imported items stay at Pharma: moving them would lose about {n}.' });
  Object.assign(X.ar, { mzShift: 'لو حوّلت لابن سينا', mzShiftHow: 'على مسحوبات آخر {d} يوم، فرق خصم السداد بس (مش سعر الصنف)', mzShiftGain: 'مكسب',
    mzShiftMax: 'أقصى مكسب في الشهر', mzShiftHalf: 'لو اتحوّل النص', mzShiftYear: 'أقصى مكسب في السنة', mzShiftImp: 'المستورد يفضل عند فارما: تحويله يخسّر حوالي {n}.' });
  Object.assign(X.en, { mzPc: 'Bought dearer than elsewhere', mzPcHow: 'Eplus invoice lines {a} to {b}: {n} items bought from 2+ suppliers', mzPcLoss: 'Lost in the period', mzPcMonth: 'About a month',
    mzPcTrade: 'Item price only (no cash discount)', mzPcBy: 'Lost by supplier we bought from', mzPcItems: 'items', mzPcTop: 'Biggest items', mzPcUnits: 'units' });
  Object.assign(X.ar, { mzPc: 'اتشرى أغلى من مكان تاني', mzPcHow: 'سطور فواتير Eplus من {a} لـ {b}: {n} صنف اتشرى من أكتر من مورد', mzPcLoss: 'الضايع في الفترة', mzPcMonth: 'حوالي في الشهر',
    mzPcTrade: 'على سعر الصنف بس (من غير خصم السداد)', mzPcBy: 'الضايع حسب المورد اللي اشترينا منه', mzPcItems: 'صنف', mzPcTop: 'أكبر الأصناف', mzPcUnits: 'وحدة' });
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
  // v25: his ticks, quantities and notes on a Decide card are kept here by card id, so a live redraw puts them back
  // instead of the defaults (on a phone a tapped checkbox keeps no focus, so the redraw cannot simply wait for it).
  // They stay until the card itself is gone, so a failed action reopens the card with his choices, not the defaults.
  const cardEdits = {}; let lastEditAt = 0;
  function bindEdit(cid, key, el) {
    const st = cardEdits[cid] || (cardEdits[cid] = {}), isCb = el.type === 'checkbox';
    if (key in st) { if (isCb) el.checked = !!st[key]; else el.value = st[key]; }
    const save = () => { st[key] = isCb ? el.checked : el.value; lastEditAt = Date.now(); };
    el.addEventListener('input', save); el.addEventListener('change', save);
    return el;
  }
  // v25: the banner at the top is showing (no link to the laptop, or this phone is offline): taps that send WhatsApp
  // messages are held back, because a queued tap would run whenever the laptop returns
  let linkDown = false;
  const blocked = (out) => { if (!linkDown) return false; if (out) { out.className = 'small bad'; out.textContent = t('staleNoSend'); } return true; };
  // v25: a request that died on the way (no network) may or may not have arrived: say so instead of "not done"
  const isNetErr = (e) => /failed to fetch|networkerror|load failed|network request failed|fetch failed|the internet connection|timed? ?out/i.test(String((e && e.message) || e || ''));
  let writes = 0;     // his requests in flight (the page does not reload itself for an update while one is running)
  const statePill = (s) => pill(s === 'completed' ? t('doneTag') : s === 'running' ? t('running') : s, s === 'completed' ? 'ok' : s === 'failed' || s === 'requires_manual_review' ? 'bad' : s === 'canceled' ? '' : 'warn');
  const LOCAL_TZ = 'Africa/Cairo';
  const TZ_OK = (() => { try { new Intl.DateTimeFormat('en-GB', { timeZone: LOCAL_TZ }); return true; } catch (e) { return false; } })();
  const tz = (o) => (TZ_OK ? Object.assign({ timeZone: LOCAL_TZ }, o) : o);
  const fmtTime = (iso) => { if (!iso) return ''; const d = new Date(iso); return d.toLocaleString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', tz({ day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })); };
  const SKILL_LABEL = { 'Order prep': 'tt_skill_prep', Order: 'startOrder', Review: 'review', Close: 'closeDay', 'Clean notebook': 'cleanNotebook', 'Manual order': 'manualOrderLabel', Message: 'eplusMsgLabel', Invoices: 'invoicesBtn', 'Queue for payment': 'invTickLabel' };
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
  function setBadge(n) { if ('setAppBadge' in navigator && pushFlag()) (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {}); const b = $('#apprBadge'); if (n) { b.textContent = n; b.classList.remove('hidden'); } else b.classList.add('hidden'); }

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
    const H = r.health || { ok: true, problems: [] }, P = arr(H.problems), ord = r.order, rep = r.report, pushOn = pushFlag();
    const orderStatus = ord ? runStatus(ord) : (r.ordering && r.ordering.paused ? pill(t('orderingPaused'), 'warn') : pill(t('notYet'), ''));
    const has = r && r.at;
    return [
      h('div', { class: 'row' }, h('h1', {}, t('tToday')), h('span', { class: 'small muted' }, new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', tz({ weekday: 'long', day: '2-digit', month: '2-digit' })))),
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
        widget((pushOn ? 'good' : 'warn') + ' i-bell', '#notify', t('notifications'), pill(pushOn ? t('on') : t('off'), pushOn ? 'ok' : 'warn'),
          sum(pushOn ? t('ntReady') : t('ntTap'))),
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
    const clock = (iso) => new Date(iso).toLocaleTimeString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', tz({ hour: '2-digit', minute: '2-digit', second: '2-digit' }));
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
          : h('div', { class: 'actions' }, locked ? null : b(t('lkBtn'), 'quiet', (el) => { if (confirm(t('lkAsk'))) sendCmd('pc_lock', {}, out, el); }), b(t('pcBtn'), 'danger', arm))), out);
    };
    // v25: while the "are you sure" is showing, the page does not redraw (a redraw would put Lock / Shut down back under
    // his thumb where Keep / Yes were); it goes back by itself after a minute
    let armT = null;
    const disarm = () => { clearTimeout(armT); armT = null; delete view.dataset.dirty; };
    const arm = () => {     // confirmation 1: the card itself (as live)
      box.classList.add('alert'); view.dataset.dirty = '1';
      clearTimeout(armT); armT = setTimeout(() => { if (box.isConnected) { disarm(); draw(); } }, 60000);
      box.replaceChildren(head(null), h('p', { class: 'small', dir: 'auto' }, t('pcWarn')), h('p', { class: 'small bad', dir: 'auto' }, t('pcWarnExtra')),
        h('div', { class: 'actions' }, b(t('pcKeep'), 'quiet', () => { disarm(); draw(); }), b(t('pcYes'), 'danger', (el) => { if (!confirm(t('pcSure'))) return; disarm(); sendCmd('pc_shutdown', { force: false }, out, el); })), out);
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
    if (/^too old/i.test(String(err || ''))) return t('tooOld');     // v25: the laptop does not run a tap that waited too long
    if (/^page out of date/i.test(String(err || ''))) return t('pageOld');
    if (/changed since you saw it/i.test(String(err || ''))) return t('apprChanged');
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
  // v25 (review 18/12, A3): his note is the only instruction. What it is about (the task, the message id, the item's
  // facts) goes apart in "about", which the laptop side shows to Eplus as data, never as his words: a team or supplier
  // message can no longer ride inside his instruction. The laptop reads the message itself by its id.
  function aboutOf(kind, taskRef, msgId, it) {
    const a = { kind };
    if (/^T-\d{1,9}$/.test(String(taskRef || ''))) a.task = String(taskRef);
    if (msgId !== null && msgId !== undefined && String(msgId)) a.messageId = String(msgId).slice(0, 200);
    if (it) {
      const item = {}, num = (n) => (n === null || n === undefined || n === '' || !isFinite(Number(n)) ? null : Number(n));
      const nm = String(it.name || it.asked || '').trim().slice(0, 120); if (nm) item.name = nm;
      if (it.code) item.code = String(it.code).slice(0, 20);
      if (num(it.stock) !== null) item.stock = num(it.stock);
      if (num(it.rate) !== null) item.rate = num(it.rate);
      if (typeof it.orderedTonight === 'string' && it.orderedTonight) item.orderedTonight = it.orderedTonight.slice(0, 200);
      if (Object.keys(item).length) a.item = item;
    }
    return a;
  }
  function execBtn(box, it, taskRef, out, msgId, after) {
    return h('button', { class: 'quiet', type: 'button', onclick: (e) => {
      const v = box.value.trim(); if (!v) { box.focus(); return; }
      if (!confirm(t('execConfirm'))) return;
      const about = aboutOf(after ? (after.kind || 'dontorder') : 'task', taskRef, msgId, it);
      delete view.dataset.dirty;
      // once it is on its way the box is emptied (a note kept across redraws would look unsent); a failed send keeps his words
      if (after) after(v, about, e.target); else sendCmd('eplus_send', { text: v, about }, out, e.target).then((ok) => { if (ok) { box.value = ''; box.dispatchEvent(new Event('input')); delete view.dataset.dirty; } });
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
  // owner 02/01/2027 22:40: OFF by default; the team hears about a decision only when he ticks it on that card
  const ackBox = (withText = true, bind) => {
    const cb = h('input', { type: 'checkbox', checked: false });
    const tx = h('textarea', { class: 'teammsg' + (withText ? '' : ' hidden'), dir: 'auto', rows: '2', maxlength: '500', placeholder: t('teamMsg'), 'aria-label': t('teamMsg') });
    // v25: on a Decide card (bind given) the tick and the text are kept across redraws; elsewhere typing holds the redraw as before
    if (bind) { bind('ack', cb); bind('ackText', tx); } else tx.addEventListener('input', () => { view.dataset.dirty = '1'; });
    const showTx = () => tx.classList.toggle('hidden', !withText || !cb.checked);
    cb.addEventListener('change', showTx); showTx();
    return { el: h('div', { class: 'ackwrap' }, h('label', { class: 'check small ack' }, cb, t('ackTeam')), tx), on: () => cb.checked,
      pl: () => { const o = { ack: cb.checked }; const v = tx.value.trim(); if (withText && cb.checked && v) o.teamText = v; return o; } };
  };
  const allListed = (names, on) => { const same = arr(on).filter((m) => m.match === 'same').map((m) => m.item); return names.length > 0 && names.every((n) => same.includes(n)); };
  const nl = (s) => String(s || '').replace(/\\n/g, '\n');
  async function act(c, verb, payload, btn, out) {
    const box = btn && btn.closest('.card'); if (box) box.querySelectorAll('button, input').forEach((e) => { e.disabled = true; });
    out.className = 'small muted'; out.textContent = t('sending'); writes++;
    try { await q(sb.rpc('submit_card_action', { p_card: c.id, p_verb: verb, p_payload: payload || {} })); out.textContent = t('applying'); }
    catch (e) { out.className = 'small bad'; out.textContent = isNetErr(e) ? t('netUnknown') : t('actFailed') + ': ' + e.message; if (box) box.querySelectorAll('button, input').forEach((x) => { x.disabled = false; }); }
    finally { writes--; }
  }
  function controls(c) {
    const x = c.context || {}, k = c.kind, out = h('div', { class: 'small' });
    const last = recentActs[c.id], bind = (key, el) => bindEdit(c.id, key, el);
    if (c.state === 'answered') return h('div', { class: 'small muted' }, t('applying'));
    if (last && last.state === 'failed') { const cres = arr((x.check || {}).result), pk = arr(last.payload && last.payload.picks).map((p) => cres[Number(p.i)]).filter(Boolean), et = errText(last.error, pk.length ? pk : cres), how = et === t('errNoQty'); out.className = 'small ' + (how ? 'muted' : 'bad'); out.textContent = how ? et : t('actFailed') + ': ' + et; }
    const b = (label, cls, fn) => h('button', { class: cls, type: 'button', onclick: (e) => fn(e.target) }, label);
    const dismissBtn = (label, ack) => b(t(label), 'quiet', (el) => act(c, 'dismiss', ack ? ack.pl() : { ack: false }, el, out));
    if (k === 'question') {
      const tb = bind('ans', h('input', { dir: 'auto', maxlength: '300', placeholder: t('yourAnswer'), 'aria-label': t('yourAnswer') }));
      const send = (ans, el) => { if (ans) act(c, 'answer', { answer: ans }, el, out); };
      return [arr(x.options).length ? h('div', { class: 'actions' }, arr(x.options).map((o) => b(o, 'primary', (el) => send(o, el)))) : null,
        h('div', { class: 'row' }, tb, b(t('sendAnswer'), 'quiet', (el) => send(tb.value.trim(), el))), out];
    }
    if (k === 'approval') {
      const a = x.approval || {};
      // v25: the approval goes with the hash of the text he is looking at; the laptop refuses if the request changed since.
      // Held back while the laptop link is down (it sends a WhatsApp message whenever it runs).
      const ap = b(t('approve'), 'primary', (el) => { if (blocked(out)) return; if (confirm(t('confirmApprove') + ' ' + (a.to || '') + '?\n\n' + (a.text || '') + '\n\n' + t('code') + ' ' + (a.code || ''))) act(c, 'approve', { actionHash: String(a.actionHash || '') }, el, out); });
      if (linkDown) ap.disabled = true;
      return [h('div', { class: 'actions' }, b(t('reject'), 'quiet', (el) => act(c, 'reject', {}, el, out)), ap), out];
    }
    if (k === 'request') {
      const m = x.request || {}, ack = ackBox(true, bind);
      return [ack.el, h('div', { class: 'actions' }, dismissBtn(allListed(arr(m.items).map((it) => it.name), x.onList) ? 'alreadyListed' : 'neglect', ack),
        b(t('checkEplusShort'), 'primary', (el) => act(c, 'check', {}, el, out))), out];
    }
    if (k === 'check') {
      const ck = x.check || {}, res = arr(ck.result).map((it) => ({ ...it, suggested: it.suggested ?? it.suggestedQty })), added = arr(ck.added).map(Number), structured = ck.structured !== false, ack = ck.messageId ? ackBox(false, bind) : null;
      const boxes = [];
      const rows = res.map((it, i) => {
        if (added.includes(i)) return null;
        const sent = (cardEdits[c.id] || {})['sent' + i];
        if (sent) return h('div', { class: 'rline small muted', dir: 'auto' }, (it.name || '?') + ' · ' + t('noteSent') + (sent === true ? '' : ' · ' + sent));
        const qv = bind('q' + i, h('input', { class: 'qty', inputmode: 'numeric', value: it.suggested === null || it.suggested === undefined ? '' : String(it.suggested), 'aria-label': t('qty') }));
        const cb = bind('c' + i, h('input', { type: 'checkbox', checked: Number(it.suggested) > 0 }));
        const nt = bind('n' + i, h('textarea', { rows: '3', class: 'rnote teammsg', dir: 'auto', maxlength: '1000', placeholder: t('noteForEplus'), 'aria-label': t('noteForEplus') }));
        if (!structured) qv.addEventListener('input', () => { cb.checked = !!qv.value.trim(); cb.dispatchEvent(new Event('change')); });
        boxes.push({ i, cb, qv, nt });
        return h('div', { class: 'rline' }, h('div', { class: 'row small' }, h('label', { class: 'check', dir: 'auto' }, cb, (it.name || '?') + (it.code ? ' · ' + it.code : '')), qv),
          structured ? h('div', { class: 'small muted' }, t('stock') + ' ' + (it.stock ?? '?') + ' · ' + t('rate') + ' ' + (it.rate ?? '?') + ' · ' + t('suggested') + ' ' + (it.suggested === 0 ? t('notNeeded') : (it.suggested ?? '?'))) : null,
          it.note && structured ? h('div', { class: 'small muted', dir: 'auto' }, it.note) : null, nt, h('div', { class: 'actions' }, execBtn(nt, it, ck.task || '', out, null, Object.assign((text, about, btn) => noteThenClose(i, text, about, btn), { kind: 'task' }))));
      });
      // v34 (manager 20/12, T-453): a note with no quantity is a decision of its own. نفّذ sends it once to Eplus, the item
      // shows as sent, and when no other item is left undecided the card closes (dismiss with no standard team reply: his
      // note says what the team is told; the reply tick travels as a field, as on the "don't order again" card).
      async function noteThenClose(i, text, about, btn) {
        about.teamReply = !!(ack && ack.on());
        const box = btn.closest('.card'), lock = (on) => box && box.querySelectorAll('button, input, textarea').forEach((y) => { y.disabled = on; });
        lock(true); out.className = 'small muted'; out.textContent = t('sending'); writes++;
        try {
          const cmd = await sendAndWait(text, about, () => { out.textContent = t('applying'); });
          const task = (cmd.result || {}).task || null, st = cardEdits[c.id] || (cardEdits[c.id] = {});
          st['sent' + i] = task || true; st['n' + i] = '';
          const left = res.some((it2, j) => !added.includes(j) && !st['sent' + j]);
          lock(false);
          if (left) { out.className = 'small muted'; out.textContent = t('noteSent') + (task ? ' · ' + task : ''); route(); }
          else await act(c, 'dismiss', { ack: false, via: 'eplus_instruction', task, teamReply: about.teamReply }, btn, out);
        } catch (e) { lock(false); out.className = 'small bad'; out.textContent = e.dup ? t('dupSent') : e.unknown ? t('sentUnknown') : t('actFailed') + ': ' + (e.message || e); }
        finally { writes--; }
      }
      const leftNames = res.map((it, i) => (added.includes(i) ? null : (it.name || it.code || ''))).filter((n) => n !== null);
      const add = (el, nextNight) => {
        const picks = boxes.filter((y) => y.cb.checked).map((y) => ({ i: y.i, qty: y.qv.value.trim(), note: y.nt.value.trim().slice(0, 200) || undefined }));
        if (!picks.length) return;
        if (picks.some((p) => !p.qty && (res[p.i].suggested === null || res[p.i].suggested === undefined))) { out.textContent = t('qtyNeeded'); return; }
        // v34 (manager 20/12, T-453): a quantity of 0 (typed, or an empty box on a "not needed" line) is not an order:
        // say what to do instead of sending a tap that can only fail on the laptop
        if (picks.some((p) => !(Number(p.qty || res[p.i].suggested) > 0))) { out.className = 'small'; out.textContent = t('errNoQty'); return; }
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
      const ack = ackBox(false, bind), tn = x.task || '', its = arr(x.items);
      const eb = its.map((it, i) => {
        const nt = bind('n' + i, h('textarea', { rows: '3', class: 'rnote teammsg', dir: 'auto', maxlength: '1000', placeholder: t('doEplusNote'), 'aria-label': t('doEplusNote') }));
        return h('div', { class: 'rline' }, its.length > 1 ? h('div', { class: 'small', dir: 'auto' }, it.name || '') : null, nt, h('div', { class: 'actions' }, execBtn(nt, it, tn, out, x.messageId, sendThenClose)));
      });
      // v19 (owner 17/12): a successful نفّذ also closes the card: send to Eplus, wait for the laptop to take it, then dismiss
      // (no never-order, no keep). The team gets the usual reply only if the box is ticked, and Eplus sends it, since the main app's dismiss never replies on these cards.
      async function sendThenClose(text, about, btn) {
        about.teamReply = !!ack.on();     // v25: his tick travels as a field, not as a sentence added to his note
        const box = btn.closest('.card'), lock = (on) => box && box.querySelectorAll('button, input, textarea').forEach((x) => { x.disabled = on; });
        lock(true); out.className = 'small muted'; out.textContent = t('sending'); writes++;
        try {
          const cmd = await sendAndWait(text, about, () => { out.textContent = t('applying'); });
          lock(false); await act(c, 'dismiss', { ack: false, via: 'eplus_instruction', task: (cmd.result || {}).task || null, teamReply: ack.on() }, btn, out);
        } catch (e) { lock(false); out.className = 'small bad'; out.textContent = e.dup ? t('dupSent') : e.unknown ? t('sentUnknown') : t('actFailed') + ': ' + (e.message || e); }
        finally { writes--; }
      }
      // v19 (owner 17/12): a misread card can be closed outright: dismiss with ack false (whatever the checkbox says),
      // so no never-order entry, no keep, no team reply and nothing to Eplus; the main app marks it seen so it does not come back
      const ignore = h('button', { class: 'linkbtn small', type: 'button', onclick: (e) => { if (confirm(t('ignoreAsk'))) act(c, 'dismiss', { ack: false }, e.target, out); } }, t('neglect'));
      return [eb, ack.el, h('div', { class: 'actions' }, b(t('keepOrdering'), 'quiet', (el) => act(c, 'keep', ack.pl(), el, out)),
        b(t('neverOrder'), 'primary', (el) => act(c, 'never', ack.pl(), el, out))), ignore, out];
    }
    if (k === 'invoices') {
      const rows = arr(x.finished).map((it, i) => {
        const cb = bind('r' + (it.row === null || it.row === undefined ? 'i' + i : it.row), h('input', { type: 'checkbox', checked: true }));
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
    { const ids = new Set(cards.map((c) => String(c.id))); Object.keys(cardEdits).forEach((id) => { if (!ids.has(id)) delete cardEdits[id]; }); }     // v25: edits of cards that are gone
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
    if (btn) btn.disabled = true; out.className = 'small muted'; out.textContent = t('sending'); writes++;
    try { await q(sb.rpc('submit_command', { p_verb: verb, p_payload: payload })); out.textContent = t('applying'); return true; }
    catch (e) { out.className = 'small bad'; out.textContent = isNetErr(e) ? t('netUnknown') : t('actFailed') + ': ' + e.message; if (btn) btn.disabled = false; return false; }
    finally { writes--; }
  }
  // v25: send one instruction to the Eplus chat and wait for the laptop's answer (up to 3 minutes). A network blip while
  // waiting is not a failure: the look is simply repeated. If no answer came in time, or the send itself died on the way,
  // the error carries unknown = true ("sent, result unknown") so he checks the Eplus chat instead of sending it twice.
  // v34 (manager 20/12, T-459/460/461): the same words about the same card (task, item or message) go to Eplus once.
  // A second tap, on this phone or another, finds the first send in owner_command (last 12 h) and waits on that one
  // instead of making a new task; a tap while the first is still on its way is refused here.
  const sendKey = (text, about) => { const a = about || {}; return JSON.stringify([String(text || '').trim().replace(/\s+/g, ' '), a.kind || '', a.task || '', (a.item || {}).code || (a.item || {}).name || '', a.messageId || '']); };
  async function sameSend(text, about) {
    const want = sendKey(text, about);
    try {
      const rows = await q(sb.from('owner_command').select('id,state,payload').eq('verb', 'eplus_send').gte('created_at', new Date(Date.now() - 12 * 3600000).toISOString()).order('id', { ascending: false }).limit(200));
      return rows.find((r) => r.state !== 'failed' && r.state !== 'canceled' && sendKey((r.payload || {}).text, (r.payload || {}).about) === want) || null;
    } catch (e) { return null; }
  }
  const inFlight = new Set();
  async function sendAndWait(text, about, onSent) {
    const k = sendKey(text, about);
    if (inFlight.has(k)) { const x = new Error(t('dupSent')); x.dup = true; throw x; }
    inFlight.add(k);
    try { return await sendAndWaitOnce(text, about, onSent); } finally { inFlight.delete(k); }
  }
  async function sendAndWaitOnce(text, about, onSent) {
    let id = null;
    const dup = await sameSend(text, about);
    if (dup) id = dup.id;
    else try { const row = await q(sb.rpc('submit_command', { p_verb: 'eplus_send', p_payload: about ? { text, about } : { text } })); id = (Array.isArray(row) ? row[0] : row || {}).id; }
    catch (e) { if (isNetErr(e)) { const x = new Error(t('netUnknown')); x.unknown = true; throw x; } throw e; }
    if (onSent) onSent();
    let cmd = null;
    for (let i = 0; i < 60 && id; i++) {
      await new Promise((r) => setTimeout(r, 3000));
      try { cmd = (await q(sb.from('owner_command').select('state,error,result').eq('id', id)))[0]; } catch (e) { continue; }
      if (cmd && (cmd.state === 'done' || cmd.state === 'failed')) break;
    }
    if (cmd && cmd.state === 'done') { cmd.id = id; return cmd; }
    if (cmd && cmd.state === 'failed') throw new Error(errText(cmd.error));
    const x = new Error(t('sentUnknown')); x.unknown = true; throw x;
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
      h('button', { class: 'danger', type: 'button', disabled: linkDown ? '' : null, onclick: (e) => { if (blocked(out)) return; if (confirm(t('stopUnsend') + ' — ' + x.task + '?')) sendCmd('skill_cancel', { task: x.task, unsend: true }, out, e.target); } }, t('stopUnsend')),
      h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('skill_cancel', { task: x.task, unsend: false }, out, e.target) }, t('stopKeep')),
      h('div', { class: 'small muted' }, t('stopConfirm')));
    return h('div', { class: 'stopwrap' }, h('button', { class: 'danger', type: 'button', onclick: () => panel.classList.toggle('hidden') }, t('stopRun')), panel);
  }
  function runCard(x) {
    const p = x.params || {}, out = h('div', { class: 'small' }), seqs = arr(p.sequence).filter(Boolean);
    return h('div', { class: 'card rsec' },
      h('div', { class: 'row' }, h('strong', {}, x.task + ' · ' + t(SKILL_LABEL[x.skill] || x.skill || '')), h('span', {}, p.dryRun ? pill(t('testTag'), 'info') : null, ' ', statePill(x.state))),
      seqs.length ? h('div', { class: 'small muted' }, seqs.join(' → ') + (p.supplyDays ? ' · ' + p.supplyDays + ' ' + t('daysWord') : '') + (p.coverDays ? ' · ' + t('coverRun').replace('{d}', p.coverDays) : '')) : null,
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
    const start = (skill, params, btn) => { if (SENDS.includes(skill) && blocked(out)) return; if (SENDS.includes(skill) && !dry.checked && !confirm(t(skill === 'order' ? 'startOrder' : 'closeDay') + ': ' + t('confirmSendRun'))) return; delete view.dataset.dirty; params.note = note.value.trim(); params.dryRun = dry.checked; sendCmd('skill_start', { skill, params }, out, btn); };
    let days = 8, cover = 15;     // days = which items enter the reorder report; cover = how many days of sales the quantity lasts (29/12)
    const pickRow = (label, LIST, def, set, help) => {
      const btns = LIST.map((dd) => h('button', { type: 'button', class: dd === def ? 'primary' : 'quiet', 'aria-pressed': dd === def ? 'true' : 'false', onclick: () => { dirty(); set(dd); btns.forEach((b, i) => { const on = LIST[i] === dd; b.className = on ? 'primary' : 'quiet'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); } }, String(dd)));
      return h('div', { class: 'daysrow' }, h('label', { class: 'small' }, t(label)), h('div', { class: 'daybtns', role: 'group', 'aria-label': t(label) }, btns, h('span', { class: 'small muted' }, t('daysWord'))), help ? h('div', { class: 'small muted' }, t(help)) : null);
    };
    const daysRow = pickRow('supplyDays', [3, 5, 8, 10], days, (v) => { days = v; });
    const coverRow = pickRow('coverDays', [10, 15, 20, 30], cover, (v) => { cover = v; }, 'coverHelp');
    const MAIN = arr(d.mainSup), ALL = arr(d.allOrder);
    const sunday = new Date().toLocaleDateString('en-US', tz({ weekday: 'long' })) === 'Sunday';
    let seq = arr(d.defaultSeq).filter((x) => !(sunday && x === d.sundaySkip));
    const preview = h('div', { class: 'small', dir: 'ltr' });
    const chipWrap = h('div', { class: 'seqchips', role: 'group', 'aria-label': t('seqLabel') });
    const startBtn = h('button', { class: 'primary', type: 'button', disabled: busy || linkDown, onclick: (e) => {
      if (!seq.length) return; const sq = seq.slice();
      start('order', { firstSupplier: sq[0], sequence: sq, skip: MAIN.filter((x) => !sq.includes(x)), supplyDays: days, coverDays: cover }, e.target); } }, t('startOrder'));
    const draw = () => {
      chipWrap.replaceChildren(...ALL.map((sname) => {
        const n = seq.indexOf(sname) + 1;
        return h('button', { type: 'button', class: 'seqchip' + (n ? ' on' : ''), 'aria-pressed': n ? 'true' : 'false', onclick: () => { dirty(); const i = seq.indexOf(sname); if (i >= 0) seq.splice(i, 1); else seq.push(sname); draw(); } },
          h('span', { class: 'seqnum', 'aria-hidden': 'true' }, n ? String(n) : ''), h('span', {}, sname));
      }));
      preview.textContent = seq.length ? seq.join(' → ') : t('seqNone');
      startBtn.disabled = busy || linkDown || !seq.length;
    };
    draw();
    const clearBtn = h('button', { class: 'ghost seqclear', type: 'button', onclick: () => { dirty(); seq = []; draw(); } }, t('seqClear'));
    const orderForm = h('details', { class: 'rdetails', open: !busy }, h('summary', {}, t('startOrder')), daysRow, coverRow,
      h('div', { class: 'row' }, h('label', {}, t('seqLabel')), clearBtn), chipWrap, preview, h('div', { class: 'actions' }, startBtn));
    const simple = (skill, key) => h('button', { class: 'quiet', type: 'button', disabled: busy || (linkDown && SENDS.includes(skill)), onclick: (e) => start(skill, {}, e.target) }, t(key));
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
  const ov = { open: false, loading: false, data: null, err: '', pay: false, payLoading: false, due: null, payErr: '', sel: new Set(), drawer: '', ref: '', busy: false, msg: null, cfg: null, bal: null, balBusy: false, balErr: '', balTimer: null, dueAt: 0, redraw: null };
  // v25: a call that gets no answer in 30 s is given up (the phone slept mid-call and the card stayed "busy"). An error
  // carries known = true only when the function itself answered with its own refusal; anything else (no network, timeout,
  // a server fault) means the outcome is unknown: a payment may or may not have been recorded.
  async function ovCall(body) {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    let timer = null;
    const gaveUp = new Promise((_, rej) => { timer = setTimeout(() => { if (ctl) ctl.abort(); rej(new Error(t('ovErr'))); }, 30000); });
    const call = (async () => {
      const opts = { method: 'POST', body }; if (ctl) opts.signal = ctl.signal;
      const { data, error } = await sb.functions.invoke('owner-invoices', opts);
      if (error) {
        let m = '';
        try { const j = error.context && typeof error.context.json === 'function' ? await error.context.json() : null; m = j && j.error ? String(j.error) : ''; } catch (e) { /* not JSON */ }
        const x = new Error(m || t('ovErr')); x.known = !!m; throw x;
      }
      if (!data) throw new Error(t('ovErr'));
      if (!Array.isArray(data) && data.error) { const x = new Error(String(data.error)); x.known = true; throw x; }
      return data;
    })();
    call.catch(() => {});     // if the 30 s limit wins, the late failure of the call itself is not left unhandled
    try { return await Promise.race([call, gaveUp]); } finally { clearTimeout(timer); }
  }
  function officeInvoicesCard() {
    const box = h('div', { class: 'card' });
    const money = (v) => (Number(v) || 0).toLocaleString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { maximumFractionDigits: 0 });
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
      try { await loadCfg(); const d = await ovCall({ action: 'due' }); ov.due = arr(d); ov.dueAt = Date.now(); const ids = new Set(ov.due.map((x) => x.id)); for (const id of [...ov.sel]) if (!ids.has(id)) ov.sel.delete(id); }
      catch (e) { ov.payErr = e.message || t('ovErr'); ov.due = null; ov.dueAt = 0; ov.sel.clear(); }     // v25: no list on screen = nothing selected
      ov.payLoading = false; dirty(); draw();
    };
    const togglePay = async () => { ov.pay = !ov.pay; ov.msg = null; if (ov.pay) { await loadCfg(); draw(); loadDue(); } else { ov.sel.clear(); ov.ref = ''; ov.drawer = ''; dirty(); draw(); } };
    // v25: after a payment the drawer is cleared too (it used to stay on the last payment's drawer); after "transferred"
    // only that line leaves the selection, the lines he ticked for a payment stay ticked
    const after = async (msg, only) => { ov.msg = msg; if (only) only.forEach((id) => ov.sel.delete(id)); else { ov.sel.clear(); ov.ref = ''; ov.drawer = ''; } dirty(); await loadDue(); load(); };
    // v25: the list he is looking at must be fresh. Older than 2 minutes (the page was in the background) = it is re-read
    // first and nothing is written: he looks again and taps again.
    const DUE_MAX = 120000;
    const stale = () => !ov.dueAt || Date.now() - ov.dueAt > DUE_MAX;
    const write = async (body, ask, only) => {
      if (ov.busy) return;
      if (stale()) { ov.msg = { cls: 'small warnline', text: t('ovStale') }; await loadDue(); return; }
      if (!confirm(ask)) return;
      ov.busy = true; ov.msg = { cls: 'small muted', text: t('sending') }; draw(); writes++;
      try { const r = await ovCall(body); ov.busy = false; await after({ cls: 'small ok', text: t('ovPayDone') + (r && r.n !== undefined ? ' · ' + money(r.n) + (r.total !== undefined ? ' · ' + money(r.total) : '') : '') }, only); }
      catch (e) {
        // v25: on any failure the list is re-read (lines already paid drop out of it and out of the selection). A refusal
        // from the function shows its own words; anything else says the outcome is unknown, so he checks before tapping again.
        ov.busy = false; ov.msg = { cls: 'small bad', text: e.known ? (e.message || t('ovErr')) : t('ovUnknown') };
        await loadDue(); if (ov.open) load();
      } finally { writes--; }
    };
    // v24 (owner 18/12): "match balances": one tap + one confirm asks the laptop to read the open items' Eplus balances
    // (read-only); the status re-reads every 20 s until it ends, then the summary refreshes. Only his tap writes the request.
    const BAL_OPEN = ['waiting', 'running'];
    // v25: one timer for the whole page, started once and left running across redraws (each redraw used to restart the
    // 20 s wait, so during a busy run the status never came). It always works on the card now on screen (ov.redraw);
    // off the Orders page it stops, and the card starts it again when it is drawn.
    const balPoll = () => {
      if (!ov.bal || !BAL_OPEN.includes(ov.bal.status)) { clearInterval(ov.balTimer); ov.balTimer = null; return; }
      if (ov.balTimer) return;
      let asking = false;
      const stop = () => { clearInterval(ov.balTimer); ov.balTimer = null; };
      ov.balTimer = setInterval(async () => {
        const cur = ov.redraw;
        if (!cur || !cur.box.isConnected) { stop(); return; }
        if (asking) return; asking = true;
        try { const r = await ovCall({ action: 'balance_status' }); ov.bal = r && r.status ? r : ov.bal; ov.balErr = ''; } catch (e) { ov.balErr = e.message || t('ovErr'); }
        asking = false;
        const now = ov.redraw && ov.redraw.box.isConnected ? ov.redraw : null;
        if (!ov.bal || !BAL_OPEN.includes(ov.bal.status)) { stop(); if (now) { now.draw(); if (ov.bal && ov.bal.status === 'done') { if (ov.open) now.load(); if (ov.pay) now.loadDue(); } } }
        else if (now) now.draw();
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
        // v25: the bar and the confirm name the office(s) and the number of lines, so a payment cannot go to the wrong one unseen
        const offs = [...new Set(picked.map((x) => x.office || '').filter(Boolean))].join('، ');
        const askPay = (how) => (offs ? offs + '\n' : '') + t('ovPayAsk').replace('{n}', money(picked.length)).replace('{x}', money(total)) + ' ' + how + '؟';
        const bar = [h('div', { class: 'row' }, h('strong', { dir: 'auto' }, (offs ? offs + ' · ' : '') + money(picked.length) + ' ' + t('invLines') + ' · ' + money(total)), pill(m || '', 'info'),
          h('button', { class: 'linkbtn small', type: 'button', onclick: () => { ov.sel.clear(); dirty(); draw(); } }, t('ovClear')))];
        if (m === CASH) {
          const drawers = arr((ov.cfg || {}).payDrawers);
          const selEl = h('select', { 'aria-label': t('ovDrawer'), onchange: (e) => { ov.drawer = e.target.value; } }, h('option', { value: '' }, t('ovDrawer')),
            ...drawers.map((d) => h('option', { value: d, selected: ov.drawer === d ? '' : null }, d)));
          bar.push(h('div', { class: 'actions' }, selEl, h('button', { class: 'primary', type: 'button', disabled: ov.busy ? '' : null, onclick: () => {
            if (!ov.drawer) { ov.msg = { cls: 'small bad', text: t('ovNeedDrawer') }; draw(); return; }
            write({ action: 'pay', ids: picked.map((x) => x.id), method: CASH, drawer: ov.drawer }, askPay(CASH + ' (' + ov.drawer + ')'));
          } }, t('ovPayBtn'))));
        } else if (m === BANK) {
          const inp = h('input', { type: 'text', inputmode: 'numeric', dir: 'ltr', maxlength: '30', placeholder: t('ovRef'), 'aria-label': t('ovRef'), value: ov.ref, oninput: (e) => { ov.ref = e.target.value.trim(); dirty(); } });
          bar.push(h('div', { class: 'actions' }, inp, h('button', { class: 'primary', type: 'button', disabled: ov.busy ? '' : null, onclick: () => {
            if (!ov.ref) { ov.msg = { cls: 'small bad', text: t('ovNeedRef') }; draw(); return; }
            write({ action: 'pay', ids: picked.map((x) => x.id), method: BANK, ref: ov.ref }, askPay(BANK + ' (' + ov.ref + ')'));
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
              onclick: () => write({ action: 'transferred', ids: [x.id] }, t('ovTrAsk').replace('{x}', [x.office, x.inv, money(x.net)].filter(Boolean).join(' · ')), [x.id]) }, t('ovTrBtn')) : null;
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
        // v32: "of which suggested to pay" = Direct Supply's due suggestion (sold by the Eplus balance, unpaid lines only); a part of تحت البيع, not extra
        const sg = d.suggested && typeof d.suggested === 'object' ? d.suggested : null;
        const subLine = (k, v) => h('tr', { class: 'muted' }, h('td', { style: 'padding-inline-start:1.2em' }, t(k)), h('td', { class: 'num' }, nt(v)));
        kids.push(h('table', {}, h('tbody', {}, line('ovCash', d.cashDue), line('ovBank', d.bankDue), line('ovWaiting', d.transferWaiting), line('ovUnder', d.underSale),
          sg ? subLine('ovSuggest', sg) : null)));
        const sgl = sg ? arr(sg.list) : [];
        if (sgl.length) kids.push(sec(t('ovSuggestList') + ' (' + sgl.length + ')', [h('ul', { class: 'items' }, sgl.map((x) => h('li', { dir: 'auto' },
          [x.office, x.invoiceNo, x.date, x.item].filter(Boolean).join(' · ') + ' · ' + money(x.amount))))]));
        // v33: lines held for review (ds_43): shown apart, never part of the suggested count or total
        const rvl = d.review && typeof d.review === 'object' ? arr(d.review.list) : [];
        if (rvl.length) kids.push(sec(t('ovReview') + ' (' + rvl.length + ' · ' + money(d.review.total) + ')', [h('ul', { class: 'items' }, rvl.map((x) => h('li', { dir: 'auto' },
          [x.office, x.invoiceNo, x.date, x.item].filter(Boolean).join(' · ') + ' · ' + money(x.amount) + (x.reason ? ' · ' + x.reason : ''))))]));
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
    ov.redraw = { box, draw, load, loadDue };     // v25: the card now on screen (the balance timer works on this one)
    if (!ov.cfg) loadCfg().then(draw);
    if (ov.bal && BAL_OPEN.includes(ov.bal.status)) balPoll();
    // v25: the pay panel is open and its list is older than 2 minutes (back from the background): read it again
    if (ov.pay && !ov.payLoading && !ov.busy && ov.due && stale()) loadDue();
    draw();
    return box;
  }
  // v21 (owner 17/12): a message marked "needs your decision" gets a box + نفّذ (an instruction to the Eplus chat with the chat,
  // time, summary and original text) and an ignore link. Both mark it handled in inbox_handled (Supabase only), so it drops the tag.
  const inboxOpen = new Set(), inboxBusy = {};
  async function inboxSend(m, text, about, rerender) {
    inboxBusy[m.id] = { cls: 'small muted', msg: t('sending') }; rerender(); writes++;
    try {
      // v25: sendAndWait rides out a network blip while waiting; with no answer it says "sent, result unknown" (not "failed")
      const cmd = await sendAndWait(text, about, () => { inboxBusy[m.id] = { cls: 'small muted', msg: t('applying') }; rerender(); });
      // the instruction is with Eplus now: marking the message here is tried three times, and a failure says so plainly
      let marked = false;
      for (let i = 0; i < 3 && !marked; i++) {
        try { await q(sb.from('inbox_handled').insert({ message_id: m.id, via: 'eplus', task: (cmd.result || {}).task || null, cmd_id: cmd.id || null })); marked = true; }
        catch (e) { if (/duplicate key/i.test(String(e.message || ''))) marked = true; else await new Promise((r) => setTimeout(r, 2000)); }
      }
      if (marked) { delete inboxBusy[m.id]; inboxOpen.delete(m.id); }
      else inboxBusy[m.id] = { cls: 'small bad', msg: t('sentNotMarked'), failed: true };
    } catch (e) { inboxBusy[m.id] = { cls: 'small bad', msg: e.dup ? t('dupSent') : e.unknown ? t('sentUnknown') : t('actFailed') + ': ' + (e.message || e), failed: true }; }
    finally { writes--; }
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
      // v25 (A3): only his note is sent as the instruction; the message goes by its id and the laptop reads it itself
      delete view.dataset.dirty; inboxSend(m, v, aboutOf('message', null, m.id, null), rerender);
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
    if (busy) pollSoon('#ai');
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
        failed && failed === chatCmds[0] ? h('div', { class: 'small bad', dir: 'auto' }, t('actFailed') + ': ' + errText(failed.error)) : null, out),
      testNote()];
  }
  // AI Manager | Eplus: two chats in the same tab, as in the live app
  const aiSeg = (on) => h('nav', { class: 'seg', 'aria-label': t('tAi') },
    h('a', { href: '#ai', class: on === 'ai' ? 'on' : null, 'aria-current': on === 'ai' ? 'page' : null }, t('aiTitle')),
    h('a', { href: '#eplus', class: on === 'eplus' ? 'on' : null, 'aria-current': on === 'eplus' ? 'page' : null }, t('tEplusChat')));
  // ---------------- Eplus chat: the live app's thread with the Eplus session (its /api/eplus), through the worker ----------------
  const fmtClock = (iso) => (iso ? new Date(iso).toLocaleTimeString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', tz({ hour: '2-digit', minute: '2-digit' })) : '');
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
    const send = () => { const text = box.value.trim(); if (!text || estop) return; delete view.dataset.dirty; sendCmd('eplus_send', { text, tab: 'eplus' }, out, sendBtn); };
    sendBtn.addEventListener('click', send);
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });
    const clearBtn = h('button', { class: 'quiet', type: 'button', onclick: (e) => sendCmd('eplus_clear', {}, out, e.target) }, t('eClear'));
    const thread = h('div', { class: 'chat', 'aria-live': 'polite' }, msgs.length ? msgs.map(eplusMsgEl).flat() : h('div', { class: 'card muted small' }, t('eplusEmpty')));
    setTimeout(() => { if (thread.lastElementChild && msgs.length) thread.lastElementChild.scrollIntoView({ block: 'nearest' }); }, 0);
    if (d.open || waiting) pollSoon('#eplus');
    return [aiSeg('eplus'), h('div', { class: 'row' }, h('h1', {}, t('eplusTitle')), clearBtn), h('p', { class: 'muted small' }, t('eplusIntro')), laptopLine(s),
      thread, h('div', { class: 'card composer' }, box, estop ? h('div', { class: 'small warnline' }, t('eStopped')) : null, h('div', { class: 'actions' }, sendBtn),
        waiting ? h('div', { class: 'small muted' }, t('applying')) : null, failed ? h('div', { class: 'small bad', dir: 'auto' }, t('actFailed') + ': ' + errText(failed.error)) : null, out),
      testNote()];
  }
  const notYet = (key) => async () => [h('h1', {}, t(key)), h('div', { class: 'card muted' }, t('notInTest'))];
  async function tasks() { return [h('a', { href: '#more', class: 'muted' }, t('back')), h('h1', {}, t('tasks')), ...(await Promise.all([latestTasks(60), loadCmds()]).then(([r, c]) => [taskList(r, c)]))]; }
  async function more() {
    const [s, td, cmds, own] = await Promise.all([syncInfo(), viewData('today'), loadCmds(), isOwner()]); setDot(s);
    const link = (href, label) => h('a', { href }, h('span', {}, label), h('span', { class: 'muted' }, '›'));
    return [h('h1', {}, t('moreTitle')),
      estopCard(td, cmds),
      h('div', { class: 'card list' }, link('#tasks', t('tasks')), own ? link('#mizan', t('mzLink')) : null, own ? link('#notify', t('ntTitle')) : null, own ? link('#pcs', t('phTitle')) : null),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('laptopSync')), syncPill(s))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('language')), h('button', { class: 'quiet', type: 'button', onclick: toggleLang }, lang === 'ar' ? 'English' : 'عربي'))),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('signOut')), h('button', { class: 'quiet', type: 'button', onclick: async () => { try { await pushStop(); } catch (e) { /* sign out anyway */ } sb.auth.signOut(); } }, t('signOut')))),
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
      h('div', { class: 'actions' }, h('button', { class: 'primary', type: 'button', onclick: go }, t('signIn')))), ...[testNote()].filter(Boolean));
  }

  // v26: the owner's balance (#mizan). One read, api_mizan(), which the DB refuses to anyone but the owner.
  // Office debt = sold and unpaid only; goods still on consignment are shown on their own grey line, never in the debts.
  let isOwnerCache = null;
  async function isOwner() {
    if (isOwnerCache !== null) return isOwnerCache;
    try { const r = await q(sb.from('app_user').select('role').maybeSingle()); isOwnerCache = !!(r && r.role === 'owner'); } catch (e) { return false; }
    return isOwnerCache;
  }
  async function mizan() {
    const D = (await q(sb.rpc('api_mizan'))) || {};
    const C = D.config || {}, L2 = C.labels || {}, M = Number((C.margin || {}).value || 0), CD = C.cash_disc || {}, K = C.keys || {};
    const n0 = (v) => Number(v || 0);
    const nf = (v) => n0(v).toLocaleString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { maximumFractionDigits: 0 });
    const lb = (k) => (lang === 'ar' && L2[k]) || (k ? String(k).charAt(0).toUpperCase() + String(k).slice(1) : '');
    const est = () => pill('EST', 'warn');
    const pct = (a, b) => (b ? Math.round((100 * a) / b) + '%' : '-');
    const comps = arr(K.comps);
    const nowM = new Date().toLocaleDateString('en-CA', tz({})).slice(0, 7);
    const mName = (m) => new Date(m + '-15T12:00:00Z').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { month: 'long', year: 'numeric' });
    const rows = arr(D.months).map((m) => {
      const e = m.exp || {}, i = m.inc || {}, sales = n0(i.Sales) + n0(i.Visa), gross = sales * M;
      const cash = comps.reduce((s, k) => s + n0(e[k]) * n0(CD[k]), 0), sal = n0(e[K.sal]), ph = n0(e[K.exp]), net = gross + cash - sal - ph, tk = n0(e[K.take]);
      return { m: m.month, open: m.month === nowM, sales, gross, cash, sal, ph, net, tk, co: net - tk, own: n0(e[K.own]), bank: m.bank, at: m.at };
    });
    const tot = (k) => rows.reduce((s, r) => s + r[k], 0);
    const T = {}; ['sales', 'gross', 'cash', 'sal', 'ph', 'net', 'tk', 'co', 'own'].forEach((k) => { T[k] = tot(k); });
    const kv = (label, value, sub, cls) => h('div', { class: 'row' }, h('span', {}, label), h('span', { class: cls || null }, h('b', {}, value), sub ? h('span', { class: 'muted small' }, ' · ' + sub) : null));
    const sumCard = (title, x, note) => h('div', { class: 'card' }, h('h2', {}, title), note ? h('p', { class: 'muted small' }, note) : null,
      kv(t('mzSales'), nf(x.sales)), kv(t('mzGross') + ' ' + Math.round(100 * M * 100) / 100 + '%', nf(x.gross)),
      h('div', { class: 'row' }, h('span', {}, t('mzCashDisc'), ' ', est()), h('b', {}, nf(x.cash))),
      kv(lb(K.sal), nf(x.sal)), kv(lb(K.exp), nf(x.ph)), kv(t('mzNet'), nf(x.net), null, x.net < 0 ? 'bad' : null),
      kv(lb(K.take), nf(x.tk), pct(x.tk, x.net)), kv(t('mzComp'), nf(x.co), pct(x.co, x.net)), kv(lb(K.own), nf(x.own)),
      L2.own_note ? h('p', { class: 'muted small' }, lb(K.own) + ': ' + L2.own_note) : null);
    const syncLine = (src, label) => { const x = arr(D.sync).find((y) => y.source === src); return h('div', { class: 'row' }, h('span', {}, label), h('span', { class: 'muted small' }, x ? x.at + (x.info ? ' · ' + x.info : '') : t('mzNever'))); };
    const O = D.offices, cl = arr(D.claims);
    const offDebt = O ? n0(O.debt) : 0;
    const cur = rows.find((r) => r.open);
    const th = (x) => h('th', {}, x), td = (x, b) => h('td', { class: 'num' }, b ? h('b', {}, x) : x);
    const table = h('div', { style: 'overflow-x:auto' }, h('table', {},
      h('thead', {}, h('tr', {}, th(t('mzMonth')), th(t('mzSales')), th(t('mzGross')), th(t('mzCashDisc')), th(lb(K.sal)), th(lb(K.exp)), th(t('mzNet')), th(lb(K.take)), th(t('mzComp')), th(lb(K.own)), th(t('mzBank')))),
      h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, mName(r.m), r.open ? h('span', { class: 'muted small' }, ' (' + t('mzOpen') + ')') : null),
        td(nf(r.sales)), td(nf(r.gross)), td(nf(r.cash)), td(nf(r.sal)), td(nf(r.ph)), td(nf(r.net), true), td(nf(r.tk) + ' · ' + pct(r.tk, r.net)), td(nf(r.co)), td(nf(r.own)), td(r.bank === null || r.bank === undefined ? '-' : nf(r.bank)))),
        h('tr', {}, h('td', {}, h('b', {}, t('mzTotal'))), td(nf(T.sales), true), td(nf(T.gross), true), td(nf(T.cash), true), td(nf(T.sal), true), td(nf(T.ph), true), td(nf(T.net), true), td(nf(T.tk) + ' · ' + pct(T.tk, T.net), true), td(nf(T.co), true), td(nf(T.own), true), td('')))));
    // v28 (19/12, owner): each company split by credit cycle: the next claim to pay (last closed cycle) and the running cycle
    const CY = arr(D.cycles);
    const has = (v) => v !== null && v !== undefined;
    // v31 (20/12): a claim paid in the monthly sheet (D.cycles[].last.paid) is closed: no longer owed
    const isPaid = (L) => !!(L && n0(L.paid) > 0);
    const cyDebt = (y) => (y.last && !isPaid(y.last) ? n0(has(y.last.claim_pay) ? y.last.claim_pay : y.last.expected) : 0) + n0(y.run && y.run.so_far);
    const coCard = (y) => {
      const L = y.last, R = y.run || {}, paid = cl.find((c) => c.company === y.company);
      const sub = (txt) => h('div', { class: 'sub', style: 'margin-top:10px;font-weight:600' }, txt);
      const estRow = (label, v, note) => h('div', { class: 'row' }, h('span', {}, label, ' ', est()), h('span', {}, h('b', {}, nf(v)), note ? h('span', { class: 'muted small' }, ' · ' + note) : null));
      return h('div', { class: 'card' }, h('h2', {}, lb(y.company)),
        sub(t(isPaid(L) ? 'mzPaidClaim' : 'mzNext') + (L ? ' (' + L.from + ' ← ' + L.to + ')' : '')),
        L ? [kv(t('mzWithdrawn'), nf(L.withdrawn), nf(L.n) + ' ' + t('mzInv')), estRow(t('mzExpected'), L.expected),
          has(L.claim) ? kv(t('mzRealClaim'), nf(L.claim)) : null,
          has(L.claim_pay) ? kv(t('mzToPay'), nf(L.claim_pay), t('mzDiff') + ' ' + (L.claim_pay - L.expected >= 0 ? '+' : '') + nf(L.claim_pay - L.expected)) : null,
          isPaid(L) ? h('div', { class: 'row' }, h('span', {}, h('b', {}, t('mzPaidDone'))), h('span', {}, h('b', {}, L.paid_on + ' · ' + nf(L.paid)),
              has(L.claim_pay) ? h('span', { class: 'muted small' }, ' · ' + t('mzPaidDiff') + ' ' + (L.paid - L.claim_pay >= 0 ? '+' : '') + nf(L.paid - L.claim_pay)) : null))
            : kv(t('mzDue'), L.due)]
          : h('p', { class: 'muted small' }, t('mzNoOpen') + (y.last_paid ? ': ' + nf(y.last_paid.amount) + ' · ' + y.last_paid.on
              : paid && n0(paid.paid) ? ': ' + nf(paid.paid) + ' · ' + (paid.paid_on || '') : '')),
        sub(t('mzRun') + ' (' + R.from + ' ← ' + R.to + ' · ' + t('mzDay').replace('{d}', R.days).replace('{n}', R.of) + ')'),
        kv(t('mzWithdrawn'), nf(R.withdrawn), nf(R.n) + ' ' + t('mzInv')), estRow(t('mzSoFar'), R.so_far),
        has(R.projected) ? estRow(t('mzProj'), R.projected, R.proj_by === 'pace' ? t('mzByPace') : t('mzByLast')) : null, has(R.due) ? kv(t('mzDue'), R.due) : null,
        h('div', { class: 'row', style: 'margin-top:8px' }, h('span', {}, h('b', {}, t('mzCoDebt')), ' ', est()), h('b', {}, nf(cyDebt(y)))),
        y.basis ? h('p', { class: 'muted small' }, t('mzDiscRule') + ': ' + y.basis) : null);
    };
    const compExp = CY.reduce((s, y) => s + cyDebt(y), 0);
    const offCard = h('div', { class: 'card' }, h('h2', {}, t('mzOffDebt')),
      O ? [kv(t('mzOffCash'), nf(O.cash), nf(O.cash_n) + ' ' + t('mzLines')), kv(t('mzOffBank'), nf(O.bank), nf(O.bank_n) + ' ' + t('mzLines')),
        kv(t('mzOffWait'), nf(O.waiting), nf(O.waiting_n) + ' ' + t('mzLines')), kv(t('mzTotal'), nf(O.debt)),
        h('div', { class: 'row muted' }, h('span', {}, t('mzUnder')), h('span', {}, nf(O.under_sale), h('span', { class: 'small' }, ' · ' + nf(O.under_sale_n) + ' ' + t('mzLines')))),
        h('p', { class: 'muted small' }, t('mzUnderNote'))] : h('p', { class: 'muted' }, t('mzNoOff')),
      D.office_err ? h('p', { class: 'small bad' }, t('mzOffErr') + ': ' + D.office_err.at) : null);
    return [h('a', { href: '#more', class: 'muted' }, t('back')), h('h1', {}, t('mzTitle')),
      h('div', { class: 'card' }, h('h2', {}, t('mzUpd')), syncLine('sheets', t('mzSheets')), syncLine('payments', t('mzPays')), syncLine('claims', t('mzClaims')), syncLine('purchases', t('mzPurch')),
        h('div', { class: 'row' }, h('span', {}, t('mzOffices')), h('span', { class: 'muted small' }, O ? O.at + ' · ' + t('mzEvery') : t('mzNever')))),
      h('h1', {}, t('mzGeneral')),
      sumCard(t('mzYtd'), T, t('mzFormula').replace('{m}', Math.round(100 * M * 100) / 100)),
      cur ? sumCard(t('mzThisMonth') + ': ' + mName(cur.m), cur) : null,
      h('div', { class: 'card' }, table, h('p', { class: 'muted small' }, [(C.margin || {}).basis, CD.basis].filter(Boolean).join(' · '))),
      h('h1', {}, t('mzSpecific')),
      h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', {}, t('mzCompExp'), ' ', est()), h('b', {}, nf(compExp))), kv(t('mzOffDebt'), nf(offDebt)), kv(t('mzAllDebt'), nf(compExp + offDebt))),
      CY.map(coCard),
      // v29 (19/12, owner): EST gain from moving withdrawals to the company with the best cash discount
      D.shift ? h('div', { class: 'card' }, h('h2', {}, t('mzShift'), ' ', est()),
        h('p', { class: 'muted small' }, t('mzShiftHow').replace('{d}', D.shift.days)),
        kv(lb('pharma'), nf(D.shift.pharma), t('mzShiftGain') + ' ' + nf(D.shift.pharma_gain)),
        kv(lb('ramco'), nf(D.shift.ramco), t('mzShiftGain') + ' ' + nf(D.shift.ramco_gain)),
        h('div', { class: 'row' }, h('span', {}, h('b', {}, t('mzShiftMax'))), h('b', {}, nf(D.shift.max_month))),
        kv(t('mzShiftHalf'), nf(D.shift.half_month)), kv(t('mzShiftYear'), nf(D.shift.max_year)),
        h('p', { class: 'muted small' }, t('mzShiftImp').replace('{n}', nf(Math.abs(D.shift.imported_loss)))),
        h('p', { class: 'muted small' }, t('mzDiscRule') + ': ' + D.shift.basis)) : null,
      // v30 (19/12, owner): same item bought dearer from one supplier than another (Eplus invoice lines)
      D.price_cmp ? h('div', { class: 'card' }, h('h2', {}, t('mzPc'), ' ', est()),
        h('p', { class: 'muted small' }, t('mzPcHow').replace('{a}', D.price_cmp.from).replace('{b}', D.price_cmp.to).replace('{n}', nf(D.price_cmp.items))),
        h('div', { class: 'row' }, h('span', {}, h('b', {}, t('mzPcLoss'))), h('b', {}, nf(D.price_cmp.loss))),
        kv(t('mzPcMonth'), nf(D.price_cmp.per_month)), kv(t('mzPcTrade'), nf(D.price_cmp.loss_trade)),
        h('div', { class: 'sub', style: 'margin-top:10px;font-weight:600' }, t('mzPcBy')),
        arr(D.price_cmp.by_vendor).map((v) => kv(v.v, nf(v.loss), nf(v.items) + ' ' + t('mzPcItems'))),
        h('div', { class: 'sub', style: 'margin-top:10px;font-weight:600' }, t('mzPcTop')),
        arr(D.price_cmp.top).map((x) => h('div', { style: 'margin:6px 0' },
          h('div', { class: 'row' }, h('span', {}, x.name), h('b', {}, nf(x.loss))),
          h('div', { class: 'muted small' }, x.from + ' ' + x.disc + '% ← ' + x.best + ' ' + x.best_disc + '% · ' + nf(x.units) + ' ' + t('mzPcUnits')))),
        h('p', { class: 'muted small' }, D.price_cmp.note)) : null,
      offCard,
      arr(D.notes).length ? [h('h1', {}, t('mzNotes')), arr(D.notes).map((n) => h('div', { class: 'card' }, h('h2', {}, n.topic), h('p', {}, n.body), h('p', { class: 'muted small' }, n.at)))] : null];
  }

  // ---------------- phone notifications (v35) ----------------
  // The phone's subscription is kept in Supabase by the "push" function, which sends every new row of public.notify.
  // iPhone: works only from the Home Screen icon (iOS 16.4+); in Safari itself the browser has no push at all.
  Object.assign(X.en, { ntTitle: 'Notifications', ntOn: 'Turn on notifications', ntTest: 'Send a test', ntOff: 'Turn off', ntThis: 'This phone', ntWhat: 'New questions and Decide cards, finished or failed runs, and system problems.',
    ntHome: 'Open the page from its Home Screen icon first: in Safari tap Share, then "Add to Home Screen", open it from the new icon and come back here.', ntNo: 'This browser does not support notifications.',
    ntDenied: 'Notifications are blocked for this page. On the iPhone: Settings, Notifications, Manager, Allow Notifications. Then come back here.', ntSent: 'Test sent. It arrives within a few seconds.',
    ntFail: 'Did not work', ntOwner: 'Only for the owner.', ntLast: 'Last delivered', ntTap: 'Off. Tap to turn on.', ntReady: 'On for this phone.' });
  Object.assign(X.ar, { ntTitle: 'الإشعارات', ntOn: 'شغّل الإشعارات', ntTest: 'ابعت تجربة', ntOff: 'اقفل الإشعارات', ntThis: 'الموبايل ده', ntWhat: 'الأسئلة وكروت القرار الجديدة، والشغل اللي خلص أو وقف، ومشاكل النظام.',
    ntHome: 'افتح الصفحة من الأيقونة على الشاشة الرئيسية الأول: من سفاري دوس مشاركة، وبعدين "إضافة إلى الشاشة الرئيسية"، وافتحها من الأيقونة الجديدة وارجع هنا.', ntNo: 'المتصفح ده مش بيدعم الإشعارات.',
    ntDenied: 'الإشعارات مقفولة للصفحة دي. من الآيفون: الإعدادات، الإشعارات، Manager، السماح بالإشعارات. وبعدين ارجع هنا.', ntSent: 'التجربة اتبعتت. هتوصل خلال ثواني.',
    ntFail: 'مانفعش', ntOwner: 'للمدير بس.', ntLast: 'آخر إشعار وصل', ntTap: 'مقفولة. دوس عشان تشغلها.', ntReady: 'شغالة على الموبايل ده.' });
  const pushOk = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const pushFlag = () => pushOk && Notification.permission === 'granted' && localStorage.getItem('pushOn') === '1';
  async function pushCall(body) {
    const { data, error } = await sb.functions.invoke('push', { method: 'POST', body });
    if (error) { let m = ''; try { m = (await error.context.json()).error; } catch (e) { /* not JSON */ } throw new Error(m || error.message); }
    return data;
  }
  const swReg = async () => { await navigator.serviceWorker.register('sw.js'); return navigator.serviceWorker.ready; };
  const curSub = async () => { const r = await navigator.serviceWorker.getRegistration(); return r ? r.pushManager.getSubscription() : null; };
  const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  async function pushRegister() {
    const reg = await swReg(), { publicKey } = await pushCall({ action: 'key' }), want = unb64u(publicKey);
    let s = await reg.pushManager.getSubscription();
    const have = s && s.options && s.options.applicationServerKey ? new Uint8Array(s.options.applicationServerKey) : null;
    if (s && have && !(have.length === want.length && have.every((v, i) => v === want[i]))) { await s.unsubscribe(); s = null; }     // made for another key
    if (!s) s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: want });
    const j = s.toJSON();
    await pushCall({ action: 'subscribe', endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, device: isIOS ? 'iPhone' : (navigator.platform || '') });
    localStorage.setItem('pushOn', '1');
  }
  async function pushStop() {
    localStorage.removeItem('pushOn');
    if (!pushOk) return;
    const s = await curSub(); if (!s) return;
    try { await pushCall({ action: 'unsubscribe', endpoint: s.endpoint }); } finally { await s.unsubscribe(); }
  }
  // once per page load: iOS may drop or change a subscription quietly, so an "on" phone registers itself again
  let pushKept = false;
  function pushKeep() { if (pushKept || !pushFlag()) return; pushKept = true; pushRegister().catch(() => { pushKept = false; }); }
  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', (e) => { const g = e.data && e.data.go; if (routes[g]) { if (location.hash === '#' + g) route(); else location.hash = g; } });
  async function notifyView() {
    const head = [h('a', { href: '#more', class: 'muted' }, t('back')), h('h1', {}, t('ntTitle'))];
    const note = (k, cls) => h('div', { class: 'card' }, h('p', { class: cls || '', dir: 'auto' }, t(k)));
    if (!(await isOwner())) return [...head, note('ntOwner')];
    if (!pushOk) return [...head, note(isIOS ? 'ntHome' : 'ntNo')];
    if (Notification.permission === 'denied') return [...head, note('ntDenied')];
    const sub = pushFlag() ? await curSub() : null;
    let st = null; if (sub) { try { st = await pushCall({ action: 'status', endpoint: sub.endpoint }); } catch (e) { /* shown as registered on this phone only */ } }
    const on = !!sub && !(st && !st.me), out = h('div', { class: 'small', dir: 'auto' });
    const act = (label, cls, fn) => h('button', { class: cls, type: 'button', onclick: async (e) => {
      const b = e.currentTarget; b.disabled = true; writes++; out.className = 'small muted'; out.textContent = '…';
      try { await fn(); } catch (x) { out.className = 'small bad'; out.textContent = t('ntFail') + ': ' + (isNetErr(x) ? t('phoneOff') : x.message); } finally { writes--; b.disabled = false; } } }, label);
    return [...head, h('div', { class: 'card' },
      h('div', { class: 'row' }, h('strong', {}, t('ntThis')), pill(on ? t('on') : t('off'), on ? 'ok' : 'warn')),
      h('p', { class: 'small muted', dir: 'auto' }, t('ntWhat')),
      st && st.me && st.me.last_ok ? h('p', { class: 'small muted' }, t('ntLast') + ': ' + fmtTime(st.me.last_ok)) : null,
      h('div', { class: 'actions' },
        on ? [act(t('ntTest'), 'primary', async () => { await pushCall({ action: 'test', endpoint: sub.endpoint }); out.className = 'small ok'; out.textContent = t('ntSent'); }),
          act(t('ntOff'), 'quiet', async () => { await pushStop(); route(); })]
          // the permission question must be the first thing after the tap (iOS)
          : act(t('ntOn'), 'primary', async () => { const p = await Notification.requestPermission(); if (p === 'granted') await pushRegister(); route(); })), out)];
  }

  // ---------------- shut the pharmacy PCs down (v36) ----------------
  // No laptop in between: the "pc" edge function sends a signed message over a public relay; the PCs know nothing about this project.
  // The order rule (second PC first, then the Eplus one) is kept by the database, not here.
  Object.assign(X.en, { pcSure: 'Last check: shut THIS LAPTOP down? This is not the pharmacy PCs.', phTitle: 'Shut the pharmacy PCs down', pcOn: 'On', pcAsk: 'Asking…', pcQuiet: 'No answer', pcNot: 'Not connected yet', pcSeen: 'Last answer', pcAll: 'Shut both PCs down', pcSec: 'Shut only the second PC', pcMain: 'The second PC is off: shut the main one',
    pcAskAll: 'The second PC is shut down first, then the main one (Eplus). Anything open and not saved is lost.\n\nIs all Eplus work finished?', pcAskSec: 'Shut the second PC down? Anything open and not saved on it is lost.',
    pcAskMain: 'Are you sure the second PC is really off? The main PC (Eplus) shuts down now and anything not saved is lost.\n\nIs all Eplus work finished?', pcText: 'The second PC goes first, then the main one a minute later. A PC that does not take the order within 2 minutes stays on.',
    pcS_waiting: 'Waiting for the second PC', pcS_sent: 'Order sent', pcS_shutting_down: 'Shutting down', pcS_failed: 'The PC could not shut down', pcS_canceled: 'Stopped: the second PC did not shut down', pcS_expired: 'Not done: the PC did not answer in time',
    pcAgain: 'Ask again' });
  Object.assign(X.ar, { pcSure: 'آخر تأكيد: تقفل اللابتوب نفسه؟ ده مش أجهزة الصيدلية.', phTitle: 'اقفل أجهزة الصيدلية', pcOn: 'شغال', pcAsk: 'بسأله…', pcQuiet: 'مش بيرد', pcNot: 'لسه ماتوصلش', pcSeen: 'آخر رد', pcAll: 'اقفل الجهازين', pcSec: 'اقفل الجهاز الثاني بس', pcMain: 'الثاني مقفول، اقفل الرئيسي',
    pcAskAll: 'الجهاز الثاني هيتقفل الأول، وبعده الرئيسي (بتاع Eplus). أي حاجة مفتوحة ومش محفوظة هتضيع.\n\nشغل Eplus كله خلص؟', pcAskSec: 'تقفل الجهاز الثاني؟ أي حاجة مفتوحة عليه ومش محفوظة هتضيع.',
    pcAskMain: 'متأكد إن الجهاز الثاني مقفول فعلا؟ الجهاز الرئيسي (بتاع Eplus) هيتقفل دلوقتي وأي حاجة مش محفوظة هتضيع.\n\nشغل Eplus كله خلص؟', pcText: 'الثاني بيتقفل الأول، والرئيسي بعده بدقيقة. الجهاز اللي مايستلمش الأمر خلال دقيقتين بيفضل شغال.',
    pcS_waiting: 'مستني الجهاز الثاني', pcS_sent: 'الأمر اتبعت', pcS_shutting_down: 'بيقفل', pcS_failed: 'الجهاز ماعرفش يقفل', pcS_canceled: 'وقف: الجهاز الثاني ماقفلش', pcS_expired: 'ماتنفذش: الجهاز ماردش في الوقت',
    pcAgain: 'اسأل تاني' });
  const pcErr = (m) => (lang !== 'ar' ? m : ({ 'already sent, waiting for the PC': 'الأمر اتبعت قبل كده ومستني الجهاز.', 'the secondary PC must be shut down first': 'لازم الجهاز الثاني يتقفل الأول.', 'the main PC is not connected yet': 'الجهاز الرئيسي لسه ماتوصلش.',
    'the secondary PC is not connected yet': 'الجهاز الثاني لسه ماتوصلش.' })[m] || m);
  async function pcCall(body) {
    const { data, error } = await sb.functions.invoke('pc', { method: 'POST', body });
    if (error) { let m = ''; try { m = (await error.context.json()).error; } catch (e) { /* not JSON */ } throw new Error(m || error.message); }
    return data;
  }
  let pcPing = null, pcT = null;     // pcPing = { local, on: null while asking, then the PCs that answered }
  const pcLater = (ms) => { clearTimeout(pcT); pcT = setTimeout(() => { if (location.hash === '#pcs') route(true); }, ms); };
  function pcAskNow() {
    const p = pcPing = { local: Date.now(), on: null, err: '' };
    pcCall({ action: 'ping' }).then((r) => { p.on = arr(r.on); p.err = arr(r.errors)[0] || ''; }, (e) => { p.on = []; p.err = isNetErr(e) ? t('phoneOff') : e.message; })
      .then(() => { if (location.hash === '#pcs') route(true); });
  }
  async function pcsView() {
    const head = [h('a', { href: '#more', class: 'muted' }, t('back')), h('h1', {}, t('phTitle'))];
    if (!(await isOwner())) return [...head, h('div', { class: 'card' }, t('ntOwner'))];
    if (!pcPing || (pcPing.on && Date.now() - pcPing.local > 60000)) pcAskNow();
    const D = await q(sb.rpc('api_pcs')), asking = !pcPing.on, ms = (x) => (x ? new Date(x).getTime() : 0);
    const last = {}; arr(D.commands).forEach((c) => { last[c.pc_id] = c; });
    const P = {}; arr(D.pcs).forEach((p) => { P[p.id] = p; });
    const live = (c) => !!c && (c.state === 'waiting' || c.state === 'sent');
    const off = (p) => { const c = last[p.id]; return !!c && c.state === 'shutting_down' && ms(p.last_seen) <= ms(c.updated_at); };
    const up = (p) => !off(p) && !asking && pcPing.on.includes(p.id);
    const busyCmd = arr(D.commands).some(live);
    if (busyCmd) pcLater(5000);     // the realtime event redraws sooner; this only catches an order that ran out
    const out = h('div', { class: 'small', dir: 'auto' });
    const act = (label, cls, ask, fn) => h('button', { class: cls, type: 'button', disabled: busyCmd, onclick: async (e) => {
      if (ask && !confirm(ask)) return;
      const b = e.currentTarget; b.disabled = true; writes++; out.className = 'small muted'; out.textContent = '…';
      try { await fn(); route(true); } catch (x) { out.className = 'small bad'; out.textContent = t('ntFail') + ': ' + (isNetErr(x) ? t('phoneOff') : pcErr(x.message)); b.disabled = false; } finally { writes--; } } }, label);
    const shut = (which, secOff) => () => pcCall({ action: 'shutdown', which, eplusDone: which !== 'secondary', secondaryOff: !!secOff });
    const state = (p) => (off(p) ? pill(t('off')) : asking ? pill(t('pcAsk')) : up(p) ? pill(t('pcOn'), 'ok') : !p.last_seen ? pill(t('pcNot')) : pill(t('pcQuiet'), 'warn'));
    const cmdLine = (p) => { const c = last[p.id];
      if (!c || (!live(c) && ms(D.now) - ms(c.created_at) > 12 * 3600000)) return null;
      return h('p', { class: 'small ' + (live(c) ? 'muted' : c.state === 'shutting_down' ? 'ok' : 'bad') }, t('pcS_' + c.state) + ' · ' + fmtTime(c.updated_at)); };
    const S = P.secondary || {}, M = P.main || {}, sIn = !!S.last_seen, mIn = !!M.last_seen, secGone = !asking && !up(S);
    return [...head,
      arr(D.pcs).map((p) => h('div', { class: 'card' }, h('div', { class: 'row' }, h('strong', {}, p.name), state(p)),
        p.last_seen ? h('p', { class: 'small muted' }, t('pcSeen') + ': ' + fmtTime(p.last_seen)) : null, cmdLine(p))),
      h('div', { class: 'card' }, h('p', { class: 'small muted', dir: 'auto' }, t('pcText')),
        !asking && pcPing.err ? h('p', { class: 'small bad', dir: 'auto' }, t('ntFail') + ': ' + pcPing.err) : null,
        h('div', { class: 'actions' },
          sIn && mIn && !secGone ? act(t('pcAll'), 'danger', t('pcAskAll'), shut('all')) : null,
          mIn && secGone && !off(M) ? act(t('pcMain'), 'danger', t('pcAskMain'), shut('main', true)) : null,
          sIn && !off(S) ? act(t('pcSec'), 'quiet', t('pcAskSec'), shut('secondary')) : null,
          act(t('pcAgain'), 'quiet', null, async () => { pcPing = null; }))), out];
  }

  const routes = { today, decide, orders, inbox, ai, eplus: eplusView, more, tasks, report, mizan, notify: notifyView, pcs: pcsView };
  let busy = false, again = false, retryT = null, pollT = null;
  // v25: one timer for the "still working" re-read of the AI and Eplus chats (each redraw used to add another)
  const pollSoon = (hash) => { clearTimeout(pollT); pollT = setTimeout(() => { pollT = null; if (location.hash === hash) route(true); }, 3000); };
  async function route(soft) {
    if (busy) { again = true; return; }
    if (soft && ((view.contains(document.activeElement) && document.activeElement.matches('input, textarea')) || view.dataset.dirty)) { if (!retryT) retryT = setTimeout(() => { retryT = null; route(true); }, 4000); return; }     // v25: one waiting retry, not one per event
    if (!soft) delete view.dataset.dirty;
    busy = true;
    const name = (location.hash || '#today').slice(1);
    const fn = routes[name] || today;
    document.querySelectorAll('.tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === name || ((name === 'tasks' || name === 'mizan' || name === 'notify' || name === 'pcs') && a.dataset.tab === 'more') || (name === 'eplus' && a.dataset.tab === 'ai')));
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
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pc' }, () => { if (location.hash === '#pcs') route(true); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pc_command' }, () => { if (location.hash === '#pcs') route(true); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bridge_status' }, (p) => { setDot(p.new); const n = (location.hash || '#today').slice(1); if (n === 'today' || n === 'more') route(true); })
      .subscribe();
  }
  applyLang();
  // v25: only the first session of this page load draws the page from scratch. Later sign-in events (the browser fires one
  // every time the page comes back to the front, e.g. on return from WhatsApp) refresh softly, so typed text and ticks stay.
  let authed = false;
  sb.auth.onAuthStateChange((ev, session) => {
    if (!session) { authed = false; if (chan) { sb.removeChannel(chan); chan = null; } showLogin(); return; }
    if (ev === 'TOKEN_REFRESHED') return;
    if (authed) { if (!chan) subscribe(); route(true); return; }
    authed = true; $('#tabs').classList.remove('hidden'); subscribe(); route(); pushKeep();
  });
  // 17/12: a clear banner when the laptop link is stale (bridge silent > 2 min) or the live app behind it stopped answering
  // v25: the same check also notices when THIS PHONE cannot reach the server (no network, or the sign-in is no longer
  // accepted): the dot goes red and the banner says so, instead of a green dot over old data. While any banner shows,
  // the buttons that send WhatsApp messages are held back (linkDown): a queued tap would run whenever the link returns.
  let lastOk = 0;
  function setLink(msg) {
    const b = $('#offline'), was = linkDown;
    linkDown = !!msg;
    b.textContent = msg; b.classList.toggle('hidden', !msg); b.classList.toggle('bad', !!msg);
    if (was !== linkDown && authed) route(true);     // the held-back buttons follow the banner
  }
  async function checkStale() {
    if (!authed) return;
    let s = null, td = null;
    try {
      if (navigator.onLine === false) throw new Error('offline');
      s = await syncInfo();
      td = await q(sb.from('view_snapshot').select('data').eq('name', 'today').maybeSingle()).catch(() => null);
      lastOk = Date.now();
    } catch (e) {
      // one failed read right after a good one is a blip: say nothing yet; the next check (20 s) decides
      if (navigator.onLine === false || Date.now() - lastOk > 30000) { $('#dot').className = 'dot bad'; setLink(t('phoneOff')); }
      return;
    }
    setDot(s);
    const now = Date.now(), age = (iso) => (iso ? (now - new Date(iso).getTime()) / 1000 : 1e9);
    const clock = (iso) => (iso ? fmtTime(iso) : '—');
    let msg = '';
    if (age(s && s.at) > 120) msg = t('staleBridge').replace('{t}', clock(s && s.at)).replace('{m}', s && s.at ? Math.round(age(s.at) / 60) : '?');
    else if (td && td.data && age(td.data.at) > 180) { msg = t('staleLive').replace('{t}', clock(td.data.at)); setDot({ at: td.data.at }); }
    setLink(msg);
  }
  setInterval(() => { checkStale().catch(() => {}); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkStale().catch(() => {}); });
  window.addEventListener('offline', () => { checkStale().catch(() => {}); });
  window.addEventListener('online', () => { checkStale().catch(() => {}); });
  setTimeout(() => { checkStale().catch(() => {}); }, 1500);
  // v25: for the update check in boot.js: true only when nothing of his would be lost by a reload (no typed text or
  // ticks on screen, no request on its way, no card edited in the last 2 minutes)
  window.PM_IDLE = () => !view.dataset.dirty && writes === 0 && !busy && Date.now() - lastEditAt > 120000 &&
    !(document.activeElement && document.activeElement.matches && document.activeElement.matches('input, textarea, select')) && !ov.sel.size && !ov.busy;
})();
