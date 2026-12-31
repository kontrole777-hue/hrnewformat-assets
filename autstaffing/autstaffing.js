(function () {
  const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

  // 1. Scroll-reveal .nf-fx (live hrnewformat.ru assembled-page row-wave — ethalon)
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
          if (!el.classList.contains('is-visible') && !fxQueue.includes(el)) {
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
  const FS = [
    {
      num: '01',
      badge: 'Флагман страницы',
      model: 'от 100 000 ₽ / мес.',
      name: 'HR в аренду (абонемент)',
      sub: '1 опытный рекрутер · до 5 вакансий',
      title: 'HR в аренду (абонемент)',
      desc: 'Один опытный рекрутер каждый день ведёт до 5 вакансий одновременно: масс-подбор, точечный и поиск топ-менеджеров. Полный цикл до выхода и общий чат в реальном времени.',
      kpis: [
        { k: 'В работе', v: 'до 5 вакансий', cls: '' },
        { k: 'Запуск', v: 'за 24 часа', cls: 'is-green', dot: 'dot-g' },
        { k: 'Мин. срок', v: 'от 2 мес.', cls: '' },
        { k: 'Документы', v: 'ЭДО · NDA', cls: 'is-orange', dot: 'dot-o' }
      ],
      bars: [
        { l: 'Прозрачность процесса', p: 100, acc: true },
        { l: 'Экономия на штате и ФОТ', p: 82, acc: false }
      ],
      note: 'Выгодно, когда нужен поток релевантных кандидатов без найма HR в штат',
      cta: 'Смотреть условия →',
      href: '#tariffs'
    },
    {
      num: '02',
      badge: 'Смежный формат',
      model: 'от 45 000 ₽',
      name: 'Точечный подбор',
      sub: '1–4 ключевые роли и РОП',
      title: 'Точечный подбор под ключ',
      desc: 'Индивидуальный рекрутинг специалистов и руководителей под KPI и прибыль бизнеса: 17 ключевых городов и вся РФ удалённо. Первые финалисты с HR-досье — через 48 ч.',
      kpis: [
        { k: 'Охват', v: '17 городов · РФ', cls: '' },
        { k: 'Первые профили', v: 'через 48 часов', cls: 'is-green', dot: 'dot-g' },
        { k: 'Оценка', v: 'STAR + кейсы', cls: '' },
        { k: 'Гарантия замены', v: 'до 12 мес.', cls: 'is-orange', dot: 'dot-o' }
      ],
      bars: [
        { l: 'Точность попадания', p: 96, acc: true },
        { l: 'Глубина верификации', p: 92, acc: false }
      ],
      note: 'Выгодно, если нужно закрыть 1–4 ключевые роли с гарантией',
      cta: 'Перейти к услуге →',
      href: 'https://hrnewformat.ru/recruitment/tochechnyy-podbor'
    },
    {
      num: '03',
      badge: 'Смежный формат',
      model: 'от 35 000 ₽ / чел.',
      name: 'Массовый подбор',
      sub: 'Старт от 5 человек',
      title: 'Массовый подбор от 5 человек',
      desc: 'Потоковый найм персонала для колл-центров, складов и розницы: старт от 5 чел. (45 000 / 40 000 / 35 000 ₽ за сотрудника). Первые кандидаты через 48 ч., гарантия 1 мес.',
      kpis: [
        { k: 'Старт', v: 'от 5 человек', cls: '' },
        { k: 'Первые профили', v: 'через 48 часов', cls: 'is-green', dot: 'dot-g' },
        { k: 'Ставка', v: '35–45 тыс. ₽', cls: '' },
        { k: 'Гарантия замены', v: '1 мес.', cls: 'is-orange', dot: 'dot-o' }
      ],
      bars: [
        { l: 'Скорость вывода потока', p: 95, acc: true },
        { l: 'Масштабируемость', p: 98, acc: false }
      ],
      note: 'Оптимально при потоковом найме от 5 сотрудников',
      cta: 'Перейти к услуге →',
      href: 'https://hrnewformat.ru/recruitment/massovyy-podbor'
    },
    {
      num: '04',
      badge: 'Рекомендуемый для C-Level',
      model: '0% от оклада',
      name: 'Топ-подбор (Executive Search)',
      sub: 'CEO, CFO, COO, CTO и C-Level',
      title: 'Executive Search / C-Level под ключ',
      desc: 'Закрытый поиск лидеров первого эшелона с проверкой управленческих кейсов, цифр P&L и рекомендаций. Подписываем двусторонний NDA до обсуждения деталей компании.',
      kpis: [
        { k: 'Формат', v: 'Закрытый · NDA', cls: '' },
        { k: 'Первые профили', v: 'через 48 часов', cls: 'is-green', dot: 'dot-g' },
        { k: 'Проверка', v: 'P&L + кейсы', cls: '' },
        { k: 'SLA замены', v: '4–12 мес.', cls: 'is-orange', dot: 'dot-o' }
      ],
      bars: [
        { l: 'Конфиденциальность', p: 100, acc: true },
        { l: 'Глубина верификации', p: 98, acc: false }
      ],
      note: 'Среднее закрытие по кейсам — 14–24 дня',
      cta: 'Перейти к услуге →',
      href: 'https://hrnewformat.ru/recruitment/executive-search'
    }
  ];
  const FS_ICONS = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18l2-11 5 4 2-6 2 6 5-4 2 11H3z"/><path d="M4 21h16"/></svg>'
  ];
  let fsIdx = 0;
  const fsListEl = document.getElementById('exFsList');
  const fsCardEl = document.getElementById('exFsCard');

  // Build left tab list & static right card DOM once (prevents height jump & flicker)
  fsListEl.innerHTML = FS.map((it, i) => `
    <button type="button" class="ex-fs-item nf-fx nf-fx-left ${i === 0 ? 'is-active' : ''}" data-fs="${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}">
      <span class="ex-fs-ico" aria-hidden="true">${FS_ICONS[i]}</span>
      <span><span class="ex-fs-name">${it.name}</span><span class="ex-fs-sub">${it.sub}</span></span>
      <span class="ex-fs-arr">→</span>
    </button>
  `).join('');
  if (window.__nfObserve) window.__nfObserve(fsListEl.querySelectorAll('.ex-fs-item'), false);

  fsCardEl.innerHTML = `
    <div class="ex-fs-strip">
      <span class="ex-fs-badge"><i></i><span id="fsBadgeTxt"></span></span>
      <span class="ex-fs-model" id="fsModelTxt"></span>
    </div>
    <div class="ex-fs-body">
      <div class="ex-fs-wm" id="fsWmTxt" aria-hidden="true"></div>
      <div class="ex-fs-inner" id="fsInnerBox" style="transition:opacity .18s ease;">
        <h3 class="ex-fs-card-title" id="fsTitleTxt"></h3>
        <p class="ex-fs-card-desc" id="fsDescTxt"></p>
        <div class="ex-fs-metrics" id="fsMetricsBox">
          ${[0,1,2,3].map(k => `
            <div class="ex-fs-kpi">
              <div class="ex-fs-kpi-k" id="fsKk${k}"><i></i><span></span></div>
              <div class="ex-fs-kpi-v" id="fsKv${k}"></div>
            </div>
          `).join('')}
        </div>
        <div class="ex-fs-bars">
          ${[0,1].map(b => `
            <div class="ex-fs-bar-item">
              <div class="ex-fs-bar-lbl"><span id="fsBl${b}"></span><strong id="fsBp${b}"></strong></div>
              <div class="ex-fs-bar-track"><div class="ex-fs-bar-fill" id="fsBf${b}" style="width:0%;transition:width .42s cubic-bezier(.22,1,.36,1);"></div></div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="ex-fs-foot">
        <span class="ex-fs-note" id="fsNoteTxt"></span>
        <a href="#tariffs" class="ex-fs-cta" id="fsCtaBtn"></a>
      </div>
    </div>
  `;

  function renderFs(animate) {
    const cur = FS[fsIdx];
    const isExt = cur.href.startsWith('http');
    fsListEl.querySelectorAll('.ex-fs-item').forEach((btn, i) => {
      const act = i === fsIdx;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    const inner = document.getElementById('fsInnerBox');
    const apply = () => {
      document.getElementById('fsBadgeTxt').textContent = cur.badge;
      document.getElementById('fsModelTxt').textContent = cur.model;
      document.getElementById('fsWmTxt').textContent = cur.num;
      document.getElementById('fsTitleTxt').textContent = cur.title;
      document.getElementById('fsDescTxt').textContent = cur.desc;
      cur.kpis.forEach((k, i) => {
        const ke = document.getElementById('fsKk' + i);
        ke.className = 'ex-fs-kpi-k ' + (k.dot || '');
        ke.querySelector('span').textContent = k.k;
        const ve = document.getElementById('fsKv' + i);
        ve.className = 'ex-fs-kpi-v ' + (k.cls || '');
        ve.textContent = k.v;
      });
      cur.bars.forEach((b, i) => {
        document.getElementById('fsBl' + i).textContent = b.l;
        document.getElementById('fsBp' + i).textContent = b.p + '%';
        const bf = document.getElementById('fsBf' + i);
        bf.className = 'ex-fs-bar-fill ' + (b.acc ? 'acc' : '');
        bf.style.width = b.p + '%';
      });
      document.getElementById('fsNoteTxt').textContent = cur.note;
      const cta = document.getElementById('fsCtaBtn');
      cta.textContent = cur.cta;
      cta.href = cur.href;
      if (isExt) { cta.setAttribute('target', '_blank'); cta.setAttribute('rel', 'noopener'); }
      else { cta.removeAttribute('target'); cta.removeAttribute('rel'); }
    };
    if (animate) {
      inner.style.opacity = '0.35';
      setTimeout(() => { apply(); inner.style.opacity = '1'; }, 90);
    } else {
      apply();
    }
  }
  fsListEl.querySelectorAll('.ex-fs-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const ni = +btn.dataset.fs;
      if (ni === fsIdx) return;
      fsIdx = ni;
      renderFs(true);
    });
  });
  renderFs(false);

  // 3. Roles (#roles) — static asymmetric bento grid, zero duplicate tabs

  // 4. Process 5 steps — EXACT ETHALON BLUEPRINT rAF ENGINE
  const wfSteps = [
    {
      b1: 'Этап 01 · День 1',
      b2: 'Ваше участие: 30 мин.',
      b3: 'ЭДО · NDA',
      t: 'Заявка, фиксация вакансий и договор',
      d: 'Фиксируем до 5 вакансий в работу (массовый, точечный подбор или топ-позиции), согласуем бюджет площадок и подписываем договор с NDA по ЭДО.',
      out: 'Подписанный договор и план старта',
      cta: 'Начать запуск →',
      chk: [
        'Снятие заявок и приоритетов по каждой роли',
        'Согласование прямого бюджета площадок поиска',
        'Договор, двусторонний NDA и счёт по ЭДО'
      ]
    },
    {
      b1: 'Этап 02 · До 24 ч.',
      b2: 'Ваше участие: 15 мин.',
      b3: 'Быстрый старт',
      t: 'Подключение опытного рекрутера',
      d: 'Закрепляем специалиста под ваши задачи, создаём общий рабочий чат и подключаем доступы к площадкам поиска.',
      out: 'Готовый к работе рекрутер и чат',
      cta: 'Забронировать старт →',
      chk: [
        'Подключение профильного рекрутера на каждый день',
        'Запуск общего чата в реальном времени',
        'Настройка и проверка доступов к площадкам'
      ]
    },
    {
      b1: 'Этап 03 · Через 48 ч.',
      b2: 'Ваше участие: просмотр',
      b3: 'Живой поток',
      t: 'Запуск поиска и первые кандидаты',
      d: 'Оформляем тексты вакансий, запускаем активный поиск, ежедневно разбираем отклики, проводим скрининг и передаём первые профили.',
      out: 'Первые показы в общем чате',
      cta: 'Обсудить вакансии →',
      chk: [
        'Размещение объявлений и активный поиск по базам',
        'Ежедневный разбор откликов и первичный скрининг',
        'Передача отобранных кандидатов с комментариями'
      ]
    },
    {
      b1: 'Этап 04 · Каждый день',
      b2: 'Ваше участие: финал',
      b3: '100% прозрачность',
      t: 'Ведение кандидатов в реальном времени',
      d: 'Организуем собеседования, собираем обратную связь и сопровождаем выбранных кандидатов до первого рабочего дня.',
      out: 'Стабильное движение воронки',
      cta: 'Узнать детали →',
      chk: [
        'Живые статусы в общем чате без ожидания отчётов',
        'Согласование слотов и координация собеседований',
        'Сопровождение выбранного кандидата до выхода'
      ]
    },
    {
      b1: 'Этап 05 · От 2 мес.',
      b2: 'Гибкий формат',
      b3: 'До 8 вакансий',
      t: 'Итог периода и дальнейшее решение',
      d: 'По итогам минимального срока (от 2 месяцев) вы спокойно решаете: продлить аренду, расширить лимит до 8 вакансий или завершить проект.',
      out: 'Полный контроль над бюджетом',
      cta: 'Рассчитать смету →',
      chk: [
        'Оценка объёма и динамики по всем вакансиям',
        'Расширение сверх 5 позиций (+20 000 ₽ / вакансия)',
        'Подключение STAR 360°, тестов и HR-досье по запросу'
      ]
    }
  ];
  (function() {
    const WF_STEP_MS = 20000;
    const wfPathEl = document.getElementById('wfPathActive');
    const wfDotEl = document.getElementById('wfActiveDot');
    const wfNodeEls = document.querySelectorAll('.wf-node');
    const wfMobEls = document.querySelectorAll('.wf-mob-tab');
    const wfDivBar = document.getElementById('wfDividerBar');
    const wfRingEl = document.getElementById('wfRingFill');
    const wfPctEl = document.getElementById('wfPct');
    if (!wfPathEl || !wfNodeEls.length) return;

    const wfPathLen = wfPathEl.getTotalLength();
    wfPathEl.style.strokeDasharray = `${wfPathLen}`;
    wfPathEl.style.transition = 'none';
    if (wfDivBar) wfDivBar.style.transition = 'none';
    if (wfRingEl) wfRingEl.style.transition = 'none';

    let wfIdx = 0;
    let wfPlaying = true;
    let wfElapsed = 0;
    let wfLastTs = 0;
    let wfRaf = null;

    function updateWfProgress(progress) {
      const p = Math.max(0, Math.min(1, progress));
      const basePct = (wfIdx / wfSteps.length) * 100;
      const stepSpan = (1 / wfSteps.length) * 100;
      const totalPct = Math.min(100, basePct + stepSpan * p);
      if (wfPctEl) wfPctEl.textContent = `${Math.round(totalPct)}%`;
      if (wfRingEl) {
        const circ = 94.25;
        wfRingEl.setAttribute('stroke-dashoffset', (circ * (1 - totalPct / 100)).toFixed(2));
      }
      if (wfDivBar) wfDivBar.style.width = `${totalPct.toFixed(2)}%`;
      if (wfPathLen) {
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
        const isEst = wfIdx === 4;
        ctaEl.setAttribute('href', isEst ? '#estimate' : '#contacts');
        if (isEst) ctaEl.removeAttribute('data-prefill');
        else ctaEl.setAttribute('data-prefill', `HR в аренду · Этап 0${wfIdx + 1}: ${s.t}`);
        ctaEl.textContent = s.cta;
      }
      document.getElementById('wfChecks').innerHTML = s.chk.map((c, ci) =>
        `<div class="wf-chk-card"><span class="wf-chk-main"><span class="wf-chk-ico">✓</span><span>${c}</span></span><span class="wf-chk-code">0${wfIdx + 1}.${ci + 1}</span></div>`
      ).join('');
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
  })();

  // 5. Compare calculator + matrix (persistent DOM, butter-smooth slider drag)
  const SAL_PRESETS = [
    { sal: 80000, lbl: '80 тыс. ₽' },
    { sal: 100000, lbl: '100 тыс. ₽' },
    { sal: 120000, lbl: '120 тыс. ₽' },
    { sal: 150000, lbl: '150 тыс. ₽' },
    { sal: 180000, lbl: '180 тыс. ₽' }
  ];
  let cmpSal = 100000;
  const cmpPresetsEl = document.getElementById('exCmpPresets');
  const cmpCalcEl = document.getElementById('exCmpCalc');
  const cmpMatrixEl = document.getElementById('exCmpMatrix');

  cmpPresetsEl.innerHTML = SAL_PRESETS.map(p =>
    `<button type="button" class="ex-cmp-sal-btn" data-sal="${p.sal}">${p.lbl}</button>`
  ).join('');

  cmpCalcEl.innerHTML = `
    <div class="ex-cmp-gap-top">
      <div>
        <div class="ex-cmp-gap-lbl">Экономия в месяц при окладе <span id="cmpSalLbl"></span></div>
        <div class="ex-cmp-gap-save"><span id="cmpSaveVal"></span> / мес.</div>
      </div>
      <div class="ex-cmp-gap-ratio" id="cmpRatio"></div>
    </div>
    <div class="ex-cmp-tier-note">Единый формат «HR в аренду» — от 100 000 ₽/мес. · до 5 вакансий (мин. 2 мес.). Бюджет площадок поиска одинаков в обеих моделях и не включён в расчёт.</div>
    <div class="ex-cmp-slider-wrap">
      <span class="ex-cmp-slider-k">Оклад штатного рекрутера</span>
      <input class="ex-cmp-slider" type="range" min="70000" max="200000" step="10000" value="${cmpSal}" id="cmpRange" aria-label="Оклад штатного рекрутера">
      <span class="ex-cmp-slider-v" id="cmpRangeVal"></span>
    </div>
    <div class="ex-cmp-bars">
      <div class="ex-cmp-bar-row">
        <div>
          <div class="ex-cmp-bar-name">Штатный рекрутер (полная цена)</div>
          <div class="ex-cmp-bar-sub">Оклад + налоги и отпуск (~43%) + место и техника</div>
        </div>
        <div class="ex-cmp-track">
          <div class="ex-cmp-fill-hi" style="width:100%"></div>
        </div>
        <div class="ex-cmp-bar-val" id="cmpInhouseVal"></div>
      </div>
      <div class="ex-cmp-bar-row">
        <div>
          <div class="ex-cmp-bar-name">HR NEW FORMAT · Аренда</div>
          <div class="ex-cmp-bar-sub">1 опытный рекрутер · до 5 вакансий · 0% налогов и ФОТ</div>
        </div>
        <div class="ex-cmp-track">
          <div class="ex-cmp-fill-low" id="cmpRentBar" style="background:#34D399;"></div>
          <div class="ex-cmp-bracket" id="cmpBracket"></div>
        </div>
        <div class="ex-cmp-bar-val" style="color:#34D399;">100 000 ₽</div>
      </div>
    </div>
  `;

  cmpMatrixEl.innerHTML = `
    <div class="ex-cmp-mh">Критерий</div>
    <div class="ex-cmp-mh"><span>Комиссия 15–20%</span><span>Агентство</span></div>
    <div class="ex-cmp-mh"><span>Свой HR в штат</span><span>Инхаус</span></div>
    <div class="ex-cmp-mh is-win"><span>HR NEW FORMAT</span><span style="color:#34D399;">Фикс · ЭДО</span></div>

    <div class="ex-cmp-mc is-crit" data-row="1">Стоимость и модель</div>
    <div class="ex-cmp-mc" data-row="1">Оплата за каждый выход — дорого при потоке</div>
    <div class="ex-cmp-mc" data-row="1" id="cmpMatInhouse"></div>
    <div class="ex-cmp-mc is-win" data-row="1"><strong>от 100 000 ₽/мес.</strong> (мин. 2 мес.) — 0% налогов</div>

    <div class="ex-cmp-mc is-crit" data-row="2">Запуск работы</div>
    <div class="ex-cmp-mc" data-row="2">2–3 недели до первых показов</div>
    <div class="ex-cmp-mc" data-row="2">4–6 недель на поиск и адаптацию HR</div>
    <div class="ex-cmp-mc is-win" data-row="2"><span><strong>За 24 часа</strong> · первые профили через 48 ч.</span></div>

    <div class="ex-cmp-mc is-crit" data-row="3">Кадровая нагрузка</div>
    <div class="ex-cmp-mc" data-row="3">Отдельные акты на каждую вакансию</div>
    <div class="ex-cmp-mc" data-row="3">Оформление, взносы, отпуск, больничные</div>
    <div class="ex-cmp-mc is-win" data-row="3">Единый договор, NDA и ЭДО (Диадок / СБИС)</div>

    <div class="ex-cmp-mc is-crit is-last" data-row="4">Гибкость и срок</div>
    <div class="ex-cmp-mc is-last" data-row="4">Без контроля ежедневной воронки</div>
    <div class="ex-cmp-mc is-last" data-row="4">Сложно сократить при спаде найма</div>
    <div class="ex-cmp-mc is-win is-last" data-row="4" style="flex-direction:column;align-items:flex-start;gap:10px;">
      <span>От 2 месяцев · <strong>живой чат каждый день</strong></span>
      <a href="#estimate" class="ex-btn-primary ex-cmp-cta">Рассчитать смету →</a>
    </div>
  `;

  document.querySelectorAll('#exCmpMatrix .ex-cmp-mc[data-row]').forEach(c => {
    c.addEventListener('mouseenter', () => {
      document.querySelectorAll('#exCmpMatrix .ex-cmp-mc[data-row="' + c.dataset.row + '"]').forEach(x => x.classList.add('is-hover'));
    });
    c.addEventListener('mouseleave', () => {
      document.querySelectorAll('#exCmpMatrix .is-hover').forEach(x => x.classList.remove('is-hover'));
    });
  });

  function updateCmp() {
    const inhouseTotal = Math.round(cmpSal * 1.43 + 8000);
    const rentRate = 100000;
    const save = Math.max(0, inhouseTotal - rentRate);
    const pct = Math.round((save / inhouseTotal) * 100);
    const rentPct = Math.min(100, Math.round(rentRate / inhouseTotal * 100));

    document.getElementById('cmpSalLbl').textContent = fmt(cmpSal);
    document.getElementById('cmpSaveVal').textContent = fmt(save);
    document.getElementById('cmpRatio').textContent = `−${pct}% к стоимости штатного HR`;
    document.getElementById('cmpRange').value = cmpSal;
    document.getElementById('cmpRangeVal').textContent = fmt(cmpSal);
    document.getElementById('cmpInhouseVal').textContent = fmt(inhouseTotal);
    document.getElementById('cmpRentBar').style.width = `${rentPct}%`;
    const brEl = document.getElementById('cmpBracket');
    if (brEl) {
      const gapPct = Math.max(0, 100 - rentPct);
      brEl.style.left = `${rentPct}%`;
      brEl.style.display = gapPct >= 14 ? 'flex' : 'none';
      brEl.textContent = gapPct >= 26 ? `Экономия ${fmt(save)} / мес.` : `−${pct}%`;
    }
    document.getElementById('cmpMatInhouse').textContent = `${fmt(inhouseTotal)}/мес. с налогами и местом`;
    cmpPresetsEl.querySelectorAll('.ex-cmp-sal-btn').forEach(b =>
      b.classList.toggle('is-active', Number(b.dataset.sal) === cmpSal)
    );
  }

  cmpPresetsEl.querySelectorAll('.ex-cmp-sal-btn').forEach(b =>
    b.addEventListener('click', () => { cmpSal = Number(b.dataset.sal); updateCmp(); })
  );
  document.getElementById('cmpRange').addEventListener('input', (e) => {
    cmpSal = Number(e.target.value); updateCmp();
  });
  updateCmp();

  // 6. Estimate calculator (1 recruiter, 5-8 vacancies +20k/vac/mo, STAR 360° 20k/vac, platforms direct)
  let estMonths = 2;
  let estVac = 1;
  let estStar = 0;
  let estNda = false;
  const estCfg = document.getElementById('estCfg');
  const estRec = document.getElementById('estReceipt');
  const BASE_RATE = 100000;
  const EXTRA_VAC_RATE = 20000;
  const STAR_RATE = 20000;

  function renderEst() {
    if (estStar > estVac) estStar = estVac;
    const extraVac = Math.max(0, estVac - 5);
    const perMonth = BASE_RATE + extraVac * EXTRA_VAC_RATE;
    const rentalTotal = perMonth * estMonths;
    const starTotal = estStar * STAR_RATE;
    const grandTotal = rentalTotal + starTotal;

    const starPart = estStar > 0 ? ` + STAR 360° (${estStar} вак. · ${fmt(starTotal)})` : '';
    const summaryText = `HR в аренду · 1 рекрутер · ${estVac} вак. × ${estMonths} мес. (${fmt(rentalTotal)})${starPart} · площадки напрямую${estNda ? ' · NDA' : ''}`;

    estCfg.innerHTML = `
      <div class="est-block-head"><span>1. Базовый формат</span><em>Единая ставка</em></div>
      <div class="est-tiers" style="grid-template-columns:1fr;">
        <div class="est-tier is-active" style="cursor:default;display:flex;justify-content:space-between;align-items:center;gap:14px;">
          <div>
            <b>HR в аренду — 1 опытный рекрутер</b>
            <small style="display:block;color:rgba(255,255,255,0.62);margin-top:4px;font-weight:400;">База до 5 вакансий: массовый, точечный подбор и поиск топ-менеджеров</small>
          </div>
          <span style="white-space:nowrap;font-weight:800;color:var(--ex-accent-dark);">100 000 ₽/мес.</span>
        </div>
      </div>

      <div class="est-block-head" style="margin-top:18px;"><span>2. Срок аренды</span><em>Минимум от 2 месяцев</em></div>
      <div class="est-step">
        <button type="button" id="mDec" aria-label="Уменьшить срок">−</button>
        <span class="est-step-val">${estMonths} мес.</span>
        <button type="button" id="mInc" aria-label="Увеличить срок">+</button>
      </div>

      <div class="est-block-head" style="margin-top:18px;"><span>3. Вакансий в работе</span><em>+20 000 ₽/мес. сверх 5 (макс. 8)</em></div>
      <div class="est-step">
        <button type="button" id="vDec" aria-label="Меньше вакансий">−</button>
        <span class="est-step-val">${estVac} вак.${extraVac > 0 ? ` (+${extraVac} доп.)` : ' (база)'}</span>
        <button type="button" id="vInc" aria-label="Больше вакансий">+</button>
      </div>

      <div class="est-block-head" style="margin-top:18px;"><span>4. STAR 360° видеоинтервью</span><em>20 000 ₽ за каждую вакансию</em></div>
      <div class="est-step">
        <button type="button" id="sDec" aria-label="Меньше STAR 360°">−</button>
        <span class="est-step-val">${estStar > 0 ? `${estStar} вак. · ${fmt(starTotal)}` : '0 (не выбрано)'}</span>
        <button type="button" id="sInc" aria-label="Больше STAR 360°">+</button>
      </div>

      <div style="margin-top:18px;">
        <div class="est-info-row">
          <span><b>Площадки поиска</b> — оплачиваются напрямую без наценки</span>
          <span class="est-info-badge">Основа запуска</span>
        </div>
        <label class="est-toggle"><input type="checkbox" id="tNda" ${estNda ? 'checked' : ''}><span><b>Двусторонний NDA</b> — подписываем по ЭДО до старта</span></label>
      </div>
    `;

    estRec.innerHTML = `
      <div class="est-rec-k">Предварительная смета</div>
      <div class="est-rec-total">${fmt(grandTotal)}</div>
      <div class="est-rec-sub">Итого за ${estMonths} мес. с учётом выбранных опций</div>
      <div class="est-rec-rows">
        <div class="est-rec-row"><span>База (1 рекрутер · до 5 вак.)</span><b>${fmt(BASE_RATE)} / мес.</b></div>
        ${extraVac > 0 ? `<div class="est-rec-row"><span>Доп. вакансии (${extraVac} × 20 000 ₽)</span><b class="is-sel">+${fmt(extraVac * EXTRA_VAC_RATE)} / мес.</b></div>` : ''}
        <div class="est-rec-row"><span>Срок аренды</span><b${estMonths > 2 ? ' class="is-sel"' : ''}>${estMonths} мес. (${fmt(rentalTotal)})</b></div>
        <div class="est-rec-row"><span>STAR 360° видеоинтервью</span><b${estStar > 0 ? ' class="is-sel"' : ''}>${estStar > 0 ? `${estStar} × 20 000 ₽ (${fmt(starTotal)})` : 'Не выбрано'}</b></div>
        <div class="est-rec-row"><span>Площадки поиска</span><b>Напрямую без наценки</b></div>
        <div class="est-rec-row"><span>Замена / гарантия</span><b>Не предусмотрена</b></div>
        ${estNda ? `<div class="est-rec-row"><span>Двусторонний NDA</span><b class="is-sel">По ЭДО до старта</b></div>` : ''}
      </div>
      <a href="#contacts" class="ex-btn-primary est-cta" id="estCtaBtn">Запросить расчёт →</a>
      <div class="est-rec-note">Доп. тестирование и HR-досье обсуждаются индивидуально.</div>
      <div class="est-rec-note-sub">Итоговая сумма фиксируется в договоре по ЭДО до старта.</div>
    `;

    document.getElementById('mDec').onclick = () => { if (estMonths > 2) { estMonths--; renderEst(); } };
    document.getElementById('mInc').onclick = () => { if (estMonths < 12) { estMonths++; renderEst(); } };
    document.getElementById('vDec').onclick = () => { if (estVac > 1) { estVac--; renderEst(); } };
    document.getElementById('vInc').onclick = () => { if (estVac < 8) { estVac++; renderEst(); } };
    document.getElementById('sDec').onclick = () => { if (estStar > 0) { estStar--; renderEst(); } };
    document.getElementById('sInc').onclick = () => { if (estStar < estVac) { estStar++; renderEst(); } };
    document.getElementById('tNda').onchange = (e) => { estNda = e.target.checked; renderEst(); };

    const ctaBtn = document.getElementById('estCtaBtn');
    if (ctaBtn) {
      ctaBtn.onclick = () => {
        const fTask = document.getElementById('fTask');
        if (fTask) fTask.value = summaryText;
      };
    }
  }
  renderEst();

  // 7. FAQ
  const FAQS = [
    { k: 'Стоимость', q: 'Сколько стоит HR в аренду?', a: '100 000 ₽/мес. за одного опытного рекрутера (база до 5 вакансий). Расходов на зарплату, налоги, отпускные, технику и рабочее место нет.' },
    { k: 'Срок и старт', q: 'Какой минимальный срок и как быстро запуск?', a: 'Минимум 2 месяца (200 000 ₽ за базовый период). Стартуем за 24 часа после брифа и договора, первые профили приходят через 48 часов.' },
    { k: 'Вакансии', q: 'Какие роли ведёт рекрутер и что если вакансий больше 5?', a: 'Массовый, точечный подбор и поиск топ-менеджеров — полный цикл с ведением кандидатов на весь срок. Лимит можно расширить до 8 вакансий одновременно: каждая сверх 5 — +20 000 ₽/мес.' },
    { k: 'Доп. расходы', q: 'Что оплачивается отдельно?', a: 'Площадки поиска — основа запуска, оплачиваются напрямую без наценки. По желанию: STAR 360° видеоинтервью (20 000 ₽ за каждую выбранную вакансию). Дополнительное тестирование и HR-досье обсуждаются индивидуально.' },
    { k: 'Отличие форматов', q: 'Чем аренда HR отличается от аутсорсинга и разового подбора?', a: 'При разовом подборе (от 45 000 ₽) вы платите за выход одного кандидата с гарантией замены. При аутсорсинге передаёте задачу на подряд. В аренде HR вы подключаете 1 опытного рекрутера в свой процесс на весь срок (от 2 мес.) — он ведёт сразу несколько вакансий с ежедневным чатом.' },
    { k: 'Договор и налоги', q: 'Нужно ли оформлять рекрутера в штат и как закрываются документы?', a: 'Нет. Работаем по официальному договору через ЭДО (Диадок / СБИС) с закрывающими актами. Трудовые отношения, взносы, отпускные и больничные остаются на нашей стороне; по запросу подписываем двусторонний NDA.' },
    { k: 'Условия', q: 'Есть ли замена рекрутера или гарантия замены кандидатов?', a: 'Нет. Формат работает без замены рекрутера и без гарантии замены кандидатов, включая поиск руководителей. Все правила заранее фиксируются в договоре до старта.' },
    { k: 'Прозрачность', q: 'Как я буду видеть процесс работы?', a: 'Ведём общий чат в реальном времени: каждый день видны отклики, интервью, согласования собеседований и движение каждого кандидата.' }
  ];
  const faqEl = document.getElementById('exFaqList');
  faqEl.innerHTML = FAQS.map((f, i) => `
    <div class="ex-faq-item nf-fx nf-fx-left ${i === 0 ? 'is-open' : ''}">
      <button type="button" class="ex-faq-q" aria-expanded="${i === 0 ? 'true' : 'false'}">
        <span class="ex-faq-idx">0${i + 1}</span>
        <span class="ex-faq-qwrap"><span class="ex-faq-cat">${f.k}</span><span class="ex-faq-qt">${f.q}</span></span>
        <span class="ex-faq-plus">+</span>
      </button>
      <div class="ex-faq-a"><div class="ex-faq-a-inner"><div class="ex-faq-a-box">${f.a}</div></div></div>
    </div>
  `).join('');
  if (window.__nfObserve) window.__nfObserve(faqEl.querySelectorAll('.ex-faq-item'), false);
  faqEl.querySelectorAll('.ex-faq-q').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const open = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }));

  // 8. Prefill + smart +7 mask + global window.nfSendLead
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-prefill]');
    if (!t) return;
    const area = document.getElementById('fTask');
    if (area) area.value = t.dataset.prefill;
    if (t.tagName === 'BUTTON') document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
  });

  let selChannel = 'Звонок';
  const fPhone = document.getElementById('fPhone');
  const fPhoneLbl = document.querySelector('label[for="fPhone"]');
  function formatRuPhone(raw) {
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    else if (digits[0] !== '7') digits = '7' + digits;
    if (digits.length > 2 && digits[0] === '7' && (digits[1] === '8' || digits[1] === '7')) digits = '7' + digits.slice(2);
    digits = digits.slice(0, 11);
    let out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) out += ')';
    if (digits.length > 4) out += ' ' + digits.slice(4, 7);
    if (digits.length > 7) out += '-' + digits.slice(7, 9);
    if (digits.length > 9) out += '-' + digits.slice(9, 11);
    return out;
  }
  function updatePhoneMeta() {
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
    updatePhoneMeta();
    fPhone.addEventListener('focus', () => { if (!fPhone.value.trim() && selChannel !== 'Telegram') fPhone.value = '+7 '; });
    fPhone.addEventListener('input', (e) => {
      const val = fPhone.value;
      if (selChannel !== 'Звонок' && (val.startsWith('@') || /[a-zA-Zа-яА-Я]/.test(val))) return;
      if (e.inputType && e.inputType.startsWith('delete') && val.replace(/\D/g, '').length <= 1) {
        if (!val.replace(/\D/g, '')) fPhone.value = '';
        return;
      }
      fPhone.value = formatRuPhone(val);
    });
    fPhone.addEventListener('blur', () => {
      const digits = fPhone.value.replace(/\D/g, '');
      if (fPhone.value.trim() === '+7' || (digits === '7' && !/[a-zA-Z@а-яА-Я]/.test(fPhone.value))) fPhone.value = '';
    });
  }
  document.querySelectorAll('.ex-ch-btn').forEach(b => b.addEventListener('click', () => {
    selChannel = b.dataset.ch;
    document.querySelectorAll('.ex-ch-btn').forEach(x => x.classList.toggle('is-active', x === b));
    updatePhoneMeta();
  }));

  document.getElementById('exForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fNameEl = document.getElementById('fName');
    const fPhoneEl = document.getElementById('fPhone');
    const fTaskEl = document.getElementById('fTask');
    const fConsentEl = document.getElementById('fConsent');
    const errEl = document.getElementById('exFormErr');
    const okEl = document.getElementById('exFormOk');
    [fNameEl, fPhoneEl, fConsentEl].forEach(el => el && el.classList.remove('is-err'));
    errEl.classList.remove('is-show');
    okEl.classList.remove('is-show');

    const name = fNameEl.value.trim();
    const contact = fPhoneEl.value.trim();
    const taskText = (fTaskEl?.value || '').trim();
    const digits = contact.replace(/\D/g, '');
    const isHandle = selChannel !== 'Звонок' && /^@?[a-zA-Z0-9_]{3,}$/.test(contact) && !/^\d+$/.test(contact);

    if (!name) {
      fNameEl.classList.add('is-err'); fNameEl.focus();
      errEl.textContent = 'Укажите ваше имя, чтобы мы знали, как к вам обратиться.';
      errEl.classList.add('is-show'); return;
    }
    if ((selChannel === 'Звонок' && digits.length !== 11) || (selChannel !== 'Звонок' && digits.length !== 11 && !isHandle)) {
      fPhoneEl.classList.add('is-err'); fPhoneEl.focus();
      errEl.textContent = selChannel === 'Звонок'
        ? 'Введите полный номер телефона: +7 (XXX) XXX-XX-XX.'
        : 'Укажите полный номер телефона (+7 …) или корректный @username.';
      errEl.classList.add('is-show'); return;
    }
    if (!fConsentEl.checked) {
      fConsentEl.classList.add('is-err'); fConsentEl.focus();
      errEl.textContent = 'Подтвердите согласие на обработку персональных данных.';
      errEl.classList.add('is-show'); return;
    }

    const via = selChannel === 'Звонок' ? 'позвоним' : (selChannel === 'Telegram' ? 'напишем в Telegram' : 'напишем в MAX');
    if (typeof window.nfSendLead === 'function') {
      try {
        window.nfSendLead({
          name: name,
          contact: contact,
          channel: selChannel,
          vacancy: taskText,
          source: 'Аутстаффинг (HR в аренду)'
        });
        okEl.textContent = `${name}, заявка отправлена — ${via} в рабочее время (8:00–20:00 МСК).`;
        okEl.classList.add('is-show');
      } catch (err) {
        errEl.textContent = 'Не удалось отправить заявку. Напишите в Telegram @HR_NEW_FORMAT или позвоните 8 (933) 188-08-88.';
        errEl.classList.add('is-show');
      }
    } else {
      errEl.textContent = 'Обработчик nfSendLead не найден (локальный предпросмотр). На боевом сайте заявка уйдёт автоматически.';
      errEl.classList.add('is-show');
    }
  });
})();
