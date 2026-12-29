/* === HR NEW FORMAT · РЕГИОНАЛЬНЫЙ ПОДБОР (/recruitment/podbor-personala-v-regionah) · v1 === */
(function () {
  'use strict';

  var CITIES = [
    { id: 'msk', name: 'Москва', slug: 'moskva', fo: 'ЦФО', tz: 'МСК+0', x: 165, y: 205, format: 'Офис / гибрид / удалённо', desc: 'Крупнейший рынок труда РФ: сильная конкуренция за сильных специалистов и руководителей, высокий темп найма.', sectors: ['IT и разработка', 'Финансы', 'B2B-продажи', 'C-Level'] },
    { id: 'spb', name: 'Санкт-Петербург', slug: 'sankt-peterburg', fo: 'СЗФО', tz: 'МСК+0', x: 132, y: 158, format: 'Офис / гибрид / удалённо', desc: 'Второй деловой центр страны с сильным пулом инженеров, IT-команд, логистики и коммерческих руководителей.', sectors: ['IT', 'Логистика и ВЭД', 'Производство', 'Продажи'] },
    { id: 'vor', name: 'Воронеж', slug: 'voronezh', fo: 'ЦФО', tz: 'МСК+0', x: 172, y: 245, format: 'Офис / удалённо / поток', desc: 'Опорный город Черноземья: комфортные зарплатные ожидания для удалённых команд и развитый агропром.', sectors: ['Агропром', 'Колл-центр', 'Розница', 'IT'] },
    { id: 'nnv', name: 'Н. Новгород', slug: 'nizhniy-novgorod', fo: 'ПФО', tz: 'МСК+0', x: 215, y: 208, format: 'Офис / удалённо / завод', desc: 'Сильный инженерный и IT-хаб Поволжья, удобный по времени для синхронной работы с московским офисом.', sectors: ['IT и инженеры', 'Автопром', 'Продажи', 'Финансы'] },
    { id: 'kzn', name: 'Казань', slug: 'kazan', fo: 'ПФО', tz: 'МСК+0', x: 248, y: 216, format: 'Офис / удалённо / филиал', desc: 'Растущий деловой центр с развитой IT-инфраструктурой, нефтехимией и высокой деловой активностью.', sectors: ['IT / Digital', 'Нефтехимия', 'Ритейл', 'Стройка'] },
    { id: 'sam', name: 'Самара', slug: 'samara', fo: 'ПФО', tz: 'МСК+1', x: 256, y: 248, format: 'Офис / удалённо / склад', desc: 'Логистический и промышленный узел Средней Волги с сильными производственными и торговыми кадрами.', sectors: ['Производство', 'Логистика', 'FMCG', 'Продажи'] },
    { id: 'vol', name: 'Волгоград', slug: 'volgograd', fo: 'ЮФО', tz: 'МСК+0', x: 224, y: 278, format: 'Офис / удалённо / поток', desc: 'Крупный рынок линейного, административного и сервисного персонала в одном часовом поясе с Москвой.', sectors: ['Колл-центр', 'Розница', 'Промышленность', 'Склад'] },
    { id: 'ros', name: 'Ростов-на-Дону', slug: 'rostov-na-donu', fo: 'ЮФО', tz: 'МСК+0', x: 185, y: 294, format: 'Офис / филиал / логистика', desc: 'Главный коммерческий и распределительный хаб юга России с активным рынком продаж и дистрибуции.', sectors: ['Дистрибуция', 'Логистика', 'АПК', 'B2B-продажи'] },
    { id: 'krd', name: 'Краснодар', slug: 'krasnodar', fo: 'ЮФО', tz: 'МСК+0', x: 162, y: 316, format: 'Офис / филиал / розница', desc: 'Динамично растущий город с постоянным притоком специалистов и сильными сферами девелопмента и ритейла.', sectors: ['Строительство', 'Ритейл', 'HoReCa', 'Маркетинг'] },
    { id: 'ufa', name: 'Уфа', slug: 'ufa', fo: 'ПФО', tz: 'МСК+2', x: 295, y: 234, format: 'Офис / удалённо / ТЭК', desc: 'Центр нефтепереработки, энергетики и машиностроения с конкурентными ставками ФОТ.', sectors: ['ТЭК и химия', 'Инженеры', 'Финансы', 'Продажи'] },
    { id: 'prm', name: 'Пермь', slug: 'perm', fo: 'ПФО', tz: 'МСК+2', x: 318, y: 196, format: 'Офис / удалённо / завод', desc: 'Сильная промышленная и IT-школа Западного Урала, подходит для распределённых команд.', sectors: ['Промышленность', 'IT', 'Логистика', 'Офис'] },
    { id: 'ekt', name: 'Екатеринбург', slug: 'ekaterinburg', fo: 'УФО', tz: 'МСК+2', x: 356, y: 214, format: 'Офис / филиал / удалённо', desc: 'Столица Урала: мощный деловой центр для открытия макрорегиональных филиалов и найма руководителей.', sectors: ['Металлургия', 'B2B-продажи', 'IT', 'Логистика'] },
    { id: 'chl', name: 'Челябинск', slug: 'chelyabinsk', fo: 'УФО', tz: 'МСК+2', x: 352, y: 248, format: 'Офис / производство / склад', desc: 'Крупная индустриальная база Южного Урала с сильным спросом на ИТР, снабжение и коммерсантов.', sectors: ['Машиностроение', 'Закупки', 'Склад', 'Продажи'] },
    { id: 'omk', name: 'Омск', slug: 'omsk', fo: 'СФО', tz: 'МСК+3', x: 432, y: 244, format: 'Удалённо / офис / поток', desc: 'Хорошее соотношение квалификации и зарплатных ожиданий для бэк-офиса и техподдержки.', sectors: ['Нефтехимия', 'Бэк-офис', 'Колл-центр', 'Розница'] },
    { id: 'nsk', name: 'Новосибирск', slug: 'novosibirsk', fo: 'СФО', tz: 'МСК+4', x: 486, y: 254, format: 'Офис / филиал / IT-хаб', desc: 'Деловой и научный центр Сибири: сильный пул разработчиков, аналитиков, логистов и управленцев.', sectors: ['IT и R&D', 'Логистика', 'Дистрибуция', 'C-Level'] },
    { id: 'krs', name: 'Красноярск', slug: 'krasnoyarsk', fo: 'СФО', tz: 'МСК+4', x: 562, y: 238, format: 'Офис / филиал / промышленность', desc: 'Ключевой опорный пункт Восточной Сибири для добывающих, строительных и логистических компаний.', sectors: ['Добыча и ТЭК', 'Стройка', 'Продажи', 'Финансы'] },
    { id: 'vld', name: 'Владивосток', slug: 'vladivostok', fo: 'ДФО', tz: 'МСК+7', x: 758, y: 312, format: 'Офис / ВЭД / филиал', desc: 'Ворота в АТР: экспертиза в ВЭД, морской и контейнерной логистике, открытии дальневосточных офисов.', sectors: ['ВЭД и импорт', 'Логистика', 'B2B-продажи', 'Управление'] }
  ];

  var FORMATS = {
    region: {
      wm: '01',
      strip: 'РЕКОМЕНДУЕМЫЙ ФОРМАТ · ВСЯ РФ',
      title: 'Региональный подбор под ключ',
      desc: 'Закрываем локальные и распределённые вакансии по всей России через единое окно, общую аналитику и персонального ведущего.',
      kpis: [
        { k: 'Охват', v: 'Вся Россия', cls: '' },
        { k: 'Первые профили', v: '48 часов', cls: 'is-green' },
        { k: 'Бюджет', v: 'от 45 000 ₽', cls: '' },
        { k: 'Защита', v: 'до 12 мес.', cls: 'is-orange' }
      ],
      depth: 88, speed: 84,
      note: 'Единая ставка без региональных наценок и командировок',
      ctaText: 'Смотреть тарифы →', ctaHref: '#tariffs', ghost: false
    },
    point: {
      wm: '02',
      strip: 'ГЛУБОКИЙ ОТБОР · 1–4 ПОЗИЦИИ',
      title: 'Точечный подбор в штат под KPI',
      desc: 'Глубокая оценка ключевых специалистов и руководителей с HR-досье, STAR-интервью и видеозаписью каждого финалиста.',
      kpis: [
        { k: 'Формат', v: '1–4 позиции', cls: '' },
        { k: 'Финалисты', v: '48 часов', cls: 'is-green' },
        { k: 'Ставка', v: 'от 45 000 ₽', cls: '' },
        { k: 'SLA замены', v: '1–12 мес.', cls: 'is-orange' }
      ],
      depth: 94, speed: 82,
      note: 'Подходит для закрытия конкретной ключевой роли',
      ctaText: 'Перейти в раздел →', ctaHref: '/recruitment/tochechnyy-podbor', ghost: true
    },
    mass: {
      wm: '03',
      strip: 'ПОТОКОВЫЙ НАЙМ · ОТ 5 ЧЕЛОВЕК',
      title: 'Массовый подбор в регионах',
      desc: 'Операторы колл-центров, склады, комплектовщики и розница: мультиканальный поток, ежедневная воронка и контроль явки на смену.',
      kpis: [
        { k: 'Объём', v: 'от 5 чел.', cls: '' },
        { k: 'Кандидаты', v: '48 часов', cls: 'is-green' },
        { k: 'Пакет 20+', v: '35 000 ₽', cls: '' },
        { k: 'SLA замены', v: '1 мес.', cls: 'is-orange' }
      ],
      depth: 74, speed: 95,
      note: 'Выгоднее при найме от 10 и от 20 сотрудников',
      ctaText: 'Перейти в раздел →', ctaHref: '/recruitment/massovyy-podbor', ghost: true
    },
    exec: {
      wm: '04',
      strip: 'ТОП-МЕНЕДЖМЕНТ · C-LEVEL',
      title: 'Executive Search и релокация',
      desc: 'Конфиденциальный поиск директоров филиалов, коммерческих и генеральных директоров с проверкой готовности к переезду.',
      kpis: [
        { k: 'Уровень', v: 'C-Level / Дир.', cls: '' },
        { k: 'Оценка рынка', v: 'индивид.', cls: 'is-green' },
        { k: 'Ставка', v: '160 000 ₽', cls: '' },
        { k: 'SLA замены', v: '4–12 мес.', cls: 'is-orange' }
      ],
      depth: 98, speed: 62,
      note: 'Строгий NDA и поэтапная проверка рекомендаций',
      ctaText: 'Перейти в раздел →', ctaHref: '/recruitment/executive-search', ghost: true
    }
  };

  var BP_STEPS = [
    {
      num: '01', short: 'Бриф и пояс', pct: 20,
      badge: 'Этап 01 · В день обращения', part: 'Ваше участие: 30 мин.',
      title: 'Калибровка города, вилки и часового пояса',
      desc: 'Сверяем реальные зарплаты в целевом городе (а не средние по стране), фиксируем ставку в договоре и удобные окна для интервью по местному времени.',
      out: 'Карта требований, срез зарплат по городу и договор по ЭДО',
      pts: [['01.1', 'Анализ локального рынка труда и конкурентных предложений'], ['01.2', 'Фиксация окна интервью под МСК+0…МСК+7'], ['01.3', 'Договор, NDA и закрепление личного куратора']]
    },
    {
      num: '02', short: 'Сорсинг РФ', pct: 40,
      badge: 'Этап 02 · Через 48 часов', part: 'Ваше участие: не требуется',
      title: 'Локальный сорсинг по базе и площадкам региона',
      desc: 'Подключаем закрытую базу 38 759+ проверенных профилей, региональные площадки, профильные сообщества и рекомендации — без ожидания случайных откликов.',
      out: 'Первые 2–3 релевантных кандидата с проверкой готовности к формату',
      pts: [['02.1', 'Поиск в конкретном городе или по удалённому контуру РФ'], ['02.2', 'Проверка зарплатных ожиданий и графика смен / гибрида'], ['02.3', 'Продающая упаковка вашей вакансии для региона']]
    },
    {
      num: '03', short: 'Отбор STAR', pct: 60,
      badge: 'Этап 03 · 3–7 день', part: 'Ваше участие: просмотр шорт-листа',
      title: 'Дистанционное интервью и единый стандарт оценки',
      desc: 'Все кандидаты — и в Москве, и во Владивостоке — проходят одинаковую проверку по методу STAR, кейсам и мотивации. Вы видите сопоставимые профили.',
      out: 'Структурированное резюме и видеозапись интервью в рабочем чате',
      pts: [['03.1', 'Отсев до 97% нерелевантных анкет до встречи с вами'], ['03.2', 'Оценка готовности к удалённой работе или релокации'], ['03.3', 'Сбор обратной связи и быстрая калибровка поиска']]
    },
    {
      num: '04', short: 'Оффер и ЭДО', pct: 80,
      badge: 'Этап 04 · 10–14 день', part: 'Ваше участие: финальный выбор',
      title: 'Помощь с оффером и выход в штат на расстоянии',
      desc: 'Сопровождаем переговоры с финалистом, страхуем от контроффера и помогаем синхронизировать дистанционный выход с вашим HR или руководителем филиала.',
      out: 'Подписанный оффер и выход сотрудника в согласованную дату',
      pts: [['04.1', 'Переговоры по условиям и дате выхода с учётом часового пояса'], ['04.2', 'Контроль подтверждения выхода до первого рабочего дня'], ['04.3', 'Обмен закрывающими документами через Диадок / СБИС']]
    },
    {
      num: '05', short: 'SLA-защита', pct: 100,
      badge: 'Этап 05 · До 12 месяцев', part: 'Ваше участие: контрольные точки',
      title: 'Гарантия замены в том же или соседнем регионе',
      desc: 'После выхода сотрудника остаёмся на связи по контрольным точкам адаптации. Если человек не прошёл испытательный срок — проводим бесплатную замену по договору.',
      out: 'Защищённый бюджет найма и предсказуемый результат по SLA',
      pts: [['05.1', 'Сопровождение адаптации в первые 30–60 дней'], ['05.2', 'Бесплатная замена при непрохождении испытательного срока'], ['05.3', 'Масштабирование поиска на следующие города по одному договору']]
    }
  ];

  function fmtRub(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0₽';
  }

  /* 1. Format Selector */
  function initFormatSelector() {
    var list = document.getElementById('rgFsList');
    if (!list) return;
    var items = list.querySelectorAll('.rg-fs-item');
    var fadeEl = document.getElementById('rgFsFade');

    function render(key) {
      var d = FORMATS[key];
      if (!d) return;
      items.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-format') === key);
      });
      if (fadeEl) fadeEl.style.opacity = '0';
      setTimeout(function () {
        document.getElementById('rgFsStrip').textContent = d.strip;
        document.getElementById('rgFsWm').textContent = d.wm;
        document.getElementById('rgFsTitle').textContent = d.title;
        document.getElementById('rgFsDesc').textContent = d.desc;
        document.getElementById('rgFsNote').textContent = d.note;
        var mWrap = document.getElementById('rgFsMetrics');
        mWrap.innerHTML = d.kpis.map(function (k) {
          return '<div class="rg-fs-kpi"><div class="rg-fs-kpi-k">' + k.k + '</div><div class="rg-fs-kpi-v ' + k.cls + '">' + k.v + '</div></div>';
        }).join('');
        document.getElementById('rgFsDepthBar').style.width = d.depth + '%';
        document.getElementById('rgFsDepthVal').textContent = d.depth + '%';
        document.getElementById('rgFsSpeedBar').style.width = d.speed + '%';
        document.getElementById('rgFsSpeedVal').textContent = d.speed + '%';
        var cta = document.getElementById('fsCta');
        cta.textContent = d.ctaText;
        cta.setAttribute('href', d.ctaHref);
        cta.classList.toggle('is-ghost', d.ghost);
        if (fadeEl) fadeEl.style.opacity = '1';
      }, 120);
    }

    items.forEach(function (b) {
      b.addEventListener('click', function () { render(b.getAttribute('data-format')); });
    });
  }

  var CITY_META = {
      'Москва': {
        slug: 'moskva', tz: 'МСК+0', tag: 'Штаб-хаб · C-Level и B2B',
        photo: "https://static.tildacdn.com/tila3633-3838-4362-b638-383837326561/city_05.webp",
        summary: 'Головной кластер и управляющие команды: закрываем коммерческих и финансовых директоров, РОПов, B2B-менеджеров и бэк-офис из закрытой базы 38 759+ анкет и через целевой сорсинг.',
        roles: [
          { label: 'Коммерческий директор · от 160 000 ₽', tier: 'exec' },
          { label: 'РОП / Руководитель · от 110 000 ₽', tier: 'head' },
          { label: 'Менеджер B2B · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Санкт-Петербург': {
        slug: 'sankt-peterburg', tz: 'МСК+0', tag: 'СЗФО · Логистика, ВЭД и ИТ',
        photo: "https://static.tildacdn.com/tila6533-6431-4161-a133-383862366665/city_07.webp",
        summary: 'Северо-Западный логистический и технологический узел: подбираем директоров ВЭД, руководителей проектов, системных разработчиков и инженеров с оценкой по STAR и видеодосье.',
        roles: [
          { label: 'Директор по ВЭД · от 160 000 ₽', tier: 'exec' },
          { label: 'Главный бухгалтер · от 65 000 ₽', tier: 'expert' },
          { label: 'Менеджер логистики · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Новосибирск': {
        slug: 'novosibirsk', tz: 'МСК+4', tag: 'Сибирь · ИТ, наука и хаб',
        photo: "https://static.tildacdn.com/tila3239-6362-4638-a266-313164343234/city_14.webp",
        summary: 'Крупнейший деловой и научный центр Сибири: синхронизируемся по часовому поясу МСК+4, закрываем R&D-инженеров, ИТ-архитекторов, региональных директоров и коммерческие отделы.',
        roles: [
          { label: 'Руководитель филиала · от 110 000 ₽', tier: 'head' },
          { label: 'Системный аналитик · от 65 000 ₽', tier: 'expert' },
          { label: 'Офис-менеджер · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Екатеринбург': {
        slug: 'ekaterinburg', tz: 'МСК+2', tag: 'Урал · Промышленность и ИТ',
        photo: "https://static.tildacdn.com/tila3737-3062-4130-a632-653261626235/city_01.webp",
        summary: 'Промышленный и технологический центр Урала: закрываем главных инженеров, технологов, операторов ЧПУ, руководителей производства и РОПов с фиксацией сметы в договоре.',
        roles: [
          { label: 'Директор производства · от 160 000 ₽', tier: 'exec' },
          { label: 'Оператор ЧПУ / ИТР · от 65 000 ₽', tier: 'expert' },
          { label: 'Начальник склада · от 110 000 ₽', tier: 'head' }
        ]
      },
      'Казань': {
        slug: 'kazan', tz: 'МСК+0', tag: 'Поволжье · ИТ и нефтехимия',
        photo: "https://static.tildacdn.com/tila3731-3665-4535-a366-636561636536/city_15.webp",
        summary: 'Деловой кластер Татарстана: быстрый выход на специалистов ИТ-сектора, нефтехимического производства, строительных подрядчиков и отделов оптовых продаж.',
        roles: [
          { label: 'РОП / Тимлид · от 110 000 ₽', tier: 'head' },
          { label: 'Инженер-технолог · от 65 000 ₽', tier: 'expert' },
          { label: 'Специалист поддержки · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Нижний Новгород': {
        slug: 'nizhniy-novgorod', tz: 'МСК+0', tag: 'Поволжье · Машиностроение',
        photo: "https://static.tildacdn.com/tila6538-6533-4631-b534-356338656366/city_10.webp",
        summary: 'Индустриальный и ИТ-центр Поволжья: подбираем конструкторов, руководителей цехов, закупщиков и B2B-команды с гарантией бесплатной замены до 12 месяцев.',
        roles: [
          { label: 'Начальник цеха · от 110 000 ₽', tier: 'head' },
          { label: 'Инженер-конструктор · от 65 000 ₽', tier: 'expert' },
          { label: 'Менеджер по закупкам · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Красноярск': {
        slug: 'krasnoyarsk', tz: 'МСК+4', tag: 'Сибирь · Металлургия и ТЭК',
        photo: "https://static.tildacdn.com/tila3237-3332-4966-a530-333036633939/city_17.webp",
        summary: 'Ресурсный и промышленный центр Восточной Сибири: закрываем сложные инженерные и управленческие позиции в добыче, энергетике, строительстве и B2B-снабжении.',
        roles: [
          { label: 'Главный инженер · от 110 000 ₽', tier: 'head' },
          { label: 'Инженер ОТ и ПБ · от 65 000 ₽', tier: 'expert' },
          { label: 'Кладовщик / Логист · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Челябинск': {
        slug: 'chelyabinsk', tz: 'МСК+2', tag: 'Южный Урал · Производство',
        photo: "https://static.tildacdn.com/tila6264-3061-4633-b934-343333303030/city_04.webp",
        summary: 'Машиностроительный и металлургический узел: подбираем мастеров смен, операторов ЧПУ, логистов и директоров по сбыту без привязки гонорара к окладу.',
        roles: [
          { label: 'Технический директор · от 160 000 ₽', tier: 'exec' },
          { label: 'Оператор ЧПУ · от 65 000 ₽', tier: 'expert' },
          { label: 'Водитель погрузчика · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Самара': {
        slug: 'samara', tz: 'МСК+1', tag: 'Поволжье · Авиа и логистика',
        photo: "https://static.tildacdn.com/tila3464-3464-4065-b763-343463306338/city_11.webp",
        summary: 'Средневолжский производственно-логистический центр: закрываем вакансии для дистрибуции, автопрома, агропромышленного комплекса и сервисных сетей.',
        roles: [
          { label: 'Руководитель отдела · от 110 000 ₽', tier: 'head' },
          { label: 'Финансовый аналитик · от 65 000 ₽', tier: 'expert' },
          { label: 'Менеджер маркетплейсов · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Уфа': {
        slug: 'ufa', tz: 'МСК+2', tag: 'Башкортостан · ТЭК и сервис',
        photo: "https://static.tildacdn.com/tila3462-6265-4561-b065-643438333234/city_13.webp",
        summary: 'Крупный нефтегазовый и сервисный кластер: находим профильных инженеров, сметчиков, региональных представителей и руководителей строительных проектов.',
        roles: [
          { label: 'Руководитель проекта · от 110 000 ₽', tier: 'head' },
          { label: 'Инженер ПТО / Сметчик · от 65 000 ₽', tier: 'expert' },
          { label: 'Бухгалтер на участок · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Ростов-на-Дону': {
        slug: 'rostov-na-donu', tz: 'МСК+0', tag: 'Юг РФ · Дистрибуция и АПК',
        photo: "https://static.tildacdn.com/tila3837-3239-4364-a433-393538663932/city_08.webp",
        summary: 'Ворота Юга России: формируем команды для оптовой торговли, распределительных центров, агробизнеса и региональных банковских офисов.',
        roles: [
          { label: 'Директор филиала · от 160 000 ₽', tier: 'exec' },
          { label: 'Региональный менеджер · от 65 000 ₽', tier: 'expert' },
          { label: 'Оператор колл-центра · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Краснодар': {
        slug: 'krasnodar', tz: 'МСК+0', tag: 'Юг РФ · Девелопмент и ритейл',
        photo: "https://static.tildacdn.com/tila3461-3439-4662-a366-353464653336/city_03.webp",
        summary: 'Быстрорастущий рынок девелопмента, АПК, HoReCa и федерального ритейла: выводим руководителей объектов, закупщиков и коммерческих специалистов за 14 дней в среднем.',
        roles: [
          { label: 'Руководитель продаж · от 110 000 ₽', tier: 'head' },
          { label: 'Маркетолог / Перформанс · от 65 000 ₽', tier: 'expert' },
          { label: 'Бизнес-ассистент · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Омск': {
        slug: 'omsk', tz: 'МСК+3', tag: 'Сибирь · Нефтехим и АПК',
        photo: "https://static.tildacdn.com/tila6334-3030-4534-b966-656434626130/city_12.webp",
        summary: 'Промышленный и перерабатывающий узел Западной Сибири: точечный подбор ИТР-специалистов, снабженцев и управляющих производственных площадок.',
        roles: [
          { label: 'Начальник производства · от 110 000 ₽', tier: 'head' },
          { label: 'Юрист / Комплаенс · от 65 000 ₽', tier: 'expert' },
          { label: 'Специалист АХО · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Воронеж': {
        slug: 'voronezh', tz: 'МСК+0', tag: 'Черноземье · АПК и ИТ',
        photo: "https://static.tildacdn.com/tila6664-3639-4832-b763-396162633730/city_02.webp",
        summary: 'Центр Черноземья: закрываем вакансии для пищевых производств, агрохолдингов, ИТ-подразделений и федеральных логистических операторов.',
        roles: [
          { label: 'Коммерческий директор · от 160 000 ₽', tier: 'exec' },
          { label: 'HR-менеджер · от 65 000 ₽', tier: 'expert' },
          { label: 'Менеджер по продажам · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Пермь': {
        slug: 'perm', tz: 'МСК+2', tag: 'Прикамье · Промышленность',
        photo: "https://static.tildacdn.com/tila6536-6432-4563-b565-666530323131/city_06.webp",
        summary: 'Западноуральский индустриальный кластер: подбор инженеров, мастеров, экономистов и директоров заводов по фиксированной смете и договору с ЭДО.',
        roles: [
          { label: 'Операционный директор · от 160 000 ₽', tier: 'exec' },
          { label: 'Программист 1С · от 65 000 ₽', tier: 'expert' },
          { label: 'Координатор логистики · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Волгоград': {
        slug: 'volgograd', tz: 'МСК+0', tag: 'Нижняя Волга · Транзит',
        photo: "https://static.tildacdn.com/tila3264-3030-4337-b236-323137356635/city_16.webp",
        summary: 'Стратегический транспортный и индустриальный узел Поволжья: подбираем руководителей подразделений, сбытовые команды и складской персонал.',
        roles: [
          { label: 'Руководитель склада · от 110 000 ₽', tier: 'head' },
          { label: 'Ведущий бухгалтер · от 65 000 ₽', tier: 'expert' },
          { label: 'Менеджер по работе с B2B · от 45 000 ₽', tier: 'start' }
        ]
      },
      'Владивосток': {
        slug: 'vladivostok', tz: 'МСК+7', tag: 'ДВФО · Порты, ВЭД и Азия',
        photo: "https://static.tildacdn.com/tila3336-3530-4233-a538-353532623536/city_09.webp",
        summary: 'Дальневосточный хаб импорта-экспорта и морской логистики: работаем с учётом часового пояса МСК+7, закрываем специалистов ВЭД, таможни, судоходства и филиалов.',
        roles: [
          { label: 'Руководитель ВЭД / ДВ · от 160 000 ₽', tier: 'exec' },
          { label: 'Декларант / Логист ВЭД · от 65 000 ₽', tier: 'expert' },
          { label: 'Менеджер снабжения · от 45 000 ₽', tier: 'start' }
        ]
      }
    };
  var CITY_FO = {
    'Москва': 'ЦФО', 'Воронеж': 'ЦФО',
    'Санкт-Петербург': 'СЗФО',
    'Ростов-на-Дону': 'ЮФО', 'Краснодар': 'ЮФО', 'Волгоград': 'ЮФО',
    'Казань': 'ПФО', 'Нижний Новгород': 'ПФО', 'Самара': 'ПФО', 'Уфа': 'ПФО', 'Пермь': 'ПФО',
    'Екатеринбург': 'УФО', 'Челябинск': 'УФО',
    'Новосибирск': 'СФО', 'Красноярск': 'СФО', 'Омск': 'СФО',
    'Владивосток': 'ДФО'
  };
  var CITY_ORDER = Object.keys(CITY_META);

  /* 2. Premium 17-City Showcase (v8) */
  function initCityMap() {
    var chips = document.getElementById('rgCityChips');
    var foBtns = document.querySelectorAll('.rg-fo-btn');
    var card = document.getElementById('rgGeoCard');
    if (!chips || !card) return;

    var activeCity = 'Москва';
    var activeFo = 'ALL';

    function selectCity(name) {
      var info = CITY_META[name];
      if (!info) return;
      activeCity = name;

      var img = document.getElementById('rgGeoPhoto');
      if (img && img.getAttribute('src') !== info.photo) {
        img.src = info.photo;
      }
      if (img) img.alt = 'Подбор персонала в г. ' + name;
      document.getElementById('rgGeoTzBadge').textContent = info.tz;
      document.getElementById('rgGeoTag').textContent = info.tag;
      document.getElementById('rgGeoPName').textContent = name;
      document.getElementById('rgGeoHub').textContent = (CITY_FO[name] || 'РФ') + ' · ЛОКАЛЬНЫЙ ХАБ · ' + info.tz;
      document.getElementById('rgGeoTitle').textContent = 'Подбор персонала: ' + name;
      document.getElementById('rgGeoSummary').textContent = info.summary;

      var rolesWrap = document.getElementById('rgGeoRoles');
      rolesWrap.innerHTML = (info.roles || []).map(function (r) {
        return '<button type="button" class="rg-geo-role-btn" data-role="' + r.label.replace(/"/g, '&quot;') + '">' + r.label + ' →</button>';
      }).join('');
      rolesWrap.querySelectorAll('.rg-geo-role-btn').forEach(function (rb) {
        rb.addEventListener('click', function () {
          var task = document.getElementById('fTask');
          if (task) task.value = name + ' · ' + rb.getAttribute('data-role');
          var ct = document.getElementById('contacts');
          if (ct) ct.scrollIntoView({ behavior: 'smooth' });
        });
      });

      var sliceBtn = document.getElementById('rgGeoSliceBtn');
      sliceBtn.textContent = 'Срез зарплат · ' + name + ' →';
      sliceBtn.onclick = function () {
        var task = document.getElementById('fTask');
        if (task) task.value = 'Срез зарплат и подбор в г. ' + name;
      };
      var cityLink = document.getElementById('rgGeoCityLink');
      cityLink.href = '/cities/' + info.slug;
      cityLink.textContent = 'Условия в г. ' + name + ' →';

      card.style.opacity = '1';

      chips.querySelectorAll('.rg-gc-btn').forEach(function (b) {
        var isAct = b.getAttribute('data-city') === name;
        b.classList.toggle('is-active', isAct);
        var ind = b.querySelector('.rg-gc-ind');
        if (ind) {
          if (isAct) {
            ind.className = 'rg-gc-ind rg-gc-dot';
            ind.textContent = '';
          } else {
            var m = CITY_META[b.getAttribute('data-city')];
            ind.className = 'rg-gc-ind rg-gc-tz';
            ind.textContent = (m ? m.tz.replace('МСК', '') : '+0') || '+0';
          }
        }
      });
    }

    // Background preload all 17 city photos so switching is instant with zero lag/flash
    setTimeout(function () {
      CITY_ORDER.forEach(function (city) {
        var u = CITY_META[city] && CITY_META[city].photo;
        if (u) {
          var pre = new Image();
          pre.decoding = 'async';
          pre.src = u;
        }
      });
    }, 600);

    CITY_ORDER.forEach(function (city) {
      var info = CITY_META[city];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'rg-gc-btn';
      b.setAttribute('data-city', city);
      b.setAttribute('data-fo', CITY_FO[city] || '');
      var tzShort = (info.tz || 'МСК+0').replace('МСК', '') || '+0';
      b.innerHTML = '<span>' + city + '</span><span class="rg-gc-ind rg-gc-tz">' + tzShort + '</span>';
      b.addEventListener('click', function () { selectCity(city); });
      chips.appendChild(b);
    });

    foBtns.forEach(function (fb) {
      fb.addEventListener('click', function () {
        activeFo = fb.getAttribute('data-fo');
        foBtns.forEach(function (x) { x.classList.toggle('is-active', x === fb); });
        var first = null;
        chips.querySelectorAll('.rg-gc-btn').forEach(function (b) {
          var ok = activeFo === 'ALL' || b.getAttribute('data-fo') === activeFo;
          b.classList.toggle('is-dim', !ok);
          if (ok && !first) first = b.getAttribute('data-city');
        });
        if (activeFo !== 'ALL' && CITY_FO[activeCity] !== activeFo && first) selectCity(first);
      });
    });

    document.querySelectorAll('[data-mode-jump]').forEach(function (a) {
      a.addEventListener('click', function () {
        var mode = a.getAttribute('data-mode-jump');
        var btn = document.querySelector('.rg-seg-btn[data-mode="' + mode + '"]');
        if (btn) btn.click();
      });
    });

    selectCity('Москва');
  }

  /* 3. Blueprint #sla (01 -> 05) */
  function initBlueprint() {
    var nodes = document.querySelectorAll('.rg-bp-node');
    if (!nodes.length) return;
    var idx = 0;
    var paused = false;
    var timer = null;
    var circ = 2 * Math.PI * 46;
    var ring = document.getElementById('rgRingCircle');
    if (ring) {
      ring.setAttribute('stroke-dasharray', String(circ));
    }

    function render(i) {
      idx = (i + BP_STEPS.length) % BP_STEPS.length;
      var s = BP_STEPS[idx];
      nodes.forEach(function (n, ni) {
        n.classList.toggle('is-active', ni === idx);
        n.classList.toggle('is-done', ni < idx);
      });
      document.getElementById('rgBpCounter').textContent = s.num + ' / 05';
      document.getElementById('rgBpBadge').textContent = s.badge;
      document.getElementById('rgBpPart').textContent = s.part;
      document.getElementById('rgBpTitle').textContent = s.title;
      document.getElementById('rgBpDesc').textContent = s.desc;
      document.getElementById('rgBpOut').textContent = s.out;
      document.getElementById('rgRingPct').textContent = s.pct + '%';
      if (ring) ring.setAttribute('stroke-dashoffset', String(circ * (1 - s.pct / 100)));
      document.getElementById('rgBpPts').innerHTML = s.pts.map(function (p) {
        return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>';
      }).join('');
    }

    function restartTimer() {
      if (timer) clearInterval(timer);
      if (!paused) {
        timer = setInterval(function () { render(idx + 1); }, 12000);
      }
    }

    nodes.forEach(function (n, ni) {
      n.addEventListener('click', function () { render(ni); restartTimer(); });
    });
    document.getElementById('rgBpPrev').addEventListener('click', function () { render(idx - 1); restartTimer(); });
    document.getElementById('rgBpNext').addEventListener('click', function () { render(idx + 1); restartTimer(); });
    var pauseBtn = document.getElementById('rgBpPause');
    pauseBtn.addEventListener('click', function () {
      paused = !paused;
      pauseBtn.textContent = paused ? 'Старт' : 'Пауза';
      restartTimer();
    });

    render(0);
    restartTimer();
  }

  /* 4. Calculator */
  function initCalc() {
    var modeBtns = document.querySelectorAll('.rg-seg-btn');
    var gradeSel = document.getElementById('rgGrade');
    var citySel = document.getElementById('rgCitySel');
    var qtyRange = document.getElementById('rgQty');
    if (!gradeSel || !qtyRange) return;

    var mode = 'one_city';
    var GRADES = {
      linear: { name: 'Ключевой линейный / офисный', price: 45000, discFrom: 5, sla: '1–3 мес.', marketSalary: 95000 },
      expert: { name: 'Профильный эксперт',          price: 65000, discFrom: 4, sla: '2–6 мес.', marketSalary: 160000 },
      lead:   { name: 'Руководитель отдела / РОП',     price: 110000, discFrom: 3, sla: '3–9 мес.', marketSalary: 250000 },
      exec:   { name: 'Точечный C-Level / Директор',   price: 160000, discFrom: 2, sla: '4–12 мес.', marketSalary: 450000 }
    };
    var MODE_NAMES = {
      one_city: 'Один город',
      remote:   'Удалённо по РФ',
      branch:   'Открытие филиала'
    };

    function update() {
      var g = GRADES[gradeSel.value] || GRADES.expert;
      var q = parseInt(qtyRange.value, 10) || 1;
      document.getElementById('rgQtyVal').textContent = q + (q === 1 ? ' позиция' : (q < 5 ? ' позиции' : ' позиций'));
      var base = g.price * q;
      var hasDisc = q >= g.discFrom || (mode === 'branch' && q >= 3);
      var total = hasDisc ? Math.round(base * 0.9) : base;
      var discAmt = base - total;
      var agency18 = Math.round(g.marketSalary * 12 * 0.18 * q);
      var savings = Math.max(0, agency18 - total);

      var isRemote = (mode === 'remote');
      if (citySel) {
        citySel.disabled = isRemote;
        citySel.style.opacity = isRemote ? '0.52' : '1';
        citySel.style.cursor = isRemote ? 'not-allowed' : 'pointer';
      }
      document.getElementById('rgCalcTotal').textContent = fmtRub(total);
      document.getElementById('rgCalcSub').textContent = MODE_NAMES[mode] + ' · ' + (isRemote ? 'вся РФ удалённо' : citySel.value);
      document.getElementById('rgCalcRate').textContent = fmtRub(g.price) + ' / вакансия';
      document.getElementById('rgCalcDisc').textContent = hasDisc
        ? '−10% (−' + fmtRub(discAmt) + (mode === 'branch' && q < g.discFrom ? ', «Филиал»' : '') + ')'
        : 'от ' + g.discFrom + ' поз.' + (mode === 'branch' ? '' : ' (в «Филиале» от 3)');
      document.getElementById('rgCalcSla').textContent = g.sla;
      document.getElementById('rgCalcSave').textContent = '≈ ' + fmtRub(savings);
      var basisEl = document.getElementById('rgCalcBasis');
      if (basisEl) {
        basisEl.textContent = 'Расчёт экономии при окладе ~' + Math.round(g.marketSalary / 1000) + ' тыс. ₽/мес (комиссия рынка 18%)';
      }
      var pct = ((q - 1) / (20 - 1)) * 100;
      qtyRange.style.background = 'linear-gradient(90deg, #E83E14 ' + pct + '%, #E2E0D8 ' + pct + '%)';

      citySel.disabled = (mode === 'remote');
      citySel.style.opacity = (mode === 'remote') ? '0.55' : '1';
    }

    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-mode');
        modeBtns.forEach(function (x) { x.classList.toggle('is-active', x === b); });
        if (mode === 'branch' && parseInt(qtyRange.value, 10) < 3) qtyRange.value = '3';
        update();
      });
    });
    gradeSel.addEventListener('change', update);
    citySel.addEventListener('change', update);
    qtyRange.addEventListener('input', update);

    var sendBtn = document.getElementById('rgCalcApply');
    if (sendBtn) {
      sendBtn.addEventListener('click', function () {
        var g = GRADES[gradeSel.value] || GRADES.expert;
        var q = parseInt(qtyRange.value, 10) || 1;
        var geo = mode === 'remote' ? 'Вся РФ удалённо' : citySel.value;
        var task = document.getElementById('fTask');
        if (task) {
          task.value = 'Региональный подбор (' + MODE_NAMES[mode] + ', ' + geo + ') · ' + g.name + ' × ' + q + ' · расчёт ' + document.getElementById('rgCalcTotal').textContent;
        }
      });
    }

    update();
  }

  /* 5. Case & Tariff prefill buttons */
  function initPrefills() {
    document.querySelectorAll('[data-prefill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var task = document.getElementById('fTask');
        if (task) task.value = btn.getAttribute('data-prefill');
      });
    });
  }

  /* 6. FAQ Accordion */
  function initFaq() {
    var items = document.querySelectorAll('.rg-faq-item');
    items.forEach(function (it) {
      var btn = it.querySelector('.rg-faq-q');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var wasOpen = it.classList.contains('is-open');
        items.forEach(function (other) { other.classList.remove('is-open'); });
        if (!wasOpen) it.classList.add('is-open');
      });
    });
  }

  /* 7. Contacts Form + Smart +7 Mask + window.nfSendLead({object}) */
  function initForm() {
    var pills = document.querySelectorAll('#rgChannelPills .rg-ch-btn');
    var contact = document.getElementById('fContact');
    var form = document.getElementById('rgBriefForm');
    if (!form) return;

    function activeChannel() {
      var b = document.querySelector('#rgChannelPills .rg-ch-btn.is-active');
      return b ? (b.getAttribute('data-ch') || 'Звонок') : 'Звонок';
    }
    function isCall() { return activeChannel().toLowerCase() === 'звонок'; }

    pills.forEach(function (b) {
      b.addEventListener('click', function () {
        pills.forEach(function (x) { x.classList.toggle('is-active', x === b); });
        if (contact) {
          contact.placeholder = isCall() ? '+7 (999) 123-45-67' : '@username или +7 (999) 123-45-67';
        }
      });
    });

    function formatRuPhone(raw) {
      var d = raw.replace(/\D/g, '');
      if (!d) return '';
      if (d[0] === '8' || d[0] === '7') d = d.slice(1);
      d = d.slice(0, 10);
      var r = '+7';
      if (d.length > 0) r += ' (' + d.slice(0, 3);
      if (d.length >= 3) r += ')';
      if (d.length > 3) r += ' ' + d.slice(3, 6);
      if (d.length > 6) r += '-' + d.slice(6, 8);
      if (d.length > 8) r += '-' + d.slice(8, 10);
      return r;
    }

    if (contact) {
      contact.addEventListener('focusin', function () {
        if (!contact.value && isCall()) contact.value = '+7 ';
      });
      contact.addEventListener('input', function (e) {
        var v = contact.value;
        if (!v) return;
        if (/[@a-zA-Zа-яА-Я]/.test(v) && !isCall()) return;
        if (!isCall() && !/^[\d+]/.test(v.trim())) return;
        if (e.inputType === 'deleteContentBackward' && (v === '+7' || v === '+7 (')) {
          contact.value = '';
          return;
        }
        contact.value = formatRuPhone(v);
      });
      contact.addEventListener('focusout', function () {
        var d = contact.value.replace(/\D/g, '');
        if (d.length <= 1 && !/[@a-zA-Zа-яА-Я]/.test(contact.value)) contact.value = '';
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var consent = document.getElementById('fConsent');
      var err = document.getElementById('consentErr');
      if (consent && !consent.checked) {
        if (err) err.classList.add('show');
        return;
      }
      if (err) err.classList.remove('show');

      var name = ((document.getElementById('fName') || {}).value || '').trim();
      var cont = (contact ? contact.value : '').trim();
      var task = ((document.getElementById('fTask') || {}).value || '').trim();
      if (!cont) return;

      if (typeof window.nfSendLead === 'function') {
        try {
          window.nfSendLead({
            name: name,
            contact: cont,
            channel: activeChannel(),
            vacancy: task,
            source: 'Региональный подбор'
          });
        } catch (ex) {}
      }

      form.style.display = 'none';
      var ok = document.getElementById('rgFormOk');
      if (ok) ok.style.display = 'block';
    });

    var resetBtn = document.getElementById('rgFormReset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        form.style.display = 'block';
        document.getElementById('rgFormOk').style.display = 'none';
      });
    }
  }

  /* 8. Fix #fsCta capture on Tilda (prevents global anchor override) */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('#fsCta') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href && href.charAt(0) !== '#') {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.location.href = a.href;
    }
  }, true);

  /* 9. Smooth scroll wave .nf-fx (identical timing to main page) */
  function initScrollWave() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var sel = [
      '#rg-root section:not(.rg-hero) .rg-eyebrow',
      '#rg-root section:not(.rg-hero) .rg-h2',
      '#rg-root section:not(.rg-hero) .rg-lead',
      '#rg-root .rg-fs-item',
      '#rg-root .rg-fs-card',
      '#rg-root .rg-geo-card',
      '#rg-root .rg-geo-strip',
      '#rg-root .rg-tier-card',
      '#rg-root .rg-bp-shell',
      '#rg-root .rg-cmp-card',
      '#rg-root .rg-calc-left',
      '#rg-root .rg-calc-right',
      '#rg-root .rg-case-card',
      '#rg-root .rg-g-card',
      '#rg-root .rg-curator',
      '#rg-root .rg-faq-item',
      '#rg-root .rg-faq-side',
      '#rg-root .rg-ct-left',
      '#rg-root .rg-form-card'
    ].join(',');
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    if (!els.length) return;
    var vh = window.innerHeight || 900;

    var io = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var delay = Math.min(k * 0.09, 0.54);
        k++;
        en.target.style.transitionDelay = delay + 's';
        en.target.classList.add('is-visible');
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });

    els.forEach(function (el, i) {
      var isH = el.classList.contains('rg-eyebrow') || el.classList.contains('rg-h2') || el.classList.contains('rg-lead');
      el.classList.add('nf-fx', isH ? 'nf-fx-up' : (i % 2 === 0 ? 'nf-fx-left' : 'nf-fx-right'));
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        el.classList.add('is-visible');
      } else {
        io.observe(el);
      }
    });
  }

  function boot() {
    initFormatSelector();
    initCityMap();
    initBlueprint();
    initCalc();
    initPrefills();
    initFaq();
    initForm();
    initScrollWave();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();


// 3. Blueprint interactive 5-step workflow (#sla) — exact parity with «Точечный подбор»
  (function () {
    var wfData = [
      {
        step: '01', nodeTitle: 'Бриф и пояс', title: 'Калибровка города, вилки и часового пояса',
        time: 'В день обращения', participate: 'Ваше участие: 30 мин.',
        desc: 'Сверяем реальные зарплаты в целевом городе (а не средние по стране), фиксируем ставку в договоре и удобные окна для интервью по местному времени.',
        items: [
          'Анализ локального рынка труда и конкурентных предложений',
          'Фиксация окна интервью под МСК+0…МСК+7',
          'Договор, NDA и закрепление личного куратора'
        ],
        result: 'Карта требований, срез зарплат и договор по ЭДО'
      },
      {
        step: '02', nodeTitle: 'Сорсинг РФ', title: 'Локальный сорсинг по базе и площадкам региона',
        time: 'Через 48 часов', participate: 'Ваше участие: не требуется',
        desc: 'Подключаем закрытую базу 38&nbsp;759+ проверенных профилей, региональные площадки, профильные сообщества и рекомендации — без ожидания случайных откликов.',
        items: [
          'Поиск в конкретном городе или по удалённому контуру РФ',
          'Проверка зарплатных ожиданий и графика смен / гибрида',
          'Продающая упаковка вашей вакансии для региона'
        ],
        result: 'Первые 2–3 релевантных кандидата под ваш формат'
      },
      {
        step: '03', nodeTitle: 'Отбор STAR', title: 'Дистанционное интервью и единый стандарт оценки',
        time: '3–7 день', participate: 'Просмотр шорт-листа',
        desc: 'Все кандидаты — и в Москве, и во Владивостоке — проходят одинаковую проверку по методу STAR, кейсам и мотивации. Вы видите сопоставимые профили.',
        items: [
          'Отсев до 97% нерелевантных анкет до встречи с вами',
          'Оценка готовности к удалённой работе или релокации',
          'Сбор обратной связи и быстрая калибровка поиска'
        ],
        result: 'Структурированное резюме и видеозапись интервью'
      },
      {
        step: '04', nodeTitle: 'Оффер и ЭДО', title: 'Помощь с оффером и выход в штат на расстоянии',
        time: '10–14 день', participate: 'Финальный выбор',
        desc: 'Сопровождаем переговоры с финалистом, страхуем от контроффера и помогаем синхронизировать дистанционный выход с вашим HR или руководителем филиала.',
        items: [
          'Переговоры по условиям и дате выхода с учётом пояса',
          'Контроль подтверждения выхода до первого рабочего дня',
          'Обмен закрывающими документами через Диадок / СБИС'
        ],
        result: 'Подписанный оффер и выход сотрудника в срок'
      },
      {
        step: '05', nodeTitle: 'SLA-защита', title: 'Гарантия замены в том же или соседнем регионе',
        time: 'До 12 мес. защиты', participate: 'Контрольные точки',
        desc: 'После выхода сотрудника остаёмся на связи по контрольным точкам адаптации. Если человек не прошёл испытательный срок — проводим бесплатную замену по договору.',
        items: [
          'Сопровождение адаптации в первые 30–60 дней',
          'Бесплатная замена при непрохождении испытательного срока',
          'Масштабирование поиска на следующие города по одному договору'
        ],
        result: 'Защищённый бюджет найма и предсказуемый результат'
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


// v30: Flagship regional calculator (#estimate) with custom dropdowns + Cost-of-Delay
(function () {
  var gradeDd = document.getElementById('rgeGradeDd');
  if (!gradeDd) return;

  var GRADES = {
    linear: { title: 'Ключевой линейный / офисный', short: 'Линейный / офисный', price: 45000, slaBase: 1, slaMax: 3, ext: 7500, discFrom: 5, salary: 95000, dailyLoss: 9000 },
    expert: { title: 'Профильный эксперт',          short: 'Профильный эксперт', price: 65000, slaBase: 2, slaMax: 6, ext: 10000, discFrom: 4, salary: 160000, dailyLoss: 16000 },
    lead:   { title: 'Руководитель отдела / РОП',     short: 'РОП / Руководитель', price: 110000, slaBase: 3, slaMax: 9, ext: 12000, discFrom: 3, salary: 250000, dailyLoss: 25000 },
    exec:   { title: 'Точечный C-Level / Директор',   short: 'C-Level / Директор', price: 160000, slaBase: 4, slaMax: 12, ext: 15000, discFrom: 2, salary: 450000, dailyLoss: 45000 }
  };
  var CITIES = [
    'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань',
    'Нижний Новгород', 'Красноярск', 'Челябинск', 'Самара', 'Уфа',
    'Ростов-на-Дону', 'Краснодар', 'Омск', 'Воронеж', 'Пермь', 'Волгоград', 'Владивосток'
  ];
  var MODE_NAMES = { one_city: 'Один город', remote: 'Удалённо по РФ', branch: 'Открытие филиала' };

  var state = { mode: 'one_city', grade: 'expert', city: 'Новосибирск', sla: 2, qty: 1, idleDays: 30, deficit: false, defKey: '', defName: '' };

  function fmt(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0₽';
  }

  function closeAll() {
    document.querySelectorAll('.rge-csel.is-open').forEach(function (el) {
      el.classList.remove('is-open');
      var b = el.querySelector('.rge-csel-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  function bindDropdown(ddId, btnId) {
    var dd = document.getElementById(ddId);
    var btn = document.getElementById(btnId);
    if (!dd || !btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (btn.disabled) return;
      var wasOpen = dd.classList.contains('is-open');
      closeAll();
      if (!wasOpen) {
        dd.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  function renderGradeMenu() {
    var menu = document.getElementById('rgeGradeMenu');
    menu.innerHTML = Object.keys(GRADES).map(function (k) {
      var g = GRADES[k];
      return '<button type="button" class="rge-opt' + (state.grade === k ? ' is-sel' : '') + '" data-g="' + k + '">' +
        '<span>' + g.short + '</span><span class="rge-opt-price">' + fmt(g.price) + '</span></button>';
    }).join('');
    menu.querySelectorAll('.rge-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        state.grade = b.getAttribute('data-g');
        state.deficit = false;
        state.defKey = '';
        state.defName = '';
        state.sla = GRADES[state.grade].slaBase;
        closeAll();
        syncPresets();
        render();
      });
    });
  }

  function renderCityMenu() {
    var menu = document.getElementById('rgeCityMenu');
    menu.innerHTML = CITIES.map(function (c) {
      return '<button type="button" class="rge-opt' + (state.city === c ? ' is-sel' : '') + '" data-c="' + c + '"><span>' + c + '</span></button>';
    }).join('');
    menu.querySelectorAll('.rge-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        state.city = b.getAttribute('data-c');
        closeAll();
        render();
      });
    });
  }

  function renderSlaMenu() {
    var g = GRADES[state.grade];
    var menu = document.getElementById('rgeSlaMenu');
    var html = '';
    for (var m = g.slaBase; m <= g.slaMax; m++) {
      var extra = (m - g.slaBase) * g.ext;
      html += '<button type="button" class="rge-opt' + (state.sla === m ? ' is-sel' : '') + '" data-m="' + m + '">' +
        '<span>' + m + ' мес.</span><span class="rge-opt-price">' + (extra === 0 ? 'включено' : '+' + fmt(extra)) + '</span></button>';
    }
    menu.innerHTML = html;
    menu.querySelectorAll('.rge-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        state.sla = parseInt(b.getAttribute('data-m'), 10);
        closeAll();
        render();
      });
    });
  }

  function syncPresets() {
    document.querySelectorAll('.rge-chip').forEach(function (ch) {
      var p = ch.getAttribute('data-rpreset');
      var d = ch.getAttribute('data-rdef') === '1';
      var k = ch.getAttribute('data-rkey') || '';
      var active = state.deficit ? (d && k === state.defKey) : (!d && p === state.grade);
      ch.classList.toggle('is-active', active);
    });
  }

  function render() {
    var g = GRADES[state.grade];
    if (state.sla < g.slaBase) state.sla = g.slaBase;
    if (state.sla > g.slaMax) state.sla = g.slaMax;

    var unit = g.price + (state.sla - g.slaBase) * g.ext;
    var base = unit * state.qty;
    var hasDisc = state.qty >= g.discFrom || (state.mode === 'branch' && state.qty >= 3);
    var total = hasDisc ? Math.round(base * 0.9) : base;
    var discAmt = base - total;
    var agency18 = Math.round(g.salary * 12 * 0.18 * state.qty);
    var savings = Math.max(0, agency18 - total);

    var isRemote = state.mode === 'remote';
    var cityBtn = document.getElementById('rgeCityBtn');
    cityBtn.disabled = isRemote;
    document.getElementById('rgeGradeTitle').textContent = state.deficit ? 'Дефицитный профиль' : g.short;
    document.getElementById('rgeGradePrice').textContent = state.deficit ? 'по оценке' : fmt(unit);
    document.getElementById('rgeCityTitle').textContent = isRemote ? 'Вся РФ удалённо' : state.city;
    document.getElementById('rgeSlaTitle').textContent = state.deficit ? 'по договору' : (state.sla + ' мес.');
    document.getElementById('rgeQtyVal').textContent = state.qty;

    var dEl = document.getElementById('rgeDiscNote');
    var saveEl = document.getElementById('rgeSave');
    var ctaEl = document.getElementById('rgeCta');
    if (state.deficit) {
      document.getElementById('rgeTotal').textContent = 'По оценке';
      saveEl.textContent = 'Срок: от 3–6 недель';
      saveEl.style.color = '#E83E14';
      dEl.textContent = 'Срез рынка до договора';
      dEl.style.color = '#64748B';
      if (ctaEl) ctaEl.textContent = 'Запросить оценку →';
    } else {
      document.getElementById('rgeTotal').textContent = fmt(total);
      saveEl.textContent = 'Экономия: ' + fmt(savings) + ' (−' + Math.round((savings / agency18) * 100) + '%)';
      saveEl.style.color = '#059669';
      if (hasDisc) {
        dEl.textContent = 'Скидка −10%: −' + fmt(discAmt) + (state.mode === 'branch' && state.qty < g.discFrom ? ' («Филиал»)' : '');
        dEl.style.color = '#059669';
      } else {
        dEl.textContent = 'Скидка −10% от ' + g.discFrom + ' поз.' + (state.mode === 'branch' ? '' : ' («Филиал» — от 3)');
        dEl.style.color = '#64748B';
      }
      if (ctaEl) ctaEl.textContent = 'Зафиксировать →';
    }

    // Cost of Delay strip
    var daily = g.dailyLoss * state.qty;
    var loss = daily * state.idleDays;
    var payback = Math.max(1, Math.ceil(total / daily));
    document.getElementById('rgeDailyLoss').textContent = fmt(daily);
    document.getElementById('rgeIdleDaysTxt').textContent = state.idleDays + ' дн.';
    document.getElementById('rgeLossAmt').textContent = fmt(loss);
    document.getElementById('rgePayback').textContent = state.deficit ? 'по смете' : (payback + ' дн.');

    var foot = document.getElementById('rgeFootNote');
    if (state.deficit) {
      foot.innerHTML = '<span><strong>Дефицитный профиль:</strong> редкая роль оценивается индивидуально — до договора делаем срез рынка и фиксируем срок от 3–6 недель.</span><span class="rge-foot-tag">Индивидуальный расчёт</span>';
    } else {
      foot.innerHTML = '<span><strong>Стандартный профиль:</strong> фиксированная ставка в договоре, первые 2–3 кандидата с видеоинтервью — через 48 часов (оценка экономии при окладе ~' + Math.round(g.salary / 1000) + ' тыс. ₽/мес).</span><span class="rge-foot-tag">Поэтапная оплата · ЭДО</span>';
    }

    var cta = document.getElementById('rgeCta');
    cta.setAttribute('data-prefill',
      'Региональный подбор · ' + MODE_NAMES[state.mode] + ' · ' + (isRemote ? 'вся РФ удалённо' : state.city) +
      (state.deficit ? (' · дефицитный профиль: ' + state.defName + ' × ' + state.qty + ' (индивидуальная оценка)') : (' · ' + g.short + ' × ' + state.qty + ' · SLA ' + state.sla + ' мес. · ' + fmt(total))) +
''
    );

    renderGradeMenu();
    renderCityMenu();
    renderSlaMenu();
  }

  bindDropdown('rgeGradeDd', 'rgeGradeBtn');
  bindDropdown('rgeCityDd', 'rgeCityBtn');
  bindDropdown('rgeSlaDd', 'rgeSlaBtn');
  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  document.querySelectorAll('.rge-mode-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      state.mode = b.getAttribute('data-rmode');
      document.querySelectorAll('.rge-mode-btn').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      if (state.mode === 'branch' && state.qty < 3) state.qty = 3;
      render();
    });
  });

  document.querySelectorAll('.rge-chip').forEach(function (ch) {
    ch.addEventListener('click', function () {
      state.grade = ch.getAttribute('data-rpreset');
      state.deficit = ch.getAttribute('data-rdef') === '1';
      state.defKey = state.deficit ? (ch.getAttribute('data-rkey') || '') : '';
      state.defName = state.deficit ? ch.textContent.trim() : '';
      state.sla = GRADES[state.grade].slaBase;
      syncPresets();
      render();
    });
  });

  document.getElementById('rgeQtyMinus').addEventListener('click', function () {
    if (state.qty > 1) { state.qty--; render(); }
  });
  document.getElementById('rgeQtyPlus').addEventListener('click', function () {
    if (state.qty < 20) { state.qty++; render(); }
  });
  document.getElementById('rgeIdleRange').addEventListener('input', function (e) {
    state.idleDays = parseInt(e.target.value, 10) || 30;
    render();
  });

  render();
})();