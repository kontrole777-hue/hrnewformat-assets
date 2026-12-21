(function() {
  function safe(name, fn) {
    try { fn(); } catch (e) { console.warn('[NF fix]', name, e); }
  }

  // 0. Встроенные данные и рендер 09 // База знаний HR (все 7 статей)
  window.__nfArticlesData = [
      {
        num: '01',
        cat: 'Ресторанный бизнес',
        readTime: '5 мин чтения',
        photo: "https://static.tildacdn.com/tila3461-6265-4135-a634-383965616436/article_01.webp",
        title: 'Подбор персонала для HoReCa: как закрывать без текучки',
        desc: 'Разбор воронки для управляющих, шеф-поваров и линейного штата с проверкой надёжности до выхода в смену.',
        route: '/articles/podbor-personala-dlya-horeca',
        ctaLabel: 'Читать методику полностью →',
        points: [
          'Как проверять реальную дисциплину и причины увольнений ещё на этапе телефонного скрининга',
          'Чек-лист оценки управляющих и шеф-поваров по цифрам фудкоста, потерь и удержания команды',
          'Схема адаптации в первые 14 дней, снижающая невыходы на смену до минимума'
        ],
        metricLabel: 'Прохождение исп. срока',
        metricVal: '96%'
      },
      {
        num: '02',
        cat: 'Отдел продаж',
        readTime: '3 мин чтения',
        photo: "https://static.tildacdn.com/tila3235-3738-4764-a131-323839333732/article_02.webp",
        title: 'Подбор менеджеров B2B: как отсеять «теоретиков»',
        desc: 'Ролевые кейсы, проверка конверсии прошлых сделок и система скоринга кандидатов под длинный цикл продаж.',
        route: '/articles/podbor-menedzherov-b2b-prodazh',
        ctaLabel: 'Читать методику полностью →',
        points: [
          '5 вопросов по методу STAR, которые сразу выявляют реальный опыт переговоров с ЛПР',
          'Ролевой кейс «холодный вход и отработка возражения по цене» за 7 минут на интервью',
          'Карта скоринга: как отличать «процессника» от результативного B2B-хантера'
        ],
        metricLabel: 'Отсев слабых анкет',
        metricVal: '97%'
      },
      {
        num: '03',
        cat: 'IT и 1С',
        readTime: '4 мин чтения',
        photo: "https://static.tildacdn.com/tila6166-6636-4362-b731-363565666164/article_03.webp",
        title: 'Как правильно подобрать и оценить программиста 1С',
        desc: 'Критерии технического отбора, проверка опыта доработок УТ/ERP и реальные зарплатные ожидания на рынке.',
        route: '/articles/kak-pravilno-podobrat-i-otsenit-programmista-1s',
        ctaLabel: 'Читать методику полностью →',
        points: [
          'Как проверить реальный уровень в УТ, КА, БП и ERP без привлечения дорогого техлида на первый этап',
          'Актуальные вилки окладов и форматов занятости в Москве и регионах РФ',
          'Типовые ошибки в описании вакансии, из-за которых сильные 1С-разработчики не откликаются'
        ],
        metricLabel: 'Первые финалисты',
        metricVal: '48 часов'
      },
      {
        num: '04',
        cat: 'HR-консалтинг',
        readTime: 'Инструмент',
        photo: "https://static.tildacdn.com/tila3662-6332-4461-b437-383339323465/article_04.webp",
        title: 'Мониторинг заработных плат и аудит рынка труда',
        desc: 'Собираем реальные вилки окладов, бонусных схем и ожиданий кандидатов в вашем регионе до запуска поиска.',
        route: '/consulting/monitoring-zarabotnykh-plat',
        ctaLabel: 'Подробнее об услуге →',
        points: [
          'Сравнение ваших условий с прямыми предложениями работодателей в нужной локации',
          'Рекомендации по балансу фикс/KPI, чтобы вакансия закрывалась в среднем за 14 дней',
          'Готовый аналитический отчёт для защиты бюджета перед руководством'
        ],
        metricLabel: 'Срок подготовки',
        metricVal: '3–5 дней'
      },
      {
        num: '05',
        cat: 'Управление',
        readTime: '5 мин чтения',
        photo: "https://static.tildacdn.com/tila3934-3165-4966-a464-333138663961/article_05.webp",
        title: 'Подбор руководителей в продажи: как найти и оценить сильного РОПа',
        desc: 'Критерии оценки управленческого опыта, работа с CRM-аналитикой, декомпозиция плана и защита от кандидатов-«администраторов».',
        route: '/articles/podbor-rukovoditeley-v-prodazhi',
        ctaLabel: 'Читать методику полностью →',
        points: [
          'Как отличить РОПа-архитектора процессов от менеджера, который просто «раздаёт поручения»',
          'Практический кейс на интервью: разбор текущей воронки компании и поиск точек роста за 15 минут',
          'Какие KPI закладывать на первые 90 дней, чтобы отдел вышел на плановую выручку'
        ],
        metricLabel: 'Гарантия замены',
        metricVal: 'до 9 мес.'
      },
      {
        num: '06',
        cat: 'Маркетинг',
        readTime: '4 мин чтения',
        photo: "https://static.tildacdn.com/tila6164-3965-4930-b235-613137306137/article_06.webp",
        title: 'Подбор маркетологов: пошаговая инструкция для бизнеса',
        desc: 'Как выбрать между performance-специалистом, бренд-стратегом и директором по маркетингу и проверить реальные цифры ROMI.',
        route: '/articles/podbor-marketologov-poshagovaya-instruktsiya',
        ctaLabel: 'Читать методику полностью →',
        points: [
          'Матрица компетенций: кого нанимать под лидогенерацию, а кого — под системный бренд и продукт',
          'Как проверять портфолио по CAC, LTV и ROMI без красивых презентаций «ни о чём»',
          'Тестовое задание на 1 час, которое показывает глубину аналитики и понимание вашей аудитории'
        ],
        metricLabel: 'Точность матчинга',
        metricVal: '98%'
      },
      {
        num: '07',
        cat: 'Бухгалтерия и финансы',
        readTime: '4 мин чтения',
        photo: "https://static.tildacdn.com/tila3135-3766-4463-b961-633361343162/article_07.webp",
        title: 'Подбор главного бухгалтера: как проверить налоги и избежать штрафов',
        desc: 'Разбор ключевых вопросов для оценки опыта с ОСНО, НДС и проверками ФНС — чтобы не переплачивать за ошибки в учёте.',
        route: '/articles/podbor-glavnogo-buhgaltera-proverka-nalogov',
        ctaLabel: 'Читать методику полностью →',
        points: [
          'Проверка реальной практики прохождения камеральных и выездных проверок ФНС без доначислений',
          'Разграничение ролей: главбух (РСБУ и налоги) против финансового менеджера (БДДС и управленка)',
          'Чек-лист передачи дел, доступов к ЭДО и контроля первых 30 дней после выхода в штат'
        ],
        metricLabel: 'Проверка СБ',
        metricVal: '100%'
      }
    ];
  window.__nfActiveArticleIdx = window.__nfActiveArticleIdx || 0;
  function renderArticlesSafe() {
      const reader = document.getElementById('articleReaderBox');
      const list = document.getElementById('articleIndexList');
      if (!reader || !list) return;

      const art = window.__nfArticlesData[window.__nfActiveArticleIdx] || window.__nfArticlesData[0];

      list.innerHTML = window.__nfArticlesData.map((item, idx) => {
        const isAct = idx === window.__nfActiveArticleIdx;
        return `
          <button type="button" data-art-idx="${idx}" class="art-idx-btn w-[78vw] max-w-[300px] shrink-0 snap-center border border-white/10 lg:border-0 lg:w-full lg:max-w-none text-left py-3 px-3 rounded-xl transition-all flex items-center justify-between gap-3 ${isAct ? 'bg-white/[0.08]' : 'hover:bg-white/[0.03]'}">
            <div class="flex items-center gap-3 min-w-0">
              <div class="relative h-12 w-16 shrink-0 rounded-lg overflow-hidden border ${isAct ? 'border-[#E83E14]/70' : 'border-white/10'}">
                <img src="${item.photo}" alt="${item.cat}" class="h-full w-full object-cover opacity-85" />
                <span class="absolute bottom-0.5 left-1 text-[9px] font-black tabular-nums text-white drop-shadow">${item.num}</span>
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider ${isAct ? 'text-[#FF9E85]' : 'text-slate-400'}">
                  <span>${item.cat}</span>
                  <span>·</span>
                  <span>${item.readTime}</span>
                </div>
                <div class="mt-0.5 text-xs sm:text-sm font-bold leading-snug line-clamp-2 ${isAct ? 'text-white' : 'text-slate-300'}">${item.title}</div>
              </div>
            </div>
            <span class="shrink-0 text-xs font-bold transition-transform ${isAct ? 'text-[#E83E14] translate-x-0.5' : 'text-slate-500'}">→</span>
          </button>
        `;
      }).join('');

      reader.innerHTML = `
        <div>
          <div class="relative h-36 sm:h-52 w-full rounded-xl overflow-hidden border border-white/15">
            <img src="${art.photo}" alt="${art.title}" class="h-full w-full object-cover opacity-90 transition-transform duration-700 hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#141B1E] via-[#141B1E]/35 to-black/25"></div>
            <div class="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(17,23,26,0.75)]"></div>
            <div class="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF9E85]">
                <span>${art.num}</span>
                <span>·</span>
                <span>${art.cat}</span>
              </span>
              <span class="rounded-md bg-black/60 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-bold text-slate-200">${art.readTime}</span>
            </div>
            <div class="absolute bottom-3.5 left-4 right-4">
              <h3 class="text-lg sm:text-2xl font-extrabold text-[#F5F1E8] leading-snug tracking-tight drop-shadow">${art.title}</h3>
            </div>
          </div>

          <p class="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed lg:min-h-[3.25rem]">${art.desc}</p>

          <div class="mt-5 space-y-2 lg:min-h-[172px]">
            <div class="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Что внутри материала</div>
            ${art.points.map((pt, i) => `
              <div class="min-h-[46px] sm:min-h-[54px] ${i > 0 ? 'hidden sm:flex' : 'flex'} items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 sm:px-3.5 py-2 text-xs text-[#EAE6DC] leading-relaxed">
                <span class="mt-0.5 text-[10px] font-black text-[#FF7A59] tabular-nums">0${i + 1}</span>
                <span>${pt}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 sm:pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4">
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
            <a href="${art.route}"  data-route="${art.route}" class="art-read-route w-full sm:w-auto text-center whitespace-nowrap rounded-xl bg-[#E83E14] px-4 py-3 sm:py-2.5 text-xs font-bold text-white shadow-[0_0_20px_-4px_rgba(232,62,20,0.55)] hover:bg-[#FF4F24] transition-colors">
              ${art.ctaLabel}
            </a>
            <button type="button" id="artConsultBtn" class="w-full sm:w-auto text-center whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 sm:py-2.5 text-xs font-bold text-[#F5F1E8] hover:border-[#E83E14]/60 transition-colors">
              Обсудить с куратором
            </button>
          </div>
          <div class="flex sm:block items-center justify-between text-right">
            <div class="text-[10px] uppercase tracking-wider text-slate-400">${art.metricLabel}</div>
            <div class="text-sm font-extrabold text-emerald-300 tabular-nums">${art.metricVal}</div>
          </div>
        </div>
      `;

      const mobArtSlider = document.getElementById('articlesMobileSlider');
      if (mobArtSlider) {
        mobArtSlider.innerHTML = window.__nfArticlesData.map((item) => `
          <div class="nf-art-slide w-full shrink-0 snap-center">
            <div class="h-full min-h-[410px] sm:min-h-[430px] rounded-2xl border border-white/15 bg-gradient-to-br from-[#192328] via-[#141B1E] to-[#101518] p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div>
                <div class="relative h-36 sm:h-44 w-full rounded-xl overflow-hidden border border-white/15">
                  <img src="${item.photo}" alt="${item.title}" class="h-full w-full object-cover opacity-90" />
                  <div class="absolute inset-0 bg-gradient-to-t from-[#141B1E] via-[#141B1E]/35 to-black/25"></div>
                  <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF9E85]">
                      <span>${item.num}</span><span>·</span><span>${item.cat}</span>
                    </span>
                    <span class="rounded-md bg-black/60 backdrop-blur-md border border-white/15 px-2 py-1 text-[10px] font-bold text-slate-200">${item.readTime}</span>
                  </div>
                  <div class="absolute bottom-3 left-3 right-3">
                    <h3 class="text-base sm:text-lg font-extrabold text-[#F5F1E8] leading-snug tracking-tight drop-shadow">${item.title}</h3>
                  </div>
                </div>
                <p class="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">${item.desc}</p>
                <div class="mt-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#EAE6DC] leading-relaxed flex items-start gap-2">
                  <span class="text-[10px] font-black text-[#FF7A59] tabular-nums mt-0.5">01</span>
                  <span>${item.points[0]}</span>
                </div>
              </div>
              <div class="pt-3.5 border-t border-white/10 space-y-2.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="text-slate-400">${item.metricLabel}</span>
                  <span class="font-extrabold text-emerald-300 tabular-nums">${item.metricVal}</span>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <a href="${item.route}"  data-route="${item.route}" class="art-mob-route rounded-xl bg-[#E83E14] px-3 py-2.5 text-xs font-bold text-white text-center hover:bg-[#FF4F24] transition-colors">
                    Читать →
                  </a>
                  <button type="button" data-art-title="${item.title}" class="art-mob-consult rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2.5 text-xs font-bold text-[#F5F1E8] text-center hover:border-[#E83E14]/60 transition-colors">
                    Обсудить
                  </button>
                </div>
              </div>
            </div>
          </div>
        `).join('');
        mobArtSlider.querySelectorAll('.art-mob-route').forEach(btn => {
          btn.addEventListener('click', (e) => showRouteToast(e.currentTarget.dataset.route || '/articles'));
        });
        mobArtSlider.querySelectorAll('.art-mob-consult').forEach(btn => {
          btn.addEventListener('click', (e) => openLeadModal(`Консультация по теме: ${e.currentTarget.dataset.artTitle}`));
        });
        if (typeof bindMobileSlider === 'function') {
          bindMobileSlider('articlesMobileSlider', 'articlesCounter', 'articlesPrev', 'articlesNext', '.nf-art-slide', true);
        }
      }
      list.querySelectorAll('.art-idx-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          window.__nfActiveArticleIdx = parseInt(btn.dataset.artIdx, 10) || 0;
          renderArticlesSafe();
        });
      });

      reader.querySelector('.art-read-route')?.addEventListener('click', (e) => {
        showRouteToast(e.currentTarget.dataset.route || '/articles');
      });

      document.getElementById('artConsultBtn')?.addEventListener('click', () => {
        openLeadModal(`Консультация по теме: ${art.title}`);
      });
    }

  // Универсальный запуск плавной бесконечной ленты на requestAnimationFrame
  function runMarquee(viewport, track, speedPxPerSec) {
    if (!viewport || !track || track.dataset.nfMarqueeOn) return;
    track.dataset.nfMarqueeOn = '1';
    let pos = 0;
    let paused = false;
    let lastTs = 0;
    viewport.addEventListener('mouseenter', () => { paused = true; });
    viewport.addEventListener('mouseleave', () => { paused = false; lastTs = 0; });
    function step(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      if (!paused) {
        const half = track.scrollWidth / 2;
        if (half > 50) {
          pos += speedPxPerSec * dt;
          if (pos >= half) pos -= half;
          track.style.transform = 'translateX(' + (-pos) + 'px)';
        }
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // 1. ДОБАВЛЯЕМ БЕГУЩУЮ СТРОКУ ПОД HERO (как в прототипе на 00:08)
  function injectHeroTicker() {
    if (document.getElementById('nfHeroTicker')) {
      runMarquee(document.getElementById('nfHeroTicker'), document.getElementById('nfHeroTickerTrack'), 38);
      return;
    }
    const hero = document.getElementById('heroSection');
    if (!hero) return;
    const phrases = [
      'Фиксация сметы в договоре',
      'Диадок и СБИС по умолчанию',
      'Гарантия замены до 12 месяцев',
      'Без привязки к окладу кандидата',
      'Первые финалисты за 48 часов',
      '17 ключевых городов и вся РФ удалённо'
    ];
    const singleGroup = phrases.map(t => '<span class="nf-ticker-item">' + t + '</span><span class="nf-ticker-dot"></span>').join('');
    const bar = document.createElement('div');
    bar.id = 'nfHeroTicker';
    bar.innerHTML = '<div id="nfHeroTickerTrack">' + singleGroup + singleGroup + '</div>';
    hero.insertAdjacentElement('afterend', bar);
    runMarquee(bar, document.getElementById('nfHeroTickerTrack'), 38);
  }

  function closeModalNow() {
    if (typeof closeLeadModal === 'function') {
      try { closeLeadModal(); } catch (e) {}
    }
    const m = document.getElementById('leadModal');
    if (m) {
      m.classList.add('hidden');
      m.classList.remove('flex');
      document.body.style.overflow = '';
    }
  }

  // 2. Волна появления при скролле
  function initScrollWave() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const selector = [
      'section h2',
      '#services .grid > div',
      '#industriesGrid > div',
      '#popularRolesGrid > article',
      '#cases article',
      '#cases .grid > *',
      '#reviews .grid > *',
      '#reviews article',
      '#sla .rounded-2xl',
      '#expertise-seo .rounded-2xl',
      '#geography .rounded-2xl',
      '#articleReaderBox',
      '#articleIndexList > button',
      '#faqAccordion .faq-item'
    ].join(', ');

    const raw = Array.from(document.querySelectorAll(selector));
    const set = new Set(raw);
    const els = raw.filter(el => {
      if (el.closest('#heroSection')) return false;
      if (el.closest('.nf-cln-viewport')) return false;
      if (el.closest('#nfHeroTicker')) return false;
      let p = el.parentElement;
      while (p) {
        if (set.has(p)) return false;
        p = p.parentElement;
      }
      return true;
    });
    if (!els.length) return;

    const queue = [];
    let draining = false;
    function drain() {
      if (!queue.length) { draining = false; return; }
      draining = true;
      const el = queue.shift();
      el.classList.add('is-in', 'is-visible');
      setTimeout(drain, 95);
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        queue.push(en.target);
      });
      if (!draining && queue.length) drain();
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    const vh = window.innerHeight || 900;
    els.forEach((el, i) => {
      if (el.dataset.nfWaveV6) return;
      el.dataset.nfWaveV6 = '1';
      const isHeading = el.tagName === 'H2';
      el.style.setProperty('--nf-dx', isHeading ? '0px' : ((i % 2 === 0 ? -26 : 26) + 'px'));
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.90 && r.bottom > 0) {
        el.classList.add('nf-scroll-card', 'is-in', 'is-visible');
      } else {
        el.classList.add('nf-scroll-card');
        el.classList.remove('is-in');
        el.style.opacity = '';
        el.style.transform = '';
        io.observe(el);
      }
    });
  }

  function bindAll() {
    safe('calc', () => typeof renderCalculator === 'function' && renderCalculator());
    safe('industries', () => typeof renderIndustries === 'function' && renderIndustries());
    safe('roles', () => typeof renderPopularRoles === 'function' && renderPopularRoles());
    safe('deal', () => typeof renderDealContour === 'function' && renderDealContour());
    safe('reviews', () => typeof renderReviews === 'function' && renderReviews());
    safe('workflow', () => typeof renderWorkflow === 'function' && renderWorkflow());
    safe('cities', () => typeof renderCities === 'function' && renderCities());
    safe('articles', () => renderArticlesSafe());
    // Скрываем иконку битого фото в 09 // База знаний HR до загрузки картинок на Tilda CDN
    document.querySelectorAll('#articles img').forEach(img => {
      if (img.dataset.nfErrBound) return;
      img.dataset.nfErrBound = '1';
      img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
      if (img.complete && img.naturalWidth === 0) { img.style.visibility = 'hidden'; }
    });
    safe('heroTicker', injectHeroTicker);
    safe('logoMarquee', () => runMarquee(document.querySelector('.nf-cln-viewport'), document.querySelector('.nf-cln-track'), 42));
    safe('lucide', () => window.lucide && lucide.createIcons());

    const closeBtn = document.getElementById('closeModalBtn');
    if (closeBtn && !closeBtn.dataset.nfFixV6) {
      closeBtn.dataset.nfFixV6 = '1';
      closeBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); closeModalNow(); });
    }
    const modal = document.getElementById('leadModal');
    if (modal && !modal.dataset.nfFixV6) {
      modal.dataset.nfFixV6 = '1';
      modal.addEventListener('click', (e) => { if (e.target === modal) closeModalNow(); });
    }
    if (!window.__nfEscV6) {
      window.__nfEscV6 = true;
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModalNow(); });
    }

    const heroBtn = document.getElementById('heroBriefBtn');
    if (heroBtn && !heroBtn.dataset.nfFixV6) {
      heroBtn.dataset.nfFixV6 = '1';
      heroBtn.addEventListener('click', () => typeof openLeadModal === 'function' && openLeadModal('Бесплатный разбор вакансии'));
    }
    const calcOrder = document.getElementById('calcOrderBtn');
    if (calcOrder && !calcOrder.dataset.nfFixV6) {
      calcOrder.dataset.nfFixV6 = '1';
      calcOrder.addEventListener('click', () => {
        if (typeof openLeadModal === 'function' && typeof tiers !== 'undefined' && typeof state !== 'undefined') {
          const t = tiers[state.tier];
          openLeadModal('Смета: ' + t.name + ', ' + state.qty + ' чел., гарантия ' + state.warrM + ' мес.');
        }
      });
    }

    document.querySelectorAll('.tier-btn').forEach(btn => {
      if (btn.dataset.nfFixV6) return;
      btn.dataset.nfFixV6 = '1';
      btn.addEventListener('click', () => {
        if (typeof state !== 'undefined' && typeof tiers !== 'undefined' && tiers[btn.dataset.tier]) {
          state.tier = btn.dataset.tier;
          state.warrM = tiers[state.tier].minM;
          renderCalculator();
        }
      });
    });
    // Обработчики warrMinus/warrPlus/qtyMinus/qtyPlus уже навешаны в JS 4/8 (убрали дубль, чтобы шаг был ровно ±1)

    const faqItems = Array.from(document.querySelectorAll('#faqAccordion .faq-item'));
    const setFaq = (item, open) => {
      const btn = item.querySelector('.faq-trigger');
      const icon = item.querySelector('.faq-icon');
      const idxBadge = item.querySelector('.faq-idx');
      item.classList.toggle('is-open', open);
      item.classList.toggle('border-[#E83E14]/55', open);
      item.classList.toggle('border-[#162024]/12', !open);
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (icon) {
        icon.textContent = open ? '−' : '+';
        icon.className = open
          ? 'faq-icon shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#E83E14] text-sm font-bold text-white transition-colors'
          : 'faq-icon shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#162024]/15 bg-[#FAF9F6] text-sm font-bold text-[#11171A] transition-colors';
      }
      if (idxBadge) {
        idxBadge.className = open
          ? 'faq-idx shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#E83E14] text-[10px] font-bold tabular-nums text-white transition-colors'
          : 'faq-idx shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#11171A] text-[10px] font-bold tabular-nums text-white/90 transition-colors';
      }
    };
    if (faqItems.length > 0 && !faqItems.some(it => it.classList.contains('is-open'))) {
      setFaq(faqItems[0], true);
    }
    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-trigger');
      if (!btn || btn.dataset.nfFaqLocked) return;
      btn.dataset.nfFaqLocked = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation(); // Блокирует двойной клик-слушатель из JS 4/8
        // Если карточка уже открыта — оставляем её открытой (всегда 1 открыта)
        if (item.classList.contains('is-open')) return;
        faqItems.forEach(other => setFaq(other, other === item));
      }, true);
    });

    // Переключатели wfAutoToggle / wfPrevBtn / wfNextBtn обслуживаются только в T123 JS 7/8 (убраны дубли)

    const bindForm = (formId, okId) => {
      const f = document.getElementById(formId);
      if (!f || f.dataset.nfFixV6) return;
      f.dataset.nfFixV6 = '1';
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const ok = document.getElementById(okId);
        if (ok) ok.classList.remove('hidden');
      });
    };
    bindForm('modalForm', 'modalSuccess');
    bindForm('footerLeadForm', 'footerFormSuccess');

    document.querySelectorAll('.nf-reveal').forEach(el => el.classList.add('is-visible'));
    initScrollWave();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindAll);
  } else {
    bindAll();
  }
  setTimeout(bindAll, 300);
})();
