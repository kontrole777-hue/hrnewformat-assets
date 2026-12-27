/* === script#inline === */

    (function () {
      // Mobile menu
      var burger = document.getElementById('burgerBtn');
      var drawer = document.getElementById('mobileDrawer');
      if (burger && drawer) {
        burger.addEventListener('click', function () { drawer.classList.toggle('open'); });
        drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { drawer.classList.remove('open'); }); });
      }

      // Smooth scroll reveal
      var revEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
        revEls.forEach(function (el) { io.observe(el); });
      } else {
        revEls.forEach(function (el) { el.classList.add('in'); });
      }

      // Dossier tabs
      document.querySelectorAll('.d-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-tab');
          document.querySelectorAll('.d-tab').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          document.querySelectorAll('.d-panel').forEach(function (p) { p.classList.remove('active'); });
          var target = document.getElementById('tab-' + id);
          if (target) target.classList.add('active');
        });
      });

      // Compact estimate bar
      var TIERS = {
        start:  { name: 'Линейный / Офисный', price: 45000, minM: 1, maxM: 3, stepFee: 7500, discQty: 5, marketYear: 600000 },
        expert: { name: 'Профильный эксперт', price: 65000, minM: 2, maxM: 6, stepFee: 10000, discQty: 4, marketYear: 1200000 },
        head:   { name: 'Руководитель отдела / РОП', price: 110000, minM: 3, maxM: 9, stepFee: 12000, discQty: 3, marketYear: 2160000 },
        exec:   { name: 'Executive Search / C-Level', price: 160000, minM: 4, maxM: 12, stepFee: 15000, discQty: 2, marketYear: 3600000 }
      };
      var sel = document.getElementById('tierSelect');
      var st = { key: 'expert', warr: 2, qty: 1 };
      function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0₽'; }
      function renderCalc() {
        var t = TIERS[st.key];
        if (st.warr < t.minM) st.warr = t.minM;
        if (st.warr > t.maxM) st.warr = t.maxM;
        var sub = (t.price + (st.warr - t.minM) * t.stepFee) * st.qty;
        var hasDisc = st.qty >= t.discQty;
        var total = hasDisc ? Math.round(sub * 0.9) : sub;
        var save = Math.max(0, Math.round(t.marketYear * 0.18) * st.qty - total);
        document.getElementById('wVal').textContent = st.warr + ' мес.';
        document.getElementById('qVal').textContent = st.qty + ' чел.';
        document.getElementById('cbTotal').textContent = fmt(total);
        document.getElementById('cbSave').textContent = 'Экономия ≈ ' + fmt(save);
        document.getElementById('cbDisc').textContent = hasDisc ? 'Скидка −10% применена' : '−10% от ' + t.discQty + ' чел.';
      }
      if (sel) {
        sel.addEventListener('change', function () {
          st.key = sel.value;
          st.warr = TIERS[st.key].minM;
          renderCalc();
          var allChips = document.querySelectorAll('.cb-chip');
          allChips.forEach(function (c) {
            var match = c.getAttribute('data-preset') === st.key && c.getAttribute('data-deficit') === '0';
            c.classList.toggle('active', match);
          });
          var dn = document.getElementById('cbDeficitNote');
          if (dn) {
            dn.classList.remove('show');
            var dTxt = document.getElementById('cbDeficitText');
            var dLnk = document.getElementById('cbDeficitLink');
            if (dTxt) dTxt.innerHTML = '<strong>Стандартный профиль:</strong> фиксированная ставка в договоре, первые 1–3 финалиста с HR-досье — за <strong>48 часов</strong>.';
            if (dLnk) dLnk.textContent = 'Обсудить детали →';
          }
        });
        // Quick role presets + deficit qualification
        var cbChips = document.querySelectorAll('.cb-chip');
        var cbDefNote = document.getElementById('cbDeficitNote');
        cbChips.forEach(function (chip) {
          chip.addEventListener('click', function () {
            cbChips.forEach(function (c) { c.classList.remove('active'); });
            chip.classList.add('active');
            var key = chip.getAttribute('data-preset');
            var isDef = chip.getAttribute('data-deficit') === '1';
            if (TIERS[key]) {
              st.key = key;
              st.warr = TIERS[key].minM;
              sel.value = key;
              renderCalc();
            }
            if (cbDefNote) {
              cbDefNote.classList.toggle('show', isDef);
              var dTxt = document.getElementById('cbDeficitText');
              var dLnk = document.getElementById('cbDeficitLink');
              if (dTxt) {
                dTxt.innerHTML = isDef
                  ? '<strong>Дефицитный профиль:</strong> итоговая смета рассчитывается индивидуально, реальный горизонт закрытия — <strong>от 3–6 недель</strong>.'
                  : '<strong>Стандартный профиль:</strong> фиксированная ставка в договоре, первые 1–3 финалиста с HR-досье — за <strong>48 часов</strong>.';
              }
              if (dLnk) dLnk.textContent = isDef ? 'Запросить точный расчёт →' : 'Обсудить детали →';
            }
          });
        });

        document.getElementById('wMinus').addEventListener('click', function () { st.warr = Math.max(TIERS[st.key].minM, st.warr - 1); renderCalc(); });
        document.getElementById('wPlus').addEventListener('click', function () { st.warr = Math.min(TIERS[st.key].maxM, st.warr + 1); renderCalc(); });
        document.getElementById('qMinus').addEventListener('click', function () { st.qty = Math.max(1, st.qty - 1); renderCalc(); });
        document.getElementById('qPlus').addEventListener('click', function () { st.qty = Math.min(30, st.qty + 1); renderCalc(); });
        document.getElementById('applyCalcBtn').addEventListener('click', function () {
          var t = TIERS[st.key];
          var task = document.getElementById('fTask');
          if (task) task.value = 'Расчёт: ' + t.name + ', ' + st.qty + ' чел., SLA ' + st.warr + ' мес., ' + document.getElementById('cbTotal').textContent;
          var c = document.getElementById('contacts');
          if (c) c.scrollIntoView({ behavior: 'smooth' });
        });
        renderCalc();
      }

      // FAQ accordion
      document.querySelectorAll('#faqList .faq-q').forEach(function (q) {
        q.addEventListener('click', function () {
          var item = q.parentElement;
          var wasOpen = item.classList.contains('open');
          document.querySelectorAll('#faqList .faq-item').forEach(function (it) { it.classList.remove('open'); });
          if (!wasOpen) item.classList.add('open');
        });
      });

      // Brief form
      var activeCh = 'Звонок';
      document.querySelectorAll('#channelPills .ch-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCh = btn.getAttribute('data-ch') || 'Звонок';
          document.querySelectorAll('#channelPills .ch-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
        });
      });
      var form = document.getElementById('briefForm');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var name = (document.getElementById('fName').value || '').trim();
          var contact = (document.getElementById('fContact').value || '').trim();
          var task = (document.getElementById('fTask').value || '').trim();
          if (!contact) return;
          if (typeof window.nfSendLead === 'function') {
            try { window.nfSendLead(name, contact, 'Страница: Точечный подбор\nКанал: ' + activeCh + '\n' + task, 'tochechnyy_podbor'); } catch (_) {}
          }
          form.style.display = 'none';
          document.getElementById('formOk').style.display = 'block';
        });
      }

      // Block 2: Executive Format Selector
      var FMT_DATA = {
        point: {
          wm: '01', depth: 92, speedPct: 88,
          badge: 'Рекомендуемый формат',
          badgeMuted: false,
          model: 'Фиксированный бюджет',
          modelNeutral: false,
          title: 'Точечный подбор',
          verdict: 'Оптимально, когда от одного сотрудника зависят выручка, учёт или сроки по объекту. Проверяем реальные достижения и рекомендации до встречи с вами.',
          scope: '1–4 позиции',
          speed: '48 часов',
          assess: 'STAR + кейсы',
          sla: '1–9 мес.',
          foot: 'Разбор роли и срез зарплат с куратором',
          ctaText: 'Смотреть тарифы →',
          ctaHref: '#tariffs',
          ctaGhost: false
        },
        mass: {
          wm: '02', depth: 52, speedPct: 96,
          badge: 'Для потока',
          badgeMuted: true,
          model: 'Пакет за поток',
          modelNeutral: true,
          title: 'Массовый подбор',
          verdict: 'Оптимально для линейных команд и открытий филиалов, когда важны темп и объём воронки. Быстрый скрининг, единые стандарты оценки и пакетная ставка.',
          scope: 'От 5 чел.',
          speed: '24 часа',
          assess: 'Чек-лист',
          sla: 'По пакету',
          foot: 'Потоковые интервью и единый отчёт по воронке',
          ctaText: 'К массовому подбору →',
          ctaHref: '/recruitment/massovyy-podbor',
          ctaGhost: true
        },
        exec: {
          wm: '03', depth: 98, speedPct: 60,
          badge: 'Топ-менеджмент',
          badgeMuted: true,
          model: 'Индивидуальный фикс',
          modelNeutral: true,
          title: 'Executive Search',
          verdict: 'Конфиденциальный поиск руководителей уровня C-Level с защитой стратегии и глубинным ассессментом. Проверяем масштаб задач, команды и финансовый результат.',
          scope: 'C‑Level',
          speed: '5–10 дней',
          assess: 'Ассессмент',
          sla: '4–12 мес.',
          foot: 'Сопровождение адаптации и контрольные точки',
          ctaText: 'К Executive Search →',
          ctaHref: '/recruitment/executive-search',
          ctaGhost: true
        },
        inhouse: {
          wm: '04', depth: 65, speedPct: 42,
          badge: 'Внутренний ресурс',
          badgeMuted: true,
          model: 'ФОТ + налоги + базы',
          modelNeutral: true,
          title: 'Штатный HR',
          verdict: 'Оправдан при постоянном потоке вакансий внутри компании, но требует бюджета на оклад, налоги и базы резюме — плюс риск простоя при ошибке найма.',
          scope: 'Постоянно',
          speed: '1–3 недели',
          assess: 'По грейду HR',
          sla: 'Риск ФОТ',
          foot: 'Удобно сочетать с агентством на сложных ролях',
          ctaText: 'Обсудить задачу →',
          ctaHref: '#contacts',
          ctaGhost: true
        }
      };

      var fmtBtns = document.querySelectorAll('.fs-item');
      var fsInner = document.getElementById('fsCardInner');
      var fsTimer = null;
      if (fmtBtns.length && fsInner) {
        fmtBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            var d = FMT_DATA[btn.getAttribute('data-fmt')];
            if (!d) return;
            fmtBtns.forEach(function (b) {
              var on = b === btn;
              b.classList.toggle('active', on);
              b.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            if (fsTimer) clearTimeout(fsTimer);
            fsInner.classList.add('switching');
            fsTimer = setTimeout(function () {
              var badge = document.getElementById('fsBadge');
              var badgeTxt = document.getElementById('fsBadgeText');
              var model = document.getElementById('fsModel');
              var cta = document.getElementById('fsCta');
              if (badge) badge.classList.toggle('muted', !!d.badgeMuted);
              if (badgeTxt) badgeTxt.textContent = d.badge;
              if (model) { model.textContent = d.model; model.classList.toggle('neutral', !!d.modelNeutral); }
              document.getElementById('fsTitle').textContent = d.title;
              document.getElementById('fsVerdict').textContent = d.verdict;
              document.getElementById('fsScope').textContent = d.scope;
              document.getElementById('fsSpeed').textContent = d.speed;
              document.getElementById('fsAssess').textContent = d.assess;
              document.getElementById('fsSla').textContent = d.sla;
              document.getElementById('fsFootNote').textContent = d.foot;
              var wmEl = document.getElementById('fsWm');
              if (wmEl) wmEl.textContent = d.wm;
              var bd = document.getElementById('fsBarDepth');
              var bdt = document.getElementById('fsBarDepthTxt');
              var bs = document.getElementById('fsBarSpeed');
              var bst = document.getElementById('fsBarSpeedTxt');
              if (bd && bdt) { bd.style.width = d.depth + '%'; bdt.textContent = d.depth + '%'; }
              if (bs && bst) { bs.style.width = d.speedPct + '%'; bst.textContent = d.speedPct + '%'; }
              if (cta) {
                cta.textContent = d.ctaText;
                cta.setAttribute('href', d.ctaHref);
                cta.classList.toggle('ghost', !!d.ctaGhost);
              }
              fsInner.classList.remove('switching');
            }, 110);
          });
        });
      }

      // Block 7: Unified Case Cards Controller (click / arrows / dots / swipe, ZERO hover animation)
      var lcTrack = document.getElementById('lcTrack');
      var lcCards = lcTrack ? Array.prototype.slice.call(lcTrack.querySelectorAll('.lc-card')) : [];
      var lcDots = Array.prototype.slice.call(document.querySelectorAll('#cases .lc-dot'));
      var lcPrev = document.getElementById('lcPrev');
      var lcNext = document.getElementById('lcNext');
      var lcIdx = 0;
      var lcScrollLock = false;
      var lcScrollTimer = null;

      function isLcSlider() {
        return window.innerWidth <= 1199 ||
          (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches);
      }

      function scrollLcTo(idx, smooth) {
        if (!lcTrack || !lcCards.length) return;
        var card = lcCards[idx];
        var maxScroll = Math.max(0, lcTrack.scrollWidth - lcTrack.clientWidth);
        var targetLeft = Math.min(maxScroll, Math.max(0, card.offsetLeft - lcTrack.offsetLeft));
        lcScrollLock = true;
        clearTimeout(lcScrollTimer);
        lcTrack.scrollTo({ left: Math.round(targetLeft), behavior: smooth ? 'smooth' : 'auto' });
        lcScrollTimer = setTimeout(function () { lcScrollLock = false; }, smooth ? 420 : 80);
      }

      function setLcActive(idx, shouldScroll, withDimDesktop) {
        if (!lcCards.length) return;
        lcIdx = (idx + lcCards.length) % lcCards.length;
        var sliderMode = isLcSlider();
        lcCards.forEach(function (c, i) {
          var active = i === lcIdx;
          c.classList.toggle('is-active', active);
          c.classList.toggle('is-open', sliderMode || active);
          c.classList.toggle('is-dim', !sliderMode && !!withDimDesktop && !active);
        });
        lcDots.forEach(function (d, i) {
          d.classList.toggle('active', i === lcIdx);
        });
        if (shouldScroll && sliderMode) {
          scrollLcTo(lcIdx, true);
        }
      }

      if (false && lcCards.length) { /* replaced by pro1500kSingleCasesSliderJS */
        setLcActive(0, false, false);
        if (lcPrev) lcPrev.addEventListener('click', function () { setLcActive(lcIdx - 1, true, true); });
        if (lcNext) lcNext.addEventListener('click', function () { setLcActive(lcIdx + 1, true, true); });
        lcDots.forEach(function (d) {
          d.addEventListener('click', function () {
            setLcActive(parseInt(d.getAttribute('data-lc-dot'), 10) || 0, true, true);
          });
        });
        lcCards.forEach(function (c, i) {
          c.addEventListener('mouseenter', function () {
            if (!isLcSlider()) lcCards.forEach(function (x) { x.classList.remove('is-dim'); });
          });
          c.addEventListener('click', function (e) {
            if (e.target.closest('a')) return;
            if (!isLcSlider()) setLcActive(i, false, false);
          });
        });
        if (lcTrack) {
          lcTrack.addEventListener('scroll', function () {
            if (!isLcSlider() || lcScrollLock) return;
            clearTimeout(lcScrollTimer);
            lcScrollTimer = setTimeout(function () {
              var trackLeft = lcTrack.scrollLeft + 24;
              var nearest = 0;
              var bestDist = Infinity;
              lcCards.forEach(function (card, i) {
                var pos = card.offsetLeft - lcTrack.offsetLeft;
                var dist = Math.abs(pos - trackLeft);
                if (dist < bestDist) { bestDist = dist; nearest = i; }
              });
              if (nearest !== lcIdx) setLcActive(nearest, false, false);
            }, 80);
          }, { passive: true });
          window.addEventListener('resize', function () {
            setLcActive(lcIdx, false, false);
            if (isLcSlider()) scrollLcTo(lcIdx, false);
          });
        }
      }

      // Block 4: Exact homepage #sla Blueprint Workflow (adapted for Точечный подбор)
      var wfData = [
        {
          step: '01', title: 'Бриф и договор', time: 'В день обращения', participate: 'Ваше участие: 30 мин',
          desc: 'Фиксируем KPI первых месяцев, сверяем рыночную вилку оклада и закрепляем фиксированную смету, сроки и гарантии в договоре.',
          items: [
            'Анализ условий, KPI и реальной рыночной вилки оклада',
            'Составление карты компетенций и стоп-факторов отбора',
            'Подписание договора с ЭДО (Диадок / СБИС), NDA и поэтапной оплатой'
          ],
          result: 'Карта роли, аналитика зарплат и договор'
        },
        {
          step: '02', title: 'Целевой сорсинг', time: '1–2 дня', participate: 'Ваше участие: 0 мин',
          desc: 'Поднимаем закрытую базу (38 759+ проверенных профилей), подключаем профильные площадки и упаковываем привлекательное описание вакансии.',
          items: [
            'Отбор релевантных анкет в закрытой базе агентства',
            'Целевой сорсинг в профессиональных сообществах и каналах',
            'Упаковка вакансии под мотивацию сильных специалистов'
          ],
          result: 'Первичная воронка подходящих кандидатов'
        },
        {
          step: '03', title: 'Глубокий отбор и STAR', time: '2–6 дней', participate: 'Ваше участие: 0 мин',
          desc: 'Отсеиваем до 97% нерелевантных откликов: проводим интервью по компетенциям, кейс-проверку и верифицируем рекомендации.',
          items: [
            'Структурированное STAR-интервью по реальным достижениям',
            'Профильные кейсы и проверка твёрдых навыков (Hard Skills)',
            'Проверка рекомендаций от прошлых руководителей'
          ],
          result: 'Проверенная выборка без информационного шума'
        },
        {
          step: '04', title: 'Шорт-лист и оффер', time: '7–14 дней', participate: 'Финальные интервью (2–3 ч)',
          desc: 'Передаём 1–3 лучших финалиста с 5-страничным аналитическим HR-досье (индекс, психопрофиль, точки контроля) и помогаем довести оффер.',
          items: [
            '5-страничное HR-досье и зоны контроля на каждого финалиста',
            'Координация финальных встреч с нанимающим руководителем',
            'Согласование оффера и защита от контроффера на выходе'
          ],
          result: 'Готовое HR-досье на каждого финалиста'
        },
        {
          step: '05', title: 'Выход и защита SLA', time: 'до 12 мес. SLA', participate: 'Контроль онбординга',
          desc: 'Сопровождаем первый рабочий день, отслеживаем контрольные точки адаптации и обеспечиваем бесплатную замену по договору.',
          items: [
            'Синхронизация с руководителем на 14-й, 30-й и 60-й день',
            'Контроль KPI: для РОПа — воронка и выход на план к 60-му дню; для главбуха — закрытие периода без доначислений',
            'Бесплатная замена по договору в рамках выбранного SLA (1–12 мес.)'
          ],
          result: 'Чек-лист адаптации и юридическая защита бюджета'
        }
      ];

      var wfActive = '01';
      var wfAuto = true;
      var wfRaf = null;
      var wfElapsed = 0;
      var wfLastTs = 0;
      var WF_DURATION = 15000;
      var WF_RING_CIRC = 2 * Math.PI * 22;

      function updateWfLive(activeIdx, progress) {
        var p = Math.max(0, Math.min(1, progress));
        var curPct = (activeIdx + p) * 20;
        var ring = document.getElementById('wfRingCircle');
        if (ring) {
          ring.setAttribute('stroke-dashoffset', (WF_RING_CIRC * (1 - curPct / 100)).toFixed(1));
        }
        var pctEl = document.getElementById('wfRingPercent');
        if (pctEl) pctEl.textContent = Math.round(curPct) + '%';
        var midFill = document.getElementById('wfMidFill');
        if (midFill) midFill.style.width = Math.max(4, Math.min(100, curPct)).toFixed(1) + '%';

        var stops = [0, 0.25, 0.5, 0.75, 1];
        var s0 = stops[activeIdx] != null ? stops[activeIdx] : 0;
        var s1 = activeIdx < 4 ? stops[activeIdx + 1] : 1;
        var frac = s0 + (s1 - s0) * p;
        var activePath = document.getElementById('wfBpActivePath');
        var glowPath = document.getElementById('wfBpGlowPath');
        if (activePath && activePath.getTotalLength) {
          var totalLen = activePath.getTotalLength();
          var dashOff = totalLen * (1 - frac);
          activePath.style.strokeDasharray = totalLen;
          activePath.style.strokeDashoffset = dashOff;
          if (glowPath) {
            glowPath.style.strokeDasharray = totalLen;
            glowPath.style.strokeDashoffset = dashOff;
          }
          var orb = document.getElementById('wfBpOrb');
          if (orb && activePath.getPointAtLength) {
            var pt = activePath.getPointAtLength(totalLen * frac);
            orb.setAttribute('transform', 'translate(' + pt.x.toFixed(2) + ', ' + pt.y.toFixed(2) + ')');
          }
        }
      }

      function startWfLoop(reset) {
        if (wfRaf) { cancelAnimationFrame(wfRaf); wfRaf = null; }
        if (reset) wfElapsed = 0;
        wfLastTs = performance.now();
        var activeIdx = Math.max(0, wfData.findIndex(function (w) { return w.step === wfActive; }));
        if (!wfAuto) { updateWfLive(activeIdx, wfElapsed / WF_DURATION); return; }
        function tick(now) {
          if (!wfAuto) { wfRaf = null; return; }
          var dt = Math.min(100, Math.max(0, now - wfLastTs));
          wfLastTs = now;
          wfElapsed += dt;
          var idx = Math.max(0, wfData.findIndex(function (w) { return w.step === wfActive; }));
          if (wfElapsed >= WF_DURATION) {
            wfElapsed = 0;
            wfActive = wfData[(idx + 1) % wfData.length].step;
            renderWf();
            return;
          }
          updateWfLive(idx, wfElapsed / WF_DURATION);
          wfRaf = requestAnimationFrame(tick);
        }
        updateWfLive(activeIdx, wfElapsed / WF_DURATION);
        wfRaf = requestAnimationFrame(tick);
      }

      function renderWf() {
        var ins = document.getElementById('wfBpInspector');
        if (!ins) return;
        var activeIdx = Math.max(0, wfData.findIndex(function (w) { return w.step === wfActive; }));
        var active = wfData[activeIdx] || wfData[0];

        var counterEl = document.getElementById('wfCounter');
        if (counterEl) counterEl.textContent = active.step + ' / 0' + wfData.length;

        var coords = [
          { left: '9%', top: '65.1%', pos: 'bottom' },
          { left: '29.5%', top: '34.4%', pos: 'top' },
          { left: '50%', top: '65.1%', pos: 'bottom' },
          { left: '70.5%', top: '34.4%', pos: 'top' },
          { left: '91%', top: '65.1%', pos: 'bottom' }
        ];
        var nodesWrap = document.getElementById('wfBpNodes');
        if (nodesWrap) {
          nodesWrap.innerHTML = wfData.map(function (w, i) {
            var isAct = w.step === active.step;
            var isDone = i < activeIdx;
            var c = coords[i];
            return '<button type="button" data-step="' + w.step + '" class="wf-node" style="left:' + c.left + ';top:' + c.top + ';transform:translate(-50%,-50%);">' +
              '<div class="wf-node-inner">' +
              (isAct ? '<span class="wf-node-halo" aria-hidden="true"></span>' : '') +
              '<span class="wf-node-box ' + (isAct ? 'is-active' : (isDone ? 'is-done' : '')) + '">' + (isDone ? '✓' : w.step) + '</span>' +
              '<div class="wf-node-lbl ' + c.pos + '">' +
                '<div class="wf-node-title ' + (isAct ? 'active' : '') + '">' + w.title + '</div>' +
                '<div class="wf-node-time ' + (isAct ? 'active' : '') + '">' + w.time + '</div>' +
              '</div></div></button>';
          }).join('');
          nodesWrap.querySelectorAll('.wf-node').forEach(function (btn) {
            btn.addEventListener('click', function () {
              wfActive = btn.getAttribute('data-step');
              renderWf();
            });
          });
        }

        var mStrip = document.getElementById('wfBpMobile');
        if (mStrip) {
          mStrip.innerHTML = wfData.map(function (w, i) {
            var isAct = w.step === active.step;
            var isDone = i < activeIdx;
            return '<button type="button" data-step="' + w.step + '" class="wf-mob-btn ' + (isAct ? 'is-active' : (isDone ? 'is-done' : '')) + '">' + (isDone ? '✓ ' + w.step : w.step) + '</button>';
          }).join('');
          mStrip.querySelectorAll('.wf-mob-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
              wfActive = btn.getAttribute('data-step');
              renderWf();
            });
          });
        }

        var initPct = activeIdx * 20;
        var initOff = WF_RING_CIRC * (1 - initPct / 100);
        ins.innerHTML =
          '<span class="wf-wm" aria-hidden="true">' + active.step + '</span>' +
          '<div class="wf-ins-grid">' +
            '<div class="wf-col-left">' +
              '<div>' +
                '<div class="wf-badges">' +
                  '<span class="wf-badge-main">Этап ' + active.step + ' · ' + active.time + '</span>' +
                  '<span class="wf-badge-part">' + active.participate + '</span>' +
                '</div>' +
                '<h3 class="wf-ins-title">' + active.title + '</h3>' +
                '<p class="wf-ins-desc">' + active.desc + '</p>' +
              '</div>' +
              '<div class="wf-result-bar">' +
                '<div><div class="wf-res-k">Что вы получаете на руки</div><div class="wf-res-v">' + active.result + '</div></div>' +
                '<button type="button" id="wfStartBtn" class="wf-start-btn">Запустить подбор →</button>' +
              '</div>' +
            '</div>' +
            '<div class="wf-col-right">' +
              '<div class="wf-right-head">' +
                '<span class="wf-right-k">Что происходит на этапе</span>' +
                '<div class="wf-ring-wrap">' +
                  '<svg class="wf-ring-svg" viewBox="0 0 52 52" aria-hidden="true">' +
                    '<circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="3.5"></circle>' +
                    '<circle id="wfRingCircle" cx="26" cy="26" r="22" fill="none" stroke="#10B981" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="' + WF_RING_CIRC.toFixed(1) + '" stroke-dashoffset="' + initOff.toFixed(1) + '"></circle>' +
                  '</svg>' +
                  '<span id="wfRingPercent" class="wf-ring-pct">' + initPct + '%</span>' +
                '</div>' +
              '</div>' +
              '<div class="wf-items">' +
                active.items.map(function (it, idx) {
                  return '<div class="wf-item-row"><div class="wf-item-left"><span class="wf-chk">✓</span><span>' + it + '</span></div><span class="wf-item-idx">' + active.step + '.' + (idx + 1) + '</span></div>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>';

        var sBtn = document.getElementById('wfStartBtn');
        if (sBtn) {
          sBtn.addEventListener('click', function () {
            var task = document.getElementById('fTask');
            if (task) task.value = 'Старт с этапа ' + active.step + ': ' + active.title;
            var contacts = document.getElementById('contacts');
            if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
          });
        }
        startWfLoop(true);
      }

      var wfAutoBtn = document.getElementById('wfAutoToggle');
      var wfPrevBtn = document.getElementById('wfPrevBtn');
      var wfNextBtn = document.getElementById('wfNextBtn');
      if (wfAutoBtn) {
        wfAutoBtn.addEventListener('click', function () {
          wfAuto = !wfAuto;
          var aTxt = document.getElementById('wfAutoTxt'); var aDot = document.getElementById('wfLiveDot');
          if (aTxt) aTxt.textContent = wfAuto ? 'Пауза' : 'Авто'; else wfAutoBtn.textContent = wfAuto ? 'Пауза' : 'Авто';
          if (aDot) aDot.classList.toggle('paused', !wfAuto);
          if (wfAuto) startWfLoop(false);
          else if (wfRaf) { cancelAnimationFrame(wfRaf); wfRaf = null; }
        });
      }
      if (wfPrevBtn) {
        wfPrevBtn.addEventListener('click', function () {
          var idx = Math.max(0, wfData.findIndex(function (w) { return w.step === wfActive; }));
          wfActive = wfData[(idx - 1 + wfData.length) % wfData.length].step;
          renderWf();
        });
      }
      if (wfNextBtn) {
        wfNextBtn.addEventListener('click', function () {
          var idx = Math.max(0, wfData.findIndex(function (w) { return w.step === wfActive; }));
          wfActive = wfData[(idx + 1) % wfData.length].step;
          renderWf();
        });
      }
      renderWf();
    })();
  

/* === script#inline === */

    (function () {
      // Downtime cost ("Цена пустого кресла") linked to #tierSelect and #qVal
      var DAILY_LOSS = {
        start: 3500,
        expert: 6000,
        head: 14000,
        exec: 25000
      };
      var TIER_PRICE = {
        start: 45000,
        expert: 65000,
        head: 110000,
        exec: 160000
      };
      var dtDays = document.getElementById('dtDays');
      var dtDaysLabel = document.getElementById('dtDaysLabel');
      var dtLoss = document.getElementById('dtLoss');
      var dtPayback = document.getElementById('dtPayback');
      var tierSel = document.getElementById('tierSelect');

      function fmtRub(n) {
        return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
      }
      function getQty() {
        var qEl = document.getElementById('qVal');
        if (!qEl) return 1;
        var m = (qEl.textContent || '').match(/\d+/);
        return m ? parseInt(m[0], 10) : 1;
      }
      function getTotalFee(key) {
        var totEl = document.getElementById('cbTotal');
        if (totEl) {
          var digits = (totEl.textContent || '').replace(/[^\d]/g, '');
          if (digits) return parseInt(digits, 10);
        }
        return TIER_PRICE[key] || 65000;
      }
      function updateDowntime() {
        if (!dtDays || !dtLoss || !dtPayback) return;
        var key = tierSel ? tierSel.value : 'expert';
        var days = parseInt(dtDays.value, 10) || 30;
        var qty = getQty();
        var daily = (DAILY_LOSS[key] || 6000) * qty;
        var loss = daily * days;
        var fee = getTotalFee(key);
        var payback = Math.max(1, Math.ceil(fee / daily));
        dtDaysLabel.textContent = days + ' дней';
        dtLoss.textContent = fmtRub(loss);
        dtPayback.textContent = payback + ' дн.';
      }
      if (dtDays) {
        dtDays.addEventListener('input', updateDowntime);
        if (tierSel) tierSel.addEventListener('change', function () { setTimeout(updateDowntime, 0); });
        ['wMinus', 'wPlus', 'qMinus', 'qPlus'].forEach(function (id) {
          var btn = document.getElementById(id);
          if (btn) btn.addEventListener('click', function () { setTimeout(updateDowntime, 0); });
        });
        document.querySelectorAll('.cb-chip').forEach(function (chip) {
          chip.addEventListener('click', function () { setTimeout(updateDowntime, 0); });
        });
        updateDowntime();
      }

      // 152-FZ checkbox check
      var briefForm = document.getElementById('briefForm');
      var fConsent = document.getElementById('fConsent');
      var consentErr = document.getElementById('consentErr');
      if (briefForm && fConsent && consentErr) {
        fConsent.addEventListener('change', function () {
          if (fConsent.checked) consentErr.classList.remove('show');
        });
        briefForm.addEventListener('submit', function (e) {
          if (!fConsent.checked) {
            e.preventDefault();
            e.stopImmediatePropagation();
            consentErr.classList.add('show');
          }
        }, true);
      }

      // Prototype quick search modal
      var SEARCH_INDEX = [
        { t: 'Точечный подбор персонала', c: 'Услуга', u: '/recruitment/tochechnyy-podbor' },
        { t: 'Массовый подбор', c: 'Услуга', u: '/recruitment/massovyy-podbor' },
        { t: 'Executive Search / Топ-менеджеры', c: 'Услуга', u: '/recruitment/executive-search' },
        { t: 'Подбор в регионах РФ', c: 'Услуга', u: '/recruitment/podbor-personala-v-regionah' },
        { t: 'Прайс-лист от 45 000 ₽', c: 'Тарифы', u: '/prices' },
        { t: 'Гарантия замены по SLA', c: 'Условия', u: '/guarantees' },
        { t: 'HR-аутсорсинг и аутстаффинг', c: 'Услуга', u: '/outsourcing' },
        { t: 'Бухгалтерия и финансы', c: 'Отрасль', u: '/podbor-po-otraslyam/podbor-spetsialistov-v-oblasti-bukhgalterii-finansov' },
        { t: 'IT и разработка', c: 'Отрасль', u: '/podbor-po-otraslyam/podbor-spetsialistov-it-i-razrabotka' },
        { t: 'Продажи, закупки и РОП', c: 'Отрасль', u: '/podbor-po-otraslyam/podbor-spetsialistov-v-sfere-prodazhi-zakupki-torgovlya' },
        { t: 'Строительство и ГИП', c: 'Отрасль', u: '/podbor-po-otraslyam/podbor-spetsialistov-stroitelstva-i-proyektirovaniya' },
        { t: 'Кейсы и результаты', c: 'Портфолио', u: '/cases' }
      ];
      var sModal = document.getElementById('nfSearchModal');
      var sOpen = document.getElementById('openSearchBtn');
      var sClose = document.getElementById('closeSearchBtn');
      var sInput = document.getElementById('nfSearchInput');
      var sList = document.getElementById('nfSearchResults');
      function renderSearch(q) {
        if (!sList) return;
        var norm = (q || '').trim().toLowerCase();
        var items = SEARCH_INDEX.filter(function (it) {
          return !norm || it.t.toLowerCase().indexOf(norm) !== -1 || it.c.toLowerCase().indexOf(norm) !== -1;
        });
        sList.innerHTML = items.map(function (it) {
          return '<a class="nf-search-item" href="' + it.u + '"><span>' + it.t + '</span><span>' + it.c + '</span></a>';
        }).join('') || '<div style="padding:14px;color:#8F9CA3;font-size:13px;">Ничего не найдено</div>';
      }
      if (sOpen && sModal) {
        sOpen.addEventListener('click', function () {
          sModal.classList.add('open');
          renderSearch('');
          if (sInput) setTimeout(function () { sInput.focus(); }, 40);
        });
        if (sClose) sClose.addEventListener('click', function () { sModal.classList.remove('open'); });
        sModal.addEventListener('click', function (e) { if (e.target === sModal) sModal.classList.remove('open'); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sModal.classList.remove('open'); });
        if (sInput) sInput.addEventListener('input', function () { renderSearch(sInput.value); });
      }
    })();
  

/* === script#inline === */

    (function () {
      var resetBtn = document.getElementById('formOkReset');
      var briefForm = document.getElementById('briefForm');
      var formOk = document.getElementById('formOk');
      if (resetBtn && briefForm && formOk) {
        resetBtn.addEventListener('click', function () {
          briefForm.reset();
          var consent = document.getElementById('fConsent');
          if (consent) consent.checked = true;
          formOk.style.display = 'none';
          briefForm.style.display = 'block';
        });
      }
      var drawer = document.getElementById('mobileDrawer');
      if (drawer) {
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') drawer.classList.remove('open');
        });
        window.addEventListener('resize', function () {
          if (window.innerWidth >= 1200) drawer.classList.remove('open');
        });
      }
    })();
  

/* === script#inline === */

    (function () {
      // Exact homepage scroll progress bar (#scrollProgressBar)
      var pBar = document.getElementById('scrollProgressBar');
      if (pBar) {
        var rafP = false;
        function updateProgress() {
          var doc = document.documentElement;
          var max = Math.max(1, doc.scrollHeight - window.innerHeight);
          var pct = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
          pBar.style.width = pct.toFixed(2) + '%';
          rafP = false;
        }
        window.addEventListener('scroll', function () {
          if (!rafP) { rafP = true; requestAnimationFrame(updateProgress); }
        }, { passive: true });
        window.addEventListener('resize', updateProgress, { passive: true });
        updateProgress();
      }

      // Exact homepage row-wave reveal across ALL sections, texts, rows & cards
      if (!('IntersectionObserver' in window)) return;
      var fxTargets = [];
      function addFx(el, forceDir) {
        if (!el || fxTargets.indexOf(el) !== -1) return;
        // Skip anything already inside an animated parent (prevents double-opacity fade)
        var p = el.parentElement;
        while (p && p.tagName !== 'BODY') {
          if (fxTargets.indexOf(p) !== -1) return;
          p = p.parentElement;
        }
        var dir = forceDir || (
          (el.tagName === 'H2' || el.classList.contains('eyebrow') || el.classList.contains('lead'))
            ? 'nf-fx-up'
            : (fxTargets.length % 2 === 0 ? 'nf-fx-left' : 'nf-fx-right')
        );
        el.classList.add('nf-fx', dir);
        el.style.transitionDelay = '0s';
        fxTargets.push(el);
      }
      function addAll(selector, forceDir) {
        document.querySelectorAll(selector).forEach(function (el) { addFx(el, forceDir); });
      }

      // All section eyebrows, headings (h2), and leads
      addAll('main section:not(.lx-hero) .eyebrow', 'nf-fx-up');
      addAll('main section:not(.lx-hero) h2', 'nf-fx-up');
      addAll('main section:not(.lx-hero) .lead', 'nf-fx-up');

      // S2: #format-selector (.fs-item buttons + .fs-card)
      addAll('#format-selector .fs-list > .fs-item', 'nf-fx-left');
      addFx(document.querySelector('#format-selector .fs-card'), 'nf-fx-right');

      // S3: #tariffs (each .ledger-row + .deficit-card)
      addAll('#tariffs .ledger > .ledger-row');
      addFx(document.querySelector('#tariffs .deficit-card'), 'nf-fx-right');

      // S4: #sla (controls + Blueprint .wf-shell)
      addFx(document.querySelector('#sla .wf-controls'), 'nf-fx-up');
      addFx(document.querySelector('#sla .wf-shell'), 'nf-fx-up');

      // S5: #dossier (left badge/cta + right .dossier-doc)
      addFx(document.querySelector('#dossier .d-real-badge'), 'nf-fx-up');
      addFx(document.querySelector('#dossier .dossier-grid > div:first-child .btn'), 'nf-fx-up');
      addFx(document.querySelector('#dossier .dossier-doc'), 'nf-fx-right');

      // S6: #estimate (presets, calc-bar, downtime-box, deficit note)
      addFx(document.querySelector('#estimate .cb-presets'), 'nf-fx-up');
      addFx(document.querySelector('#estimate .est-shell'), 'nf-fx-up');

      // S7: #cases (head CTA + each .lc-card)
      addFx(document.querySelector('#cases .lc-head .btn'), 'nf-fx-up');
      addAll('#cases .lc-card');

      // S8: Trust / Guarantees (photo card + each .nf-card-light)
      addFx(document.querySelector('.trust-photo-card'), 'nf-fx-left');
      addAll('.trust-cards > .nf-card-light');

      // S9: SEO text columns + every FAQ item
      addAll('.seo-cols > *');
      addAll('#faqList .faq-item');

      // S10: #contacts (left col details + right form card + cluster links)
      addFx(document.querySelector('#contacts .contacts-grid > div:first-child > div:last-child'), 'nf-fx-left');
      addFx(document.querySelector('#contacts .contacts-grid > .nf-card-light'), 'nf-fx-right');
      addFx(document.querySelector('#contacts .cluster-unified'), 'nf-fx-up');

      // Footer columns wave
      addAll('footer .nf-footer-grid > div');

      // Unified IntersectionObserver queue (DOM order, sequential wave)
      var fxIo = new IntersectionObserver(function (entries) {
        var visible = entries
          .filter(function (e) { return e.isIntersecting; })
          .map(function (e) { return e.target; });
        if (!visible.length) return;
        visible.sort(function (a, b) {
          return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
        });
        visible.forEach(function (el, idx) {
          fxIo.unobserve(el);
          var delay = Math.min(idx, 6) * 0.09;
          el.style.transitionDelay = delay.toFixed(2) + 's';
          requestAnimationFrame(function () { el.classList.add('is-visible'); });
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });

      fxTargets.forEach(function (el) { fxIo.observe(el); });

      // Ensure above-the-fold & already-scrolled elements reveal smoothly
      function revealInView() {
        var vh = window.innerHeight || 900;
        var batch = [];
        fxTargets.forEach(function (el) {
          if (el.classList.contains('is-visible')) return;
          var r = el.getBoundingClientRect();
          if (r.top < vh * 0.94 && r.bottom > -60) {
            batch.push(el);
          } else if (r.bottom <= -60) {
            fxIo.unobserve(el);
            el.style.transitionDelay = '0s';
            el.classList.add('is-visible');
          }
        });
        batch.forEach(function (el, idx) {
          fxIo.unobserve(el);
          el.style.transitionDelay = (Math.min(idx, 5) * 0.08).toFixed(2) + 's';
          el.classList.add('is-visible');
        });
      }
      setTimeout(revealInView, 80);
      window.addEventListener('scroll', revealInView, { passive: true });
    })();
  

/* === script#inline === */

    (function () {
      var META = {
        start:  { t: 'Линейный / Офисный',       p: '45 000 ₽' },
        expert: { t: 'Профильный эксперт',       p: '65 000 ₽' },
        head:   { t: 'Руководитель отдела / РОП', p: '110 000 ₽' },
        exec:   { t: 'Executive Search / C-Level', p: '160 000 ₽' }
      };
      var wrap = document.getElementById('tierDropdown');
      var trig = document.getElementById('tierTrigger');
      var menu = document.getElementById('tierMenu');
      var sel = document.getElementById('tierSelect');
      var curT = document.getElementById('tierCurTitle');
      var curP = document.getElementById('tierCurPrice');
      if (!wrap || !trig || !menu || !sel) return;

      function syncDropdownVisual(val) {
        var m = META[val] || META.expert;
        if (curT) curT.textContent = m.t;
        if (curP) curP.textContent = m.p;
        menu.querySelectorAll('.csel-opt').forEach(function (opt) {
          var on = opt.getAttribute('data-val') === val;
          opt.classList.toggle('is-sel', on);
          opt.setAttribute('aria-selected', on ? 'true' : 'false');
        });
      }
      function closeMenu() {
        wrap.classList.remove('is-open');
        trig.setAttribute('aria-expanded', 'false');
      }
      trig.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = wrap.classList.toggle('is-open');
        trig.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      menu.querySelectorAll('.csel-opt').forEach(function (opt) {
        opt.addEventListener('click', function () {
          var val = opt.getAttribute('data-val');
          sel.value = val;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          syncDropdownVisual(val);
          closeMenu();
        });
      });
      document.addEventListener('click', function (e) {
        if (!wrap.contains(e.target)) closeMenu();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
      });
      // Keep visual trigger in sync when user clicks role preset chips
      document.querySelectorAll('.cb-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          setTimeout(function () { syncDropdownVisual(sel.value); }, 0);
        });
      });
      sel.addEventListener('change', function () { syncDropdownVisual(sel.value); });
      syncDropdownVisual(sel.value);
    })();
  

/* === script#inline === */

    (function () {
      var isDeficitMode = false;
      var activeDeficitName = '';
      var origTotal = document.getElementById('cbTotal');
      var origSave = document.getElementById('cbSave');
      var origDisc = document.getElementById('cbDisc');
      var applyBtn = document.getElementById('applyCalcBtn');
      var dtPayback = document.getElementById('dtPayback');
      var dtLoss = document.getElementById('dtLoss');
      var curT = document.getElementById('tierCurTitle');
      var curP = document.getElementById('tierCurPrice');
      var tierSel = document.getElementById('tierSelect');
      var dtDays = document.getElementById('dtDays');

      var DEFICIT_DAILY = {
        'ГИП с НОСТРОЙ': 16000,
        'Senior 1С': 15000
      };
      function fmtR(n) {
        return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
      }
      function getQty() {
        var qEl = document.getElementById('qVal');
        var m = qEl ? (qEl.textContent || '').match(/\d+/) : null;
        return m ? parseInt(m[0], 10) : 1;
      }

      function paintDeficitState() {
        if (!isDeficitMode) return;
        if (origTotal) origTotal.textContent = 'По ТЗ';
        if (origSave) origSave.textContent = 'Ориентир от 110 000 ₽';
        if (origDisc) origDisc.textContent = 'Срок: от 3–6 нед.';
        if (curT) curT.textContent = 'Дефицитный профиль';
        if (curP) curP.textContent = 'по ТЗ';
        if (applyBtn) applyBtn.innerHTML = 'Запросить смету <span class="arr">→</span>';
        if (dtPayback) dtPayback.textContent = 'после брифа';
        if (dtLoss && dtDays) {
          var days = parseInt(dtDays.value, 10) || 30;
          var daily = (DEFICIT_DAILY[activeDeficitName] || 15000) * getQty();
          dtLoss.textContent = fmtR(daily * days);
        }
      }

      function paintStandardButton() {
        if (applyBtn) applyBtn.innerHTML = 'Зафиксировать <span class="arr">→</span>';
      }

      document.querySelectorAll('.cb-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          isDeficitMode = chip.getAttribute('data-deficit') === '1';
          activeDeficitName = isDeficitMode ? chip.textContent.trim() : '';
          if (isDeficitMode) {
            paintDeficitState();
            setTimeout(paintDeficitState, 0);
          } else {
            paintStandardButton();
          }
        });
      });

      if (tierSel) {
        tierSel.addEventListener('change', function () {
          isDeficitMode = false;
          activeDeficitName = '';
          paintStandardButton();
        });
      }

      ['wMinus', 'wPlus', 'qMinus', 'qPlus'].forEach(function (id) {
        var btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', function () {
          if (isDeficitMode) { paintDeficitState(); setTimeout(paintDeficitState, 0); }
        });
      });

      if (dtDays) {
        dtDays.addEventListener('input', function () {
          if (isDeficitMode) paintDeficitState();
        });
      }

      // Override brief task fill when in deficit mode
      if (applyBtn) {
        applyBtn.addEventListener('click', function (e) {
          if (!isDeficitMode) return;
          setTimeout(function () {
            var task = document.getElementById('fTask');
            if (task) {
              task.value = 'Дефицитный профиль: ' + activeDeficitName + ', ' + getQty() + ' чел., индивидуальный расчёт от 110 000 ₽';
            }
          }, 10);
        });
      }
    })();
  

/* === script#inline === */

    (function () {
      // Cursor spotlight sheen on .p15-spot panels
      document.querySelectorAll('.p15-spot, .lx-passport-pro, #cases .lc-card').forEach(function (el) {
        el.classList.add('p15-spot');
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          el.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });

      // Live Client Portal data
      var JOBS = {
        rop: {
          title: 'Коммерческий директор (РОП)',
          sub: 'Москва · В штат · Ставка фикс 110 000 ₽ · Куратор проекта',
          sla: 'SLA: 3 финалиста за 48 ч.',
          funnel: [['142','Отобрано из базы',100],['64','Скрининг',45],['18','Интервью STAR',18],['6','Проверка KPI',10],['3','Финалисты',6]],
          cands: [
            { id:'#841', name:'Кандидат А.', exp:'11 лет · B2B производство', score:87, sal:'320 000 ₽', tag:'Рекомендован', meta:'Подтверждённый рост выручки +34% за 14 мес.', kv:[['Команда','12 менеджеров + тимлид'],['Цикл сделки','45–90 дней'],['Рекомендации','2 из 2 ОК'],['Готовность','через 14 дн.']], verdict:'Высокое совпадение по KPI: опыт построения отдела продаж с нуля и вывода на план за 2 квартала.' },
            { id:'#844', name:'Кандидат М.', exp:'9 лет · Пром. оборудование', score:84, sal:'290 000 ₽', tag:'Финал CEO', meta:'Удвоил долю повторных контрактов за год.', kv:[['Команда','16 менеджеров'],['Цикл сделки','30–60 дней'],['Рекомендации','2 из 2 ОК'],['Готовность','через 7 дн.']], verdict:'Сильный операционный переговорщик с проверенной воронкой в CRM.' },
            { id:'#849', name:'Кандидат Д.', exp:'8 лет · Дистрибуция РФ', score:81, sal:'275 000 ₽', tag:'Резерв', meta:'Вывел 3 филиала в операционную прибыль.', kv:[['Команда','21 менеджер'],['Цикл сделки','14–45 дней'],['Рекомендации','в проверке'],['Готовность','немедленно']], verdict:'Хороший системный профиль, рекомендован как сильный запасной.' }
          ]
        },
        cfo: {
          title: 'Главный бухгалтер (ОСН, ВЭД)',
          sub: 'Санкт-Петербург · В штат · Ставка фикс 65 000 ₽ · Куратор проекта',
          sla: 'SLA: 2 финалиста за 48 ч.',
          funnel: [['98','Отобрано из базы',100],['41','Скрининг',42],['12','Интервью STAR',16],['5','Проверка налогов',9],['2','Финалисты',5]],
          cands: [
            { id:'#712', name:'Кандидат Е.', exp:'12 лет · Импорт и ВЭД', score:91, sal:'185 000 ₽', tag:'Оффер', meta:'3 успешные налоговые проверки без штрафов.', kv:[['Обороты','до 1,8 млрд ₽/год'],['Участки','ОСН, ВЭД, НДС'],['Рекомендации','2 из 2 ОК'],['Готовность','через 14 дн.']], verdict:'Эталонный кандидат под ОСН и ВЭД: безупречное знание 1С:Бухгалтерия 8.3.' },
            { id:'#718', name:'Кандидат Н.', exp:'8 лет · Оптовая торговля', score:83, sal:'165 000 ₽', tag:'Интервью', meta:'Снизила дебиторскую задолженность на 22%.', kv:[['Обороты','до 700 млн ₽/год'],['Участки','ОСН, УСН, кадры'],['Рекомендации','подтверждены'],['Готовность','через 7 дн.']], verdict:'Надёжный практик с высокой скоростью работы и аккуратной первичкой.' }
          ]
        },
        it: {
          title: 'Senior 1С-разработчик (дефицит)',
          sub: 'РФ удалённо · По ТЗ от 110 000 ₽ · Горизонт 3–6 недель',
          sla: 'Дефицит: оценка по ТЗ',
          funnel: [['76','Профилей в рынке',100],['29','Тех. отсев',38],['9','Архитектура',14],['3','Код-ревью',7],['2','Финалисты',5]],
          cands: [
            { id:'#903', name:'Кандидат Д.', exp:'7 лет · 1С:ERP / УТ 11 / ЗУП', score:89, sal:'340 000 ₽', tag:'Тех. финал', meta:'Ускорил расчёт себестоимости с 6 ч. до 18 мин. (−40% CPU).', kv:[['Стек','ERP, УТ 11, ЗУП'],['Обмены','сайт, склад, Битрикс24'],['Рекомендации','2 из 2 ОК'],['Формат','удалённо РФ']], verdict:'Редкий баланс архитектуры и скорости. Откатил релиз склада за 12 мин. и ввёл тестовый контур. Оценка по ТЗ (от 110 000 ₽).' },
            { id:'#907', name:'Кандидат С.', exp:'6 лет · 1С:КА / ЗУП', score:82, sal:'290 000 ₽', tag:'Интервью', meta:'Перенёс учёт 4 юрлиц на единую базу без простоев.', kv:[['Стек','КА 2.5, ЗУП, КД 3'],['Нагрузка','до 250 чел.'],['Рекомендации','подтверждены'],['Формат','удалённо РФ']], verdict:'Сильный инженер по внедрению и стабилизации баз.' }
          ]
        }
      };
      var cj = 'rop', cc = 0;
      function renderP15() {
        var _rt = document.getElementById('p15RoleTitle');
        if (!_rt) return;
        var j = JOBS[cj];
        _rt.textContent = j.title;
        document.getElementById('p15RoleSub').textContent = j.sub;
        document.getElementById('p15SlaBadge').textContent = j.sla;
        document.getElementById('p15Funnel').innerHTML = j.funnel.map(function (f) {
          return '<div class="p15-fn"><strong>' + f[0] + '</strong><span>' + f[1] + '</span><div class="p15-bar"><i style="width:' + f[2] + '%"></i></div></div>';
        }).join('');
        document.getElementById('p15Cands').innerHTML = j.cands.map(function (c, i) {
          return '<button type="button" class="p15-cand' + (i === cc ? ' active' : '') + '" data-ci="' + i + '">'
            + '<div><div class="p15-cn">' + c.name + '</div><div class="p15-ce">' + c.exp + '</div></div>'
            + '<div class="p15-cs">' + c.score + '/100</div>'
            + '<div class="p15-cp p15-hide-mob">' + c.sal + '</div>'
            + '<div class="p15-ct">' + c.tag + '</div></button>';
        }).join('');
        var c = j.cands[cc];
        document.getElementById('p15Dk').textContent = 'HR-досье финалиста · ID ' + c.id;
        document.getElementById('p15Dscore').textContent = c.score;
        document.getElementById('p15Dname').textContent = c.name + ' · ' + c.exp;
        document.getElementById('p15Dmeta').textContent = c.meta;
        document.getElementById('p15Dkv').innerHTML = c.kv.map(function (r) { return '<div><span>' + r[0] + '</span><strong>' + r[1] + '</strong></div>'; }).join('');
        document.getElementById('p15Dverdict').textContent = c.verdict;
        document.querySelectorAll('.p15-cand').forEach(function (b) {
          b.addEventListener('click', function () { cc = +b.dataset.ci; renderP15(); });
        });
      }
      document.querySelectorAll('#p15Tabs .p15-tab').forEach(function (t) {
        t.addEventListener('click', function () {
          document.querySelectorAll('#p15Tabs .p15-tab').forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active'); cj = t.dataset.job; cc = 0; renderP15();
        });
      });
      renderP15();

      // KP PDF Preview modal synced live with #estimate
      var km = document.getElementById('p15KpModal');
      function syncKpModal() {
        document.getElementById('p15KpRole').textContent = (document.getElementById('tierCurTitle') || {}).textContent || 'Профильный эксперт';
        document.getElementById('p15KpSla').textContent = (document.getElementById('wVal') || {}).textContent || '2 мес.';
        document.getElementById('p15KpQty').textContent = (document.getElementById('qVal') || {}).textContent || '1 чел.';
        document.getElementById('p15KpTotal').textContent = (document.getElementById('cbTotal') || {}).textContent || '65 000 ₽';
        document.getElementById('p15KpSave').textContent = (document.getElementById('cbSave') || {}).textContent || '';
        document.getElementById('p15KpLoss').textContent = (document.getElementById('dtLoss') || {}).textContent || '180 000 ₽';
        document.getElementById('p15KpNote').textContent = (document.getElementById('cbDeficitText') || {}).textContent || '';
      }
      document.getElementById('p15OpenKp').addEventListener('click', function () { syncKpModal(); km.classList.add('open'); });
      document.getElementById('p15CloseKp').addEventListener('click', function () { km.classList.remove('open'); });
      km.addEventListener('click', function (e) { if (e.target === km) km.classList.remove('open'); });
      document.getElementById('p15PrintKp').addEventListener('click', function () { window.print(); });
      document.getElementById('p15SendKp').addEventListener('click', function () {
        km.classList.remove('open');
        var btn = document.getElementById('applyCalcBtn');
        if (btn) btn.click();
        else document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
      });

      // Free audit CTA prefill
      var ab = document.getElementById('p15AuditBtn');
      if (ab) ab.addEventListener('click', function () {
        var contacts = document.getElementById('contacts');
        if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
        var ta = document.querySelector('#briefForm textarea');
        if (ta) {
          ta.value = 'Нужен разбор вакансии: зарплатная вилка, карта рынка и риски закрытия. Должность и город: ';
          setTimeout(function () { ta.focus(); }, 450);
        }
      });
    })();
  

/* === script#pro1500kHeroJS === */

    (function () {
      var DATA = {
        rop: {
          price: '110 000 ₽', speed: '48 ч.', sla: '3–9 мес.',
          title: 'Воронка подбора · РОП', filter: 'отсев 97%',
          s1: '184', s2: '22', s3: '3', b1: '100%', b2: '48%', b3: '24%',
          av: 'АК', cand: 'Кандидат #14 · РОП B2B',
          meta: 'Опыт 9 лет · Рост отдела ×2,4 · Готов к офферу',
          score: '96% KPI', portalIdx: 0
        },
        gb: {
          price: '65 000 ₽', speed: '48 ч.', sla: '2–6 мес.',
          title: 'Воронка подбора · Главбух (ОСН)', filter: 'отсев 95%',
          s1: '126', s2: '17', s3: '3', b1: '100%', b2: '42%', b3: '26%',
          av: 'ЕВ', cand: 'Кандидат #09 · Главбух ОСН',
          meta: 'ВЭД + НДС · 0 штрафов ФНС за 5 лет',
          score: '94% KPI', portalIdx: 1
        },
        '1c': {
          price: 'от 110 000 ₽', speed: 'По ТЗ', sla: '3–9 мес.',
          title: 'Воронка подбора · Senior 1С', filter: 'отсев 96%',
          s1: '92', s2: '14', s3: '2', b1: '100%', b2: '54%', b3: '28%',
          av: 'ДМ', cand: 'Кандидат #04 · Senior 1С:ERP',
          meta: 'Highload 1С · УХ / ERP · Код-ревью пройдено',
          score: '95% KPI', portalIdx: 2
        }
      };

      var curIdx = 0;
      document.querySelectorAll('.p15-con-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.dataset.hrole;
          var d = DATA[key];
          if (!d) return;
          curIdx = d.portalIdx;
          document.querySelectorAll('.p15-con-tab').forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          document.getElementById('hcPrice').textContent = d.price;
          document.getElementById('hcSpeed').textContent = d.speed;
          document.getElementById('hcSla').textContent = d.sla;
          /* funnel removed per real agency workflow */
          document.getElementById('hcAv').textContent = d.av;
          document.getElementById('hcCand').textContent = d.cand;
          document.getElementById('hcMeta').textContent = d.meta;
          document.getElementById('hcScore').textContent = d.score;
        });
      });

      var heroKp = document.getElementById('p15HeroKpBtn');
      if (heroKp) {
        heroKp.addEventListener('click', function () {
          var realKp = document.getElementById('p15OpenKp');
          if (realKp) realKp.click();
          else {
            var est = document.getElementById('estimate');
            if (est) est.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }

      var goPortal = document.getElementById('hcGoPortal');
      if (goPortal) {
        goPortal.addEventListener('click', function () {
          var portal = document.getElementById('nf-portal-pro');
          if (portal) portal.scrollIntoView({ behavior: 'smooth' });
          var pTabs = document.querySelectorAll('#nf-portal-pro .p15-tab');
          if (pTabs[curIdx]) pTabs[curIdx].click();
        });
      }
    })();
  

/* === script#pro1500kPackJS === */

    (function () {
      // Switch between HR-досье / Видеоинтервью / Резюме NF
      document.querySelectorAll('.p15-ptab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.dataset.ptab;
          document.querySelectorAll('.p15-ptab').forEach(function (b) {
            var a = b === btn;
            b.classList.toggle('active', a);
            b.setAttribute('aria-selected', a ? 'true' : 'false');
          });
          document.querySelectorAll('.p15-pane').forEach(function (p) {
            p.classList.toggle('active', p.dataset.pane === target);
          });
          var aud = document.getElementById('p15InterviewAudio');
          if (target !== 'video' && aud && !aud.paused) {
            aud.pause();
          }
        });
      });

      // Sync video avatar/name/deck title whenever #p15Dname changes
      var nameEl = document.getElementById('p15Dname');
      var metaEl = document.getElementById('p15Dmeta');
      function syncCandidateToPack() {
        if (!nameEl) return;
        var fullName = nameEl.textContent.trim();
        var vidName = document.getElementById('p15VidName');
        var vidAv = document.getElementById('p15VidAv');
        var deckName = document.getElementById('p15DeckName');
        var deckS1 = document.getElementById('p15DeckS1');
        if (vidName) vidName.textContent = fullName;
        if (vidAv) {
          var parts = fullName.replace('Кандидат ', '').trim();
          vidAv.textContent = parts ? parts.charAt(0).toUpperCase() : 'К';
        }
        if (deckName) deckName.textContent = fullName;
        if (deckS1 && metaEl) deckS1.textContent = metaEl.textContent.trim() + '. Прошёл STAR-интервью и проверку KPI.';
      }
      if (nameEl && window.MutationObserver) {
        new MutationObserver(syncCandidateToPack).observe(nameEl, { childList: true, characterData: true, subtree: true });
      }
      syncCandidateToPack();
    })();
  

/* === script#pro1500kDecisionJS === */

    (function () {
      var HMAP = {
        meet: 'Согласуем удобное время',
        pause: 'Пауза — вернёмся к ответу',
        skip: 'Снят — покажем следующего'
      };
      document.querySelectorAll('.p15-dec-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.p15-dec-pill').forEach(function (b) { b.classList.toggle('active', b === btn); });
          var lbl = document.getElementById('hcDecLabel');
          if (lbl) lbl.textContent = HMAP[btn.dataset.hdec] || 'Очно / онлайн';
        });
      });

      var PMAP = {
        meet: { cls: 'ok', txt: 'Встреча назначена (очно / онлайн)' },
        pause: { cls: 'wait', txt: 'Пауза — заказчик думает' },
        skip: { cls: 'no', txt: 'Не наш кандидат' }
      };
      var statusEl = document.getElementById('p15DecStatus');
      var savedDecisions = {};
      function getCurCand() {
        var n = document.getElementById('p15Dname');
        return n ? n.textContent.trim() : 'default';
      }
      function paintDecision(dec) {
        document.querySelectorAll('.p15-db-btn').forEach(function (b) {
          b.classList.toggle('active', b.dataset.dec === dec);
        });
        if (!statusEl) return;
        statusEl.className = 'p15-db-status' + (dec ? ' ' + PMAP[dec].cls : '');
        statusEl.textContent = dec ? PMAP[dec].txt : 'Ожидает ответа';
      }
      document.querySelectorAll('.p15-db-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var dec = btn.dataset.dec;
          savedDecisions[getCurCand()] = dec;
          paintDecision(dec);
        });
      });
      var nameNode = document.getElementById('p15Dname');
      if (nameNode && window.MutationObserver) {
        new MutationObserver(function () {
          paintDecision(savedDecisions[getCurCand()] || '');
        }).observe(nameNode, { childList: true, characterData: true, subtree: true });
      }
    })();
  

/* === script#pro1500kTgMaxJS === */

    (function () {
      var CHAT_DATA = {
        rop: {
          group: 'Подбор · РОП B2B · HR NEW FORMAT',
          intro: 'Добрый день! Подобрали финалиста на РОП B2B. Прикрепили видеоинтервью, HR&#8209;досье и резюме — посмотрите, как будет удобно.',
          thought: 'Системный руководитель с подтверждённым ростом выручки и хорошим опытом управления командой. Рекомендуем к знакомству.',
          vid: 'Видеоинтервью · Кандидат А.',
          fd: 'HR-досье_Кандидат_А.pdf',
          fp: 'Резюме_Кандидат_А.pdf'
        },
        cfo: {
          group: 'Подбор · Главбух (ОСН) · HR NEW FORMAT',
          intro: 'Добрый день! Есть сильный кандидат на главбуха (ОСН, ВЭД). Видеоинтервью, HR&#8209;досье и резюме прикрепили ниже.',
          thought: 'Ведёт 3 юрлица на ОСН с импортом (1,8 млрд ₽/год), сократила закрытие квартала с 20 до 7 дней, 3 проверки ФНС без штрафов.',
          vid: 'Видеоинтервью · Кандидат Е.',
          fd: 'HR-досье_Кандидат_Е.pdf',
          fp: 'Резюме_Кандидат_Е.pdf'
        },
        it: {
          group: 'Подбор · Senior 1С · HR NEW FORMAT',
          intro: 'Добрый день! Нашли хорошего Senior 1С под ваше ТЗ. Видеоинтервью, HR&#8209;досье и резюме ниже — будем ждать обратную связь.',
          thought: 'Сильный разработчик 1С:ERP / УТ 11 / ЗУП: ускорил расчёт себестоимости с 6 ч. до 18 мин. и снизил нагрузку на CPU на 40%. Готов к тех. встрече.',
          vid: 'Видеоинтервью · Кандидат Д.',
          fd: 'HR-досье_Кандидат_Д.pdf',
          fp: 'Резюме_Кандидат_Д.pdf'
        }
      };

      var layout = document.getElementById('p15ChatLayout');
      var appLabel = document.getElementById('tgAppLabel');
      var clientReply = document.getElementById('tgClientReply');
      var clientReplyTxt = document.getElementById('tgClientReplyTxt');
      var hrReply = document.getElementById('tgHrReply');
      var hrReplyTxt = document.getElementById('tgHrReplyTxt');
      var feed = document.getElementById('tgFeed');

      // Telegram / MAX toggle
      document.querySelectorAll('.p15-msw').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var app = btn.dataset.msg;
          document.querySelectorAll('.p15-msw').forEach(function (b) {
            var a = b === btn;
            b.classList.toggle('active', a);
            b.setAttribute('aria-selected', a ? 'true' : 'false');
          });
          if (layout) layout.setAttribute('data-app', app);
          if (appLabel) appLabel.textContent = app === 'tg' ? 'Telegram' : 'MAX';
        });
      });

      // Role tabs sync chat messages
      document.querySelectorAll('#p15Tabs .p15-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          var d = CHAT_DATA[tab.dataset.job] || CHAT_DATA.rop;
          var el;
          if ((el = document.getElementById('tgGroupTitle'))) el.textContent = d.group;
          if ((el = document.getElementById('tgMsgIntro'))) el.innerHTML = d.intro;
          if ((el = document.getElementById('tgMsgThought'))) el.textContent = d.thought;
          if ((el = document.getElementById('tgVidTitle'))) el.textContent = d.vid;
          if ((el = document.getElementById('tgFileDossier'))) el.textContent = d.fd;
          if ((el = document.getElementById('tgFileDeck'))) el.textContent = d.fp;
          // Reset reply bubbles on role switch
          if (clientReply) clientReply.style.display = 'none';
          if (hrReply) hrReply.style.display = 'none';
          document.querySelectorAll('.p15-chat-compose .p15-db-btn').forEach(function (b) { b.classList.remove('active'); });
        });
      });

      // Live client decision reply inside the chat stream
      var REPLIES = {
        meet: {
          c: 'Посмотрел видео и досье — толковый специалист, понравился. Давайте организуем встречу, обсудим задачи.',
          h: 'Отлично! Сейчас уточню у кандидата удобное время и отпишусь сюда в группу.'
        },
        pause: {
          c: 'Интересный вариант, хочу показать видео и резюме коллегам и спокойно сравнить с остальными. Вернусь к вам завтра.',
          h: 'Конечно, без спешки. Кандидата держим в курсе, ждём вашего решения.'
        },
        skip: {
          c: 'Посмотрели материалы — кандидат сильный, чувствуется масштаб. Но для наших текущих задач, кажется, с избытком: боюсь, ему быстро станет тесно и он начнёт смотреть проекты покрупнее. Давайте пока посмотрим кого-то ближе к нашему этапу.',
          h: 'Принято, спасибо за честную обратную связь! Сделаем акцент на кандидатах, которым именно ваш масштаб будет в рост, и пришлём следующий вариант.'
        }
      };
      document.querySelectorAll('.p15-chat-compose .p15-db-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var dec = btn.dataset.dec;
          var r = REPLIES[dec];
          if (!r) return;
          document.querySelectorAll('.p15-chat-compose .p15-db-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
          if (clientReply && clientReplyTxt) {
            clientReplyTxt.textContent = r.c;
            clientReply.style.display = 'block';
          }
          if (hrReply && hrReplyTxt) {
            hrReplyTxt.textContent = r.h;
            hrReply.style.display = 'block';
          }
          if (feed) { feed.scrollTop = feed.scrollHeight; }
        });
      });
    })();
  

/* === script#pro1500kTelemostJS === */

    (function () {
      var audio = document.getElementById('p15InterviewAudio');
      var frame = document.getElementById('p15VidFrame');
      var hrTile = document.getElementById('tmTileHr');
      var candTile = document.getElementById('tmTileCand');
      var subbar = document.getElementById('p15VidQuote');
      var fill = document.getElementById('p15VidFill');
      var curEl = document.getElementById('p15VidCur');
      var durEl = document.getElementById('p15VidDur');
      var toggleBtn = document.getElementById('p15VidToggle');
      var ico = document.getElementById('p15VidIco');
      var lbl = document.getElementById('p15VidBtnLbl');
      var speedBtn = document.getElementById('p15VidSpeed');
      var bar = document.getElementById('p15VidBar');
      var chapters = document.querySelectorAll('.p15-chap');

var ROP_CUES = [
        { t: 0,   s: 'hr',   chap: 0,   txt: '«Добрый день, Андрей! Очень рада, что получилось созвониться. Как меня слышно?»' },
        { t: 4,   s: 'cand', chap: 0,   txt: '«Да, слышно отлично, добрый день.»' },
        { t: 6,   s: 'hr',   chap: 0,   txt: '«Здорово. Тогда давайте к делу. Расскажите, пожалуйста, про самый сильный коммерческий результат на последнем месте работы. Только сразу давайте отделим: что было сделано именно вашими руками, а что сделала команда.»' },
        { t: 21,  s: 'cand', chap: 0,   txt: '«Ну, если честно, когда я пришёл, отдел работал довольно хаотично — сделки жили в таблицах и переписках. Моя личная часть была в том, что я за первый месяц сам прошёл все этапы воронки с менеджерами, собрал единый регламент в CRM, пересчитал мотивацию и ввёл еженедельные короткие планёрки по воронке. В итоге цикл сделки сократился с 48 до 27 дней, а выручка за квартал выросла примерно на 30%.»' },
        { t: 50,  s: 'hr',   chap: 50,  txt: '«Хорошие цифры. А давайте проверим: эти 30% — это ваша система или просто рынок в том квартале вырос и помогла сезонность?»' },
        { t: 60,  s: 'cand', chap: 50,  txt: '«Хороший вопрос. Рынок тогда рос процентов на 7–8 максимум. Основной прирост дала именно конверсия из квалификации в счёт — мы перестали терять тёплые заявки, плюс я лично закрыл три зависших крупных контракта, которые полгода стояли без движения.»' },
        { t: 79,  s: 'hr',   chap: 79,  txt: '«Понятно, это убедительно. А расскажите теперь про сложную ситуацию — когда план был под угрозой или возник конфликт в команде. Как вы выходили из неё?»' },
        { t: 91,  s: 'cand', chap: 79,  txt: '«Был такой момент, когда мы вводили прозрачную CRM. Два самых сильных менеджера упёрлись: мол, не будем тратить время на карточки, нам главное продавать. Один даже пригрозил уйти, а он держал почти пятую часть выручки. Я не стал ломать через колено, но и правило не отменил. Сел с каждым отдельно, показал на его же сделках, сколько денег уходит из-за забытых касаний, и дал помощника на первые две недели переноса базы. В итоге оба остались, и через месяц один из них сам помогал новичкам работать в системе.»' },
        { t: 127, s: 'hr',   chap: 127, txt: '«Здорово, что не пошли на уступки по системе и при этом сохранили людей. И последний блок — оценка 360. Если бы я сейчас спросила про вас ваших подчинённых, собственника и, скажем, руководителя производства — что хорошего и какую одну слабую сторону назвал бы каждый?»' },
        { t: 147, s: 'cand', chap: 127, txt: '«Команда — 12 менеджеров и тимлид — сказали бы, что я требовательный по цифрам, но без истерик и всегда прикрою в сложном клиенте. Собственник отметил бы предсказуемость прогнозов, но, наверное, сказал бы, что я иногда слишком долго согласую бюджеты, перестраховываюсь. А с производством мы поначалу спорили из-за сроков отгрузки — им казалось, что продажи обещают невозможное. Помирились, когда ввели общий график слотов.»' },
        { t: 174, s: 'hr',   chap: 174, txt: '«Спасибо вам за такой честный и подробный разбор — очень ценю конкретику без общих фраз. Я сейчас передам запись и структурированное досье заказчику, и как только будет обратная связь — сразу к вам вернусь. Хорошего вам дня!»' },
        { t: 188, s: 'cand', chap: 174, txt: '«И вам спасибо за сильные вопросы, приятно было пообщаться! Буду ждать обратной связи. Всего доброго!»' }
      ];
      var CUES = ROP_CUES;
      window.__p15SetCues = function(arr){ CUES = arr || ROP_CUES; lastCueIdx = -1; applyCue(0); };
      window.__p15ResetPlayer = function(durStr){ if(audio){ try{ audio.pause(); audio.currentTime = 0; }catch(e){} } if(curEl) curEl.textContent = '00:00'; if(durEl) durEl.textContent = durStr || '03:14'; if(fill) fill.style.width = '0%'; if(frame) frame.classList.remove('playing'); if(ico) ico.textContent = '▶'; if(lbl) lbl.textContent = 'Запустить'; lastCueIdx = -1; applyCue(0); };
            var speed = 1;
      var lastCueIdx = -1;

      function fmt(sec) {
        sec = Math.max(0, Math.floor(sec || 0));
        var m = Math.floor(sec / 60);
        var r = sec % 60;
        return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
      }

      function applyCue(sec) {
        var idx = 0;
        for (var i = 0; i < CUES.length; i++) {
          if (sec >= CUES[i].t) idx = i;
        }
        if (idx === lastCueIdx) return;
        lastCueIdx = idx;
        var c = CUES[idx];
        var isHr = c.s === 'hr';
        if (hrTile) hrTile.classList.toggle('speaking', isHr);
        if (candTile) candTile.classList.toggle('speaking', !isHr);
        if (subbar) {
          subbar.classList.toggle('hr', isHr);
          subbar.innerHTML = '<b>' + (isHr ? 'HR NEW FORMAT:' : 'Кандидат:') + '</b> ' + c.txt;
        }
        chapters.forEach(function (ch) {
          ch.classList.toggle('active', parseInt(ch.dataset.sec || '-1', 10) === c.chap);
        });
      }

      if (!audio) return;

      audio.addEventListener('loadedmetadata', function () {
        if (durEl && isFinite(audio.duration)) durEl.textContent = fmt(audio.duration);
      });

      audio.addEventListener('timeupdate', function () {
        var dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 180;
        if (fill) fill.style.width = ((audio.currentTime / dur) * 100).toFixed(1) + '%';
        if (curEl) curEl.textContent = fmt(audio.currentTime);
        applyCue(audio.currentTime);
      });

      audio.addEventListener('play', function () {
        if (frame) frame.classList.add('playing');
        if (ico) ico.textContent = '❚❚';
        if (lbl) lbl.textContent = 'Пауза';
      });

      audio.addEventListener('pause', function () {
        if (frame) frame.classList.remove('playing');
        if (ico) ico.textContent = '▶';
        if (lbl) lbl.textContent = 'Запустить';
      });

      audio.addEventListener('ended', function () {
        audio.currentTime = 0;
        lastCueIdx = -1;
        applyCue(0);
      });

      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          if (audio.paused) audio.play().catch(function () {});
          else audio.pause();
        });
      }

      if (speedBtn) {
        speedBtn.addEventListener('click', function () {
          speed = speed === 1 ? 1.5 : (speed === 1.5 ? 2 : 1);
          audio.playbackRate = speed;
          speedBtn.textContent = speed + '×';
        });
      }

      if (bar) {
        bar.addEventListener('click', function (e) {
          var rect = bar.getBoundingClientRect();
          var pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          var dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 180;
          audio.currentTime = pct * dur;
          lastCueIdx = -1;
          applyCue(audio.currentTime);
        });
      }

      function bindChapters() {
        chapters = document.querySelectorAll('.p15-chap');
        chapters.forEach(function (ch) {
          ch.addEventListener('click', function () {
            var targetSec = parseFloat(ch.dataset.sec || '0');
            audio.currentTime = targetSec;
            lastCueIdx = -1;
            applyCue(targetSec);
            if (audio.paused) audio.play().catch(function () {});
          });
        });
      }
      bindChapters();
      window.__p15BindChapters = bindChapters;

      // Initialize first cue right away
      applyCue(0);
      if (curEl) curEl.textContent = '00:00';
      if (durEl) durEl.textContent = '03:14';
      if (fill) fill.style.width = '0%';
    })();
  

/* === script#pro1500kMethodology360JS === */

    (function () {
      var DATA = {
        star: {
          title: 'Контур 01 · STAR: проверка цифр и личного вклада',
          desc: 'Снимаем конкретную задачу «Было → Что сделал лично → Что изменилось в цифрах» и отдельно проверяем, не приписал ли кандидат себе заслугу команды или сезона.',
          q: '«Эти показатели — результат именно вашей системы или совпал рост рынка / покупка ресурса?»',
          risk: 'Покупку «красивого резюме» без подтверждённого результата, который невозможно повторить в вашем бизнесе.',
          out: 'Таблица компетенций с баллами, 4 ключевые метрики и короткий разбор реального вклада кандидата.'
        },
        boss: {
          title: 'Контур 02 · Взгляд руководителя / собственника',
          desc: 'Выясняем, как кандидат управляет ожиданиями бизнеса: за что его ценят первые лица, где он перестраховывается и как соблюдает сроки, бюджет и прогнозы.',
          q: '«Если бы мы спросили вашего собственника о сильной стороне и одной зоне роста — что бы он назвал?»',
          risk: 'Скрытые конфликты по ответственности, размытые обещания и несовпадение по скорости решений.',
          out: 'Точка внимания на испытательный срок и конкретные условия быстрого входа в должность.'
        },
        team: {
          title: 'Контур 03 · Взгляд команды и подчинённых',
          desc: 'Понимаем реальный стиль управления или наставничества: строит ли человек предсказуемый порядок и удерживает ли людей без токсичности и авралов.',
          q: '«Как команда реагировала на ваши правила — были ли те, кто ушёл или сопротивлялся изменениям?»',
          risk: 'Выгорание команды, текучку ключевых специалистов и «ручное управление» на истерике.',
          out: 'Психопрофиль, стиль лидерства и реальный кейс удержания людей при жёстких изменениях.'
        },
        peers: {
          title: 'Контур 04 · Взгляд смежных отделов',
          desc: 'Проверяем, умеет ли кандидат договариваться с соседними функциями — например, продажи с производством, бухгалтерия с закупками, IT со складом и финансами.',
          q: '«С каким отделом было сложнее всего договориться о правилах и как вы сняли конфликт?»',
          risk: 'Вечные перетягивания ответственности между отделами и срыв сроков на стыках процессов.',
          out: 'Подтверждённый кросс-функциональный кейс и прогноз совместимости с вашей оргструктурой.'
        }
      };

      var titleEl = document.getElementById('m360Title');
      var descEl = document.getElementById('m360Desc');
      var qEl = document.getElementById('m360Q');
      var riskEl = document.getElementById('m360Risk');
      var outEl = document.getElementById('m360Out');
      var nodes = document.querySelectorAll('#dossier .m360-node');
      var tabs = document.querySelectorAll('#dossier .m360-ctab');

      function selectContour(key) {
        var d = DATA[key] || DATA.star;
        nodes.forEach(function (n) { n.classList.toggle('active', n.dataset.contour === key); });
        tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.contour === key); });
        if (titleEl) titleEl.textContent = d.title;
        if (descEl) descEl.textContent = d.desc;
        if (qEl) qEl.textContent = d.q;
        if (riskEl) riskEl.textContent = d.risk;
        if (outEl) outEl.textContent = d.out;
      }

      nodes.forEach(function (n) {
        n.addEventListener('click', function () { selectContour(n.dataset.contour); });
        n.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectContour(n.dataset.contour); }
        });
      });
      tabs.forEach(function (t) {
        t.addEventListener('click', function () { selectContour(t.dataset.contour); });
      });
    })();
  

/* === script#pro1500kSmoothAnchorJS === */

    (function () {
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (href === '#' || href.length < 2) {
          e.preventDefault();
          return;
        }
        var targetId = href.slice(1);
        var target = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();
        try {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } catch (err) {
          var top = target.getBoundingClientRect().top + (window.pageYOffset || 0);
          window.scrollTo(0, Math.max(0, top));
        }
      }, true);
    })();
  

/* === script#pro1500kMobileSlidersJS === */

    (function () {
      // 1. Sync #cases scroll-snap swipe position with active dot + open shutter on phone/tablet
      var lcTrack = document.getElementById('lcTrack');
      var lcCards = lcTrack ? Array.prototype.slice.call(lcTrack.querySelectorAll('.lc-card')) : [];
      var lcDots = Array.prototype.slice.call(document.querySelectorAll('#cases .lc-dot'));
      var lcPrev = document.getElementById('lcPrev');
      var lcNext = document.getElementById('lcNext');
      var lcScrollTimer = null;

      function isSliderMode(el) {
        return el && el.scrollWidth > el.clientWidth + 20;
      }

      function scrollCardIntoView(idx) {
        if (!lcTrack || !lcCards[idx] || !isSliderMode(lcTrack)) return;
        var card = lcCards[idx];
        var left = card.offsetLeft - Math.max(0, (lcTrack.clientWidth - card.clientWidth) / 2);
        lcTrack.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }

      if (false && lcTrack && lcCards.length) { /* replaced by pro1500kSingleCasesSliderJS */
        lcTrack.addEventListener('scroll', function () {
          if (!isSliderMode(lcTrack)) return;
          clearTimeout(lcScrollTimer);
          lcScrollTimer = setTimeout(function () {
            var center = lcTrack.scrollLeft + lcTrack.clientWidth / 2;
            var bestIdx = 0, bestDist = Infinity;
            lcCards.forEach(function (c, i) {
              var cc = c.offsetLeft + c.clientWidth / 2;
              var d = Math.abs(cc - center);
              if (d < bestDist) { bestDist = d; bestIdx = i; }
            });
            lcCards.forEach(function (c, i) {
              var active = i === bestIdx;
              c.classList.toggle('is-active', active);
              c.classList.toggle('is-open', active);
              c.classList.remove('is-dim');
            });
            lcDots.forEach(function (d, i) {
              d.classList.toggle('active', i === bestIdx);
            });
          }, 80);
        }, { passive: true });

        if (lcPrev) lcPrev.addEventListener('click', function () {
          var cur = lcDots.findIndex(function (d) { return d.classList.contains('active'); });
          var next = (Math.max(0, cur) - 1 + lcCards.length) % lcCards.length;
          scrollCardIntoView(next);
        });
        if (lcNext) lcNext.addEventListener('click', function () {
          var cur = lcDots.findIndex(function (d) { return d.classList.contains('active'); });
          var next = (Math.max(0, cur) + 1) % lcCards.length;
          scrollCardIntoView(next);
        });
        lcDots.forEach(function (d, i) {
          d.addEventListener('click', function () { scrollCardIntoView(i); });
        });
      }

      // 2. Inject crisp pagination dots for mobile sliders (.m360-steps & .p15-guar-grid)
      function attachDots(selector, isDark) {
        var wrap = document.querySelector(selector);
        if (!wrap || wrap.nextElementSibling && wrap.nextElementSibling.classList.contains('nf-slider-dots')) return;
        var items = Array.prototype.slice.call(wrap.children);
        if (items.length < 2) return;
        var dotsBar = document.createElement('div');
        dotsBar.className = 'nf-slider-dots' + (isDark ? ' dark' : '');
        var btns = items.map(function (it, i) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Слайд ' + (i + 1));
          if (i === 0) b.className = 'active';
          b.addEventListener('click', function () {
            wrap.scrollTo({ left: Math.max(0, it.offsetLeft - 16), behavior: 'smooth' });
          });
          dotsBar.appendChild(b);
          return b;
        });
        wrap.parentNode.insertBefore(dotsBar, wrap.nextSibling);

        var t = null;
        wrap.addEventListener('scroll', function () {
          clearTimeout(t);
          t = setTimeout(function () {
            var pos = wrap.scrollLeft + 24;
            var best = 0, bestD = Infinity;
            items.forEach(function (it, i) {
              var d = Math.abs(it.offsetLeft - pos);
              if (d < bestD) { bestD = d; best = i; }
            });
            btns.forEach(function (b, i) { b.classList.toggle('active', i === best); });
          }, 60);
        }, { passive: true });
      }

      attachDots('#dossier .m360-steps', true);
      attachDots('#guarantees .p15-guar-grid', false);
    })();
  

/* === script#pro1500kCasesWantSameJS === */

    (function () {
      document.querySelectorAll('#cases .lc-want-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var role = btn.getAttribute('data-want-role') || '';
          var contacts = document.getElementById('contacts');
          var task = document.getElementById('fTask');
          if (task && role) {
            task.value = role;
            task.dispatchEvent(new Event('input', { bubbles: true }));
            task.classList.add('p15-autofill-flash');
            setTimeout(function () { task.classList.remove('p15-autofill-flash'); }, 1800);
          }
          if (contacts) {
            contacts.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (task) setTimeout(function () { task.focus({ preventScroll: true }); }, 650);
          }
        });
      });
    })();
  

/* === script#pro1500kSingleCasesSliderJS === */

    (function () {
      var track = document.getElementById('lcTrack');
      if (!track) return;
      var cards = Array.prototype.slice.call(track.querySelectorAll('.lc-card'));
      var dots = Array.prototype.slice.call(document.querySelectorAll('#cases .lc-dot'));
      var prev = document.getElementById('lcPrev');
      var next = document.getElementById('lcNext');
      if (!cards.length) return;

      var curStop = 0;
      var lockUntil = 0;
      var scrollTimer = null;

      function getGap() {
        var cs = window.getComputedStyle(track);
        return parseFloat(cs.columnGap || cs.gap) || 16;
      }

      // Compute exact reachable scroll positions based on how many cards fit cleanly
      function getStops() {
        var maxScroll = Math.max(0, Math.round(track.scrollWidth - track.clientWidth));
        if (maxScroll <= 4) return [{ left: 0, cardIdx: 0 }];
        var cardW = cards[0].getBoundingClientRect().width;
        var visible = Math.floor((track.clientWidth + getGap() + 4) / (cardW + getGap()));
        if (visible >= 2) {
          // 2 cards visible side-by-side: exact 2 pages [0,1] and [1,2] — zero dead clicks!
          return [
            { left: 0, cardIdx: 0 },
            { left: maxScroll, cardIdx: 1 }
          ];
        }
        // 1 card visible: exact 3 stops (0, 1, 2)
        var tLeft = track.getBoundingClientRect().left;
        var padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
        return cards.map(function (c, i) {
          var raw = track.scrollLeft + (c.getBoundingClientRect().left - tLeft) - padLeft;
          return {
            left: Math.round(Math.max(0, Math.min(maxScroll, raw))),
            cardIdx: i
          };
        });
      }

      function syncDotsUI(stops) {
        for (var i = 0; i < dots.length; i++) {
          var show = i < stops.length;
          dots[i].style.display = show ? '' : 'none';
          dots[i].classList.toggle('active', show && i === curStop);
          dots[i].setAttribute('aria-current', (show && i === curStop) ? 'true' : 'false');
        }
      }

      function applyActiveCard(cardIdx) {
        for (var i = 0; i < cards.length; i++) {
          cards[i].classList.toggle('is-active', i === cardIdx);
          cards[i].classList.remove('is-dim');
        }
      }

      function goToStop(idx, smooth) {
        var stops = getStops();
        curStop = ((idx % stops.length) + stops.length) % stops.length;
        var stop = stops[curStop];
        applyActiveCard(stop.cardIdx);
        syncDotsUI(stops);

        lockUntil = Date.now() + (smooth === false ? 80 : 650);
        clearTimeout(scrollTimer);
        // Temporarily disable scroll-snap so smooth JS scroll never double-snaps or bounces back
        track.style.setProperty('scroll-snap-type', 'none', 'important');
        try {
          track.scrollTo({ left: stop.left, behavior: smooth === false ? 'auto' : 'smooth' });
        } catch (err) {
          track.scrollLeft = stop.left;
        }
        setTimeout(function () {
          if (Date.now() >= lockUntil - 20) {
            track.style.removeProperty('scroll-snap-type');
          }
        }, smooth === false ? 90 : 680);
      }

      if (prev) {
        prev.addEventListener('click', function (e) {
          e.preventDefault();
          goToStop(curStop - 1, true);
        });
      }
      if (next) {
        next.addEventListener('click', function (e) {
          e.preventDefault();
          goToStop(curStop + 1, true);
        });
      }
      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function (e) {
          e.preventDefault();
          goToStop(i, true);
        });
      });

      // Sync UI only after manual swipe/trackpad scroll settles (never during programmatic scroll)
      track.addEventListener('scroll', function () {
        if (Date.now() < lockUntil) return;
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
          var stops = getStops();
          var bestIdx = 0;
          var bestDist = Infinity;
          var curLeft = track.scrollLeft;
          for (var i = 0; i < stops.length; i++) {
            var d = Math.abs(stops[i].left - curLeft);
            if (d < bestDist) { bestDist = d; bestIdx = i; }
          }
          if (bestIdx !== curStop) {
            curStop = bestIdx;
            applyActiveCard(stops[curStop].cardIdx);
            syncDotsUI(stops);
          }
        }, 90);
      }, { passive: true });

      // Recompute stops & dot count cleanly on rotation / viewport resize
      var resizeTimer = null;
      window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          var stops = getStops();
          if (curStop >= stops.length) curStop = stops.length - 1;
          applyActiveCard(stops[curStop].cardIdx);
          syncDotsUI(stops);
        }, 120);
      });

      // Allow clicking any card directly to highlight it (e.g. Senior 1C on 2-up desktop)
      cards.forEach(function (card, cardIdx) {
        card.addEventListener('click', function (e) {
          if (e.target && e.target.closest('a, button, .lc-pill-btn, .lc-want-btn')) return;
          applyActiveCard(cardIdx);
          var stops = getStops();
          if (stops.length >= cards.length) {
            // 1-card view: scroll to clicked card
            goToStop(cardIdx, true);
          } else {
            // 2-card view: keep scroll steady if card is already fully visible, else switch stop
            var tRect = track.getBoundingClientRect();
            var cRect = card.getBoundingClientRect();
            var fullyVisible = cRect.left >= tRect.left - 4 && cRect.right <= tRect.right + 4;
            if (!fullyVisible) {
              var targetStop = (cardIdx === 0) ? 0 : stops.length - 1;
              goToStop(targetStop, true);
              applyActiveCard(cardIdx);
            }
          }
        });
      });

      // Init cleanly
      var initStops = getStops();
      applyActiveCard(initStops[0].cardIdx);
      syncDotsUI(initStops);
    })();

/* === Bulletproof lazy loader for #p15AttModal === */
(function () {
  var loaded = false;
  var loading = false;
  var queue = [];
  var CDN = 'https://cdn.jsdelivr.net/gh/kontrole777-hue/hrnewformat-assets@main/tochechnyy-podbor';
  var TRIGGER_SEL = '#tgVideoBubble, .p15-file-row, #openLiveDossierBtn';

  function flush() {
    while (queue.length) {
      var fn = queue.shift();
      try { fn(); } catch (err) {}
    }
  }

  function loadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = cb;
    s.onerror = cb;
    document.body.appendChild(s);
  }

  function loadModalAssets(cb) {
    if (loaded) { if (cb) cb(); return; }
    if (cb) queue.push(cb);
    if (loading) return;
    loading = true;
    var modal = document.getElementById('p15AttModal');
    if (!modal) { loading = false; queue = []; return; }
    fetch(CDN + '/modal-templates.html')
      .then(function (r) { return r.text(); })
      .then(function (html) {
        modal.innerHTML = html;
        loadScript(CDN + '/modal-init.js', function () {
          loadScript(CDN + '/role-media.js', function () {
            loaded = true;
            loading = false;
            flush();
          });
        });
      })
      .catch(function () { loading = false; queue = []; });
  }

  // Preload silently on hover/focus over any modal trigger
  document.addEventListener('pointerenter', function (e) {
    if (e.target && e.target.closest && e.target.closest(TRIGGER_SEL)) {
      loadModalAssets();
    }
  }, true);

  // Intercept first click until modal assets finish loading, then replay click
  document.addEventListener('click', function (e) {
    var tr = e.target && e.target.closest && e.target.closest(TRIGGER_SEL);
    if (!tr || loaded) return;
    e.preventDefault();
    e.stopPropagation();
    loadModalAssets(function () {
      tr.click();
    });
  }, true);
})();
