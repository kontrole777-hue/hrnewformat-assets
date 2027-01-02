(function () {
  const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

  // 1. Local .nf-fx scroll-reveal (immune to global overrides)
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
        if (added && !fxTimer) fxTimer = setTimeout(flushFxQueue, 16);
      }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' })
    : null;
  let fxSeq = 0;
  function registerFx(list, instantIfVisible) {
    Array.from(list).forEach(el => {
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
  registerFx(document.querySelectorAll('#ex-root .nf-fx'), true);

  // 2. Seamless marquee ticker (4 repeated sets -> gapless on 2560px+)
  const track = document.querySelector('#ex-root .ex-ticker-track');
  if (track && !track.dataset.nfReady) {
    track.dataset.nfReady = '1';
    const items = Array.from(track.querySelectorAll('.ex-ticker-item'));
    const setHtml = items.map(el => '<span class="ex-ticker-item"><span class="ex-ticker-dot"></span>' + el.textContent.trim() + '</span>').join('');
    track.innerHTML = setHtml + setHtml + setHtml + setHtml;
  }

  // 3. Same-tab navigation guard for internal hrnewformat.ru links + prefill helper
  document.addEventListener('click', (e) => {
    const pf = e.target.closest('[data-prefill]');
    if (pf) {
      const vac = document.getElementById('fVacancy');
      if (vac) vac.value = pf.getAttribute('data-prefill') || '';
    }
    const a = e.target.closest('#ex-root a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('https://hrnewformat.ru/')) {
      e.stopImmediatePropagation();
      e.preventDefault();
      window.location.href = href;
    }
  }, true);

  // 4. Role matrix (12 roles, IT/1C = 110 000 ₽)
  const ROLE_CATS = ['Руководители', 'IT и 1С', 'Продажи и маркетинг', 'Финансы', 'Производство и склад', 'Все'];
  const ROLE_PHOTO_MAP = {
    'Руководители': 'https://cdn.jsdelivr.net/gh/kontrole777-hue/hrnewformat-assets@main/recruitment/role-exec.webp',
    'Продажи и маркетинг': 'https://cdn.jsdelivr.net/gh/kontrole777-hue/hrnewformat-assets@main/recruitment/role-sales.webp',
    'IT и 1С': 'https://cdn.jsdelivr.net/gh/kontrole777-hue/hrnewformat-assets@main/recruitment/role-it.webp',
    'Финансы': 'https://cdn.jsdelivr.net/gh/kontrole777-hue/hrnewformat-assets@main/recruitment/role-finance.webp',
    'Производство и склад': 'https://cdn.jsdelivr.net/gh/kontrole777-hue/hrnewformat-assets@main/recruitment/role-prod.webp'
  };
  const ROLES = [
    { cat: 'Руководители', fmt: 'C-Level', term: 'от 14 дн.', title: 'Генеральный директор (CEO)', img: 'https://static.tildacdn.com/tila3435-6665-4862-b064-653336313966/generalnyy_direktor.webp', price: '160 000 ₽', sla: '4–12 мес.', min: '300 тыс.', med: '550 тыс.', max: '1,5 млн+', chk: 'Управленческий P&L, стратегия роста, кейсы кризис-менеджмента и проверка рекомендаций собственников.', top: true },
    { cat: 'Руководители', fmt: 'C-Level', term: 'от 14 дн.', title: 'Операционный директор (COO)', img: 'https://static.tildacdn.com/tila3639-6435-4338-a230-363362383930/operatsionnyy_direkt.webp', price: '160 000 ₽', sla: '4–12 мес.', min: '185 тыс.', med: '250 тыс.', max: '380 тыс.+', chk: 'Регламенты, юнит-экономика, снижение издержек и масштабирование подразделений.', top: true },
    { cat: 'Руководители', fmt: 'C-Level', term: 'от 14 дн.', title: 'Коммерческий директор (CCO)', img: 'https://static.tildacdn.com/tila3431-3130-4531-b035-306433326665/ispolnitelnyy_direkt.webp', price: '160 000 ₽', sla: '4–12 мес.', min: '250 тыс.', med: '380 тыс.', max: '600 тыс.+', chk: 'Рост выручки и маржи, связка продаж с маркетингом и управление каналами сбыта.', top: true },
    { cat: 'Руководители', fmt: 'Руководитель', term: 'от 12 дн.', title: 'Руководитель филиала', img: 'https://static.tildacdn.com/tila3365-3431-4439-b462-376539333530/rukovoditel_filiala.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '140 тыс.', med: '215 тыс.', max: '320 тыс.+', chk: 'Автономный запуск точки, управление бюджетом и командой филиала, выполнение плана.', top: true },

    { cat: 'IT и 1С', fmt: 'Руководитель', term: 'от 12 дн.', title: 'Аналитик / Разработчик 1С', img: 'https://static.tildacdn.com/tila6335-3138-4363-a466-623333633530/sistemnyy_administra.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '130 тыс.', med: '200 тыс.', max: '330 тыс.+', chk: 'Знание УТ/ERP/КА/ЗУП, оптимизация запросов, интеграции и разбор реальных задач.', top: true },
    { cat: 'IT и 1С', fmt: 'Руководитель', term: 'от 12 дн.', title: 'Backend / Frontend / QA', img: 'https://static.tildacdn.com/tila6635-3434-4136-b161-616432316630/qa_inzhener_testirov.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '170 тыс.', med: '250 тыс.', max: '400 тыс.+', chk: 'Стек проекта, прод-задачи, качество релизов и технический скрининг до финала.', top: true },
    { cat: 'IT и 1С', fmt: 'Руководитель', term: 'от 10 дн.', title: 'Product / Project-менеджер', img: 'https://static.tildacdn.com/tila3832-3038-4163-b332-636132666530/menedzher_it_proekto.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '120 тыс.', med: '180 тыс.', max: '300 тыс.+', chk: 'Бэклог, сроки, продуктовые метрики и координация бизнеса с разработкой.', top: false },
    { cat: 'IT и 1С', fmt: 'Узкий', term: 'от 3 нед.', title: 'Senior 1С / DevOps / Go', img: 'https://static.tildacdn.com/tila3239-3432-4233-b434-336664623065/spetsialist_tehpodde.webp', price: 'Индивидуально', sla: 'По договору', min: '280 тыс.', med: '380 тыс.', max: '550 тыс.+', chk: 'Высоконагруженные системы, архитектура, ИБ и оценка профильным экспертом.', top: false },

    { cat: 'Продажи и маркетинг', fmt: 'Руководитель', term: 'от 10 дн.', title: 'Руководитель отдела продаж (РОП)', img: 'https://static.tildacdn.com/tila3963-6631-4639-b061-666163303663/rukovoditel_otdela_p.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '150 тыс.', med: '220 тыс.', max: '380 тыс.+', chk: 'Воронка и конверсии в CRM, найм и адаптация менеджеров, личный вклад в выручку.', top: true },
    { cat: 'Продажи и маркетинг', fmt: 'Эксперт', term: 'от 7 дн.', title: 'Менеджер B2B-продаж', img: 'https://static.tildacdn.com/tila3662-3535-4365-a537-313461666631/menedzher_po_prodazh.webp', price: '65 000 ₽', sla: '2–6 мес.', min: '75 тыс.', med: '140 тыс.', max: '250 тыс.+', chk: 'Цикл сделки с ЛПР, средний чек, отработка возражений на живом кейсе.', top: true },
    { cat: 'Продажи и маркетинг', fmt: 'Эксперт', term: 'от 7 дн.', title: 'Маркетолог / Performance', img: 'https://static.tildacdn.com/tila6265-3837-4632-a433-663866613935/menedzher_po_zakupka.webp', price: '65 000 ₽', sla: '2–6 мес.', min: '110 тыс.', med: '165 тыс.', max: '260 тыс.+', chk: 'CPL/CAC, сквозная аналитика, B2B-воронка и окупаемость рекламных бюджетов.', top: false },
    { cat: 'Продажи и маркетинг', fmt: 'Эксперт', term: 'от 10 дн.', title: 'КАМ (ключевые клиенты)', img: 'https://static.tildacdn.com/tila6133-6565-4233-a535-343861616131/akkaunt_menedzher.webp', price: '65 000 ₽', sla: '2–6 мес.', min: '80 тыс.', med: '115 тыс.', max: '170 тыс.+', chk: 'Продление годовых контрактов, upsell и переговоры с крупными заказчиками.', top: false },

    { cat: 'Финансы', fmt: 'C-Level', term: 'от 14 дн.', title: 'Финансовый директор (CFO)', img: 'https://static.tildacdn.com/tila6232-6632-4663-a566-646364353434/finansovyy_menedzher.webp', price: '160 000 ₽', sla: '4–12 мес.', min: '280 тыс.', med: '420 тыс.', max: '680 тыс.+', chk: 'Постановка ДДС/ОПиУ/баланса, работа с банками и снижение налоговых рисков.', top: true },
    { cat: 'Финансы', fmt: 'Руководитель', term: 'от 10 дн.', title: 'Главный бухгалтер', img: 'https://static.tildacdn.com/tila3565-3339-4464-a265-373564383734/glavnyy_buhgalter.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '150 тыс.', med: '220 тыс.', max: '300 тыс.+', chk: 'ОСНО, ВЭД, прохождение налоговых проверок и автоматизация в 1С.', top: true },
    { cat: 'Финансы', fmt: 'Эксперт', term: 'от 7 дн.', title: 'Финансовый контролёр / Экономист', img: 'https://static.tildacdn.com/tila3533-6165-4662-b731-383531383664/ekonomist_fin_analit.webp', price: '65 000 ₽', sla: '2–6 мес.', min: '95 тыс.', med: '140 тыс.', max: '220 тыс.+', chk: 'Бюджетирование, план-факт анализ, юнит-экономика и поиск утечек маржи.', top: false },
    { cat: 'Финансы', fmt: 'Эксперт', term: 'от 7 дн.', title: 'Бухгалтер участка', img: 'https://static.tildacdn.com/tila3433-3233-4663-b264-356463613739/buhgalter_na_pervich.webp', price: '65 000 ₽', sla: '2–6 мес.', min: '60 тыс.', med: '85 тыс.', max: '115 тыс.+', chk: 'Первичка, банк-клиент, акты сверок и уверенная работа в 1С:Бухгалтерия / ЗУП.', top: false },

    { cat: 'Производство и склад', fmt: 'Руководитель', term: 'от 12 дн.', title: 'Директор производства / Нач. цеха', img: 'https://static.tildacdn.com/tila6335-3836-4638-b262-323761366536/nachalnik_proizvodst.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '140 тыс.', med: '210 тыс.', max: '320 тыс.+', chk: 'План выпуска, снижение брака, сменные графики и производственная безопасность.', top: false },
    { cat: 'Производство и склад', fmt: 'Руководитель', term: 'от 12 дн.', title: 'Начальник склада', img: 'https://static.tildacdn.com/tila6132-3537-4563-b834-383937623662/nachalnik_sklada.webp', price: '110 000 ₽', sla: '3–9 мес.', min: '95 тыс.', med: '135 тыс.', max: '200 тыс.+', chk: 'WMS/ТСД, инвентаризации, адресное хранение и снижение пересорта.', top: false },
    { cat: 'Производство и склад', fmt: 'Эксперт', term: 'от 7 дн.', title: 'Инженер ПТО / Логист ВЭД', img: 'https://static.tildacdn.com/tila6166-3237-4365-a237-613737323638/menedzher_po_logisti.webp', price: '65 000 ₽', sla: '2–6 мес.', min: '80 тыс.', med: '130 тыс.', max: '210 тыс.+', chk: 'Сметы и чертежи либо таможня, маршруты и урегулирование сбоев в поставках.', top: true },
    { cat: 'Производство и склад', fmt: 'Массовый · 5+ чел.', term: 'от 5 дн.', title: 'Склад, логистика и рабочий персонал', img: 'https://static.tildacdn.com/tila6239-6461-4364-a139-356339326136/master_smeny_tseha.webp', price: 'от 35 000 ₽', sla: '1–3 мес.', min: '65 тыс.', med: '90 тыс.', max: '130 тыс.+', chk: 'Сбор команды волнами под дату запуска, проверка документов и графика выходов.', top: true }
  ];
  let roleCat = 'Руководители';
  let roleShowAll = false;
  const rmTabs = document.getElementById('rmTabs');
  const rmGrid = document.getElementById('rmGrid');
  let rmMoreWrap = document.getElementById('rmMoreWrap');
  if (!rmMoreWrap && rmGrid) {
    rmMoreWrap = document.createElement('div');
    rmMoreWrap.id = 'rmMoreWrap';
    rmMoreWrap.className = 'rm-more-wrap';
    rmGrid.insertAdjacentElement('afterend', rmMoreWrap);
  }
  const CAT_INSIGHTS = {
    'Руководители': 'Наведите на карточку, чтобы увидеть ориентир вилки зарплат в Москве (мин / медиана / макс). Поиск C-Level — под двусторонним NDA.',
    'IT и 1С': 'Профильные разработчики, аналитики 1С, QA и продакты — 110 000 ₽ (грейд руководителя). Редкие Senior 1С, DevOps, Go/Rust/C++, AI/ML, ИБ — индивидуально.',
    'Продажи и маркетинг': 'Оцениваем воронку, средний чек и личный вклад кандидата в выручку. Наведите на карточку для ориентира зарплатной вилки.',
    'Финансы': 'Проверяем опыт с ОСНО, ВЭД, управленческим учётом и защитой перед проверяющими органами. Наведите на фото для вилки.',
    'Производство и склад': 'Начальник склада и директор производства — 110 000 ₽, профильные инженеры — 65 000 ₽, массовые волны — от 35 000 ₽.',
    'Все': 'Показаны ключевые роли из всех 5 направлений. Наведите на фото любой карточки, чтобы открыть ориентир зарплатной вилки в Москве.'
  };
  const rmSearchInput = document.getElementById('rmSearchInput');
  const rmSearchClear = document.getElementById('rmSearchClear');
  let roleQuery = '';
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  if (rmSearchInput) {
    rmSearchInput.addEventListener('input', () => {
      roleQuery = rmSearchInput.value.trim();
      if (rmSearchClear) rmSearchClear.classList.toggle('is-show', roleQuery.length > 0);
      renderRoles(true);
    });
  }
  if (rmSearchClear) {
    rmSearchClear.addEventListener('click', () => {
      roleQuery = '';
      if (rmSearchInput) { rmSearchInput.value = ''; rmSearchInput.focus(); }
      rmSearchClear.classList.remove('is-show');
      renderRoles(true);
    });
  }
  function renderRoles(isSwitch) {
    const ins = document.getElementById('rmInsight');
    const q = roleQuery.toLowerCase();
    rmTabs.innerHTML = ROLE_CATS.map(c => `<button type="button" class="rm-tab ${!q && c === roleCat ? 'is-active' : ''}" data-rc="${c}">${c === 'Все' ? 'Все (20)' : c}</button>`).join('');
    const list = q
      ? ROLES.filter(r => (r.title + ' ' + r.cat + ' ' + r.fmt + ' ' + r.chk).toLowerCase().includes(q))
      : (roleCat === 'Все'
        ? (roleShowAll ? ROLES : ROLES.filter(r => r.top))
        : ROLES.filter(r => r.cat === roleCat));
    if (ins) {
      ins.textContent = q
        ? (list.length
          ? `Найдено позиций по запросу «${roleQuery}»: ${list.length}. Наведите на фото карточки, чтобы увидеть вилку зарплат.`
          : `По запросу «${roleQuery}» нет совпадений на витрине — но мы закрываем 14+ отраслей по всей РФ.`)
        : (CAT_INSIGHTS[roleCat] || CAT_INSIGHTS['Руководители']);
    }
    if (q && list.length === 0) {
      const safeQ = escHtml(roleQuery);
      rmGrid.innerHTML = `
        <div class="rm-empty">
          <div class="rm-empty-body">
            <div class="rm-empty-eyebrow">Индивидуальный подбор</div>
            <h3 class="rm-empty-title">Закрываем и позицию «${safeQ}»</h3>
            <p class="rm-empty-desc">На витрине показаны 20 самых частых ролей, но мы ведём подбор в 14+ отраслях РФ — от линейных и офисных до редких инженеров и Senior IT. Подберём грейд, вилку зарплат и срок под вашу задачу.</p>
          </div>
          <div class="rm-empty-actions">
            <a href="#contacts" class="rm-empty-cta" data-prefill="Интересует подбор: ${safeQ}">Оценить «${safeQ}» →</a>
            <button type="button" class="rm-empty-reset" id="rmEmptyReset">Сбросить поиск</button>
          </div>
        </div>
      `;
      if (rmMoreWrap) { rmMoreWrap.style.display = 'none'; rmMoreWrap.innerHTML = ''; }
      const rb = document.getElementById('rmEmptyReset');
      if (rb) rb.addEventListener('click', () => {
        roleQuery = '';
        if (rmSearchInput) rmSearchInput.value = '';
        if (rmSearchClear) rmSearchClear.classList.remove('is-show');
        renderRoles(true);
      });
      rmTabs.querySelectorAll('.rm-tab').forEach(b => b.addEventListener('click', () => {
        roleQuery = '';
        if (rmSearchInput) rmSearchInput.value = '';
        if (rmSearchClear) rmSearchClear.classList.remove('is-show');
        roleCat = b.dataset.rc;
        renderRoles(true);
      }));
      return;
    }
    rmGrid.innerHTML = list.map((r, i) => `
      <article class="rm-card nf-fx nf-fx-up ${isSwitch ? 'is-visible' : ''}">
        <div class="rm-photo-wrap">
          <img class="rm-photo" src="${r.img}" alt="${r.title}" loading="eager" decoding="async">
          <div class="rm-photo-scrim"></div>
          <div class="rm-p-top">
            <span class="rm-grade">${r.fmt}</span>
            <span class="rm-term">${r.term}</span>
          </div>
          <span class="rm-idx">${String(i + 1).padStart(2, '0')} // ${r.cat}</span>
          <div class="rm-sal-ov">
            <div class="rm-ov-head"><span>ВИЛКА · МОСКВА</span><span>в ₽/мес.</span></div>
            <div class="rm-ov-pills">
              <div class="rm-ov-pill"><small>МИН.</small><b>${r.min}</b></div>
              <div class="rm-ov-pill is-med"><small>МЕДИАНА</small><b>${r.med}</b></div>
              <div class="rm-ov-pill"><small>МАКС.</small><b>${r.max}</b></div>
            </div>
            <div class="rm-ov-foot">Точный срез по городу — до договора</div>
          </div>
        </div>
        <div class="rm-body">
          <h3 class="rm-title">${r.title}</h3>
          <div class="rm-stats">
            <div class="rm-stat"><small>Фикс от</small><b>${r.price}</b></div>
            <div class="rm-stat"><small>Гарантия</small><b class="is-sla">${r.sla}</b></div>
          </div>
          <div class="rm-chk-pop">${r.chk}</div>
          <div class="rm-actions">
            <button type="button" class="rm-more-info">Что проверяем →</button>
            <a href="#contacts" class="rm-link" data-prefill="Интересует подбор: ${r.title} (${r.price})">Заявка →</a>
          </div>
        </div>
      </article>
    `).join('');
    if (rmMoreWrap) {
      if (!q && roleCat === 'Все') {
        rmMoreWrap.style.display = 'flex';
        rmMoreWrap.innerHTML = `<button type="button" class="rm-more-btn" id="rmMoreBtn">${roleShowAll ? 'Свернуть до 12 позиций ↑' : 'Показать все 20 позиций ↓'}</button>`;
        const mb = document.getElementById('rmMoreBtn');
        if (mb) mb.addEventListener('click', () => { const wasAll = roleShowAll; roleShowAll = !roleShowAll; renderRoles(true); if (wasAll) { const sec = document.getElementById('roles'); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
      } else {
        rmMoreWrap.style.display = 'none';
        rmMoreWrap.innerHTML = '';
      }
    }
    if (!isSwitch) registerFx(rmGrid.querySelectorAll('.rm-card'), false);
    rmGrid.querySelectorAll('.rm-more-info').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.rm-card');
        const open = card.classList.toggle('is-chk');
        card.classList.toggle('is-ov', open);
        btn.textContent = open ? 'Скрыть детали' : 'Что проверяем →';
      });
    });
    rmTabs.querySelectorAll('.rm-tab').forEach(b => b.addEventListener('click', () => { roleQuery = ''; if (rmSearchInput) rmSearchInput.value = ''; if (rmSearchClear) rmSearchClear.classList.remove('is-show'); roleCat = b.dataset.rc; renderRoles(true); }));
  }
  renderRoles(false);
  // Preload all 20 role photos so tab switching is instant with zero black flash
  ROLES.forEach(r => { if (r.img) { const im = new Image(); im.src = r.img; } });

  // 5. Full Interactive Estimator — 15–20% comparison + Chart.js-style smooth animated SVG chart (v34)
  const GRADES = [
    {
      name: 'Линейный / Рабочий', price: 45000, discFrom: 5, baseW: 1, extW: 3, extGarPerMo: 7500, sla: '1–3 мес.',
      defSal: 85000, defRate: 15, minSal: 50000, midSal: 90000, maxSal: 140000, stepSal: 5000, inputMax: 200000,
      salaries: [55000, 70000, 85000, 100000, 115000, 130000],
      rangeNote: 'Вилка грейда: 55–130 тыс.&nbsp;₽'
    },
    {
      name: 'Офисный / Эксперт', price: 65000, discFrom: 4, baseW: 2, extW: 6, extGarPerMo: 10000, sla: '2–6 мес.',
      defSal: 120000, defRate: 15, minSal: 60000, midSal: 150000, maxSal: 280000, stepSal: 5000, inputMax: 400000,
      salaries: [60000, 90000, 120000, 150000, 200000, 260000],
      rangeNote: 'Вилка грейда: 60–260 тыс.&nbsp;₽'
    },
    {
      name: 'Руководитель / IT / РОП', price: 110000, discFrom: 3, baseW: 3, extW: 9, extGarPerMo: 12000, sla: '3–9 мес.',
      defSal: 220000, defRate: 15, minSal: 95000, midSal: 220000, maxSal: 450000, stepSal: 5000, inputMax: 700000,
      salaries: [100000, 150000, 200000, 250000, 320000, 400000],
      rangeNote: 'Вилка грейда: 100–400 тыс.&nbsp;₽'
    },
    {
      name: 'Executive Search / C-Level', price: 160000, discFrom: 2, baseW: 4, extW: 12, extGarPerMo: 15000, sla: '4–12 мес.',
      defSal: 450000, defRate: 20, minSal: 185000, midSal: 600000, maxSal: 1500000, stepSal: 5000, inputMax: 2500000,
      salaries: [200000, 300000, 450000, 600000, 900000, 1500000],
      rangeNote: 'Вилка грейда: 200 тыс. – 1,5 млн ₽'
    }
  ];
  const PCT_PRESETS = [
    { p: 15, lbl: 'базовая' },
    { p: 18, lbl: 'средняя' },
    { p: 20, lbl: 'сложный поиск' }
  ];
  let estGrade = 2, estSal = 220000, estPct = 15, estQty = 1, estDiscApplied = false, estGarMonths = 3, estNda = false;
  const estCfg = document.getElementById('estCfg');
  const estRec = document.getElementById('estReceipt');
  const estTbl = document.getElementById('estTableCard');
  const estModal = document.getElementById('estSummaryModal');
  const estSummaryTa = document.getElementById('estSummaryTa');
  const estCopyToast = document.getElementById('estCopyToast');

  function estCompute() {
    const g = GRADES[estGrade];
    const mult = estDiscApplied ? 0.9 : 1;
    const garMonths = Math.min(g.extW, Math.max(g.baseW, estGarMonths));
    const extraMonths = Math.max(0, garMonths - g.baseW);
    const garAddTotal = extraMonths * g.extGarPerMo * estQty;
    const baseTotal = Math.round(g.price * estQty * mult);
    const usTotal = baseTotal + garAddTotal;
    const annualOne = estSal * 12;
    const agTotal = Math.round(annualOne * (estPct / 100) * estQty);
    const saving = agTotal - usTotal;
    const pctDiff = agTotal > 0 ? Math.round((saving / agTotal) * 100) : 0;
    const garLabel = extraMonths > 0 ? `${garMonths} мес. расширенная (+${fmt(garAddTotal)})` : `${garMonths} мес. (базовая)`;
    return { g, baseTotal, garAddTotal, extraMonths, usTotal, annualOne, agTotal, saving, pctDiff, garMonths, garLabel };
  }
  function buildEstSummaryText() {
    const { g, usTotal, agTotal, saving, pctDiff, garLabel } = estCompute();
    return [
      'Расчёт экономии HR NEW FORMAT (hrnewformat.ru)',
      `• Грейд: ${g.name}`,
      `• Количество вакансий: ${estQty}${estDiscApplied ? ' (скидка 10% за объём)' : ''}`,
      `• Оклад позиции: ${fmt(estSal)} / мес.`,
      `• Стоимость HR NEW FORMAT (фикс): ${fmt(usTotal)}`,
      `• Классическое агентство (${estPct}% год.): ${fmt(agTotal)}`,
      saving >= 0 ? `• Экономия: ${fmt(saving)} (−${pctDiff}%)` : `• Разница: +${fmt(Math.abs(saving))} (на низком окладе выгоднее %)`,
      `• Гарантия: ${garLabel}${estNda ? ' · NDA' : ''} · первые финалисты за 48 ч. (17 городов и вся РФ удалённо).`
    ].join('\n');
  }
  function openEstModal() {
    estSummaryTa.value = buildEstSummaryText();
    estCopyToast.classList.remove('is-show');
    estModal.classList.add('is-open');
  }
  function closeEstModal() {
    estModal.classList.remove('is-open');
  }
  if (estModal) {
    document.getElementById('estModalCloseX').addEventListener('click', closeEstModal);
    document.getElementById('estModalCloseBtn').addEventListener('click', closeEstModal);
    document.getElementById('estModalGoBtn').addEventListener('click', (e) => {
      e.preventDefault();
      const { g, usTotal, garLabel } = estCompute();
      const vac = document.getElementById('fVacancy');
      if (vac) {
        vac.value = `Подбор: ${g.name}, оклад ${fmt(estSal)}/мес., ${estQty} поз.${estDiscApplied ? ' (скидка −10%)' : ''}, тариф ${fmt(usTotal)}, гарантия ${garLabel}${estNda ? ', нужен NDA' : ''}`;
      }
      closeEstModal();
      const ct = document.getElementById('contacts');
      if (ct) ct.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (vac) setTimeout(() => vac.focus({ preventScroll: true }), 450);
    });
    estModal.addEventListener('click', e => { if (e.target === estModal) closeEstModal(); });
    document.getElementById('estModalCopyBtn').addEventListener('click', () => {
      const text = estSummaryTa.value;
      const showOk = () => estCopyToast.classList.add('is-show');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showOk).catch(() => {
          estSummaryTa.select();
          try { document.execCommand('copy'); } catch (e) {}
          showOk();
        });
      } else {
        estSummaryTa.select();
        try { document.execCommand('copy'); } catch (e) {}
        showOk();
      }
    });
  }

  // Full-height HTML/CSS bar chart (100% card height, crisp axis labels, exact sync on fast slider drag — v35)
  function calcNiceScale(maxVal) {
    const raw = Math.max(maxVal, 100000);
    const steps = 6;
    const rawStep = raw / steps;
    const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const norm = rawStep / mag;
    let niceStep;
    if (norm <= 1) niceStep = 1 * mag;
    else if (norm <= 2) niceStep = 2 * mag;
    else if (norm <= 2.5) niceStep = 2.5 * mag;
    else if (norm <= 5) niceStep = 5 * mag;
    else niceStep = 10 * mag;
    const yMax = Math.ceil(raw / niceStep) * niceStep;
    const ticks = [];
    for (let v = 0; v <= yMax + 0.1; v += niceStep) ticks.push(Math.round(v));
    return { yMax, ticks };
  }
  function fmtAxis(v) {
    if (v === 0) return '0 ₽';
    if (v >= 1000000) {
      const m = v / 1000000;
      return (Number.isInteger(m) ? m : m.toFixed(1).replace('.', ',')) + ' млн ₽';
    }
    return Math.round(v / 1000) + ' тыс.&nbsp;₽';
  }

  estRec.innerHTML = `
    <div class="est-kpis">
      <div class="est-kpi is-us">
        <div class="est-kpi-l">HR NEW FORMAT (фикс)</div>
        <div class="est-kpi-v" id="estOurV"></div>
        <div class="est-kpi-s" id="estOurS"></div>
      </div>
      <div class="est-kpi">
        <div class="est-kpi-l" id="estRivalL"></div>
        <div class="est-kpi-v" id="estRivalV"></div>
        <div class="est-kpi-s" id="estRivalS"></div>
      </div>
      <div class="est-kpi is-win" id="estSaveCard">
        <div class="est-kpi-l" id="estSaveL">Ваша экономия</div>
        <div class="est-kpi-v" id="estSaveV"></div>
        <div class="est-kpi-s" id="estSaveS"></div>
      </div>
    </div>
    <div class="est-chart-card">
      <div class="est-chart-head">
        <div class="est-chart-t">Сравнение бюджета на подбор</div>
        <div class="est-chart-m" id="estWarrantyNote"></div>
      </div>
      <div class="est-fc" role="img" aria-label="Сравнение бюджета на подбор">
        <div class="est-fc-body">
          <div class="est-fc-yaxis" id="estFcYaxis"></div>
          <div class="est-fc-plot">
            <div id="estFcGrid"></div>
            <div class="est-fc-bars">
              <div class="est-fc-slot">
                <div class="est-fc-bar is-us" id="estBarUs" style="height:25%;">
                  <div class="est-fc-tip"><small id="estTipUsLbl"></small><span id="estTipUsVal"></span></div>
                </div>
              </div>
              <div class="est-fc-slot">
                <div class="est-fc-bar is-ag" id="estBarAg" style="height:75%;">
                  <div class="est-fc-tip"><small id="estTipAgLbl"></small><span id="estTipAgVal"></span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="est-fc-xaxis">
          <span></span>
          <div class="est-fc-xlbls">
            <span id="estLblUs"></span>
            <span id="estLblAg"></span>
          </div>
        </div>
      </div>
    </div>
    <div class="est-cta-banner">
      <div class="est-cta-copy">
        <div class="est-cta-title">Зафиксировать расчёт и получить план поиска</div>
        <div class="est-cta-sub">Первые финалисты с HR-досье за 48 ч. · 17 ключевых городов и вся РФ удалённо</div>
      </div>
      <button type="button" class="est-cta-white" id="estOpenModalBtn">Скопировать расчёт / Заявка</button>
    </div>
  `;
  document.getElementById('estOpenModalBtn').addEventListener('click', openEstModal);

  function renderEstResults() {
    const { g, garAddTotal, extraMonths, usTotal, annualOne, agTotal, saving, pctDiff, garMonths, garLabel } = estCompute();
    const isWin = saving >= 0;

    document.getElementById('estOurV').textContent = fmt(usTotal);
    const partsS = [];
    partsS.push(estDiscApplied ? `−10% · ${estQty} поз.` : `${estQty} поз.`);
    if (extraMonths > 0) partsS.push(`гарантия +${fmt(garAddTotal)}`);
    if (estNda) partsS.push('под NDA');
    document.getElementById('estOurS').textContent = partsS.join(' · ');
    document.getElementById('estRivalL').textContent = `Агентство (${estPct}% год.)`;
    document.getElementById('estRivalV').textContent = fmt(agTotal);
    document.getElementById('estRivalS').textContent = `Годовой доход (1 поз.): ${fmt(annualOne)}`;

    const sc = document.getElementById('estSaveCard');
    sc.classList.toggle('is-win', isWin);
    sc.classList.toggle('is-loss', !isWin);
    document.getElementById('estSaveL').textContent = isWin ? 'Ваша экономия' : 'Честная оценка';
    document.getElementById('estSaveV').textContent = isWin ? fmt(saving) : '+' + fmt(Math.abs(saving));
    document.getElementById('estSaveS').textContent = isWin ? `−${pctDiff}% к бюджету на подбор` : `На низком окладе выгоднее % (${Math.abs(pctDiff)}%)`;
    document.getElementById('estWarrantyNote').textContent = `Гарантия замены: ${garLabel}${estNda ? ' · под NDA' : ''}`;

    // Full-height Y axis & solid grid lines
    const { yMax, ticks } = calcNiceScale(Math.max(usTotal, agTotal));
    document.getElementById('estFcYaxis').innerHTML = ticks.map(val => {
      const bPct = (val / yMax) * 100;
      return `<span class="est-fc-ytick" style="bottom:${bPct.toFixed(2)}%;">${fmtAxis(val)}</span>`;
    }).join('');
    document.getElementById('estFcGrid').innerHTML = ticks.filter(v => v > 0).map(val => {
      const bPct = (val / yMax) * 100;
      return `<div class="est-fc-gline" style="bottom:${bPct.toFixed(2)}%;"></div>`;
    }).join('');

    // Bar heights in exact % of full card plot area (zero desync!)
    const h1Pct = Math.max(1.5, Math.min(100, (usTotal / yMax) * 100));
    const h2Pct = Math.max(1.5, Math.min(100, (agTotal / yMax) * 100));
    const bUsEl = document.getElementById('estBarUs');
    const bAgEl = document.getElementById('estBarAg');
    bUsEl.style.height = h1Pct.toFixed(2) + '%';
    bAgEl.style.height = h2Pct.toFixed(2) + '%';
    bUsEl.classList.toggle('is-tall', h1Pct > 76);
    bAgEl.classList.toggle('is-tall', h2Pct > 76);

    const usLabel = `HR NEW FORMAT (${estDiscApplied ? '−10%' : 'фикс'})`;
    const agLabel = `Агентство (${estPct}% год.)`;
    document.getElementById('estLblUs').textContent = usLabel;
    document.getElementById('estLblAg').textContent = agLabel;
    document.getElementById('estTipUsLbl').textContent = usLabel;
    document.getElementById('estTipUsVal').textContent = fmt(usTotal);
    document.getElementById('estTipAgLbl').textContent = agLabel;
    document.getElementById('estTipAgVal').textContent = fmt(agTotal);

    // Table matrix adapted to exact real min–max salaries of the selected grade
    let nearIdx = 0, nearDiff = Infinity;
    g.salaries.forEach((sal, i) => { const d = Math.abs(sal - estSal); if (d < nearDiff) { nearDiff = d; nearIdx = i; } });
    const rowsHtml = g.salaries.map((sal, i) => {
      const f15 = Math.round(sal * 12 * 0.15 * estQty);
      const f20 = Math.round(sal * 12 * 0.20 * estQty);
      const fSel = Math.round(sal * 12 * (estPct / 100) * estQty);
      const diff = fSel - usTotal;
      return `<tr class="${i === nearIdx ? 'is-near' : ''}">
        <td><strong>${fmt(sal)}</strong></td>
        <td class="is-us">${fmt(usTotal)}</td>
        <td>${fmt(f15)}</td>
        <td>${fmt(f20)}</td>
        <td class="${i === nearIdx ? 'is-diff-near' : (diff >= 0 ? 'is-save' : 'is-diff')}">${diff >= 0 ? (i === nearIdx ? 'Разница ' : 'Экономия ') + fmt(diff) : 'Разница +' + fmt(Math.abs(diff))}</td>
      </tr>`;
    }).join('');
    estTbl.innerHTML = `
      <div class="est-tbl-head">
        <div>
          <h3 class="est-tbl-t">Таблица экономии для грейда <span class="est-tbl-g">«${g.name}»</span></h3>
          <p class="est-tbl-sub">${g.rangeNote} · ${estQty} поз.${estDiscApplied ? ' (со скидкой 10%)' : ''} против 15% и 20% от годового дохода</p>
        </div>
        <span style="font-size:11.5px;color:#94A3B8;">Ориентир рынка Москвы и РФ, 2026</span>
      </div>
      <div class="est-tbl-wrap">
        <table class="est-tbl">
          <thead><tr><th>Оклад / мес.</th><th>HR NEW FORMAT</th><th>15% год. дохода</th><th>20% год. дохода</th><th>Экономия vs ${estPct}%</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <p class="est-tbl-foot">Расчёт является предварительным. Фиксированные тарифы указаны без % от оклада; гарантия замены закрепляется в договоре по ЭДО — ${garLabel}</p>
    `;
  }
  function renderEstCfg() {
    const g = GRADES[estGrade];
    estCfg.innerHTML = `
      <div class="est-step">
        <div class="est-step-h"><span class="est-num">01</span><span>Грейд позиции</span></div>
        <div class="est-seg">${GRADES.map((it, i) => `<button type="button" class="est-grade-btn ${i === estGrade ? 'is-active' : ''}" data-g="${i}"><span class="eg-name">${it.name}</span><span class="eg-meta">${fmt(it.price)} · гарантия ${it.baseW} / ${it.extW} мес.</span></button>`).join('')}</div>
      </div>
      <div class="est-step">
        <div class="est-step-h"><span class="est-num">02</span><span>Оклад кандидата (₽ / мес.)</span><span class="est-sal-wrap"><input type="number" class="est-num-in" id="estSalNum" min="${g.minSal}" max="${g.inputMax}" step="${g.stepSal}" value="${estSal}" aria-label="Оклад кандидата в месяц"><span class="est-sal-rub">₽</span></span></div>
        <input type="range" class="est-slider" id="estSalRange" min="${g.minSal}" max="${g.maxSal}" step="${g.stepSal}" value="${Math.min(g.maxSal, Math.max(g.minSal, estSal))}" aria-label="Ползунок оклада">
        <div class="est-range-marks"><span>${fmt(g.minSal)}</span><span>${fmt(g.midSal)}</span><span>${fmt(g.maxSal)}</span></div>
      </div>
      <div class="est-step">
        <div class="est-step-h"><span class="est-num">03</span><span>Комиссия агентства</span><span class="est-pct-badge" id="estPctBadge">${estPct}% год.</span></div>
        <input type="range" class="est-slider" id="estPctRange" min="15" max="20" step="1" value="${estPct}" aria-label="Процент комиссии агентства">
        <div class="est-pct-ticks">${[15,16,17,18,19,20].map(v => { const hint = v === 15 ? 'базовая' : (v === 18 ? 'средняя' : (v === 20 ? 'сложный' : '')); return `<button type="button" class="est-pct-tick ${v === estPct ? 'is-active' : ''}" data-t="${v}"><span>${v}%</span>${hint ? `<small>${hint}</small>` : ''}</button>`; }).join('')}</div>
      </div>
      <div class="est-step">
        <div class="est-step-h"><span class="est-num">04</span><span>Количество вакансий</span><span class="est-hint">${estDiscApplied ? 'Скидка −10% активна' : '−10% от ' + g.discFrom + ' поз.'}</span></div>
        <div class="est-qty-row">
          <div style="font-size:12.5px;color:#CBD5E1;font-weight:600;line-height:1.35;">Сколько позиций закрываем</div>
          <div class="est-stepper">
            <button type="button" class="est-step-btn" id="estQtyMinus" aria-label="Уменьшить количество">−</button>
            <input type="number" class="est-qty-val" id="estQtyNum" min="1" max="20" value="${estQty}" aria-label="Количество вакансий">
            <button type="button" class="est-step-btn" id="estQtyPlus" aria-label="Увеличить количество">+</button>
          </div>
        </div>
        <div class="est-checks">
          <label class="est-chk ${estDiscApplied ? 'is-on' : ''}" id="estDiscLbl"><input type="checkbox" id="estDiscChk" ${estDiscApplied ? 'checked' : ''}><span>Применить скидку 10% за объём<small>Автоматически от ${g.discFrom} поз. этого грейда</small></span></label>
          <div class="est-gar-box">
            <div class="est-gar-top">
              <span>Гарантия замены: <strong id="estGarMoVal">${estGarMonths} мес.${estGarMonths > g.baseW ? ' расширенная' : ''}</strong></span>
              <span class="est-gar-price ${estGarMonths > g.baseW ? 'is-paid' : ''}" id="estGarPriceBadge">${estGarMonths > g.baseW ? '+' + fmt((estGarMonths - g.baseW) * g.extGarPerMo * estQty) : 'Включено'}</span>
            </div>
            <input type="range" class="est-slider" id="estGarRange" min="${g.baseW}" max="${g.extW}" step="1" value="${estGarMonths}" aria-label="Количество месяцев гарантии">
            <div class="est-gar-ticks">${Array.from({length: g.extW - g.baseW + 1}, (_, i) => g.baseW + i).map(m => `<button type="button" class="est-gar-tick ${m === estGarMonths ? 'is-active' : ''}" data-m="${m}">${m}</button>`).join('')}</div>
            <div style="font-size:11px;color:#64748B;">Доп. месяц гарантии: +${fmt(g.extGarPerMo)} / поз.</div>
          </div>
          <label class="est-chk ${estNda ? 'is-on' : ''}" id="estNdaLbl"><input type="checkbox" id="estNdaChk" ${estNda ? 'checked' : ''}><span>Конфиденциальный режим (NDA по запросу, бесплатно)</span></label>
        </div>
      </div>
    `;
    estCfg.querySelectorAll('.est-grade-btn').forEach(b => b.addEventListener('click', () => {
      estGrade = Number(b.dataset.g);
      estSal = GRADES[estGrade].defSal;
      estPct = GRADES[estGrade].defRate;
      estGarMonths = GRADES[estGrade].baseW;
      if (estQty >= GRADES[estGrade].discFrom) estDiscApplied = true;
      renderEstCfg();
      renderEstResults();
    }));
    const salR = document.getElementById('estSalRange');
    const salN = document.getElementById('estSalNum');
    salR.addEventListener('input', e => {
      estSal = Number(e.target.value) || g.minSal;
      salN.value = estSal;
      renderEstResults();
    });
    salN.addEventListener('input', e => {
      const val = Number(e.target.value);
      if (!Number.isNaN(val) && val >= 0) {
        estSal = Math.min(g.inputMax, val);
        salR.value = Math.min(g.maxSal, Math.max(g.minSal, estSal));
        renderEstResults();
      }
    });
    const pctR = document.getElementById('estPctRange');
    const pctB = document.getElementById('estPctBadge');
    const syncPctUi = () => {
      pctR.value = estPct;
      pctB.textContent = estPct + '% год.';
      estCfg.querySelectorAll('.est-pct-tick').forEach(x => x.classList.toggle('is-active', Number(x.dataset.t) === estPct));
      renderEstResults();
    };
    pctR.addEventListener('input', e => { estPct = Number(e.target.value); syncPctUi(); });
    estCfg.querySelectorAll('.est-pct-tick').forEach(b => b.addEventListener('click', () => { estPct = Number(b.dataset.t); syncPctUi(); }));
    document.getElementById('estQtyMinus').addEventListener('click', () => {
      if (estQty > 1) {
        estQty -= 1;
        if (estQty < g.discFrom) estDiscApplied = false;
        renderEstCfg();
        renderEstResults();
      }
    });
    document.getElementById('estQtyPlus').addEventListener('click', () => {
      if (estQty < 20) {
        estQty += 1;
        if (estQty >= g.discFrom) estDiscApplied = true;
        renderEstCfg();
        renderEstResults();
      }
    });
    document.getElementById('estQtyNum').addEventListener('change', e => {
      estQty = Math.min(20, Math.max(1, Number(e.target.value) || 1));
      estDiscApplied = estQty >= g.discFrom;
      renderEstCfg();
      renderEstResults();
    });
    document.getElementById('estDiscChk').addEventListener('change', e => { estDiscApplied = e.target.checked; renderEstCfg(); renderEstResults(); });
    const garR = document.getElementById('estGarRange');
    const syncGarUi = () => {
      garR.value = estGarMonths;
      const ex = Math.max(0, estGarMonths - g.baseW);
      const addSum = ex * g.extGarPerMo * estQty;
      document.getElementById('estGarMoVal').textContent = estGarMonths + ' мес.' + (ex > 0 ? ' расширенная' : '');
      const pb = document.getElementById('estGarPriceBadge');
      pb.textContent = ex > 0 ? '+' + fmt(addSum) : 'Включено';
      pb.classList.toggle('is-paid', ex > 0);
      estCfg.querySelectorAll('.est-gar-tick').forEach(x => x.classList.toggle('is-active', Number(x.dataset.m) === estGarMonths));
      renderEstResults();
    };
    garR.addEventListener('input', e => { estGarMonths = Number(e.target.value); syncGarUi(); });
    estCfg.querySelectorAll('.est-gar-tick').forEach(b => b.addEventListener('click', () => { estGarMonths = Number(b.dataset.m); syncGarUi(); }));
    document.getElementById('estNdaChk').addEventListener('change', e => {
      estNda = e.target.checked;
      document.getElementById('estNdaLbl').classList.toggle('is-on', estNda);
      renderEstResults();
    });
  }
  renderEstCfg();
  renderEstResults();

  // 6. FAQ Accordion (Light)
  const FAQS = [
    { k: 'Стоимость', q: 'Почему цена не зависит от оклада кандидата?', a: 'Мы рассчитываем стоимость по реальной трудоёмкости поиска и оценки роли, а не как процент от годового дохода сотрудника. Сумма фиксируется в рублях в спецификации до старта, оплачивается поэтапно в 2 шага и не растёт от премий или бонусов кандидата. Например, при найме РОПа с окладом 220 000 ₽ экономия против классических агентств (15–20% от года) составляет 286–418&nbsp;тыс.&nbsp;₽.' },
    { k: 'IT и 1С', q: 'Сколько стоит подбор IT-специалиста и разработчика 1С?', a: 'Системные администраторы, QA-инженеры, менеджеры IT-проектов, профильные аналитики и разработчики 1С входят в грейд «Руководитель / IT / РОП» — фиксированный тариф 110 000 ₽ (базовая гарантия 3 мес., расширение до 9 мес. по +12 000 ₽/мес.). Узконишевые Senior 1С, DevOps, Go/Rust/C++, AI/ML и ИБ/ФСТЭК рассчитываются по индивидуальной смете до старта договора (ориентир по срокам — 3–6 недель).' },
    { k: 'Сроки', q: 'Как быстро появятся первые кандидаты?', a: 'Первые релевантные профили мы направляем через 48 часов после брифа — для офисных, управленческих, IT и C-Level позиций сразу с персональным HR-досье и видеоинтервью. Средние сроки закрытия вакансий: 5–10 дней для линейного персонала, 7–14 дней для офисных и профильных экспертов, 10–18 дней для руководителей/IT/РОП и 14–24 дня для Executive Search.' },
    { k: 'Гарантия', q: 'Что если кандидат не пройдёт испытательный срок?', a: 'Если сотрудник не вышел на работу или не прошёл испытательный срок, мы проводим замену на ту же позицию по регламенту договора без повторной оплаты тарифа. Базовая гарантия уже включена в ставку: 1 мес. (Линейный), 2 мес. (Офисный / Эксперт), 3 мес. (Руководитель / IT / РОП) и 4 мес. (Executive Search). Расширенную гарантию можно закрепить в смете до 3 / 6 / 9 / 12 мес. — по +7 500 / +10 000 / +12 000 / +15 000 ₽/мес. соответственно.' },
    { k: 'География', q: 'Есть ли доплата за подбор в регионах РФ?', a: 'Нет, региональной наценки нет. Единые фиксированные тарифы действуют для Москвы, 17 ключевых городов России и удалённого найма по всей стране — 0 ₽ доплаты за город. При поиске учитываем локальные зарплатные вилки, часовые пояса и специфику регионального рынка кандидатов.' },
    { k: 'Скидки', q: 'Когда действует скидка −10% за объём?', a: 'Скидка −10% применяется автоматически при заказе нескольких позиций одного грейда: от 5 чел. (Линейный / Рабочий), от 4 чел. (Офисный / Эксперт), от 3 чел. (Руководитель / IT / РОП) и от 2 чел. (Executive Search). Для потокового найма от 5 однотипных линейных сотрудников действует отдельная сетка массового подбора: 45 000 / 40 000 / 35 000 ₽ за человека.' },
    { k: 'NDA и ЭДО', q: 'Можно ли работать конфиденциально и по ЭДО?', a: 'Да. Заключаем официальный договор оказания услуг через Диадок или СБИС с полным комплектом для бухгалтерии (счета, акты, УПД) и соблюдением 152-ФЗ — кандидаты дают согласие на передачу персональных данных. Если нужно заменить действующего руководителя без утечки, подписываем двусторонний NDA до брифа: публикуем анонимные описания и раскрываем бренд компании только после вашего согласия.' },
    { k: 'Аренда HR', q: 'Что выгоднее, если вакансий много и сразу?', a: 'Если идёт постоянный разнородный поток найма, выгоднее подключить 1 опытного выделенного рекрутера без оформления в штат в формате «HR в аренду» — от 100 000 ₽/мес. (минимум от 2 мес.). Он ведёт до 5 любых вакансий одновременно, запуск занимает 24 часа, без расходов на взносы, отпускные и технику (доп. вакансия сверх 5 — +20 000 ₽/мес., до 8). Если же нужно быстро закрыть от 5 однотипных ролей, выгоднее массовый подбор — от 35 000 ₽ за сотрудника.' }
  ];
  const faqEl = document.getElementById('faqList');
  faqEl.innerHTML = FAQS.map((f, i) => `
    <div class="fq-item nf-fx nf-fx-left ${i === 0 ? 'is-open' : ''}">
      <button type="button" class="fq-btn" aria-expanded="${i === 0 ? 'true' : 'false'}">
        <span class="fq-idx">${String(i + 1).padStart(2, '0')}</span>
        <span class="fq-qwrap"><span class="fq-k">${f.k}</span><span class="fq-q">${f.q}</span></span>
        <span class="fq-plus">+</span>
      </button>
      <div class="fq-ans-wrap"><div class="fq-ans">${f.a}</div></div>
    </div>
  `).join('');
  registerFx(faqEl.querySelectorAll('.fq-item'), false);
  faqEl.querySelectorAll('.fq-btn').forEach(btn => btn.addEventListener('click', () => {
    const it = btn.parentElement;
    const willOpen = !it.classList.contains('is-open');
    faqEl.querySelectorAll('.fq-item').forEach(other => {
      other.classList.remove('is-open');
      const ob = other.querySelector('.fq-btn');
      if (ob) ob.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      it.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  }));

  // 7. Lead form -> strictly window.nfSendLead (clean lead handler)
  let ch = 'Telegram';
  const fContact = document.getElementById('fContact');
  const fAgree = document.getElementById('fAgree');
  function formatRuPhone(val) {
    let d = val.replace(/\D/g, '');
    if (!d) return '';
    if (d[0] === '8' || d[0] === '7') d = d.slice(1);
    d = d.slice(0, 10);
    let out = '+7';
    if (d.length > 0) out += ' (' + d.slice(0, 3);
    if (d.length >= 3) out += ') ' + d.slice(3, 6);
    if (d.length >= 6) out += '-' + d.slice(6, 8);
    if (d.length >= 8) out += '-' + d.slice(8, 10);
    return out;
  }
  fContact.addEventListener('input', () => {
    const v = fContact.value;
    if (!v) return;
    // Auto-format with +7 if user is on Phone tab OR starts typing a phone number (digit or +)
    const looksLikePhone = /^[+\d]/.test(v.trim()) && !/[a-zA-Zа-яА-Я@]/.test(v);
    if (ch === 'Телефон' || looksLikePhone) {
      fContact.value = formatRuPhone(v);
    }
  });
  fContact.addEventListener('focus', () => {
    if (ch === 'Телефон' && !fContact.value.trim()) {
      fContact.value = '+7 ';
    }
  });
  document.querySelectorAll('.ct-ch').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.ct-ch').forEach(x => x.classList.remove('is-active'));
    b.classList.add('is-active');
    ch = b.dataset.ch;
    if (ch === 'Телефон') {
      fContact.placeholder = '+7 (999) 123-45-67';
      if (!fContact.value.trim()) fContact.value = '+7 ';
      fContact.focus();
    } else if (ch === 'E-mail') {
      fContact.placeholder = 'name@company.ru';
      if (fContact.value.trim() === '+7') fContact.value = '';
    } else {
      fContact.placeholder = 'Телефон, Telegram или e-mail';
      if (fContact.value.trim() === '+7') fContact.value = '';
    }
  }));
  const form = document.getElementById('leadForm');
  const fMsg = document.getElementById('fMsg');
  const fSub = document.getElementById('fSubmit');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const contact = document.getElementById('fContact').value.trim();
    const vacancy = document.getElementById('fVacancy').value.trim();
    if (!name || !contact) {
      fMsg.style.color = '#F87171';
      fMsg.textContent = 'Укажите имя и контакт для связи.';
      return;
    }
    if (fAgree && !fAgree.checked) {
      fMsg.style.color = '#F87171';
      fMsg.textContent = 'Поставьте галочку согласия на обработку персональных данных.';
      return;
    }
    fSub.disabled = true;
    fMsg.style.color = '#CBD5E1';
    fMsg.textContent = 'Отправляем заявку...';
    try {
      if (typeof window.nfSendLead === 'function') {
        await window.nfSendLead({ name, contact, channel: ch, vacancy, source: 'Рекрутмент и подбор персонала' });
      }
      fMsg.style.color = '#34D399';
      fMsg.textContent = 'Заявка принята! Скоро свяжемся и пришлём смету.';
      form.reset();
    } catch (err) {
      fMsg.style.color = '#F87171';
      fMsg.textContent = 'Не удалось отправить. Напишите в Telegram @HR_NEW_FORMAT.';
    } finally {
      fSub.disabled = false;
    }
  });
})();


// === ETHALON INTERACTIVE BLUEPRINT PROCESS ===
  (function initBlueprintProcess() {
    if (!document.getElementById('wfPathActive')) return;
    const wfSteps = [
    {
      b1: 'Этап 01 · День 1',
      b2: 'Ваше участие: 30 мин.',
      b3: 'ЭДО · NDA',
      t: 'Бриф, KPI роли и договор',
      d: 'Уточняем задачи, зарплатную вилку, критерии отсева и сроки выхода. Закрепляем твёрдую ставку в рублях и подписываем договор по ЭДО.',
      out: 'Профиль роли и договор с фикс-ставкой',
      cta: 'Обсудить задачу →',
      chk: [
        'Фиксация KPI, грейда и обязательных требований',
        'Локальный срез рынка и реалистичности вилки',
        'Договор с гарантией замены и NDA по ЭДО'
      ]
    },
    {
      b1: 'Этап 02 · День 1–2',
      b2: 'Ваше участие: 0 мин.',
      b3: '4 канала поиска',
      t: 'Сорсинг по 4 каналам',
      d: 'Запускаем параллельный поиск без случайных откликов — выходим на пассивных экспертов и формируем лонг-лист с подтверждённым интересом.',
      out: 'Отобранный лонг-лист релевантных кандидатов',
      cta: 'Запустить поиск →',
      chk: [
        'Закрытая база 38 759+ с историей прошлых интервью', 'Прямой поиск по отрасли среди пассивных экспертов', 'Telegram-чаты, профильные сообщества и рекомендации']
    },
    {
      b1: 'Этап 03 · через 48 ч.',
      b2: 'Ваше участие: просмотр',
      b3: 'Первые HR-досье',
      t: 'Оценка, STAR и первые профили',
      d: 'Проводим структурированное STAR-интервью, снимаем видео, проверяем реальные цифры и кейсы — передаём первые HR-досье в Telegram или MAX.',
      out: 'HR-досье с видеоинтервью в чате',
      cta: 'Рассчитать смету →',
      chk: [
        'Видеоинтервью и проверка кейсов реальных результатов',
        'Сверка отзывов и рекомендаций с прошлых мест',
        'Передача первых профилей с HR-досье через 48 часов'
      ]
    },
    {
      b1: 'Этап 04 · Неделя 1–3',
      b2: 'Ваше участие: финал',
      b3: 'Сопровождение',
      t: 'Финальные интервью и оффер',
      d: 'Вы встречаетесь только с проверенным шорт-листом. Координируем слоты, собираем обратную связь и ведём переговоры до подписанного оффера.',
      out: 'Подписанный оффер и согласованный выход',
      cta: 'Обсудить вакансию →',
      chk: [
        'Организация финальных встреч с нанимающим менеджером',
        'Отработка контрофферов и согласование условий',
        'Помощь в подготовке оффера и фиксации даты выхода'
      ]
    },
    {
      b1: 'Этап 05 · до 12 мес.',
      b2: 'Ваше участие: контроль',
      b3: 'Защита SLA',
      t: 'Адаптация и гарантия замены',
      d: 'Сопровождаем сотрудника на испытательном сроке и держим связь с руководителем. Если кандидат не подойдёт — бесплатно найдём замену.',
      out: 'Закрытая позиция с гарантией в договоре',
      cta: 'Оставить заявку →',
      chk: [
        'Регулярные чек-ины с сотрудником и руководителем',
        'Гарантийный период 1–12 мес. в зависимости от грейда',
        'Бесплатная замена при уходе на испытательном сроке'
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
        else ctaEl.setAttribute('data-prefill', `Рекрутмент · Этап 0${wfIdx + 1}: ${s.t}`);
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
})();
