/* === HR NEW FORMAT — МАССОВЫЙ ПОДБОР (CLEAN PRODUCTION JS) === */
(function () {
  function fmtR(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0₽';
  }

  // 1. Format Selector (default: 02 Массовый подбор)
  var FMT_DATA = {
    point: {
      wm: '02', depth: 92, speedPct: 84,
      badge: 'Индивидуальный поиск', badgeMuted: true, model: 'Фикс за позицию',
      title: 'Точечный подбор',
      verdict: 'Оптимально для 1–4 ключевых экспертов и руководителей с глубоким STAR-интервью и HR-досье.',
      scope: '1–4 позиции', speed: '48 часов', assess: 'STAR + кейсы', sla: '1–9 мес.',
      foot: 'Индивидуальный поиск специалистов в штат',
      ctaText: 'К точечному подбору →', ctaHref: '/recruitment/tochechnyy-podbor', ghost: true
    },
    mass: {
      wm: '01', depth: 74, speedPct: 96,
      badge: 'Рекомендуемый формат', badgeMuted: false, model: 'Скидка от 10 и 20 чел.',
      title: 'Массовый подбор',
      verdict: 'Оптимально для колл-центров, складов и розницы: запускаем 10+ каналов, отбираем по чек-листу и выводим персонал волнами под график смен.',
      scope: 'От 5 чел.', speed: '48 часов', assess: 'Чек-лист', sla: '1 мес.',
      foot: 'Ежедневный отчёт по воронке в Telegram и MAX',
      ctaText: 'Смотреть пакеты →', ctaHref: '#tariffs', ghost: false
    },
    exec: {
      wm: '03', depth: 98, speedPct: 60,
      badge: 'Топ-менеджмент', badgeMuted: true, model: 'Индивидуальный фикс',
      title: 'Executive Search',
      verdict: 'Конфиденциальный поиск руководителей уровня C-Level с защитой стратегии и глубинным ассессментом.',
      scope: 'C-Level', speed: '5–10 дней', assess: 'Ассессмент', sla: '4–12 мес.',
      foot: 'Сопровождение адаптации и контрольные точки',
      ctaText: 'К Executive Search →', ctaHref: '/recruitment/executive-search', ghost: true
    },
    inhouse: {
      wm: '04', depth: 62, speedPct: 42,
      badge: 'Внутренний ресурс', badgeMuted: true, model: 'ФОТ + налоги + базы',
      title: 'Штатный HR',
      verdict: 'Оправдан при круглогодичном потоке, но требует затрат на оклад, налоги, HH-доступы и удержание рекрутера.',
      scope: 'Постоянно', speed: '3–6 недель', assess: 'Зависит от HR', sla: 'Риск найма',
      foot: 'Сравним экономику под ваш годовой план найма',
      ctaText: 'Обсудить задачу →', ctaHref: '#contacts', ghost: true
    }
  };

  function setFormat(key) {
    var d = FMT_DATA[key];
    if (!d) return;
    document.querySelectorAll('#mp-root .mp-fs-item').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-fmt') === key);
    });
    var badge = document.getElementById('mpFsBadge');
    badge.classList.toggle('muted', !!d.badgeMuted);
    badge.innerHTML = '<i></i>' + d.badge;
    document.getElementById('mpFsModel').textContent = d.model;
    document.getElementById('mpFsWm').textContent = d.wm;
    document.getElementById('mpFsTitle').textContent = d.title;
    document.getElementById('mpFsVerdict').textContent = d.verdict;
    document.getElementById('mpFsScope').textContent = d.scope;
    document.getElementById('mpFsSpeed').textContent = d.speed;
    document.getElementById('mpFsAssess').textContent = d.assess;
    document.getElementById('mpFsSla').textContent = d.sla;
    document.getElementById('mpFsDepthTxt').textContent = d.depth + '%';
    document.getElementById('mpFsSpeedTxt').textContent = d.speedPct + '%';
    document.getElementById('mpFsDepthBar').style.width = d.depth + '%';
    document.getElementById('mpFsSpeedBar').style.width = d.speedPct + '%';
    document.getElementById('mpFsFoot').textContent = d.foot;
    var cta = document.getElementById('mpFsCta');
    cta.textContent = d.ctaText;
    cta.setAttribute('href', d.ctaHref);
    cta.className = 'mp-btn ' + (d.ghost ? 'mp-btn-ghost-dark' : 'mp-btn-primary');
  }
  document.querySelectorAll('#mp-root .mp-fs-item').forEach(function (btn) {
    btn.addEventListener('click', function () { setFormat(btn.getAttribute('data-fmt')); });
  });

  // 2. Capture-phase safe CTA navigation (Tilda compatibility)
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('#mpFsCta') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href && href.charAt(0) === '#') {
      var target = document.getElementById(href.slice(1));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    } else if (href) {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.location.href = a.href;
    }
  }, true);

  // 3. Blueprint interactive 5-step workflow (#sla) — exact parity with «Точечный подбор»
  (function () {
    var wfData = [
      {
        step: '01', nodeTitle: 'Бриф и волны', title: 'Бриф, объём и график волн',
        time: 'В день обращения', participate: 'Ваше участие: 30 мин',
        desc: 'Фиксируем профиль роли, график смен, требования по оформлению и дату запуска потока. Закрепляем пакетную ставку в договоре.',
        items: [
          'Расчёт ставки за сотрудника: 45&nbsp;000 / 40&nbsp;000 / 35&nbsp;000&nbsp;₽',
          'Согласование стоп-факторов и чек-листа скрининга',
          'Договор, NDA и ЭДО через Диадок или СБИС'
        ],
        result: 'Договор, фикс-ставка и график волн'
      },
      {
        step: '02', nodeTitle: '10+ каналов', title: 'Запуск 10+ каналов привлечения',
        time: 'Первые 48 ч.', participate: 'Контроль отчётности',
        desc: 'Включаем закрытую базу 38&nbsp;759+, джоб-борды, профильные Telegram-каналы и активный обзвон, чтобы быстро набрать объём анкет.',
        items: [
          'Продающая упаковка условий и графика',
          'Таргетированный сорсинг по городу или удалёнке',
          'Фильтрация дублей и нерелевантных откликов'
        ],
        result: 'Поток анкет без дублей и спама'
      },
      {
        step: '03', nodeTitle: 'Скрининг', title: 'Потоковый скрининг по чек-листу',
        time: 'Ежедневно', participate: 'Согласование слотов',
        desc: 'Проводим короткие телефонные интервью: проверяем график, готовность к нагрузке, документы, опыт и реальную мотивацию выйти.',
        items: [
          'Отсеиваем случайные отклики до вашей встречи',
          'Передаём карточки с подтверждённым временем слота',
          'Ежедневный срез воронки в чате Telegram / MAX'
        ],
        result: 'Сводка воронки в Telegram / MAX'
      },
      {
        step: '04', nodeTitle: 'Вывод на смену', title: 'Интервью, смены и обучение',
        time: 'Вывод волнами', participate: 'Приём волн на объект',
        desc: 'Координируем кандидатов на собеседование, пробный день или старт обучения и напоминаем о встрече, чтобы держать высокую доходимость.',
        items: [
          'Повторное подтверждение выхода за 48 часов и в день смены',
          'Оперативная замена тех, кто отказался в последний момент',
          'Синхронизация с вашим линейным руководителем'
        ],
        result: 'Подтверждённая явка на первую смену'
      },
      {
        step: '05', nodeTitle: 'Замена по SLA', title: 'Гарантия замены по договору',
        time: '1 мес. SLA', participate: 'Обратная связь по сменам',
        desc: 'Фиксируем выход каждого сотрудника и сопровождаем адаптацию. Если человек уходит в течение 1 месяца — бесплатно выводим замену.',
        items: [
          'Гарантия замены 1 месяц на каждого выведенного сотрудника',
          'Контроль доходимости после первой рабочей недели',
          'Масштабирование потока без перезапуска договора'
        ],
        result: 'Юридическая защита каждого места'
      }
    ];

    var insRoot = document.getElementById('wfBpInspector');
    if (!insRoot) return;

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
      if (ring) ring.setAttribute('stroke-dashoffset', (WF_RING_CIRC * (1 - curPct / 100)).toFixed(1));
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
      if (!wfAuto) {
        updateWfLive(activeIdx, wfElapsed / WF_DURATION);
        return;
      }
      function tick(ts) {
        if (!wfAuto) { wfRaf = null; return; }
        var dt = Math.min(200, Math.max(0, ts - wfLastTs));
        wfLastTs = ts;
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
              '<div class="wf-node-title ' + (isAct ? 'active' : '') + '">' + w.nodeTitle + '</div>' +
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
              '<button type="button" id="wfStartBtn" class="wf-start-btn">Запустить поток →</button>' +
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
          var task = document.getElementById('mpTask');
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
        var aTxt = document.getElementById('wfAutoTxt');
        var aDot = document.getElementById('wfLiveDot');
        if (aTxt) aTxt.textContent = wfAuto ? 'Пауза' : 'Авто';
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

  // 4. Priority roles methodology switcher (with visual funnel bars & % conversion)
  var ROLES = {
    cc: {
      title: 'Колл-центр и контакт-центры',
      desc: 'Быстрое укомплектование линий продаж, поддержки и телемаркетинга без срыва запуска проекта.',
      conv: '6,3%',
      chks: [
        ['Речь и темп', 'Оценка дикции, доброжелательности и скорости реакции'],
        ['Скрипты и возражения', 'Мини-кейс на отработку типового отказа клиента'],
        ['Тех. готовность', 'Для удалёнки — проверка ПК, гарнитуры и тишины'],
        ['График смен', 'Подтверждение 2/2, 5/2 или ночных смен до выхода']
      ],
      rep: [
        { l: 'Каналов в работе', v: '10+', p: '', w: 100, cls: 'is-src' },
        { l: 'Откликов / анкет', v: '320', p: '100%', w: 100, cls: '' },
        { l: 'Прошли скрининг', v: '54', p: '17%', w: 48, cls: '' },
        { l: 'Записаны на обучение', v: '24', p: '44%', w: 28, cls: '' },
        { l: 'Вышли в штат', v: '20', p: '83%', w: 22, cls: 'is-ok' }
      ]
    },
    wh: {
      title: 'Склад: комплектовщики и кладовщики',
      desc: 'Потоковый вывод сотрудников на распределительные центры, фулфилмент и производственные склады.',
      conv: '6,3%',
      chks: [
        ['ТСД и учёт', 'Опыт со сканером штрих-кодов, WMS и приёмкой'],
        ['График и локация', 'Время дороги до склада и готовность к сменам'],
        ['Документы', 'Проверка пакета для официального оформления'],
        ['Надёжность', 'Причины прошлых увольнений и стабильность смен']
      ],
      rep: [
        { l: 'Каналов в работе', v: '10+', p: '', w: 100, cls: 'is-src' },
        { l: 'Откликов / анкет', v: '240', p: '100%', w: 100, cls: '' },
        { l: 'Прошли скрининг', v: '42', p: '18%', w: 50, cls: '' },
        { l: 'Подтвердили смену', v: '18', p: '43%', w: 28, cls: '' },
        { l: 'Вышли на объект', v: '15', p: '83%', w: 22, cls: 'is-ok' }
      ]
    },
    ret: {
      title: 'Розница: продавцы и кассиры',
      desc: 'Набор команд к открытию магазинов, сезонным пикам и замещению текучки в торговых точках.',
      conv: '5,4%',
      chks: [
        ['Сервис и продажи', 'Опыт работы с кассой, возражениями и допродажей'],
        ['Близость к точке', 'Отсев кандидатов с неудобной логистикой'],
        ['Дисциплина', 'Подтверждение графика и готовности к стажировке'],
        ['Приоритеты сети', 'Опыт в нужном сегменте (FMCG, fashion, e-com)']
      ],
      rep: [
        { l: 'Каналов в работе', v: '10+', p: '', w: 100, cls: 'is-src' },
        { l: 'Откликов / анкет', v: '185', p: '100%', w: 100, cls: '' },
        { l: 'Прошли скрининг', v: '31', p: '17%', w: 46, cls: '' },
        { l: 'Направлены в магазин', v: '13', p: '42%', w: 26, cls: '' },
        { l: 'Вышли в смену', v: '10', p: '77%', w: 20, cls: 'is-ok' }
      ]
    }
  };
  document.querySelectorAll('#mp-root .mp-rtab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#mp-root .mp-rtab').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var r = ROLES[btn.getAttribute('data-role')];
      document.getElementById('mpMethTitle').textContent = r.title;
      document.getElementById('mpMethDesc').textContent = r.desc;
      document.getElementById('mpMethChks').innerHTML = r.chks.map(function (c) {
        return '<div class="mp-chk"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>';
      }).join('');
      document.getElementById('mpRepRows').innerHTML = r.rep.map(function (row) {
        var pctHtml = row.p ? ' <em class="mp-f-pct ' + (row.cls === 'is-ok' ? 'is-ok' : '') + '">' + row.p + '</em>' : '';
        return '<div class="mp-f-row">' +
          '<div class="mp-f-top"><span>' + row.l + '</span><strong>' + row.v + pctHtml + '</strong></div>' +
          '<div class="mp-f-track"><div class="mp-f-bar ' + row.cls + '" style="width:' + row.w + '%"></div></div>' +
        '</div>';
      }).join('');
      var convEl = document.getElementById('mpRepConv');
      if (convEl) convEl.textContent = r.conv;
    });
  });

  // 5. Volume Package Calculator (5..100 people)
  var calcState = { role: 'Колл-центр (операторы)', qty: 15 };
  function getRate(q) {
    if (q >= 20) return { price: 35000, label: 'Пакет 20+ чел.' };
    if (q >= 10) return { price: 40000, label: 'Пакет 10–19 чел.' };
    return { price: 45000, label: 'Пакет 5–9 чел.' };
  }
  // Piecewise slider <-> qty mapping (0%->5, 20%->10, 45%->20, 75%->50, 100%->100)
  function qtyToPos(q) {
    if (q <= 10) return ((q - 5) / 5) * 20;
    if (q <= 20) return 20 + ((q - 10) / 10) * 25;
    if (q <= 50) return 45 + ((q - 20) / 30) * 30;
    return Math.min(100, 75 + ((q - 50) / 50) * 25);
  }
  function posToQty(p) {
    p = Math.max(0, Math.min(100, p));
    if (p <= 20) return Math.round(5 + (p / 20) * 5);
    if (p <= 45) return Math.round(10 + ((p - 20) / 25) * 10);
    if (p <= 75) return Math.round(20 + ((p - 45) / 30) * 30);
    return Math.round(50 + ((p - 75) / 25) * 50);
  }
  function renderCalc() {
    var r = getRate(calcState.qty);
    var total = calcState.qty * r.price;
    var save = (45000 - r.price) * calcState.qty;
    var tierKey = calcState.qty >= 20 ? 't3' : (calcState.qty >= 10 ? 't2' : 't1');
    document.getElementById('mpQtyOut').textContent = calcState.qty + ' чел.';
    var rangeEl = document.getElementById('mpQtyRange');
    if (rangeEl) {
      var pos = qtyToPos(calcState.qty);
      rangeEl.value = pos;
      rangeEl.style.background = 'linear-gradient(90deg, #E83E14 0%, #E83E14 ' + pos.toFixed(1) + '%, #E2DDD3 ' + pos.toFixed(1) + '%, #E2DDD3 100%)';
    }
    document.getElementById('mpCalcTotal').textContent = fmtR(total);
    document.getElementById('mpCalcPer').textContent = fmtR(r.price) + ' за сотрудника · ' + r.label;
    document.getElementById('mpCalcSave').textContent = save > 0 ? fmtR(save) : 'базовая ставка';
    document.querySelectorAll('#mp-root .mp-preset-btn').forEach(function (b) {
      b.classList.toggle('active', parseInt(b.getAttribute('data-qty'), 10) === calcState.qty);
    });
    document.querySelectorAll('#mp-root .mp-tchip').forEach(function (c) {
      c.classList.toggle('active', c.getAttribute('data-tier') === tierKey);
    });
  }
  document.querySelectorAll('#mp-root .mp-preset-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      calcState.qty = parseInt(btn.getAttribute('data-qty'), 10) || 15;
      renderCalc();
    });
  });
  document.querySelectorAll('#mp-root .mp-tchip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      calcState.qty = parseInt(btn.getAttribute('data-qty'), 10) || 15;
      renderCalc();
    });
  });
  document.querySelectorAll('#mp-root .mp-cr-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#mp-root .mp-cr-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      calcState.role = btn.getAttribute('data-crole');
    });
  });
  document.getElementById('mpQtyMinus').addEventListener('click', function () { calcState.qty = Math.max(5, calcState.qty - 1); renderCalc(); });
  document.getElementById('mpQtyPlus').addEventListener('click', function () { calcState.qty = Math.min(100, calcState.qty + 1); renderCalc(); });
  document.getElementById('mpQtyRange').addEventListener('input', function () { calcState.qty = posToQty(parseFloat(this.value)); renderCalc(); });
  document.getElementById('mpApplyCalc').addEventListener('click', function () {
    var r = getRate(calcState.qty);
    var fTask = document.getElementById('mpTask');
    if (fTask) {
      fTask.value = 'Массовый подбор: ' + calcState.role + ', ' + calcState.qty + ' чел., ориентир ' + fmtR(r.price) + '/чел. (итого ' + fmtR(calcState.qty * r.price) + '), гарантия 1 мес.';
    }
    var ct = document.getElementById('contacts');
    if (ct) ct.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  renderCalc();

  // Case CTA prefill buttons
  document.querySelectorAll('#mp-root .mp-case-cta').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var fTask = document.getElementById('mpTask');
      if (fTask) fTask.value = btn.getAttribute('data-prefill') || '';
      var ct = document.getElementById('contacts');
      if (ct) ct.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // 6. FAQ Accordion
  document.querySelectorAll('#mp-root .mp-faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('#mp-root .mp-faq-item').forEach(function (el) {
        el.classList.remove('open');
        var ic = el.querySelector('.mp-faq-ico');
        if (ic) ic.textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        var ic2 = item.querySelector('.mp-faq-ico');
        if (ic2) ic2.textContent = '−';
      }
    });
  });

  // 7. Contact form + smart +7 phone mask + window.nfSendLead object format
  var activeCh = 'Звонок';
  document.querySelectorAll('#mp-root .mp-ch-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#mp-root .mp-ch-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeCh = btn.getAttribute('data-ch') || 'Звонок';
    });
  });

  function formatRuPhone(raw) {
    var d = raw.replace(/\D/g, '');
    if (!d) return '';
    if (d[0] === '8' || d[0] === '7') d = d.slice(1);
    d = d.slice(0, 10);
    var res = '+7';
    if (d.length > 0) res += ' (' + d.slice(0, 3);
    if (d.length >= 3) res += ')';
    if (d.length > 3) res += ' ' + d.slice(3, 6);
    if (d.length > 6) res += '-' + d.slice(6, 8);
    if (d.length > 8) res += '-' + d.slice(8, 10);
    return res;
  }
  function isCallMode() { return activeCh.trim().toLowerCase() === 'звонок'; }

  var phoneEl = document.getElementById('mpContact');
  if (phoneEl) {
    phoneEl.addEventListener('focus', function () {
      if (!phoneEl.value && isCallMode()) phoneEl.value = '+7 ';
    });
    phoneEl.addEventListener('input', function (e) {
      var v = phoneEl.value;
      if (!v) return;
      if (/[@a-zA-Zа-яА-Я]/.test(v) && !isCallMode()) return;
      if (!isCallMode() && !/^[\d+]/.test(v.trim())) return;
      if (e.inputType === 'deleteContentBackward' && (v === '+7' || v === '+7 (')) {
        phoneEl.value = '';
        return;
      }
      phoneEl.value = formatRuPhone(v);
    });
    phoneEl.addEventListener('blur', function () {
      var d = phoneEl.value.replace(/\D/g, '');
      if (d.length <= 1 && !/[@a-zA-Zа-яА-Я]/.test(phoneEl.value)) phoneEl.value = '';
    });
  }

  var form = document.getElementById('mpBriefForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var consent = document.getElementById('mpConsent');
      var err = document.getElementById('mpConsentErr');
      if (consent && !consent.checked) {
        if (err) err.classList.add('show');
        return;
      }
      if (err) err.classList.remove('show');
      var name = (document.getElementById('mpName').value || '').trim();
      var contact = (document.getElementById('mpContact').value || '').trim();
      var task = (document.getElementById('mpTask').value || '').trim();
      if (!contact) return;
      if (typeof window.nfSendLead === 'function') {
        try {
          window.nfSendLead({
            name: name,
            contact: contact,
            channel: activeCh,
            vacancy: task,
            source: 'Массовый подбор'
          });
        } catch (_) {}
      }
      form.style.display = 'none';
      document.getElementById('mpFormOk').style.display = 'block';
    });
  }
  var okReset = document.getElementById('mpFormOkReset');
  if (okReset) {
    okReset.addEventListener('click', function () {
      document.getElementById('mpFormOk').style.display = 'none';
      form.style.display = 'block';
      form.reset();
    });
  }

  // 8. Smooth anchors inside page
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('#mp-root a[href^="#"]') : null;
    if (!a || a.id === 'mpFsCta') return;
    var href = a.getAttribute('href') || '';
    if (href.length < 2) return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // 9. Exact homepage alternating scroll-wave animation
  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) && 'IntersectionObserver' in window) {
    var sel = [
      '#mp-root section:not(.mp-hero) .mp-eyebrow',
      '#mp-root section:not(.mp-hero) .mp-h2',
      '#mp-root section:not(.mp-hero) .mp-lead',
      '#mp-root .mp-fs-item',
      '#mp-root .mp-fs-card',
      '#mp-root .mp-ledger-row',
      '#mp-root .mp-priority-card',
      '#mp-root .mp-wf-shell',
      '#mp-root .mp-meth-card',
      '#mp-root .mp-calc-shell',
      '#mp-root .mp-case-card',
      '#mp-root .mp-gcard',
      '#mp-root .mp-curator-card',
      '#mp-root .mp-faq-item',
      '#mp-root .mp-ct-arow',
      '#mp-root .mp-ct-ch',
      '#mp-root .mp-form-card'
    ].join(',');
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    var queue = [], draining = false;
    function drain() {
      if (!queue.length) { draining = false; return; }
      draining = true;
      var el = queue.shift();
      el.classList.add('nf-w-in');
      setTimeout(function () {
        el.classList.remove('nf-w-init', 'nf-w-in');
        el.style.removeProperty('--nf-dx');
        el.style.willChange = '';
      }, 760);
      setTimeout(drain, 95);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        queue.push(en.target);
      });
      if (!draining && queue.length) drain();
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    var vh = window.innerHeight || 900;
    els.forEach(function (el, i) {
      var isH = el.classList.contains('mp-h2') || el.classList.contains('mp-eyebrow') || el.classList.contains('mp-lead');
      el.style.setProperty('--nf-dx', isH ? '0px' : ((i % 2 === 0 ? -26 : 26) + 'px'));
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.90 && r.bottom > 0) return;
      el.classList.add('nf-w-init');
      io.observe(el);
    });
  }
})();

/* === v26 EXACT HOMEPAGE & TOCHECHNYY PODBOR ROW-WAVE REVEAL (.nf-fx) === */
(function () {
  function initNfFx() {
    var root = document.getElementById('mp-root');
    if (!root) return;
    if (!('IntersectionObserver' in window)) return;

    var fxTargets = [];
    function addFx(el, forceDir) {
      if (!el || fxTargets.indexOf(el) !== -1) return;
      var p = el.parentElement;
      while (p && p !== root && p.tagName !== 'BODY') {
        if (fxTargets.indexOf(p) !== -1) return;
        p = p.parentElement;
      }
      // Strip legacy nf-w-init / nf-w-in so CSS never freezes the element
      el.classList.remove('nf-w-init', 'nf-w-in');
      var dir = forceDir || (
        (el.tagName === 'H2' || el.classList.contains('mp-eyebrow') || el.classList.contains('mp-lead'))
          ? 'nf-fx-up'
          : (fxTargets.length % 2 === 0 ? 'nf-fx-left' : 'nf-fx-right')
      );
      el.classList.add('nf-fx', dir);
      el.style.transitionDelay = '0s';
      fxTargets.push(el);
    }
    function addAll(sel, forceDir) {
      root.querySelectorAll(sel).forEach(function (el) { addFx(el, forceDir); });
    }

    // Section headers (all sections except hero)
    addAll('section:not(.mp-hero) .mp-eyebrow', 'nf-fx-up');
    addAll('section:not(.mp-hero) h2', 'nf-fx-up');
    addAll('section:not(.mp-hero) .mp-lead', 'nf-fx-up');

    // #format-selector (left cards slide from left, right card from right)
    addAll('#format-selector .mp-fs-list > .mp-fs-item', 'nf-fx-left');
    addFx(root.querySelector('#format-selector .mp-fs-card'), 'nf-fx-right');

    // #tariffs & priority strip
    addAll('#tariffs .mp-pack-card, #tariffs .mp-tier-card');
    addAll('#tariffs .mp-prio-card', 'nf-fx-up');

    // #sla / #methodology / #estimate
    addAll('#sla .mp-step-card, #sla .mp-sla-card, #sla .mp-wf-shell, #sla .mp-sla-tabs, #sla .mp-sla-panel', 'nf-fx-up');
    addAll('#methodology .mp-meth-card, #methodology .mp-check-item, #methodology .mp-m-card, #methodology .mp-meth-grid > *');
    addFx(root.querySelector('#estimate .mp-calc-grid > div:first-child'), 'nf-fx-left');
    addFx(root.querySelector('#estimate .mp-calc-out'), 'nf-fx-right');

    // #cases (alternate left/right across cards)
    addAll('#cases .mp-case-card');

    // #guarantees
    addAll('#guarantees .mp-g-card, #guarantees .mp-guar-card, #guarantees .mp-guar-grid > *, #guarantees article');

    // #faq (2-col: questions slide left, curator card slides right)
    addAll('#faq .mp-faq-item', 'nf-fx-left');
    addFx(root.querySelector('#faq .mp-faq-side'), 'nf-fx-right');

    // #contacts
    addFx(root.querySelector('#contacts .mp-ct-grid > div:first-child, #contacts .mp-cta-left'), 'nf-fx-left');
    addFx(root.querySelector('#contacts form, #contacts .mp-form-card, #contacts .mp-ct-form'), 'nf-fx-right');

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

    // Safety fallback for already-in-view elements after scroll/resize
    function revealInView() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      fxTargets.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) {
          fxIo.unobserve(el);
          el.classList.add('is-visible');
        }
      });
    }
    window.addEventListener('scroll', revealInView, { passive: true });
    setTimeout(revealInView, 160);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNfFx);
  } else {
    initNfFx();
  }
})();
