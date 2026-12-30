(function(){
  // 1. Scroll-reveal .nf-fx (live hrnewformat.ru assembled-page row-wave)
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fxQueue = [];
  let fxTimer = null;
  function flushFxQueue() {
    if (!fxQueue.length) { fxTimer = null; return; }
    fxQueue.sort((a, b) => Number(a.dataset.fxIdx || 0) - Number(b.dataset.fxIdx || 0));
    const el = fxQueue.shift();
    if (el) el.classList.add('is-visible');
    fxTimer = setTimeout(flushFxQueue, 85);
  }
  const fxIO = ('IntersectionObserver' in window && !reducedMotion)
    ? new IntersectionObserver((entries) => {
        let added = false;
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          const el = e.target;
          fxIO.unobserve(el);
          if (!el.classList.contains('is-visible')) {
            fxQueue.push(el);
            added = true;
          }
        });
        if (added && !fxTimer) {
          fxTimer = setTimeout(flushFxQueue, 16);
        }
      }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' })
    : null;

  let fxSeq = 0;
  function registerFx(list, instantIfVisible) {
    Array.from(list).forEach((el) => {
      if (el.dataset.fxIdx === undefined) el.dataset.fxIdx = String(fxSeq++);
      if (!fxIO) { el.classList.add('is-visible'); return; }
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || (instantIfVisible && r.top < window.innerHeight * 0.92 && r.bottom > 0)) {
        el.classList.add('is-visible');
      } else {
        fxIO.observe(el);
      }
    });
  }
  registerFx(document.querySelectorAll('.nf-fx'), true);
  window.__nfObserve = (els, forceWave) => {
    if (!fxIO) { Array.from(els).forEach(el => el.classList.add('is-visible')); return; }
    if (forceWave) {
      Array.from(els).forEach((el, i) => {
        el.classList.remove('is-visible');
        setTimeout(() => el.classList.add('is-visible'), Math.min(i, 7) * 65 + 20);
      });
    } else {
      registerFx(els, false);
    }
  };

  // 2. Format Selector
  const fsData = [
    {
      rec: true, badge: 'Рекомендуемый формат', model: '0% от оклада', modelNeutral: false, wm: '01',
      t: 'Executive Search / C-Level под ключ',
      d: 'Закрытый поиск лидеров первого эшелона с проверкой управленческих кейсов, цифр P&L и рекомендаций. Подписываем двусторонний NDA до обсуждения деталей компании.',
      scope: 'Закрытый · NDA', speed: 'через 48 часов', assess: 'P&L + кейсы', sla: '4–12 мес.',
      nda: 100, ver: 98,
      n: 'Среднее закрытие по кейсам — 14–24 дня',
      cta: 'Смотреть тарифы →', href: '#tariffs', ghost: false
    },
    {
      rec: false, badge: 'Смежный формат', model: 'Фикс в договоре', modelNeutral: false, wm: '02',
      t: 'Точечный подбор и руководители / РОП',
      d: 'Подходит для закрытия 1–4 ключевых ролей: руководителей отделов продаж, ведущих инженеров, главбухов и экспертов, когда полная закрытость C-Level не требуется.',
      scope: '1–4 позиции', speed: 'через 48 часов', assess: 'STAR + кейсы', sla: '1–9 мес.',
      nda: 70, ver: 92,
      n: 'Фиксированная ставка без процента от оклада',
      cta: 'Перейти к услуге →', href: 'https://hrnewformat.ru/recruitment/tochechnyy-podbor', ghost: true
    },
    {
      rec: false, badge: 'География РФ', model: 'Единое окно', modelNeutral: false, wm: '03',
      t: 'Региональный подбор в 17 городах и РФ',
      d: 'Локальный и удалённый найм в регионах без командировок и местных подрядчиков: закрываем как руководителей филиалов, так и линейные команды в регионах.',
      scope: '17 городов · РФ', speed: 'через 48 часов', assess: 'Видео + кейсы', sla: '1–9 мес.',
      nda: 65, ver: 88,
      n: 'Оптимально при запуске филиала или релокации',
      cta: 'Перейти к услуге →', href: 'https://hrnewformat.ru/recruitment/podbor-personala-v-regionah', ghost: true
    },
    {
      rec: false, badge: 'Альтернатива', model: 'Постоянные расходы', modelNeutral: true, wm: '04',
      t: 'Штатный HR / внутренний рекрутер',
      d: 'Удобно для планового потока типовых вакансий, но при поиске замены действующего топа высок риск утечки информации и потери 2–4 месяцев на холодный поиск.',
      scope: 'Открытый рынок', speed: '3–6 недель', assess: 'Базовый скрининг', sla: 'Без гарантии',
      nda: 35, ver: 45,
      n: 'Подойдёт для рутинного найма без NDA',
      cta: 'Обсудить под NDA →', href: '#estimate', ghost: true
    }
  ];
  const fsBtns = document.querySelectorAll('.ex-fs-item');
  const fsInner = document.getElementById('fsCardInner');
  let fsTimer = null;
  fsBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const d = fsData[Number(btn.dataset.fs)];
      if (!d) return;
      fsBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (fsInner) fsInner.classList.add('is-switching');
      clearTimeout(fsTimer);
      fsTimer = setTimeout(() => {
        const badge = document.getElementById('fsBadge');
        badge.classList.toggle('is-muted', !d.rec);
        document.getElementById('fsBadgeText').textContent = d.badge;
        const model = document.getElementById('fsModel');
        model.textContent = d.model;
        model.classList.toggle('is-neutral', !!d.modelNeutral);
        document.getElementById('fsWm').textContent = d.wm;
        document.getElementById('fsTitle').textContent = d.t;
        document.getElementById('fsDesc').textContent = d.d;
        document.getElementById('fsScope').textContent = d.scope;
        document.getElementById('fsSpeed').textContent = d.speed;
        document.getElementById('fsAssess').textContent = d.assess;
        document.getElementById('fsSla').textContent = d.sla;
        document.getElementById('fsBarNdaTxt').textContent = d.nda + '%';
        document.getElementById('fsBarNda').style.width = d.nda + '%';
        document.getElementById('fsBarVerTxt').textContent = d.ver + '%';
        document.getElementById('fsBarVer').style.width = d.ver + '%';
        document.getElementById('fsNote').textContent = d.n;
        const cta = document.getElementById('fsCta');
        cta.textContent = d.cta;
        cta.href = d.href;
        cta.classList.toggle('is-ghost', !!d.ghost);
        if (fsInner) fsInner.classList.remove('is-switching');
      }, 95);
    });
  });

  // 3. Roles Matrix
  const roles = [
    { idx:'01', cat:'c-level', tag:'C-Level', meta:'NDA · до 12 мес.', isCase:false, cta:'Раздел направления →', url:'https://hrnewformat.ru/podbor-po-otraslyam/podbor-top-menedzherov', name:'CEO / Генеральный директор', desc:'Проверяем подтверждённый P&L, опыт масштабирования и рекомендации собственников. Исключаем «визионеров» без цифр.' },
    { idx:'02', cat:'c-level', tag:'C-Level', meta:'Кейс · 24 дня', isCase:true, cta:'Смотреть кейс CFO →', url:'https://hrnewformat.ru/cases/podbor-finansovogo-direktora', name:'CFO / Финансовый директор', desc:'Сверяем кейсы защиты маржи, казначейства и налоговой безопасности. Фильтруем кандидатов с опытом роста в кризис.' },
    { idx:'03', cat:'c-level', tag:'C-Level', meta:'Кейс · 23 дня', isCase:true, cta:'Смотреть кейс COO →', url:'https://hrnewformat.ru/cases/podbor-operatsionnogo-direktora', name:'COO / Операционный директор', desc:'Оцениваем внедрённые регламенты, KPI и управляемость команд. Отсекаем теоретиков без операционных результатов.' },
    { idx:'04', cat:'c-level', tag:'C-Level', meta:'NDA · 4–12 мес.', isCase:false, cta:'Раздел направления →', url:'https://hrnewformat.ru/podbor-po-otraslyam/podbor-top-menedzherov', name:'CTO / CIO / IT-директор', desc:'Проверяем архитектуру реальных систем, 1С-контур и историю релизов. Разбираем риски переписывания с нуля.' },
    { idx:'05', cat:'func', tag:'Коммерция', meta:'NDA · 3–9 мес.', isCase:false, cta:'Раздел направления →', url:'https://hrnewformat.ru/podbor-po-otraslyam/podbor-spetsialistov-v-sfere-prodazhi-zakupki-torgovlya', name:'CCO / Коммерческий директор', desc:'Анализируем реальную динамику выручки, чек и цикл сделки. Проверяем рекомендации от бывших генеральных директоров.' },
    { idx:'06', cat:'func', tag:'Производство', meta:'Кейс · 14 дней', isCase:true, cta:'Смотреть кейс →', url:'https://hrnewformat.ru/cases/direktor-mebelnogo-proizvodstva', name:'Директор производства', desc:'Разбираем снижение брака, загрузку линий и дисциплину цеха. Только руководители с практикой на площадке.' },
    { idx:'07', cat:'func', tag:'Маркетинг', meta:'NDA · 3–9 мес.', isCase:false, cta:'Раздел направления →', url:'https://hrnewformat.ru/podbor-po-otraslyam/podbor-top-menedzherov', name:'CMO / Директор по маркетингу', desc:'Смотрим окупаемость (ROMI), юнит-экономику и живые кабинеты. Отсекаем тех, кто умеет только тратить бюджет.' },
    { idx:'08', cat:'rare', tag:'Редкая роль', meta:'Срез до договора', isCase:false, cta:'Раздел направления →', url:'https://hrnewformat.ru/podbor-po-otraslyam/podbor-spetsialistov-stroitelstva-i-proyektirovaniya', name:'ГИП / Главный инженер / R&D', desc:'Подтверждаем допуски НОСТРОЙ, отраслевые лицензии и сданные объекты. Срез дефицита делаем до подписания договора.' }
  ];
  const rGrid = document.getElementById('rolesGrid');
  function renderRoles(filter) {
    const items = roles.filter(r => filter === 'all' || r.cat === filter);
    rGrid.setAttribute('data-count', String(items.length));
    rGrid.innerHTML = items.map((r, idx) => {
      const fxDir = (Math.floor(idx / 4) % 2 === 0) ? 'nf-fx-right' : 'nf-fx-left';
      return `
      <a class="ex-role-card nf-fx ${fxDir}${r.isCase ? ' is-case' : ''}" href="${r.url}" target="_blank" rel="noopener">
        <div class="ex-role-top">
          <span class="ex-role-cat"><span class="ex-role-idx">${r.idx}</span><span>/</span><span>${r.tag}</span></span>
          <span class="ex-role-meta${r.isCase ? ' is-case-badge' : ''}">${r.meta}</span>
        </div>
        <div class="ex-role-name">${r.name}</div>
        <div class="ex-role-desc">${r.desc}</div>
        <span class="ex-role-cta">${r.cta}</span>
      </a>`;
    }).join('');
  }
  renderRoles('all');
  if (window.__nfObserve) window.__nfObserve(rGrid.querySelectorAll('.ex-role-card'), false);
  const roleTabs = document.querySelectorAll('.ex-role-tab');
  roleTabs.forEach(tab => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', tab.classList.contains('is-active') ? 'true' : 'false');
    tab.addEventListener('click', () => {
      roleTabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      renderRoles(tab.dataset.rcat);
      if (window.__nfObserve) window.__nfObserve(rGrid.querySelectorAll('.ex-role-card'), true);
    });
  });

  // 4. Blueprint Process
  const wfSteps = [
    { b1:'Этап 01 · В день обращения', b2:'Ваше участие: 40 мин.', b3:'До передачи данных',
       cta:'Запросить NDA и бриф →',
       t:'Двусторонний NDA и калибровка задачи',
       d:'Фиксируем целевые метрики роли, границы бюджета, управленческий стиль компании и критерии недопуска. Подписываем NDA до передачи внутренних материалов.',
       out:'Карта компетенций, NDA и смета в рублях',
       chk:['Подписание двустороннего NDA','Сверка реальных зарплатных вилок рынка','Фиксация KPI на 3–6–12 месяцев'] },
    { b1:'Этап 02 · Дни 1–2', b2:'Без вашего участия', b3:'Без раскрытия бренда',
       cta:'Обсудить картирование →',
       t:'Закрытое картирование целевого рынка',
       d:'Определяем релевантные компании-сегменты и профили в закрытой базе 38\u00A0759+ анкет. Согласуем приоритетные каналы и анонимные публикации без раскрытия названия компании.',
       out:'Лонг-лист профилей и стратегия контакта',
       chk:['Приоритет кандидатам с подтверждённым масштабом','Zero-утечек: название компании скрыто','Фильтр по отрасли, чеку и формату работы'] },
    { b1:'Этап 03 · Через 48 часов', b2:'Первые профили', b3:'Только проверенные профили',
       cta:'Запросить первые профили →',
       t:'Конфиденциальный контакт и интерес',
       d:'Выходим на потенциальных финалистов аккуратно и лично, проверяем текущую мотивацию, амбиции и готовность рассматривать предложение.',
       out:'Первые 2–3 тёплых профиля через 48 часов',
       chk:['Только личное общение без массовых рассылок','Сверка ожиданий по компенсации и бонусам','Защита бренда заказчика на первом касании'] },
    { b1:'Этап 04 · Дни 5–14', b2:'Встречи с финалистами', b3:'Сверка рекомендаций',
       cta:'Обсудить критерии оценки →',
       t:'Видеоинтервью, цифры и рекомендации',
       d:'Проверяем реальные кейсы P&L, управленческие решения, причины переходов и рекомендации с прошлых мест (с согласия кандидата).',
       out:'Шорт-лист с HR-досье и проверкой рисков',
       chk:['Подтверждение результатов по цифрам','Сбор рекомендаций от прежних руководителей','Краткий разбор сильных сторон и рисков'] },
    { b1:'Этап 05 · Финал и SLA', b2:'Защита 4–12 мес.', b3:'Гарантия замены 4–12 мес.',
       cta:'Зафиксировать условия SLA →',
       t:'Оффер, выход и сопровождение',
       d:'Помогаем сбалансировать структуру оффера, контролируем выход на работу и остаёмся на связи весь гарантийный срок.',
       out:'Руководитель в штате + гарантия замены',
       chk:['Сопровождение переговоров по офферу','Чек-ин на 1-й, 3-й и 6-й месяц','Бесплатная замена по SLA до 12 месяцев'] }
  ];
  let wfIdx = 0, wfPlaying = true, wfRaf = null, wfLastTs = 0, wfElapsed = 0;
  const WF_STEP_MS = 20000;
  const wfNodeEls = Array.from(document.querySelectorAll('.wf-node'));
  const wfMobEls = Array.from(document.querySelectorAll('.wf-mob-tab'));
  const wfPathEl = document.getElementById('wfPathActive');
  const wfDotEl = document.getElementById('wfActiveDot');
  const wfRingEl = document.getElementById('wfRingFill');
  const wfPctEl = document.getElementById('wfPct');
  const wfDivBar = document.getElementById('wfDividerBar');
  const wfPathLen = (wfPathEl && typeof wfPathEl.getTotalLength === 'function') ? wfPathEl.getTotalLength() : 0;
  if (wfPathEl && wfPathLen) wfPathEl.style.strokeDasharray = `${wfPathLen}`;

  function updateWfProgress(progress01) {
    const p = Math.max(0, Math.min(1, progress01));
    const totalPct = Math.min(100, (wfIdx + p) * 20);
    if (wfPctEl) wfPctEl.textContent = `${Math.round(totalPct)}%`;
    if (wfRingEl) {
      const circ = 94.25;
      wfRingEl.setAttribute('stroke-dashoffset', (circ * (1 - totalPct / 100)).toFixed(2));
    }
    if (wfDivBar) wfDivBar.style.width = `${totalPct.toFixed(2)}%`;
    if (wfPathEl && wfPathLen) {
      // Smoothly travel from current node fraction to next node fraction (for step 05 hold at 1.0)
      const startFrac = wfIdx / 4;
      const endFrac = wfIdx < 4 ? (wfIdx + 1) / 4 : 1;
      const frac = wfIdx < 4 ? (startFrac + (endFrac - startFrac) * p) : 1;
      wfPathEl.style.strokeDashoffset = `${(wfPathLen * (1 - frac)).toFixed(2)}`;
      if (wfDotEl) {
        const pt = wfPathEl.getPointAtLength(wfPathLen * frac);
        wfDotEl.setAttribute('cx', pt.x.toFixed(1));
        wfDotEl.setAttribute('cy', pt.y.toFixed(1));
        wfDotEl.style.opacity = (wfIdx === 4 && p > 0.96) ? '0' : '1';
      }
    }
  }

  function renderWf(i, resetElapsed = true) {
    wfIdx = (i + wfSteps.length) % wfSteps.length;
    if (resetElapsed) wfElapsed = 0;
    const s = wfSteps[wfIdx];
    wfNodeEls.forEach((n, idx) => {
      const done = idx < wfIdx;
      const active = idx === wfIdx;
      n.classList.toggle('is-active', active);
      n.classList.toggle('is-done', done);
      const box = n.querySelector('.wf-node-box');
      if (box) box.textContent = done ? '✓' : `0${idx + 1}`;
    });
    wfMobEls.forEach((t, idx) => t.classList.toggle('is-active', idx === wfIdx));
    document.getElementById('wfCounter').textContent = `0${wfIdx + 1} / 05`;
    document.getElementById('wfBadge1').textContent = s.b1;
    document.getElementById('wfBadge2').textContent = s.b2;
    const b3El = document.getElementById('wfBadge3');
    if (b3El) b3El.textContent = s.b3;
    document.getElementById('wfTitle').textContent = s.t;
    document.getElementById('wfDesc').textContent = s.d;
    document.getElementById('wfOut').textContent = s.out;
    const ctaEl = document.getElementById('wfCta');
    if (ctaEl) {
      ctaEl.setAttribute('data-prefill', `Executive Search · Этап 0${wfIdx + 1}: ${s.t}`);
      ctaEl.textContent = s.cta;
    }
    document.getElementById('wfChecks').innerHTML = s.chk.map((c, ci) => `<div class="wf-chk-card"><span class="wf-chk-main"><span class="wf-chk-ico">✓</span><span>${c}</span></span><span class="wf-chk-code">0${wfIdx + 1}.${ci + 1}</span></div>`).join('');
    updateWfProgress(wfElapsed / WF_STEP_MS);
  }

  function wfTick(ts) {
    if (!wfPlaying) { wfRaf = null; return; }
    if (!wfLastTs) wfLastTs = ts;
    const dt = Math.min(120, ts - wfLastTs);
    wfLastTs = ts;
    wfElapsed += dt;
    if (wfElapsed >= WF_STEP_MS) {
      wfElapsed = 0;
      renderWf(wfIdx + 1, false);
    } else {
      updateWfProgress(wfElapsed / WF_STEP_MS);
    }
    wfRaf = requestAnimationFrame(wfTick);
  }

  function startWf() {
    if (wfRaf) cancelAnimationFrame(wfRaf);
    wfRaf = null;
    if (!wfPlaying) return;
    wfLastTs = 0;
    wfRaf = requestAnimationFrame(wfTick);
  }

  document.querySelectorAll('.wf-node, .wf-mob-tab').forEach(t => t.addEventListener('click', () => {
    renderWf(Number(t.dataset.wf), true);
    if (wfPlaying) startWf();
  }));
  document.getElementById('wfPrev').addEventListener('click', () => {
    renderWf(wfIdx - 1, true);
    if (wfPlaying) startWf();
  });
  document.getElementById('wfNext').addEventListener('click', () => {
    renderWf(wfIdx + 1, true);
    if (wfPlaying) startWf();
  });
  document.getElementById('wfPlay').addEventListener('click', (e) => {
    wfPlaying = !wfPlaying;
    e.currentTarget.classList.toggle('is-paused', !wfPlaying);
    document.getElementById('wfPlayLbl').textContent = wfPlaying ? 'Пауза' : 'Авто';
    if (wfPlaying) startWf();
    else if (wfRaf) { cancelAnimationFrame(wfRaf); wfRaf = null; }
  });
  renderWf(0, true);
  startWf();

  // 4b. Compare — Live Gap Chart + Boardroom Matrix
  (function() {
    const fmtN = n => Math.round(n).toLocaleString('ru-RU');
    let curSal = 500000;
    let curFix = 160000;
    const salLbl = document.getElementById('cmpSalLbl');
    const saveEl = document.getElementById('cmpSaveRange');
    const mktEl = document.getElementById('cmpMktVal');
    const ratioEl = document.getElementById('cmpRatio');
    const costEl = document.getElementById('cmpCellCost');
    const matFix = document.getElementById('cmpMatFix');
    const fixValEl = document.getElementById('cmpFixVal');
    const fixSubEl = document.getElementById('cmpFixSub');
    const tierNote = document.getElementById('cmpTierNote');
    const barFix = document.getElementById('cmpBarFix');
    const bracket = document.getElementById('cmpBracket');
    const slider = document.getElementById('cmpSalSlider');
    const sliderVal = document.getElementById('cmpSliderVal');

    function tierFor(sal) {
      if (sal <= 300000) {
        return {
          fix: 110000,
          fixTxt: '110 000 ₽',
          fixSub: 'РОП / рук. отдела · фикс',
          matHtml: '<strong>110 000 ₽ фиксом</strong> — тариф РОП / рук. отдела',
          note: 'Для окладов до 300 000 ₽/мес. применяется тариф «Руководитель отдела / РОП» — 110 000 ₽ (базовый C-Level — от 160 000 ₽).',
          cls: 'is-rop'
        };
      }
      if (sal >= 1200000) {
        return {
          fix: 160000,
          fixTxt: 'от 160 000 ₽',
          fixSub: 'База · CEO/СД по оценке',
          matHtml: '<strong>От 160 000 ₽ фиксом</strong> — CEO / СД по оценке',
          note: 'Для ролей CEO и совета директоров с окладом от 1,2 млн ₽/мес. смета фиксируется до старта по индивидуальной оценке (ориентир ниже — от базовой ставки 160 000 ₽).',
          cls: 'is-warn'
        };
      }
      return {
        fix: 160000,
        fixTxt: '160 000 ₽',
        fixSub: 'Базовый C-Level · фикс',
        matHtml: '<strong>От 160 000 ₽ фиксом</strong> — 0% от годового дохода',
        note: 'Базовый тариф C-Level (CFO, COO, CTO, CCO, CMO, HRD) — фиксированная ставка 160 000 ₽ в договоре.',
        cls: ''
      };
    }

    function animateRange(el, fromA, toA, fromB, toB, suffix, ms = 400) {
      if (!el) return;
      const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / ms);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = `${fmtN(fromA + (toA - fromA) * e)} – ${fmtN(fromB + (toB - fromB) * e)}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function syncSalUI(sal) {
      if (slider) slider.value = sal;
      if (sliderVal) sliderVal.textContent = `${fmtN(sal)} ₽`;
      {
        const _s = document.getElementById('cmpSalSlider');
        if (_s) {
          const _min = Number(_s.min || 200000);
          const _max = Number(_s.max || 2000000);
          const _val = Number(_s.value || 500000);
          const _pct = Math.max(0, Math.min(100, ((_val - _min) / (_max - _min)) * 100));
          _s.style.background = `linear-gradient(90deg, #E83E14 0%, #E83E14 ${_pct}%, rgba(255,255,255,0.16) ${_pct}%, rgba(255,255,255,0.16) 100%)`;
        }
      }
      document.querySelectorAll('#exCmpSal .ex-cmp-sal-btn').forEach(b => {
        b.classList.toggle('is-active', Number(b.dataset.sal) === sal);
      });
    }

    function applyCmp(sal, animate = true) {
      const t = tierFor(sal);
      const oldLow = curSal * 12 * 0.15, oldHi = curSal * 12 * 0.20;
      const low = sal * 12 * 0.15, hi = sal * 12 * 0.20;
      const rLow = (low / t.fix).toFixed(1).replace('.', ',');
      const rHi = (hi / t.fix).toFixed(1).replace('.', ',');

      if (salLbl) salLbl.textContent = `${fmtN(sal)} ₽/мес.`;
      if (animate) {
        animateRange(saveEl, Math.max(0, oldLow - curFix), Math.max(0, low - t.fix), Math.max(0, oldHi - curFix), Math.max(0, hi - t.fix), ' ₽');
        animateRange(mktEl, oldLow, low, oldHi, hi, ' ₽');
      } else {
        if (saveEl) saveEl.textContent = `${fmtN(Math.max(0, low - t.fix))} – ${fmtN(Math.max(0, hi - t.fix))} ₽`;
        if (mktEl) mktEl.textContent = `${fmtN(low)} – ${fmtN(hi)} ₽`;
      }
      if (ratioEl) ratioEl.textContent = `×${rLow}–${rHi} дешевле комиссии`;
      if (costEl) costEl.textContent = `${fmtN(low)} – ${fmtN(hi)} ₽ при окладе ${fmtN(sal)} ₽/мес.`;
      if (fixValEl) fixValEl.textContent = t.fixTxt;
      if (fixSubEl) fixSubEl.textContent = t.fixSub;
      if (matFix) matFix.innerHTML = t.matHtml;
      if (tierNote) {
        tierNote.textContent = t.note;
        tierNote.className = 'ex-cmp-tier-note' + (t.cls ? ' ' + t.cls : '');
      }
      const fixPct = Math.max(3, Math.min(45, (t.fix / hi) * 100));
      if (barFix) barFix.style.width = `${fixPct.toFixed(1)}%`;
      if (bracket) {
        bracket.style.left = `${fixPct.toFixed(1)}%`;
        bracket.style.width = `${(100 - fixPct).toFixed(1)}%`;
      }
      curSal = sal;
      curFix = t.fix;
    }

    document.querySelectorAll('#exCmpSal .ex-cmp-sal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sal = Number(btn.dataset.sal);
        syncSalUI(sal);
        applyCmp(sal, true);
      });
    });
    if (slider) {
      slider.addEventListener('input', () => {
        const sal = Number(slider.value);
        syncSalUI(sal);
        applyCmp(sal, false);
      });
    }

    document.querySelectorAll('#exCmpMatrix .ex-cmp-mc[data-row]').forEach(c => {
      c.addEventListener('mouseenter', () => {
        document.querySelectorAll(`#exCmpMatrix .ex-cmp-mc[data-row="${c.dataset.row}"]`).forEach(x => x.classList.add('is-hover'));
      });
      c.addEventListener('mouseleave', () => {
        document.querySelectorAll('#exCmpMatrix .is-hover').forEach(x => x.classList.remove('is-hover'));
      });
    });
  })();

  // 5. Estimate Configurator (2-column Boardroom + Multi-Role Estimate)
  (() => {
    const SLA_STEP_PRICE = 15000;
    const TOP_CHIPS_COUNT = 5;
    const DISC_MIN_FIXED = 2; // Вариант 2: от 2 любых руководящих позиций с фикс-ставкой

    const tiersCfg = {
      rop:    { label:'РОП / рук. отдела', price:110000, mktSalary:250000, slaBase:3, slaMax:9 },
      clevel: { label:'Executive Search / C-Level', price:160000, mktSalary:500000, slaBase:4, slaMax:12 },
      ceo:    { label:'CEO / Совет директоров', price:0, mktSalary:700000, slaBase:4, slaMax:12 },
      rare:   { label:'Редкий отраслевой эксперт', price:0, mktSalary:450000, slaBase:4, slaMax:12 }
    };

    const subRolesByTier = {
      clevel: [
        { id:'cfo',      label:'CFO / Финдиректор',      salary:500000 },
        { id:'coo',      label:'COO / Операционный',     salary:450000 },
        { id:'cto',      label:'CTO / IT-директор',      salary:550000 },
        { id:'cco',      label:'CCO / Коммерческий',     salary:450000 },
        { id:'prod',     label:'Директор производства',  salary:350000 },
        { id:'cmo',      label:'CMO / Маркетинг',        salary:400000 },
        { id:'hrd',      label:'HRD / Персонал',         salary:350000 },
        { id:'ved',      label:'Директор по ВЭД',        salary:400000 },
        { id:'log_dir',  label:'Директор по логистике',  salary:380000 },
        { id:'tech_dir', label:'Технический директор',   salary:420000 },
        { id:'branch_d', label:'Директор филиала',       salary:350000 },
        { id:'dev_dir',  label:'Директор по развитию',   salary:400000 }
      ],
      rop: [
        { id:'rop_sales', label:'РОП / отдел продаж',          salary:250000 },
        { id:'rop_mkt',   label:'Рук. маркетинга',             salary:220000 },
        { id:'rop_proc',  label:'Рук. отдела закупок',         salary:200000 },
        { id:'rop_acc',   label:'Главный бухгалтер',           salary:200000 },
        { id:'rop_hr',    label:'Рук. HR-отдела',              salary:180000 },
        { id:'rop_log',   label:'Рук. логистики',              salary:200000 },
        { id:'rop_wh',    label:'Начальник склада',            salary:160000 },
        { id:'rop_prod',  label:'Начальник производства',      salary:210000 },
        { id:'rop_eng',   label:'Главный инженер',             salary:230000 },
        { id:'rop_jur',   label:'Рук. юр. отдела',             salary:220000 },
        { id:'rop_br',    label:'Рук. филиала',                salary:220000 },
        { id:'rop_it',    label:'Рук. IT / проект-офиса',      salary:260000 }
      ],
      ceo: [
        { id:'ceo_gen',   label:'CEO / Генеральный директор',  salary:700000 },
        { id:'ceo_exec',  label:'Исполнительный директор',     salary:500000 },
        { id:'ceo_mp',    label:'Управляющий партнёр',         salary:650000 },
        { id:'ceo_ind',   label:'Независимый директор / СД',   salary:450000 },
        { id:'ceo_chair', label:'Председатель правления',      salary:750000 }
      ],
      rare: [
        { id:'rare_gip',   label:'ГИП / Главный конструктор',       salary:350000 },
        { id:'rare_ciso',  label:'CISO / Директор по ИБ',           salary:500000 },
        { id:'rare_1c',    label:'Архитектор 1С / ERP (Head)',      salary:420000 },
        { id:'rare_vpe',   label:'VP Engineering / R&D Director',   salary:550000 },
        { id:'rare_eng',   label:'Главный технолог / инженер',      salary:350000 },
        { id:'rare_med',   label:'Главный врач / Меддиректор',      salary:400000 },
        { id:'rare_ai',    label:'Chief Data / AI Officer',         salary:550000 },
        { id:'rare_qms',   label:'Директор по качеству / СМК',      salary:340000 }
      ]
    };

    const tierSubLabels = {
      clevel: 'Уточните директора (меняет ориентир потерь простоя)',
      rop:    'Уточните руководителя (меняет ориентир потерь простоя)',
      ceo:    'Уточните роль первого лица (меняет ориентир потерь простоя)',
      rare:   'Уточните редкую руководящую роль (оценка до договора)'
    };

    const state = {
      tier: 'clevel',
      sub: 'cfo',
      expanded: false,
      customMode: false,
      customText: '',
      slaMonths: 4,
      qty: 1,
      region: false,
      urgentNda: false,
      cart: []
    };

    const fmt = n => n.toLocaleString('ru-RU') + ' ₽';
    let lastCopyText = '';
    const el = id => document.getElementById(id);

    function buildCurrentItem() {
      const t = tiersCfg[state.tier];
      const subList = subRolesByTier[state.tier] || [];
      const subObj = !state.customMode ? subList.find(x => x.id === state.sub) : null;
      const customVal = state.customText.trim();

      let title = t.label;
      let refSalary = t.mktSalary;
      if (state.customMode) {
        title = customVal ? `${customVal}${state.tier === 'clevel' ? ' (C-Level)' : ''}` : `Другая роль (${t.label})`;
      } else if (subObj) {
        title = state.tier === 'clevel' ? `${subObj.label} (C-Level)` : subObj.label;
        refSalary = subObj.salary;
      }

      const slaMonths = Math.max(t.slaBase, Math.min(t.slaMax, state.slaMonths));
      const extraMonths = Math.max(0, slaMonths - t.slaBase);
      const slaUnitAdd = t.price ? extraMonths * SLA_STEP_PRICE : 0;

      return {
        tier: state.tier,
        title,
        qty: state.qty,
        slaMonths,
        slaBase: t.slaBase,
        extraMonths,
        unitBase: t.price,
        slaUnitAdd,
        refSalary
      };
    }

    function renderSubroles() {
      const list = subRolesByTier[state.tier] || [];
      el('estSubrolesWrap').hidden = false;
      el('estSubrolesLbl').textContent = tierSubLabels[state.tier] || 'Уточните должность';

      if (!state.customMode && !list.some(item => item.id === state.sub)) {
        state.sub = list[0] ? list[0].id : '';
      }

      const selIdx = list.findIndex(item => item.id === state.sub);
      const mustShowAll = state.expanded || selIdx >= TOP_CHIPS_COUNT;
      const visible = mustShowAll ? list : list.slice(0, TOP_CHIPS_COUNT);
      const hiddenCount = Math.max(0, list.length - TOP_CHIPS_COUNT);

      let chipsHtml = visible
        .map(item => `<button class="est-chip ${(!state.customMode && item.id === state.sub) ? 'is-active' : ''}" type="button" data-sub="${item.id}">${item.label}</button>`)
        .join('');

      if (hiddenCount > 0) {
        chipsHtml += `<button class="est-chip-more" type="button" id="estMoreRolesBtn">${mustShowAll ? 'Свернуть' : `Ещё роли +${hiddenCount}`}</button>`;
      }
      chipsHtml += `<button class="est-chip-more ${state.customMode ? 'is-active' : ''}" type="button" id="estCustomBtn">Другая роль</button>`;

      const listEl = el('estSubrolesList');
      listEl.innerHTML = chipsHtml;

      listEl.querySelectorAll('.est-chip').forEach(ch => {
        ch.addEventListener('click', () => {
          state.customMode = false;
          state.sub = ch.dataset.sub;
          updateEst();
        });
      });

      const moreBtn = el('estMoreRolesBtn');
      if (moreBtn) {
        moreBtn.addEventListener('click', () => {
          state.expanded = !mustShowAll;
          renderSubroles();
        });
      }

      el('estCustomBtn').addEventListener('click', () => {
        state.customMode = !state.customMode;
        updateEst();
        if (state.customMode) {
          setTimeout(() => el('estCustomInput').focus(), 20);
        }
      });

      el('estCustomWrap').hidden = !state.customMode;
    }

    function syncActiveClasses() {
      document.querySelectorAll('.est-tier-btn').forEach(b => b.classList.toggle('is-active', b.dataset.tier === state.tier));
      const regBtn = el('togRegion');
      const urgBtn = el('togUrgent');
      regBtn.classList.toggle('is-on', state.region);
      regBtn.setAttribute('aria-pressed', String(state.region));
      urgBtn.classList.toggle('is-on', state.urgentNda);
      urgBtn.setAttribute('aria-pressed', String(state.urgentNda));
    }

    function updateEst() {
      syncActiveClasses();
      renderSubroles();

      const t = tiersCfg[state.tier];
      if (state.slaMonths < t.slaBase) state.slaMonths = t.slaBase;
      if (state.slaMonths > t.slaMax) state.slaMonths = t.slaMax;
      const current = buildCurrentItem();

      // Controls readout (always reflects the active role being configured on the left)
      el('slaVal').textContent = `${current.slaMonths} мес.`;
      el('slaMinus').disabled = current.slaMonths <= t.slaBase;
      el('slaPlus').disabled = current.slaMonths >= t.slaMax;

      const slaSubEl = el('estSlaSub');
      const slaRateHint = el('estSlaRateHint');
      if (!t.price) {
        slaRateHint.textContent = 'По согласованию';
        slaSubEl.textContent = current.extraMonths > 0
          ? `+${current.extraMonths} мес. сверх базы · оценивается до договора`
          : `База ${t.slaBase} мес. · максимум ${t.slaMax} мес.`;
        slaSubEl.className = 'est-sla-sub';
      } else if (current.extraMonths > 0) {
        slaRateHint.textContent = '+15 000 ₽ / мес.';
        slaSubEl.textContent = `+${current.extraMonths} мес. × 15 000 ₽ = +${fmt(current.slaUnitAdd)} за позицию`;
        slaSubEl.className = 'est-sla-sub is-add';
      } else {
        slaRateHint.textContent = '+15 000 ₽ / мес.';
        slaSubEl.textContent = `В базе включено ${t.slaBase} мес. · максимум ${t.slaMax} мес.`;
        slaSubEl.className = 'est-sla-sub';
      }

      el('qtyVal').textContent = state.qty;
      el('qtyMinus').disabled = state.qty <= 1;
      el('qtyPlus').disabled = state.qty >= 10;

      // Determine active estimate items: saved cart when multi-role mode is active, otherwise current selection
      const isCart = state.cart.length > 0;
      const items = isCart ? state.cart : [current];

      let fixedQty = 0;
      let fixedBaseSum = 0;
      let fixedSlaSum = 0;
      let customCount = 0;
      let totalDailyLoss = 0;
      let totalPositions = 0;

      items.forEach(it => {
        totalPositions += it.qty;
        totalDailyLoss += Math.round((it.refSalary * 1.5) / 30) * it.qty;
        if (it.unitBase > 0) {
          fixedQty += it.qty;
          fixedBaseSum += it.unitBase * it.qty;
          fixedSlaSum += it.slaUnitAdd * it.qty;
        } else {
          customCount += it.qty;
        }
      });

      const rawFixedSum = fixedBaseSum + fixedSlaSum;
      const hasDisc = fixedQty >= DISC_MIN_FIXED;
      const finalFixedSum = hasDisc ? Math.round(rawFixedSum * 0.9) : rawFixedSum;
      const discSum = rawFixedSum - finalFixedSum;

      // Discount nudges on left panel
      const qtySubEl = el('estQtySub');
      const discHint = el('estDiscHint');
      if (hasDisc) {
        qtySubEl.textContent = `Скидка −10% активна (${fixedQty} фикс. поз.)`;
        qtySubEl.className = 'est-sla-sub is-ok';
        discHint.textContent = `Скидка −10% активна (от ${DISC_MIN_FIXED} фикс. поз.)`;
        discHint.className = 'est-hint';
      } else if (fixedQty === 1) {
        qtySubEl.textContent = 'Добавьте ещё 1 фикс. позицию — будет −10%';
        qtySubEl.className = 'est-sla-sub';
        discHint.textContent = `Скидка −10% от ${DISC_MIN_FIXED} любых фикс. позиций`;
        discHint.className = 'est-hint is-muted';
      } else {
        qtySubEl.textContent = 'От 1 до 10 позиций';
        qtySubEl.className = 'est-sla-sub';
        discHint.textContent = 'Индивидуальный расчёт до договора';
        discHint.className = 'est-hint is-muted';
      }

      // Vacancy Cost slider readout
      const days = Number(el('delaySlider').value);
      el('delayDays').textContent = `${days} дней`;
      {
        const s = el('delaySlider');
        const min = Number(s.min || 14);
        const max = Number(s.max || 90);
        const pct = Math.max(0, Math.min(100, ((days - min) / (max - min)) * 100));
        s.style.background = `linear-gradient(90deg, #E83E14 0%, #E83E14 ${pct}%, rgba(255,255,255,0.16) ${pct}%, rgba(255,255,255,0.16) 100%)`;
      }
      const totalLoss = totalDailyLoss * days;
      el('delayLoss').textContent = '~' + fmt(totalLoss);
      if (isCart && totalPositions > 1) {
        el('delayNote').innerHTML = `Суммарный ориентир по ${totalPositions} поз.: <strong>~${fmt(totalDailyLoss)}/день</strong> (оклад × 1,5 / 30 дн. — условная оценка вклада ролей).`;
      } else {
        el('delayNote').innerHTML = `Ориентир: <strong>~${fmt(totalDailyLoss)}/день</strong> (оклад ${fmt(items[0].refSalary)} × 1,5 / 30 дн. — условная оценка упущенного вклада роли).`;
      }

      // Build right receipt
      const rcLinesEl = el('rcLines');
      const badge = el('rcBadge');
      const cta = el('estCta');
      let htmlLines = '';
      const copyLines = ['Смета HR NEW FORMAT (Executive Search)'];
      const prefillParts = [];

      if (isCart) {
        htmlLines += `<div class="est-rc-cart-bar"><span>В смете: ${totalPositions} поз.</span><button type="button" class="est-rc-clear" id="estClearCart">Очистить</button></div>`;
        state.cart.forEach((it, idx) => {
          const slaTxt = it.extraMonths > 0 ? `SLA ${it.slaMonths} мес. (+${it.extraMonths} мес.)` : `SLA ${it.slaMonths} мес. (база)`;
          const linePrice = it.unitBase > 0 ? fmt((it.unitBase + it.slaUnitAdd) * it.qty) : 'По оценке';
          htmlLines += `<div class="est-rc-item">
            <div class="est-rc-item-left"><span>${it.title} × ${it.qty}</span><small>${slaTxt}</small></div>
            <div class="est-rc-item-right"><strong>${linePrice}</strong><button type="button" class="est-rc-rm" data-idx="${idx}" aria-label="Удалить позицию">×</button></div>
          </div>`;
          copyLines.push(`• ${it.title} × ${it.qty} · ${slaTxt} — ${linePrice}`);
          prefillParts.push(`${it.title} × ${it.qty} (SLA ${it.slaMonths} мес.)`);
        });
        if (hasDisc) {
          htmlLines += `<div class="est-rc-row is-disc"><span>Скидка за команду −10%</span><strong>−${fmt(discSum)}</strong></div>`;
          copyLines.push(`• Скидка за команду: −10% (−${fmt(discSum)})`);
        }
        htmlLines += `<div class="est-rc-row is-inc"><span>Двусторонний NDA и сверка рекомендаций</span><strong>0 ₽</strong></div>`;
        if (state.region) htmlLines += `<div class="est-rc-row is-inc"><span>Поиск в регионах / релокация</span><strong>В бриф</strong></div>`;
        if (state.urgentNda) htmlLines += `<div class="est-rc-row is-inc"><span>Старт без раскрытия бренда</span><strong>NDA</strong></div>`;
        htmlLines += `<div class="est-rc-draft">Выбран слева: <strong>${current.title} × ${current.qty}</strong> — нажмите «+ Добавить», чтобы включить в расчёт.</div>`;
      } else {
        const it = current;
        if (!it.unitBase) {
          htmlLines += `<div class="est-rc-row"><span>${it.title} × ${it.qty}</span><strong>По оценке</strong></div>`;
          htmlLines += `<div class="est-rc-row ${it.extraMonths ? '' : 'is-inc'}"><span>Гарантия SLA · ${it.slaMonths} мес.${it.extraMonths ? ` (+${it.extraMonths} мес.)` : ' (база)'}</span><strong>${it.extraMonths ? 'По оценке' : 'В базе'}</strong></div>`;
          htmlLines += `<div class="est-rc-row is-inc"><span>Двусторонний NDA и сверка рекомендаций</span><strong>Включено</strong></div>`;
          copyLines.push(`• Роль: ${it.title} × ${it.qty}`);
          copyLines.push(`• SLA: ${it.slaMonths} мес.`);
        } else {
          htmlLines += `<div class="est-rc-row"><span>${it.title} × ${it.qty}</span><strong>${fmt(fixedBaseSum)}</strong></div>`;
          if (fixedSlaSum > 0) {
            htmlLines += `<div class="est-rc-row"><span>Доп. SLA +${it.extraMonths} мес. (итого ${it.slaMonths} мес.)</span><strong>+${fmt(fixedSlaSum)}</strong></div>`;
          } else {
            htmlLines += `<div class="est-rc-row is-inc"><span>Гарантия SLA · ${it.slaMonths} мес. (база)</span><strong>0 ₽</strong></div>`;
          }
          if (hasDisc) {
            htmlLines += `<div class="est-rc-row is-disc"><span>Скидка за команду −10%</span><strong>−${fmt(discSum)}</strong></div>`;
          }
          htmlLines += `<div class="est-rc-row is-inc"><span>Двусторонний NDA и сверка рекомендаций</span><strong>0 ₽</strong></div>`;
          copyLines.push(`• Роль: ${it.title} × ${it.qty} (${fmt(fixedBaseSum)})`);
          copyLines.push(`• SLA: ${it.slaMonths} мес. (${fixedSlaSum ? '+' + fmt(fixedSlaSum) : 'в базе'})`);
          if (hasDisc) copyLines.push(`• Скидка за команду: −10% (−${fmt(discSum)})`);
        }
        if (state.region) htmlLines += `<div class="est-rc-row is-inc"><span>Поиск в регионах / релокация</span><strong>В бриф</strong></div>`;
        if (state.urgentNda) htmlLines += `<div class="est-rc-row is-inc"><span>Старт без раскрытия бренда</span><strong>NDA</strong></div>`;
        prefillParts.push(`${it.title} × ${it.qty} (SLA ${it.slaMonths} мес.)`);
      }

      rcLinesEl.innerHTML = htmlLines;

      // Wire remove / clear inside cart
      const clr = el('estClearCart');
      if (clr) {
        clr.addEventListener('click', () => {
          state.cart = [];
          updateEst();
        });
      }
      rcLinesEl.querySelectorAll('.est-rc-rm').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.idx);
          state.cart.splice(i, 1);
          updateEst();
        });
      });

      // Totals, badge, CTA
      const notes = [];
      if (state.urgentNda) notes.push('под NDA');
      if (state.region) notes.push('регионы/релокация');
      if (hasDisc) notes.push('скидка −10%');
      const noteStr = notes.length ? ` · ${notes.join(', ')}` : '';
      if (notes.length) copyLines.push(`• Условия: ${notes.join(', ')}`);

      if (finalFixedSum > 0 && customCount > 0) {
        const pbDays = Math.max(1, Math.round(finalFixedSum / Math.max(1, totalDailyLoss)));
        el('estTotal').textContent = fmt(finalFixedSum);
        el('estSub').textContent = `+ ${customCount} поз. по оценке · оплата в 2 этапа по ЭДО`;
        el('delayPayback').textContent = `~${pbDays} дн.`;
        badge.textContent = hasDisc ? 'Команда −10%' : 'Смешанная смета';
        badge.className = 'est-rc-badge';
        cta.textContent = 'Зафиксировать смету →';
        cta.dataset.prefill = `Executive Search · ${prefillParts.join('; ')}${noteStr} · ${fmt(finalFixedSum)} + ${customCount} поз. по оценке`;
        copyLines.push(`• Итого фикс: ${fmt(finalFixedSum)} + ${customCount} поз. по оценке (оплата в 2 этапа по ЭДО)`);
      } else if (finalFixedSum > 0) {
        const pbDays = Math.max(1, Math.round(finalFixedSum / Math.max(1, totalDailyLoss)));
        el('estTotal').textContent = fmt(finalFixedSum);
        el('estSub').textContent = '0% от оклада · оплата в 2 этапа по договору и ЭДО';
        el('delayPayback').textContent = `~${pbDays} дн.`;
        if (hasDisc) {
          badge.textContent = state.urgentNda ? 'Команда −10% · NDA' : 'Команда −10%';
        } else if (state.urgentNda) {
          badge.textContent = 'Фикс · под NDA';
        } else {
          badge.textContent = 'Фикс в договоре';
        }
        badge.className = 'est-rc-badge';
        cta.textContent = 'Зафиксировать смету →';
        cta.dataset.prefill = `Executive Search · ${prefillParts.join('; ')}${noteStr} · ${fmt(finalFixedSum)}`;
        copyLines.push(`• Итого фикс: ${fmt(finalFixedSum)} (0% от оклада, оплата в 2 этапа по ЭДО)`);
      } else {
        el('estTotal').textContent = 'По оценке';
        el('estSub').textContent = 'Срез рынка и фикс-смета до договора · срок 3–6 недель';
        el('delayPayback').textContent = 'по смете';
        badge.textContent = state.urgentNda ? 'Под NDA · по оценке' : 'По оценке';
        badge.className = 'est-rc-badge is-warn';
        cta.textContent = 'Запросить оценку →';
        cta.dataset.prefill = `Executive Search · ${prefillParts.join('; ')}${noteStr} (индивидуальная оценка)`;
        copyLines.push('• Итого: по оценке (срез рынка и фикс до договора)');
      }

      lastCopyText = copyLines.join('\n');
    }

    // Add current role to multi-role cart
    const addBtn = el('estAddRoleBtn');
    addBtn.addEventListener('click', () => {
      const it = buildCurrentItem();
      const existing = state.cart.find(x =>
        x.title === it.title && x.tier === it.tier && x.slaMonths === it.slaMonths && x.unitBase === it.unitBase
      );
      if (existing) {
        existing.qty = Math.min(10, existing.qty + it.qty);
      } else {
        state.cart.push(it);
      }
      state.qty = 1;
      addBtn.classList.add('is-added');
      addBtn.innerHTML = '<span>Добавлено в смету ✓ — выберите следующую роль</span>';
      updateEst();
      setTimeout(() => {
        addBtn.classList.remove('is-added');
        addBtn.innerHTML = '<span>+ Добавить эту роль в смету и выбрать ещё</span>';
      }, 1700);
    });

    document.querySelectorAll('.est-tier-btn').forEach(b => b.addEventListener('click', () => {
      const nextTier = b.dataset.tier;
      const prevBase = tiersCfg[state.tier].slaBase;
      const nextBase = tiersCfg[nextTier].slaBase;
      const extra = Math.max(0, state.slaMonths - prevBase);
      state.tier = nextTier;
      state.expanded = false;
      state.customMode = false;
      state.slaMonths = Math.min(tiersCfg[nextTier].slaMax, nextBase + extra);
      updateEst();
    }));

    el('estCustomInput').addEventListener('input', (e) => {
      state.customText = e.target.value;
      updateEst();
    });

    el('slaMinus').addEventListener('click', () => {
      const min = tiersCfg[state.tier].slaBase;
      state.slaMonths = Math.max(min, state.slaMonths - 1);
      updateEst();
    });

    el('slaPlus').addEventListener('click', () => {
      state.slaMonths = Math.min(tiersCfg[state.tier].slaMax, state.slaMonths + 1);
      updateEst();
    });

    el('qtyMinus').addEventListener('click', () => {
      state.qty = Math.max(1, state.qty - 1);
      updateEst();
    });

    el('qtyPlus').addEventListener('click', () => {
      state.qty = Math.min(10, state.qty + 1);
      updateEst();
    });

    el('togRegion').addEventListener('click', () => {
      state.region = !state.region;
      updateEst();
    });

    el('togUrgent').addEventListener('click', () => {
      state.urgentNda = !state.urgentNda;
      updateEst();
    });

    el('delaySlider').addEventListener('input', updateEst);

    document.querySelectorAll('#estimate [data-msg-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = btn.dataset.msgCh;
        const prefill = el('estCta') ? el('estCta').dataset.prefill : '';
        const area = document.getElementById('fTask');
        if (area && prefill) area.value = prefill;
        const chBtn = document.querySelector(`.ex-ch-btn[data-ch="${ch}"]`);
        if (chBtn) chBtn.click();
        if (navigator.clipboard && navigator.clipboard.writeText && lastCopyText) {
          navigator.clipboard.writeText(lastCopyText).catch(() => {});
        }
        const contacts = document.getElementById('contacts');
        if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
        const nameInput = document.getElementById('fName');
        if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      });
    });

    updateEst();
  })();

  // 6. FAQ Accordion
  document.querySelectorAll('.ex-faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // 7. Prefill handler + Form channels + submit
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-prefill]');
    if (!t) return;
    const area = document.getElementById('fTask');
    if (area) area.value = t.dataset.prefill;
    if (t.tagName === 'BUTTON') {
      document.getElementById('contacts').scrollIntoView({ behavior:'smooth' });
    }
  });
  let selChannel = 'Звонок';
  const fPhone = document.getElementById('fPhone');
  const fPhoneLbl = document.querySelector('label[for="fPhone"]');

  function formatRuPhone(raw) {
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    else if (digits[0] !== '7') digits = '7' + digits;
    if (digits.length > 2 && digits[0] === '7' && (digits[1] === '8' || digits[1] === '7')) {
      digits = '7' + digits.slice(2);
    }
    digits = digits.slice(0, 11);
    let out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) out += ')';
    if (digits.length > 4) out += ' ' + digits.slice(4, 7);
    if (digits.length > 7) out += '-' + digits.slice(7, 9);
    if (digits.length > 9) out += '-' + digits.slice(9, 11);
    return out;
  }

  function updatePhoneFieldMeta() {
    if (!fPhone) return;
    if (selChannel === 'Telegram') {
      if (fPhoneLbl) fPhoneLbl.textContent = 'Telegram @username или телефон';
      fPhone.placeholder = '@username или +7 (999) 123-45-67';
      fPhone.inputMode = 'text';
    } else if (selChannel === 'MAX') {
      if (fPhoneLbl) fPhoneLbl.textContent = 'Телефон в MAX или @username';
      fPhone.placeholder = '+7 (999) 123-45-67';
      fPhone.inputMode = 'tel';
    } else {
      if (fPhoneLbl) fPhoneLbl.textContent = 'Телефон';
      fPhone.placeholder = '+7 (999) 123-45-67';
      fPhone.inputMode = 'tel';
    }
  }

  if (fPhone) {
    updatePhoneFieldMeta();
    fPhone.addEventListener('focus', () => {
      if (!fPhone.value.trim() && selChannel !== 'Telegram') {
        fPhone.value = '+7 ';
      }
    });
    fPhone.addEventListener('input', (e) => {
      const val = fPhone.value;
      const isHandle = selChannel !== 'Звонок' && (val.startsWith('@') || /[a-zA-Zа-яА-Я]/.test(val));
      if (isHandle) return;
      if (e.inputType && e.inputType.startsWith('delete') && val.replace(/\D/g, '').length <= 1) {
        if (!val.replace(/\D/g, '')) fPhone.value = '';
        return;
      }
      const formatted = formatRuPhone(val);
      fPhone.value = formatted;
    });
    fPhone.addEventListener('blur', () => {
      const digits = fPhone.value.replace(/\D/g, '');
      if (fPhone.value.trim() === '+7' || (digits === '7' && !/[a-zA-Z@а-яА-Я]/.test(fPhone.value))) {
        fPhone.value = '';
      }
    });
  }

  document.querySelectorAll('.ex-ch-btn').forEach(b => b.addEventListener('click', () => {
    selChannel = b.dataset.ch;
    document.querySelectorAll('.ex-ch-btn').forEach(x => x.classList.toggle('is-active', x === b));
    updatePhoneFieldMeta();
  }));
  document.getElementById('exForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fNameEl = document.getElementById('fName');
    const fPhoneEl = document.getElementById('fPhone');
    const fConsentEl = document.getElementById('fConsent');
    const errEl = document.getElementById('exFormErr');
    const okEl = document.getElementById('exFormOk');
    [fNameEl, fPhoneEl, fConsentEl].forEach(el => el && el.classList.remove('is-err'));
    errEl.classList.remove('is-show');
    okEl.classList.remove('is-show');

    const name = fNameEl.value.trim();
    const contact = fPhoneEl.value.trim();
    const digits = contact.replace(/\D/g, '');
    const isHandle = selChannel !== 'Звонок' && /^@?[a-zA-Z0-9_]{3,}$/.test(contact) && !/^\d+$/.test(contact);

    if (!name) {
      fNameEl.classList.add('is-err');
      fNameEl.focus();
      errEl.textContent = 'Укажите ваше имя, чтобы куратор знал, как обратиться.';
      errEl.classList.add('is-show');
      return;
    }
    if ((selChannel === 'Звонок' && digits.length !== 11) || (selChannel !== 'Звонок' && digits.length !== 11 && !isHandle)) {
      fPhoneEl.classList.add('is-err');
      fPhoneEl.focus();
      errEl.textContent = selChannel === 'Звонок'
        ? 'Введите полный номер телефона: +7 (XXX) XXX-XX-XX.'
        : 'Укажите полный номер телефона (+7 …) или корректный @username.';
      errEl.classList.add('is-show');
      return;
    }
    if (!fConsentEl.checked) {
      fConsentEl.classList.add('is-err');
      fConsentEl.focus();
      errEl.textContent = 'Подтвердите согласие на обработку персональных данных.';
      errEl.classList.add('is-show');
      return;
    }
    const via = selChannel === 'Звонок' ? 'позвоним' : (selChannel === 'Telegram' ? 'напишем в Telegram' : 'напишем в MAX');
    okEl.textContent = `${name}, заявка принята — ${via} в рабочее время (8:00–20:00 МСК).`;
    okEl.classList.add('is-show');
  });
})();
