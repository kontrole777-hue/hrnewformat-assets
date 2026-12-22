/* HR NEW FORMAT — Единый умный поиск по всему сайту (работает одинаково на главной и всех внутренних страницах) */
(function () {
  if (window.__nfSitewideSearchV1) return;
  window.__nfSitewideSearchV1 = true;

  var ITEMS = [
    // Услуги рекрутмента
    { title: 'Точечный подбор персонала', sub: 'Офисные, профильные и руководящие роли · от 45 000 ₽', badge: 'УСЛУГА', url: '/recruitment/tochechnyy-podbor', prio: 10, kw: 'точечный подбор рекрутинг найм в штат специалист финалисты 48 часов star интервью' },
    { title: 'Массовый подбор персонала', sub: 'Оперативное закрытие от 10 сотрудников под ключ', badge: 'УСЛУГА', url: '/recruitment/massovyy-podbor', prio: 9, kw: 'массовый подбор линейный персонал операторы продавцы курьеры склад рабочие поток вакансий' },
    { title: 'Executive Search / C-Level', sub: 'Топ-менеджмент и директора · от 160 000 ₽ · гарантия до 12 мес.', badge: 'УСЛУГА', url: '/recruitment/executive-search', prio: 10, kw: 'executive search c-level топ менеджмент генеральный директор ceo coo cfo cto cmo коммерческий исполнительный руководитель' },
    { title: 'Подбор персонала в регионах РФ', sub: '17 ключевых городов и вся РФ удалённо', badge: 'УСЛУГА', url: '/recruitment/podbor-personala-v-regionah', prio: 9, kw: 'региональный подбор регионы филиал удалённый удаленный найм вся рф россия санкт-петербург спб екатеринбург казань новосибирск краснодар ростов-на-дону нижний новгород самара уфа пермь воронеж' },
    { title: 'Все услуги рекрутмента', sub: 'Полный каталог услуг подбора в штат', badge: 'РАЗДЕЛ', url: '/recruitment', prio: 7, kw: 'рекрутмент услуги найма подбор персонала каталог' },
    { title: 'Все услуги агентства', sub: 'Рекрутмент, аутсорсинг и HR-консалтинг', badge: 'РАЗДЕЛ', url: '/services', prio: 7, kw: 'все услуги каталог направления работы' },

    // Аутсорсинг
    { title: 'HR-аутсорсинг (внешний отдел подбора)', sub: 'Системный найм под регулярный поток вакансий', badge: 'УСЛУГА', url: '/outsourcing', prio: 8, kw: 'аутсорсинг внешний hr отдел рекрутер на поток подписка абонентский' },
    { title: 'Аутстаффинг (HR в аренду)', sub: 'Выведенный персонал и выделенный рекрутер', badge: 'УСЛУГА', url: '/outsourcing/autstaffing', prio: 8, kw: 'аутстаффинг hr в аренду выделенный рекрутер ресечер' },

    // Консалтинг
    { title: 'HR-консалтинг', sub: 'Аудит, KPI, аналитика зарплат и настройка найма', badge: 'КОНСАЛТИНГ', url: '/consulting', prio: 9, kw: 'консалтинг hr стратегия аудит система найма' },
    { title: 'Мониторинг заработных плат', sub: 'Актуальные вилки по рынку РФ и конкурентам', badge: 'КОНСАЛТИНГ', url: '/consulting/monitoring-zarabotnykh-plat', prio: 8, kw: 'мониторинг зарплат зарплата вилка оклад обзор рынка компенсации' },
    { title: 'Формирование KPI', sub: 'Система мотивации и ключевые показатели отдела', badge: 'КОНСАЛТИНГ', url: '/consulting/formirovaniye-kpi', prio: 8, kw: 'kpi кпи мотивация грейды бонусы показатели эффективности' },
    { title: 'Анализ рынка труда', sub: 'Оценка доступности кандидатов и конкуренции', badge: 'КОНСАЛТИНГ', url: '/consulting/analiz-rynka-truda', prio: 8, kw: 'анализ рынка труда исследования дефицит кандидаты' },
    { title: 'Создание продающей вакансии', sub: 'Рост конверсии откликов без лишних трат на рекламу', badge: 'КОНСАЛТИНГ', url: '/consulting/sozdaniye-prodayushchey-vakansii', prio: 7, kw: 'продающая вакансия текст описание вакансии отклики hh' },
    { title: 'Оценка навыков и компетенций', sub: 'STAR-интервью, ассессмент и проверка софт/хард скиллов', badge: 'КОНСАЛТИНГ', url: '/consulting/otsenka-navykov-kompetentsii', prio: 8, kw: 'оценка компетенций навыков ассессмент интервью тестирование проверка кандидатов' },
    { title: 'HR-аудит компании', sub: 'Диагностика воронки найма и причин текучести', badge: 'КОНСАЛТИНГ', url: '/consulting/hr-audit-kompanii', prio: 8, kw: 'hr аудит аудит воронки текучесть кадров диагностика' },
    { title: 'Разработка должностных инструкций', sub: 'Чёткие зоны ответственности, задачи и отчётность', badge: 'КОНСАЛТИНГ', url: '/consulting/razrabotka-dolzhnostnykh-instruktsii', prio: 7, kw: 'должностные инструкции профиль должности регламент' },

    // Отрасли и ключевые профессии
    { title: 'Все отрасли подбора', sub: '14 профильных практик агентства NEW FORMAT', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam', prio: 8, kw: 'все отрасли практики направления' },
    { title: 'Бухгалтерия, финансы и банки', sub: 'Главбух, финдиректор (CFO), казначей, аудитор', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-spetsialistov-v-oblasti-bukhgalterii-finansov', prio: 9, kw: 'бухгалтер главбух главный бухгалтер финансы финансовый директор cfo экономист казначей аудитор налоги осн усн банки 1с бухгалтерия' },
    { title: 'IT, разработка и 1С', sub: 'Программисты, DevOps, QA, архитекторы, 1С', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-spetsialistov-it-i-razrabotka', prio: 9, kw: 'it айти разработчик программист 1с senior devops qa тестировщик системный администратор сисадмин go rust python java react аналитик архитектор информационная безопасность фстэк ai ml' },
    { title: 'Продажи, РОП, B2B и закупки', sub: 'Менеджеры B2B, руководители отделов продаж, закупщики', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-spetsialistov-v-sfere-prodazhi-zakupki-torgovlya', prio: 9, kw: 'продажи роп руководитель отдела продаж менеджер по продажам b2b b2c kam аккаунт закупки закупщик тендеры торговля коммерческий директор' },
    { title: 'Маркетинг, реклама и PR', sub: 'Директор по маркетингу, performance, SMM, бренд', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-spetsialistov-v-sfere-marketinga-reklamy-pr', prio: 9, kw: 'маркетинг маркетолог реклама pr пиар smm таргетолог performance media buyer контекстолог seo бренд менеджер cmo контент дизайнер' },
    { title: 'Транспорт, логистика и ВЭД', sub: 'Логисты, менеджеры ВЭД, руководители складов', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-spetsialistov-v-sfere-transporta-i-logistiki', prio: 8, kw: 'логистика логист транспорт вэд таможня склад начальник склада экспедитор снабжение цепочки поставок' },
    { title: 'Строительство и проектирование', sub: 'ГИП с НОСТРОЙ/СРО, инженеры ПТО, прорабы, сметчики', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-spetsialistov-stroitelstva-i-proyektirovaniya', prio: 8, kw: 'строительство проектирование гип нострой сро пто сметчик прораб архитектор инженер стройка' },
    { title: 'Топ-менеджмент (CEO, CFO, COO)', sub: 'Управленческие позиции · от 110 000 ₽ · гарантия до 12 мес.', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-top-menedzherov', prio: 9, kw: 'топ менеджер руководитель ceo cfo coo операционный директор генеральный директор исполнительный директор директор филиала' },
    { title: 'HR-менеджмент (HRD, HRBP)', sub: 'Директора по персоналу, рекрутеры, кадровики', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-hr-spetsialisty-upravleniye-personalom', prio: 8, kw: 'hr hrd hrbp директор по персоналу рекрутер кадровик кадровое делопроизводство кдп' },
    { title: 'Админ-персонал и юристы', sub: 'Секретари, бизнес-ассистенты, офис-менеджеры, юристы', badge: 'ОТРАСЛЬ', url: '/podbor-po-otraslyam/podbor-sekretarya-i-administrativnogo-personala', prio: 7, kw: 'секретарь ассистент помощник руководителя офис менеджер юрист право корпоративный юрист договорник' },

    // Коммерческие страницы и база знаний
    { title: 'Прайс-лист и тарифы от 45 000 ₽', sub: 'Фиксированная смета без % от оклада · скидка −10%', badge: 'ПРАЙС', url: '/prices', prio: 10, kw: 'прайс цена стоимость сколько стоит тарифы смета 45000 65000 110000 160000 скидка без процентов' },
    { title: 'Кейсы подбора', sub: 'Реальные закрытия с KPI, сроками и откликами', badge: 'КЕЙСЫ', url: '/cases', prio: 8, kw: 'кейсы примеры закрытые вакансии результаты опыт' },
    { title: 'Гарантия по SLA до 12 месяцев', sub: 'Бесплатная замена кандидата по договору и NDA', badge: 'SLA', url: '/guarantees', prio: 9, kw: 'гарантия замена бесплатная замена sla договор эдо диадок сбис nda поэтапная оплата' },
    { title: 'Блог и статьи о найме', sub: 'Практические материалы для руководителей и HR', badge: 'СТАТЬИ', url: '/articles', prio: 7, kw: 'статьи блог база знаний материалы гайды советы' },
    { title: 'Тестовые задания при приёме на работу', sub: 'Гайды и шаблоны для оценки кандидатов', badge: 'ГАЙД', url: '/testovoye-zadaniye-pri-priyeme-na-rabotu', prio: 7, kw: 'тестовое задание при приёме на работу шаблоны проверка' },
    { title: 'О компании NEW FORMAT', sub: 'Практика команды с 2016 г. · агентство с 2024 г.', badge: 'ИНФО', url: '/about', prio: 7, kw: 'о компании о нас агентство команда опыт 2016 2024 огрнип реквизиты' },
    { title: 'Отзывы клиентов', sub: 'Подтверждённые оценки руководителей компаний', badge: 'ИНФО', url: '/about/feedback', prio: 7, kw: 'отзывы рейтинг клиенты рекомендации' },
    { title: 'Контакты и реквизиты', sub: '8 (933) 188-08-88 · hr@new-formate.ru · ежедневно 8:00–20:00 МСК', badge: 'КОНТАКТЫ', url: '/contacts', prio: 8, kw: 'контакты телефон почта адрес telegram max связаться реквизиты' },
    { title: 'Соискателям', sub: 'Раздел для кандидатов и резюме', badge: 'РАЗДЕЛ', url: '/soiskatelyam', prio: 6, kw: 'соискателям кандидат резюме работа вакансии для себя' },
    { title: 'Политика конфиденциальности', sub: 'Обработка персональных данных и защита NDA', badge: 'ИНФО', url: '/privacy', prio: 4, kw: 'политика конфиденциальности персональные данные' },
    { title: 'Главная — подбор персонала в Москве и РФ', sub: 'Калькулятор SLA, тарифы, 14 отраслей, HR-досье 87/100', badge: 'ГЛАВНАЯ', url: '/', prio: 6, kw: 'главная москва калькулятор расчёт стоимости рассчитать' }
  ];

  var BADGE_COLORS = {
    'УСЛУГА': 'rgba(232,62,20,0.18);color:#FF9E85;border:1px solid rgba(232,62,20,0.35)',
    'КОНСАЛТИНГ': 'rgba(16,185,129,0.16);color:#6EE7B7;border:1px solid rgba(16,185,129,0.35)',
    'ОТРАСЛЬ': 'rgba(56,189,248,0.14);color:#7DD3FC;border:1px solid rgba(56,189,248,0.30)',
    'ПРАЙС': 'rgba(245,158,11,0.16);color:#FCD34D;border:1px solid rgba(245,158,11,0.35)',
    'SLA': 'rgba(16,185,129,0.16);color:#6EE7B7;border:1px solid rgba(16,185,129,0.35)'
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function highlight(text, tokens) {
    var out = esc(text);
    tokens.forEach(function (t) {
      if (t.length < 2) return;
      var safe = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp('(' + safe + ')', 'gi'), '<mark style="background:rgba(232,62,20,0.28);color:#fff;border-radius:3px;padding:0 2px;">$1</mark>');
    });
    return out;
  }

  function scoreItem(item, tokens) {
    var title = item.title.toLowerCase();
    var sub = item.sub.toLowerCase();
    var kw = item.kw.toLowerCase();
    var badge = item.badge.toLowerCase();
    var score = 0;

    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      var hit = false;
      if (title.indexOf(t) !== -1) {
        score += (title.indexOf(t) === 0 ? 50 : 35);
        hit = true;
      }
      if (kw.indexOf(t) !== -1) {
        score += 20;
        hit = true;
      }
      if (sub.indexOf(t) !== -1) {
        score += 12;
        hit = true;
      }
      if (badge.indexOf(t) !== -1) {
        score += 10;
        hit = true;
      }
      if (!hit) return 0; // каждое слово запроса должно встретиться
    }
    return score + (item.prio || 0);
  }

  var activeIdx = -1;

  function render(query) {
    var box = document.getElementById('nfSearchResults');
    if (!box) return;
    var q = (query || '').trim().toLowerCase().replace(/ё/g, 'е');
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    var results;
    if (!tokens.length) {
      results = ITEMS.slice().sort(function (a, b) { return b.prio - a.prio; }).slice(0, 10);
    } else {
      results = ITEMS.map(function (it) {
        var norm = {
          title: it.title.replace(/ё/gi, 'е'),
          sub: it.sub.replace(/ё/gi, 'е'),
          kw: it.kw.replace(/ё/gi, 'е'),
          badge: it.badge.replace(/ё/gi, 'е'),
          prio: it.prio
        };
        return { item: it, s: scoreItem(norm, tokens) };
      }).filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 12)
        .map(function (x) { return x.item; });
    }

    activeIdx = -1;

    if (!results.length) {
      box.innerHTML =
        '<div style="padding:26px 18px;text-align:center;color:#94a3b8;font-size:13.5px;line-height:1.5;">' +
          'По запросу «<span style="color:#F5F1E8;">' + esc(query) + '</span>» точного совпадения нет.<br>' +
          '<span style="font-size:12px;">Попробуйте: «бухгалтер», «РОП», «1С», «массовый», «прайс», «гарантия», «KPI», «СПб».</span>' +
        '</div>';
      return;
    }

    var heading = tokens.length
      ? '<div style="padding:6px 14px 4px;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#64748b;">Найдено по всему сайту · ' + results.length + '</div>'
      : '<div style="padding:6px 14px 4px;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#64748b;">Популярные разделы и услуги</div>';

    box.innerHTML = heading + results.map(function (it) {
      var bStyle = BADGE_COLORS[it.badge] || 'rgba(255,255,255,0.08);color:#CBD5E1;border:1px solid rgba(255,255,255,0.14)';
      return (
        '<a href="' + esc(it.url) + '" class="nf-sw-item" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 14px;border-radius:10px;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.05);transition:background .12s ease;">' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="color:#F5F1E8;font-size:14px;font-weight:600;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + highlight(it.title, tokens) + '</div>' +
            '<div style="color:#94a3b8;font-size:12px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + highlight(it.sub, tokens) + '</div>' +
          '</div>' +
          '<span style="flex-shrink:0;font-size:10px;font-weight:800;letter-spacing:.08em;padding:4px 8px;border-radius:6px;background:' + bStyle + ';">' + esc(it.badge) + '</span>' +
        '</a>'
      );
    }).join('');
  }

  function highlightActive(rows) {
    rows.forEach(function (el, i) {
      el.style.background = (i === activeIdx) ? 'rgba(255,255,255,0.08)' : '';
    });
    if (rows[activeIdx] && rows[activeIdx].scrollIntoView) {
      rows[activeIdx].scrollIntoView({ block: 'nearest' });
    }
  }

  window.nfSitewideSearchRender = render;

  // Глобальный перехват в capture-фазе на window — срабатывает РАНЬШЕ старого поиска из шапки
  window.addEventListener('input', function (e) {
    var t = e.target;
    if (t && t.id === 'nfSearchInput') {
      e.stopImmediatePropagation();
      e.stopPropagation();
      render(t.value);
      setTimeout(function () { render(t.value); }, 0);
    }
  }, true);

  window.addEventListener('keydown', function (e) {
    var t = e.target;
    if (!t || t.id !== 'nfSearchInput') return;
    var box = document.getElementById('nfSearchResults');
    if (!box) return;
    var rows = Array.from(box.querySelectorAll('a.nf-sw-item'));
    if (!rows.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopImmediatePropagation();
      activeIdx = (activeIdx + 1) % rows.length;
      highlightActive(rows);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopImmediatePropagation();
      activeIdx = (activeIdx - 1 + rows.length) % rows.length;
      highlightActive(rows);
    } else if (e.key === 'Enter' && activeIdx >= 0 && rows[activeIdx]) {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.location.href = rows[activeIdx].getAttribute('href');
    }
  }, true);

  window.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('#nfSearchOpenBtn, #nfSearchMobBtn') : null;
    if (btn) {
      setTimeout(function () {
        var inp = document.getElementById('nfSearchInput');
        render(inp ? inp.value : '');
      }, 80);
    }
    var clr = e.target && e.target.closest ? e.target.closest('#nfSearchClearBtn') : null;
    if (clr) {
      setTimeout(function () {
        var inp = document.getElementById('nfSearchInput');
        if (inp) { inp.value = ''; inp.focus(); }
        render('');
      }, 40);
    }
  }, true);

  function bind() {
    var input = document.getElementById('nfSearchInput');
    var box = document.getElementById('nfSearchResults');
    if (!input || !box || input.dataset.nfSwBound) return;
    input.dataset.nfSwBound = '1';

    box.addEventListener('mouseover', function (e) {
      var row = e.target.closest('a.nf-sw-item');
      if (!row) return;
      var rows = Array.from(box.querySelectorAll('a.nf-sw-item'));
      activeIdx = rows.indexOf(row);
      highlightActive(rows);
    });

    render(input.value);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
  setTimeout(bind, 400);
  setTimeout(bind, 1200);
})();
