(function() {
  const _globalFormatRub = (typeof window.formatRub === 'function') ? window.formatRub : null;
  const _globalTiers = (typeof tiers !== 'undefined') ? tiers : null;

  function bootExactYana() {
    if (window.__nfExactYanaBooted) return;
    if (!document.getElementById('nfChatPanel') || !document.getElementById('nfChatToggle')) {
      setTimeout(bootExactYana, 150);
      return;
    }
    window.__nfExactYanaBooted = true;

    const formatRub = _globalFormatRub || (n => Number(n || 0).toLocaleString('ru-RU') + ' ₽');
    const tiers = {
      start: { name: 'Линейный / Офисный (Пакет Старт)', price: 45000, lead: '3–7 дней', minM: 1, maxM: 3, stepFee: 7500, discAt: 5, marketAvg: 95000 },
      expert: { name: 'Профильный эксперт (Под ключ)', price: 65000, lead: '3–5 дней', minM: 2, maxM: 6, stepFee: 10000, discAt: 4, marketAvg: 180000 },
      head: { name: 'Руководитель отдела / РОП', price: 110000, lead: '5–10 дней', minM: 3, maxM: 9, stepFee: 12000, discAt: 3, marketAvg: 240000 },
      exec: { name: 'Executive Search / C-Level', price: 160000, lead: '7–14 дней', minM: 4, maxM: 12, stepFee: 15000, discAt: 2, marketAvg: 420000 }
    };
    if (_globalTiers) Object.assign(tiers, _globalTiers);

    // Максимально умный диалоговый чат-бот-куратор Яна (любое кол-во вакансий/чел., Имя Отчество, чёткие ответы)
    const chatPanel = document.getElementById('nfChatPanel');
    const chatToggle = document.getElementById('nfChatToggle');
    const chatClose = document.getElementById('nfChatClose');
    const chatReset = document.getElementById('nfChatReset');
    const chatMsgs = document.getElementById('nfChatMessages');
    const chatForm = document.getElementById('nfChatForm');
    const chatInput = document.getElementById('nfChatInput');
    const chatSuggest = document.getElementById('nfChatSuggest');
    let chatInitialized = false;

    const chatState = {
      step: 'greeting', // greeting -> city -> tier -> active
      userName: '',
      cities: [],
      items: [], // [{ tierKey, label, qty, warrM }]
      appendNext: false,
      channel: 'Telegram',
      contact: ''
    };

    function scrollChatBottom() {
      if (chatMsgs) chatMsgs.scrollTop = chatMsgs.scrollHeight;
    }

    function scrollToElementTop(el) {
      if (!chatMsgs || !el) return;
      const topPos = Math.max(0, el.offsetTop - 10);
      chatMsgs.scrollTop = topPos;
    }

    function clearChatWidgets() {
      chatMsgs?.querySelectorAll('.nf-chat-widget-box').forEach(el => el.remove());
    }

    const YANA_AVATAR_SRC = 'data:image/jpeg;base64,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';
    const chatReplyBar = document.getElementById('nfChatReplyBar');
    const chatReplyAuthor = document.getElementById('nfChatReplyAuthor');
    const chatReplySnippet = document.getElementById('nfChatReplySnippet');
    const chatReplyCancel = document.getElementById('nfChatReplyCancel');
    let chatReplyTarget = null;

    function setReplyTarget(author, rawText) {
      const clean = String(rawText || '').replace(/\s+/g, ' ').trim().slice(0, 140);
      if (!clean) return;
      chatReplyTarget = { author, text: clean };
      if (chatReplyAuthor) chatReplyAuthor.textContent = author === 'Яна' ? 'Ответ на сообщение Яны' : 'Ответ на ваше сообщение';
      if (chatReplySnippet) chatReplySnippet.textContent = clean;
      chatReplyBar?.classList.remove('hidden');
      chatInput?.focus();
    }

    function clearReplyTarget() {
      chatReplyTarget = null;
      chatReplyBar?.classList.add('hidden');
    }

    chatReplyCancel?.addEventListener('click', clearReplyTarget);

    function getMskDayWish() {
      let h = 12;
      try {
        h = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Europe/Moscow', hour: 'numeric', hour12: false }), 10);
        if (Number.isNaN(h)) h = (new Date().getUTCHours() + 3) % 24;
      } catch (e) {
        h = (new Date().getUTCHours() + 3) % 24;
      }
      if (h >= 5 && h < 12) return 'Хорошего вам утра и продуктивного дня!';
      if (h >= 12 && h < 18) return 'Хорошего вам дня!';
      if (h >= 18 && h < 23) return 'Хорошего вам вечера!';
      return 'Доброй ночи и спокойного завершения дня!';
    }

    const REPLY_ICON_SVG = '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>';

    function capitalizeFirstLetter(html) {
      return String(html || '').replace(/^(\s*(?:<[^>]+>\s*)*)([а-яёa-z])/, (_, prefix, ch) => prefix + ch.toUpperCase());
    }

    const YANA_AI_ENDPOINT = ''; // URL вашего ИИ-сервера (Cloudflare Worker / Node.js) при переносе на Тильду
    const YANA_MEM_KEY = 'nf_yana_learning_v1';

    async function askYanaAIServer(userText, contextState) {
      if (!YANA_AI_ENDPOINT) return null;
      try {
        const res = await fetch(YANA_AI_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: userText,
            userName: contextState.userName || '',
            cities: contextState.cities || [],
            items: contextState.items || [],
            channel: contextState.channel || 'Telegram'
          })
        });
        if (!res.ok) return null;
        const data = await res.json();
        return data && typeof data.reply === 'string' && data.reply.trim() ? data : null;
      } catch (e) {
        return null;
      }
    }
    function loadYanaMemory() {
      try {
        const raw = localStorage.getItem(YANA_MEM_KEY);
        return raw ? JSON.parse(raw) : { cities: [], roles: {}, feedback: { up: 0, down: 0 }, synonyms: {} };
      } catch (e) {
        return { cities: [], roles: {}, feedback: { up: 0, down: 0 }, synonyms: {} };
      }
    }
    function saveYanaMemory(mem) {
      try { localStorage.setItem(YANA_MEM_KEY, JSON.stringify(mem)); } catch (e) {}
    }
    function learnFromDialogue(type, payload) {
      const mem = loadYanaMemory();
      if (type === 'role' && payload) {
        mem.roles[payload] = (mem.roles[payload] || 0) + 1;
      } else if (type === 'city' && payload) {
        if (!mem.cities.includes(payload)) mem.cities = [payload, ...mem.cities].slice(0, 5);
      } else if (type === 'rate') {
        if (payload === 'up') mem.feedback.up = (mem.feedback.up || 0) + 1;
        if (payload === 'down') mem.feedback.down = (mem.feedback.down || 0) + 1;
      }
      saveYanaMemory(mem);
      if (YANA_AI_ENDPOINT && type === 'rate') {
        try {
          fetch(YANA_AI_ENDPOINT + '/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rate: payload, items: chatState.items, cities: chatState.cities })
          }).catch(() => {});
        } catch (e) {}
      }
    }

    function addBotBubble(htmlText) {
      const formattedHtml = capitalizeFirstLetter(htmlText);
      const wrap = document.createElement('div');
      wrap.className = 'group flex items-start gap-2';
      wrap.innerHTML = `<img src="${YANA_AVATAR_SRC}" alt="Яна" class="h-7 w-7 shrink-0 rounded-full object-cover object-top border border-[#162024]/15 shadow-xs mt-0.5"><div class="nf-bubble-body min-w-0 flex-1 rounded-2xl rounded-tl-sm border border-[#162024]/10 bg-white px-3 py-2.5 text-[#11171A] shadow-xs leading-snug">${formattedHtml}</div><button type="button" title="Ответить на сообщение" aria-label="Ответить на сообщение" class="nf-msg-reply-btn shrink-0 self-center opacity-0 group-hover:opacity-100 focus:opacity-100 rounded-full p-1 text-slate-400 hover:bg-white hover:text-[#E83E14] transition-all">${REPLY_ICON_SVG}</button>`;
      const plain = wrap.querySelector('.nf-bubble-body')?.textContent || '';
      wrap.querySelector('.nf-msg-reply-btn')?.addEventListener('click', () => setReplyTarget('Яна', plain));
      chatMsgs.appendChild(wrap);
      return wrap;
    }

    function escapeHtml(str) {
      return String(str ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[ch]));
    }

    function addUserBubble(text, replyObj = null) {
      const wrap = document.createElement('div');
      wrap.className = 'group flex items-center justify-end gap-1.5';
      const replyBtn = document.createElement('button');
      replyBtn.type = 'button';
      replyBtn.title = 'Ответить на сообщение';
      replyBtn.setAttribute('aria-label', 'Ответить на сообщение');
      replyBtn.className = 'nf-msg-reply-btn shrink-0 opacity-0 group-hover:opacity-100 focus:opacity-100 rounded-full p-1 text-slate-400 hover:bg-white hover:text-[#E83E14] transition-all';
      replyBtn.innerHTML = REPLY_ICON_SVG;
      const cleanText = String(text ?? '');
      replyBtn.addEventListener('click', () => setReplyTarget('Вы', cleanText));

      const bubble = document.createElement('div');
      bubble.className = 'max-w-[82%] rounded-2xl rounded-tr-sm bg-[#E83E14] px-3.5 py-2 font-medium text-white shadow-xs leading-snug break-words';
      if (replyObj && replyObj.text) {
        const quote = document.createElement('div');
        quote.className = 'mb-1.5 rounded-lg border-l-2 border-white/80 bg-black/15 px-2 py-1 text-[10px] leading-tight text-white/95';
        quote.innerHTML = `<div class="font-bold opacity-90">${escapeHtml(replyObj.author || 'Сообщение')}</div><div class="truncate opacity-85">${escapeHtml(replyObj.text)}</div>`;
        bubble.appendChild(quote);
      }
      const msgSpan = document.createElement('span');
      msgSpan.textContent = cleanText;
      bubble.appendChild(msgSpan);

      wrap.appendChild(replyBtn);
      wrap.appendChild(bubble);
      chatMsgs.appendChild(wrap);
      scrollChatBottom();
    }

    function addChips(options, onSelect) {
      const box = document.createElement('div');
      box.className = 'nf-chat-widget-box flex flex-wrap gap-1.5 pt-0.5';
      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rounded-full border border-[#162024]/15 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#11171A] hover:border-[#E83E14] hover:text-[#E83E14] transition-colors text-left';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          box.remove();
          onSelect(opt);
        });
        box.appendChild(btn);
      });
      chatMsgs.appendChild(box);
    }

    function levenshtein(a, b) {
      const m = a.length, n = b.length;
      if (!m) return n;
      if (!n) return m;
      const dp = Array.from({ length: n + 1 }, (_, j) => j);
      for (let i = 1; i <= m; i++) {
        let prev = dp[0];
        dp[0] = i;
        for (let j = 1; j <= n; j++) {
          const tmp = dp[j];
          dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
          prev = tmp;
        }
      }
      return dp[n];
    }

    const EN_RU_MAP = {
      q:'й', w:'ц', e:'у', r:'к', t:'е', y:'н', u:'г', i:'ш', o:'щ', p:'з', '[':'х', ']':'ъ',
      a:'ф', s:'ы', d:'в', f:'а', g:'п', h:'р', j:'о', k:'л', l:'д', ';':'ж', "'":'э',
      z:'я', x:'ч', c:'с', v:'м', b:'и', n:'т', m:'ь', ',':'б', '.':'ю'
    };
    function fixEnToRuLayout(text) {
      const t = text.trim();
      if (!t || /[а-яё]/i.test(t)) return text;
      if (/\b(ceo|cfo|coo|cto|cmo|cio|hr|hrbp|it|qa|smm|seo|pr|b2b|devops|frontend|backend|fullstack|team\s*lead|tech\s*lead|product|project)\b/i.test(t)) return text;
      return t.toLowerCase().split('').map(ch => EN_RU_MAP[ch] || ch).join('');
    }

    const RU_FIRST_NAMES = [
      'Александр','Александра','Алексей','Алина','Алиса','Алла','Альбина','Анастасия','Анатолий','Ангелина',
      'Андрей','Анна','Антон','Арина','Арсений','Артём','Артур','Богдан','Борис','Вадим',
      'Валентин','Валентина','Валерий','Валерия','Варвара','Василий','Василиса','Вера','Вероника','Виктор',
      'Виктория','Виталий','Владимир','Владислав','Вячеслав','Галина','Геннадий','Георгий','Глеб','Григорий',
      'Гульнара','Дамир','Даниил','Данила','Дарья','Денис','Диана','Динара','Дмитрий','Ева',
      'Евгений','Евгения','Егор','Екатерина','Елена','Елизавета','Жанна','Зарина','Зинаида','Зоя',
      'Иван','Игорь','Илья','Инна','Ирина','Камила','Карина','Кирилл','Константин','Кристина',
      'Ксения','Лариса','Лев','Леонид','Лидия','Любовь','Людмила','Максим','Марат','Маргарита',
      'Марина','Мария','Матвей','Милана','Михаил','Надежда','Наиль','Наталья','Никита','Николай',
      'Нина','Оксана','Олег','Олеся','Ольга','Павел','Пётр','Полина','Раиса','Рамиль',
      'Ренат','Ринат','Роман','Руслан','Рустам','Савелий','Светлана','Семён','Сергей','София',
      'Софья','Станислав','Степан','Тамара','Татьяна','Тимофей','Тимур','Ульяна','Фёдор','Филипп',
      'Эдуард','Эльдар','Юлия','Юрий','Яна','Ярослав','Азамат','Айрат','Аркадий','Всеволод',
      'Ильдар','Ильяс','Мстислав','Ростислав','Рустем','Святослав','Тарас','Элина','Эмилия','Юлиана',
      'Клим','Трофим','Платон','Назар','Елисей','Демид','Мирон','Макар','Гордей','Тихон','Прохор','Ефим','Захар','Игнат',
      'Радмир','Мурат','Карим','Амир','Алишер','Давид','Арсен','Тигран','Самвел','Лада','Злата','Мирослава','Ярослава',
      'Есения','Снежана','Нонна','Нелли','Белла','Эльвира','Регина','Диляра','Лейла','Айгуль','Мадина','Сабина','Виолетта','Агата','Аделина','Алёна'
    ];

    const RU_PATRONYMICS = [
      'Александрович','Александровна','Алексеевич','Алексеевна','Анатольевич','Анатольевна',
      'Андреевич','Андреевна','Антонович','Антоновна','Аркадьевич','Аркадьевна',
      'Артёмович','Артёмовна','Борисович','Борисовна','Вадимович','Вадимовна',
      'Валентинович','Валентиновна','Валерьевич','Валерьевна','Васильевич','Васильевна',
      'Викторович','Викторовна','Витальевич','Витальевна','Владимирович','Владимировна',
      'Владиславович','Владиславовна','Вячеславович','Вячеславовна','Геннадьевич','Геннадьевна',
      'Георгиевич','Георгиевна','Григорьевич','Григорьевна','Данилович','Даниловна',
      'Денисович','Денисовна','Дмитриевич','Дмитриевна','Евгеньевич','Евгеньевна',
      'Егорович','Егоровна','Иванович','Ивановна','Игоревич','Игоревна',
      'Ильич','Ильинична','Кириллович','Кирилловна','Константинович','Константиновна',
      'Леонидович','Леонидовна','Максимович','Максимовна','Михайлович','Михайловна',
      'Николаевич','Николаевна','Олегович','Олеговна','Павлович','Павловна',
      'Петрович','Петровна','Романович','Романовна','Русланович','Руслановна',
      'Семёнович','Семёновна','Сергеевич','Сергеевна','Станиславович','Станиславовна',
      'Степанович','Степановна','Фёдорович','Фёдоровна','Юрьевич','Юрьевна',
      'Ярославович','Ярославовна'
    ];

    const COLLOQUIAL_PATRONYMICS = {
      'саныч':'Александрович','сановна':'Александровна','алексеич':'Алексеевич','сергеич':'Сергеевич',
      'николаич':'Николаевич','михалыч':'Михайлович','палыч':'Павлович','петрович':'Петрович',
      'владимирыч':'Владимирович','андреич':'Андреевич','васильич':'Васильевич','дмитрич':'Дмитриевич',
      'евгеньич':'Евгеньевич','иваныч':'Иванович','игорьич':'Игоревич','юрьич':'Юрьевич','наталя':'Наталья'
    };

    function fuzzyMatchDict(word, dict, isPatronymic = false) {
      const low = word.toLowerCase().replace(/ё/g, 'е');
      if (COLLOQUIAL_PATRONYMICS[low]) {
        const target = COLLOQUIAL_PATRONYMICS[low];
        return { match: target, corrected: target.toLowerCase() !== low, isKnown: true };
      }
      const exact = dict.find(d => d.toLowerCase().replace(/ё/g, 'е') === low);
      if (exact) return { match: exact, corrected: false, isKnown: true };
      if (isPatronymic && /(?:ович|евич|овна|евна|инична)$/i.test(low) && low.length >= 6) {
        return { match: word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(), corrected: false, isKnown: true };
      }
      if (low.length < 3) return { match: word.charAt(0).toUpperCase() + word.slice(1), corrected: false, isKnown: false };
      const maxDist = low.length <= 4 ? 1 : (isPatronymic ? 1 : 2);
      let best = null, bestScore = 99;
      for (const cand of dict) {
        const cLow = cand.toLowerCase().replace(/ё/g, 'е');
        if (Math.abs(cLow.length - low.length) > maxDist) continue;
        const dist = levenshtein(low, cLow);
        if (dist <= maxDist) {
          const score = dist - (cLow[0] === low[0] ? 0.25 : 0);
          if (score < bestScore) { bestScore = score; best = cand; }
        }
      }
      if (best) return { match: best, corrected: true, isKnown: true };
      return { match: word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(), corrected: false, isKnown: false };
    }

    const NON_NAME_WORDS = new Set([
      'тест','проверка','привет','здравствуйте','алло','компания','фирма','организация','бизнес','ооо','ип','ао','пао',
      'вакансия','вакансии','работа','подбор','сотрудник','персонал','менеджер','директор','водитель','грузчик',
      'клиент','заказчик','вопрос','ответ','помощь','консультация','стоимость','цена','прайс','смета','срочно',
      'абракадабра','незнаю','любой','никак','аноним','секрет','человек','люди','город','москва','россия'
    ]);

    function normalizeClientName(raw) {
      const layoutFixed = fixEnToRuLayout(raw);
      const cleaned = layoutFixed
        .replace(/^(здравствуйте|приветствую|привет|добрый\s+(?:день|вечер|утро)|меня\s+зовут|зовут|мо[её]\s+имя|я|это)[,.\s!]*/gi, '')
        .replace(/^(меня\s+зовут|зовут|я|это)[,.\s!]*/gi, '')
        .replace(/[!?.]+$/g, '')
        .trim();
      const rawParts = cleaned.split(/\s+/).filter(w => /^[а-яёa-z\-]{2,}$/i.test(w));
      if (!rawParts.length) return { name: '', wasCorrected: false, isValidName: false };

      if (rawParts.some(p => NON_NAME_WORDS.has(p.toLowerCase().replace(/ё/g, 'е')))) {
        return { name: '', wasCorrected: false, isValidName: false };
      }

      let wasCorrected = layoutFixed !== raw.trim() && !/[а-яё]/i.test(raw);
      const firstRes = fuzzyMatchDict(rawParts[0], RU_FIRST_NAMES);
      if (firstRes.corrected) wasCorrected = true;

      if (rawParts.length === 1) {
        if (!firstRes.isKnown) return { name: '', wasCorrected: false, isValidName: false };
        return { name: firstRes.match, wasCorrected, isValidName: true };
      }

      const secondRes = fuzzyMatchDict(rawParts[1], RU_PATRONYMICS.concat(RU_FIRST_NAMES), true);
      if (secondRes.corrected) wasCorrected = true;
      if (!firstRes.isKnown && !secondRes.isKnown) {
        return { name: '', wasCorrected: false, isValidName: false };
      }
      return { name: `${firstRes.match} ${secondRes.match}`, wasCorrected, isValidName: true };
    }

    function formatDisplayName(raw) {
      return normalizeClientName(raw).name;
    }

    function calcItemEstimate(item, tierTotalQty) {
      const t = tiers[item.tierKey] || tiers.expert;
      const q = Math.max(1, Math.min(999, parseInt(item.qty, 10) || 1));
      const groupQty = Math.max(q, parseInt(tierTotalQty, 10) || q);
      const w = Math.max(t.minM, Math.min(t.maxM, parseInt(item.warrM, 10) || t.minM));
      const extraM = w - t.minM;
      const slaAdd = extraM * t.stepFee;
      const unitPrice = t.price + slaAdd;
      const rawTotal = unitPrice * q;
      const hasDisc = groupQty >= t.discAt;
      const discAmt = hasDisc ? Math.round(rawTotal * 0.10) : 0;
      const total = rawTotal - discAmt;
      const perUnit = Math.round(total / q);
      return { t, tierKey: item.tierKey, label: item.label || t.name, qty: q, groupQty, warrM: w, extraM, slaAdd, unitPrice, rawTotal, hasDisc, discAmt, total, perUnit };
    }

    function calcCartTotals(items) {
      const tierTotals = {};
      items.forEach(item => {
        const key = item.tierKey || 'expert';
        const q = Math.max(1, Math.min(999, parseInt(item.qty, 10) || 1));
        tierTotals[key] = (tierTotals[key] || 0) + q;
      });
      const details = items.map(item => calcItemEstimate(item, tierTotals[item.tierKey || 'expert']));
      const rawTotal = details.reduce((s, d) => s + d.rawTotal, 0);
      const discAmt = details.reduce((s, d) => s + d.discAmt, 0);
      const total = details.reduce((s, d) => s + d.total, 0);
      const totalQty = details.reduce((s, d) => s + d.qty, 0);
      return { details, tierTotals, rawTotal, discAmt, total, totalQty };
    }

    const RU_CITIES = [
      'Москва','Санкт-Петербург','Новосибирск','Екатеринбург','Казань','Нижний Новгород','Красноярск','Челябинск',
      'Самара','Уфа','Ростов-на-Дону','Краснодар','Омск','Воронеж','Пермь','Волгоград',
      'Саратов','Тюмень','Тольятти','Барнаул','Ижевск','Махачкала','Хабаровск','Ульяновск',
      'Иркутск','Владивосток','Ярославль','Кемерово','Томск','Набережные Челны','Оренбург','Новокузнецк',
      'Рязань','Астрахань','Пенза','Липецк','Киров','Чебоксары','Калининград','Тула',
      'Курск','Сочи','Ставрополь','Улан-Удэ','Тверь','Магнитогорск','Иваново','Брянск',
      'Белгород','Сургут','Владимир','Чита','Архангельск','Калуга','Смоленск','Волжский',
      'Якутск','Саранск','Череповец','Вологда','Орёл','Мурманск','Тамбов','Петрозаводск',
      'Грозный','Стерлитамак','Кострома','Нижневартовск','Новороссийск','Йошкар-Ола','Нижний Тагил','Дзержинск',
      'Альметьевск','Нижнекамск','Энгельс','Сызрань','Шахты','Таганрог','Армавир','Анапа',
      'Геленджик','Пятигорск','Кисловодск','Минеральные Воды','Симферополь','Севастополь','Южно-Сахалинск','Петропавловск-Камчатский',
      'Благовещенск','Великий Новгород','Псков','Сыктывкар','Абакан','Элиста','Нальчик','Владикавказ',
      'Черкесск','Майкоп','Магадан','Салехард','Новый Уренгой','Ноябрьск','Ханты-Мансийск','Подмосковье',
      'Химки','Балашиха','Подольск','Мытищи','Красногорск','Королёв','Люберцы','Одинцово',
      'Домодедово','Щёлково','Серпухов','Раменское','Пушкино','Жуковский','Реутов','Зеленоград'
    ];

    function extractAllCities(raw, allowFuzzy = false) {
      const fixedRaw = fixEnToRuLayout(raw);
      const low = fixedRaw.toLowerCase().replace(/ё/g, 'е');
      const found = [];
      const addCity = (c) => { if (c && !found.includes(c)) found.push(c); };

      if (/разных\s+город|нескольких\s+город|по\s+всей\s+(?:рф|россии)|вся\s+рф|по\s+россии|регион\S*\s+рф/.test(low)) addCity('Разные города РФ');
      if (low.includes('удален')) addCity('Удалённо');
      if (/(?:^|[^а-яёa-z])(?:спб|питер[ае]?|ленинград[ае]?)(?=$|[^а-яёa-z])/.test(low)) addCity('Санкт-Петербург');
      if (/(?:^|[^а-яёa-z])мск(?=$|[^а-яёa-z])/.test(low)) addCity('Москва');
      if (/(?:^|[^а-яёa-z])екб(?=$|[^а-яёa-z])/.test(low)) addCity('Екатеринбург');
      if (/(?:^|[^а-яёa-z])нск(?=$|[^а-яёa-z])/.test(low)) addCity('Новосибирск');
      if (/(?:^|[^а-яёa-z])крд(?=$|[^а-яёa-z])/.test(low)) addCity('Краснодар');

      // Direct / inflected match against 110+ cities
      RU_CITIES.forEach(c => {
        const cLow = c.toLowerCase().replace(/ё/g, 'е');
        if (cLow.length <= 4) {
          const base = cLow.replace(/[аяь]$/, '');
          const re = new RegExp(`(?:^|[^а-яё])${base}[аяеуойи]{0,2}(?=$|[^а-яё])`, 'i');
          if (re.test(low)) addCity(c);
        } else {
          const stem = cLow.slice(0, cLow.length - 1);
          const re = new RegExp(`(?:^|[^а-яё])${stem}[а-яё]{0,3}(?=$|[^а-яё])`, 'i');
          if (re.test(low)) addCity(c);
        }
      });

      // Explicit "г. <word>" / "в городе <word>" or fuzzy matching on city tokens
      const cityStop = new Set(['разных','россии','страны','области','московской','регионах','удаленно','удалённо','привет','здравствуйте','спасибо','пожалуйста','вакансия','вакансии','человек','нужен','нужна','нужны','ищу','ищем']);
      const explicitMatches = [...fixedRaw.matchAll(/(?:^|[\s,])(?:г\.|город[еа]?)\s+([А-ЯЁа-яё\-]{3,})/gi)];
      explicitMatches.forEach(m => {
        const token = m[1].toLowerCase().replace(/ё/g, 'е');
        if (cityStop.has(token)) return;
        let best = null, bestScore = 99;
        RU_CITIES.forEach(c => {
          const cLow = c.toLowerCase().replace(/ё/g, 'е');
          const d = levenshtein(token, cLow);
          const maxD = token.length <= 4 ? 1 : 2;
          if (d <= maxD && d < bestScore) { bestScore = d; best = c; }
        });
        addCity(best || (m[1].charAt(0).toUpperCase() + m[1].slice(1)));
      });

      if (allowFuzzy || !found.length) {
        const tokens = low.split(/[^а-яё\-]+/).filter(t => t.length >= 5 && !cityStop.has(t));
        tokens.forEach(tok => {
          // Only fuzzy-match tokens that are not already obvious role/service words
          if (/менеджер|водител|погруз|грузчик|директор|начальник|бухгалтер|инженер|программ|администр|специал|сотрудн|персонал|гарант|стоим|скольк|прайс/.test(tok)) return;
          let best = null, bestScore = 99;
          RU_CITIES.forEach(c => {
            const cLow = c.toLowerCase().replace(/ё/g, 'е');
            if (Math.abs(cLow.length - tok.length) > 2) return;
            const d = levenshtein(tok, cLow);
            if (d <= 2) {
              const score = d - (cLow[0] === tok[0] ? 0.25 : 0);
              if (score < bestScore) { bestScore = score; best = c; }
            }
          });
          if (best) addCity(best);
        });
      }

      return found;
    }

    function wordsToNumbers(text) {
      const map = {
        'один': '1', 'одного': '1', 'одну': '1',
        'два': '2', 'двух': '2', 'две': '2', 'пару': '2',
        'три': '3', 'трёх': '3', 'трех': '3',
        'четыре': '4', 'четырёх': '4', 'четырех': '4',
        'пять': '5', 'пятерых': '5',
        'шесть': '6', 'шестерых': '6',
        'семь': '7', 'семерых': '7',
        'восемь': '8', 'девять': '9', 'десять': '10',
        'пятнадцать': '15', 'двадцать': '20', 'тридцать': '30', 'сорок': '40', 'пятьдесят': '50', 'сто': '100'
      };
      let out = text.toLowerCase();
      Object.entries(map).forEach(([w, n]) => {
        out = out.replace(new RegExp(`(^|\\s)${w}(?=\\s|$|[.,;!?])`, 'g'), `$1${n}`);
      });
      return out;
    }

    function expandRoleAbbreviations(text) {
      let out = ' ' + String(text || '') + ' ';
      const rules = [
        [/(^|[^а-яёa-z0-9])бизнес[-\s]+асс?(?:ист(?:ент\S*)?)?(?=$|[^а-яёa-z0-9])/gi, '$1бизнес-ассистент'],
        [/(^|[^а-яёa-z0-9])бизнес[-\s]+ан(?:ал(?:итик\S*)?)?(?=$|[^а-яёa-z0-9])/gi, '$1бизнес-аналитик'],
        [/(^|[^а-яёa-z0-9])дир(?:ектор\S*)?\s+по\s+раз(?:в(?:ит\S*)?)?(?=$|[^а-яёa-z0-9])/gi, '$1директор по развитию'],
        [/(^|[^а-яёa-z0-9])дир(?:ектор\S*)?\s+по\s+марк(?:ет\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1директор по маркетингу'],
        [/(^|[^а-яёa-z0-9])дир(?:ектор\S*)?\s+по\s+перс(?:он\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1директор по персоналу'],
        [/(^|[^а-яёa-z0-9])дир(?:ектор\S*)?\s+по\s+прод(?:аж\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1директор по продажам'],
        [/(^|[^а-яёa-z0-9])фин\.?\s*дир(?:ектор\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1финансовый директор'],
        [/(^|[^а-яёa-z0-9])ком\.?\s*дир(?:ектор\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1коммерческий директор'],
        [/(^|[^а-яёa-z0-9])ген\.?\s*дир(?:ектор\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1генеральный директор'],
        [/(^|[^а-яёa-z0-9])тех\.?\s*дир(?:ектор\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1технический директор'],
        [/(^|[^а-яёa-z0-9])исп\.?\s*дир(?:ектор\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1исполнительный директор'],
        [/(^|[^а-яёa-z0-9])опер\.?\s*дир(?:ектор\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1операционный директор'],
        [/(^|[^а-яёa-z0-9])нач\.?\s+склад\S*(?=$|[^а-яёa-z0-9])/gi, '$1начальник склада'],
        [/(^|[^а-яёa-z0-9])нач\.?\s+отд(?:ел\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1начальник отдела'],
        [/(^|[^а-яёa-z0-9])нач\.?\s+цех\S*(?=$|[^а-яёa-z0-9])/gi, '$1начальник цеха'],
        [/(^|[^а-яёa-z0-9])нач\.?\s+произв(?:одств\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1начальник производства'],
        [/(^|[^а-яёa-z0-9])рук\.?\s+отд(?:ел\S*)?\s+прод(?:аж\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1руководитель отдела продаж'],
        [/(^|[^а-яёa-z0-9])рук\.?\s+отд(?:ел\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1руководитель отдела'],
        [/(^|[^а-яёa-z0-9])рук\.?\s+проект\S*(?=$|[^а-яёa-z0-9])/gi, '$1руководитель проекта'],
        [/(^|[^а-яёa-z0-9])пом\.?\s+рук(?:оводител\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1помощник руководителя'],
        [/(^|[^а-яёa-z0-9])сис\.?\s*адм(?:ин\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1системный администратор'],
        [/(^|[^а-яёa-z0-9])менедж(?:ер\S*)?\s+по\s+прод(?:аж\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1менеджер по продажам'],
        [/(^|[^а-яёa-z0-9])менедж(?:ер\S*)?\s+по\s+зак(?:уп\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1менеджер по закупкам'],
        [/(^|[^а-яёa-z0-9])менедж(?:ер\S*)?\s+мп(?=$|[^а-яёa-z0-9])/gi, '$1менеджер маркетплейсов'],
        [/(^|[^а-яёa-z0-9])гл(?:ав)?\.?\s*бух(?:галтер\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1главный бухгалтер'],
        [/(^|[^а-яёa-z0-9])гл(?:ав)?\.?\s*инж(?:енер\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1главный инженер'],
        [/(^|[^а-яёa-z0-9])офис[-\s]*мен(?:еджер\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1офис-менеджер'],
        [/(^|[^а-яёa-z0-9])вод\.?\s+погр(?:уз\S*)?(?=$|[^а-яёa-z0-9])/gi, '$1водитель погрузчика'],
        [/(^|[^а-яёa-z0-9])опер(?:атор\S*)?\s+чпу(?=$|[^а-яёa-z0-9])/gi, '$1оператор чпу'],
        [/(^|[^а-яёa-z0-9])админ(?=$|[^а-яёa-z0-9])/gi, '$1администратор'],
        [/(^|[^а-яёa-z0-9])бух(?=$|[^а-яёa-z0-9])/gi, '$1бухгалтер'],
        [/(^|[^а-яёa-z0-9])програм(?=$|[^а-яёa-z0-9])/gi, '$1программист'],
        [/(^|[^а-яёa-z0-9])маркетол(?=$|[^а-яёa-z0-9])/gi, '$1маркетолог'],
        [/(^|[^а-яёa-z0-9])рекрут(?=$|[^а-яёa-z0-9])/gi, '$1рекрутер']
      ];
      rules.forEach(([re, rep]) => { out = out.replace(re, rep); });
      const ROLE_TYPO_DICT = [
        'бухгалтер','менеджер','директор','руководитель','начальник','программист','разработчик',
        'кладовщик','грузчик','водитель','оператор','рекрутер','маркетолог','аналитик',
        'инженер','юрист','экономист','финансист','логист','дизайнер','администратор',
        'ассистент','секретарь','кассир','продавец','сварщик','токарь','слесарь',
        'монтажник','экспедитор','комплектовщик','упаковщик','курьер','повар','официант',
        'фармацевт','архитектор','конструктор','технолог','сметчик','механик','электрик',
        'энергетик','супервайзер','товаровед','кадровик','переводчик','специалист','эксперт',
        'коммерческий','финансовый','генеральный','технический','исполнительный','операционный','главный'
      ];
      out = out.replace(/[а-яё]{5,}/gi, (tok) => {
        const low = tok.toLowerCase().replace(/ё/g, 'е');
        if (/^(?:здравств|спасиб|пожал|привет|покаж|подскаж|расскаж|скольк|договор|гарант|стоимо|ваканс|сотруд|персон|подбор|услов|вопрос|помощ|работ|оплат|срочн|быстр|компа|фирм|офис|москв|питер|казан|самар|росси|через|после|перед|около|более|менее)/.test(low)) return tok;
        if (ROLE_TYPO_DICT.some(w => low.startsWith(w.slice(0, Math.min(w.length, low.length))))) return tok;
        const stem = low.replace(/(?:ов|ев|ей|ам|ям|ом|ем|ами|ями|ах|ях|а|у|е|ы|и|я|ю)$/, '');
        const maxD = stem.length <= 6 ? 1 : 2;
        let best = null, bestScore = 99;
        for (const cand of ROLE_TYPO_DICT) {
          const d = Math.min(levenshtein(low, cand), levenshtein(stem, cand), levenshtein(stem, cand.replace(/ь$/, '')));
          if (d <= maxD && (d <= 1 || cand[0] === low[0])) {
            const score = d - (cand[0] === low[0] ? 0.3 : 0);
            if (score < bestScore) { bestScore = score; best = cand; }
          }
        }
        return best || tok;
      });
      return out.trim();
    }

    const ROLE_PATTERNS = [
      {
        re: /коммерческ\S*\s+директор\S*|исполнительн\S*\s+директор\S*|финансов\S*\s+директор\S*|операционн\S*\s+директор\S*|техническ\S*\s+директор\S*|генеральн\S*\s+директор\S*|директор\S*\s+по\s+[а-яё\-]+|директор\S*\s+[а-яё\-]+|гендиректор\S*|директор\S*|cfo\b|ceo\b|coo\b|cto\b|cmo\b|cio\b|топ-?менеджер\S*|c-level|exec\S*/gi,
        key: 'exec', label: 'Топ-менеджер / C-Level'
      },
      {
        re: /руководител\S*\s+отдела?\s+[а-яё\-]+|руководител\S*\s+направлен\S*|руководител\S*\s+проект\S*|руководител\S*\s+групп\S*|руководител\S*\s+служб\S*|начальник\S*\s+отдела?\s*[а-яё\-]*|начальник\S*\s+цех\S*|начальник\S*\s+производств\S*|начальник\S*\s+склад\S*|начальник\S*\s+участк\S*|заведующ\S*\s+склад\S*|завсклад\S*|главн\S*\s+бухгалтер\S*|главн\S*\s+инженер\S*|главн\S*\s+энергетик\S*|главн\S*\s+технолог\S*|главн\S*\s+врач\S*|главбух\S*|главврач\S*|роп(?=$|[^а-яёa-z0-9])|руководител\S*|начальник\S*|тимлид\S*|team\s*lead\S*|tech\s*lead\S*|head\s+of\s+\S+|заведующ\S*|управляющ\S*|супервайзер\S*|шеф-?повар\S*|су-?шеф\S*|арт-?директор\S*|прораб\S*|мастер\S*\s+цех\S*|мастер\S*\s+участк\S*|бригадир\S*/gi,
        key: 'head', label: 'Руководитель / РОП'
      },
      {
        re: /оператор\S*\s+(?:станк\S*\s+с\s+)?чпу(?=$|[^а-яёa-z0-9])|менеджер\S*\s+по\s+продаж\S*|менеджер\S*\s+по\s+закуп\S*|менеджер\S*\s+по\s+работе\s+с\s+клиент\S*|менеджер\S*\s+маркетплейс\S*|менеджер\S*\s+проект\S*|менеджер\S*\s+по\s+[а-яё\-]+|аккаунт-?менеджер\S*|категорийн\S*\s+менеджер\S*|тендерн\S*\s+специалист\S*|торгов\S*\s+представител\S*|бизнес-?аналитик\S*|продуктов\S*\s+аналитик\S*|продакт-?менеджер\S*|product\s*manager\S*|project\s*manager\S*|бизнес-?ассистент\S*|личн\S*\s+помощник\S*|помощник\S*\s+руководител\S*|системн\S*\s+администратор\S*|программист\S*\s*1[сc]?|специалист\S*\s+1[сc]|1[сc]-?программист\S*|hr-?менеджер\S*|hr-?бизнес\S*|hrbp\b|специалист\S*\s+по\s+кадрам\S*|контент-?менеджер\S*|бренд-?менеджер\S*|pr-?менеджер\S*|ивент-?менеджер\S*|менеджер\S*|продажник\S*|байер\S*|b2b\S*|моп(?=$|[^а-яёa-z0-9])|программист\S*|разработчик\S*|фронтенд\S*|бэкенд\S*|фулстек\S*|frontend\S*|backend\S*|fullstack\S*|devops\S*|тестировщик\S*|qa\b|сисадмин\S*|аналитик\S*|data\s*scientist\S*|scrum\S*|дизайнер\S*|ux\/?ui\S*|верстальщик\S*|it-?специалист\S*|маркетолог\S*|директолог\S*|таргетолог\S*|контекстолог\S*|smm\S*|seo\S*|копирайтер\S*|бухгалтер\S*|финансист\S*|экономист\S*|аудитор\S*|казначе\S*|юрист\S*|юрисконсульт\S*|адвокат\S*|комплаенс\S*|инженер\S*|сметчик\S*|проектировщик\S*|архитектор\S*|конструктор\S*|технолог\S*|геодезист\S*|энергетик\S*|механик\S*|электрик\S*|кипиа(?=$|[^а-яёa-z0-9])|логист\S*|декларант\S*|товаровед\S*|врач\S*|терапевт\S*|стоматолог\S*|фармацевт\S*|провизор\S*|ветеринар\S*|рекрутер\S*|кадровик\S*|методолог\S*|бизнес-?тренер\S*|переводчик\S*|эксперт\S*|специалист\S*/gi,
        key: 'expert', label: 'Профильный эксперт'
      },
      {
        re: /водител\S*\s+(?:электро|авто)?погрузчик\S*(?:\s*\(?карщик\S*\)?)?|водител\S*\s+штабел[её]р\S*|карщик\S*|водител\S*[-–\s]+экспедитор\S*|водител\S*\s+категори\S*\s+[a-eа-е0-9\/]+|водител\S*\s+кат\.?\s*[a-eа-е0-9\/]+|сотрудник\S*\s+на\s+склад\S*|работник\S*\s+склад\S*|линейн\S*(?:\s*\/\s*офисн\S*)?(?:\s+персонал\S*)?|офис-?менеджер\S*|продавец-?консультант\S*|менеджер\S*\s+торгов\S*\s+зал\S*|грузчик\S*|кладовщик\S*|комплектовщик\S*|стикеровщик\S*|упаковщик\S*|сортировщик\S*|водител\S*|экспедитор\S*|курьер\S*|оператор\S*|диспетчер\S*|официант\S*|бармен\S*|бариста\S*|повар\S*|кондитер\S*|пекарь\S*|хостес\S*|администратор\S*|ресепшионист\S*|секретар\S*|делопроизводител\S*|кассир\S*|продавец\S*|консультант\S*|мерчендайзер\S*|промоутер\S*|медсестр\S*|фельдшер\S*|санитар\S*|шве[яейю]\S*|портн\S*|токар\S*|фрезеровщик\S*|сварщик\S*|слесар\S*|монтажник\S*|стропальщик\S*|машинист\S*(?:\s+[а-яё\-]+){0,3}|крановщик\S*|автокрановщик\S*|экскаваторщик\S*|бульдозерист\S*|тракторист\S*|такелажник\S*|бетонщик\S*|арматурщик\S*|каменщик\S*|штукатур\S*|маляр\S*|плотник\S*|кровельщик\S*|наладчик\S*|дефектоскопист\S*|разнорабоч\S*|рабоч\S*|подсобник\S*|уборщиц\S*|клинер\S*|охранник\S*|вахт[её]р\S*|горничн\S*/gi,
        key: 'start', label: 'Линейный / офисный персонал'
      }
    ];

    function inferRoleLabel(matchedText, fallbackLabel) {
      const cleanMatched = matchedText.replace(/[.,;:!?)]+$/g, '').trim();
      const cl = cleanMatched.toLowerCase();
      if (cl === 'hrbp') return 'HRBP';
      if (cl === 'роп' || /руководител\S*\s+отдела?\s+продаж/.test(cl)) return 'РОП';
      if (/водител\S*\s+(?:электро|авто)?погрузчик|водител\S*\s+штабел|карщик/.test(cl)) return 'Водитель погрузчика (карщик)';
      if (/водител\S*[-–\s]+экспедитор/.test(cl)) return 'Водитель-экспедитор';
      if (/начальник\S*\s+склад|заведующ\S*\s+склад|завсклад/.test(cl)) return 'Начальник склада';
      if (/закуп/.test(cl)) return 'Менеджеры по закупкам';
      if (/продаж|продажник|моп/.test(cl)) return 'Менеджеры по продажам';
      if (/менеджер\S*\s+по\s+персонал/.test(cl)) return 'Менеджер по персоналу';
      if (/главбух|главн\S*\s+бух/.test(cl)) return 'Главный бухгалтер';
      if (/роп|руководител\S*\s+отдела?\s+продаж/.test(cl)) return 'РОП';
      if (/руководител|начальник|заведующ|управляющ/.test(cl)) {
        const niceHead = cleanMatched;
        return niceHead ? niceHead.charAt(0).toUpperCase() + niceHead.slice(1) : 'Руководители';
      }
      if (/грузчик/.test(cl)) return 'Грузчики';
      if (/кладовщ/.test(cl)) return 'Кладовщики';
      if (/комплектовщ/.test(cl)) return 'Комплектовщики';
      if (/машинист/.test(cl)) return cleanMatched.charAt(0).toUpperCase() + cleanMatched.slice(1);
      if (/водител/.test(cl)) return 'Водители';
      if (/оператор\S*\s+(?:станк\S*\s+с\s+)?чпу/.test(cl)) return 'Оператор ЧПУ';
      if (/бизнес-?ассистент/.test(cl)) return 'Бизнес-ассистент';
      if (/бизнес-?аналитик/.test(cl)) return 'Бизнес-аналитик';
      if (/оператор/.test(cl)) return 'Операторы';
      if (/сотрудник\S*\s+на\s+склад|работник\S*\s+склад/.test(cl)) return 'Сотрудники на склад';
      if (/бухгалтер/.test(cl)) return 'Бухгалтеры';
      if (/юрист|юрисконсульт/.test(cl)) return 'Юристы';
      if (/1[сc]/.test(cl)) return 'Специалисты 1С';
      if (/программист|разработ|фронтенд|бэкенд|фулстек|devops|qa|тестировщик/.test(cl)) return 'IT-специалисты';
      if (/директор|cfo|ceo|coo|cto/.test(cl)) return cleanMatched.charAt(0).toUpperCase() + cleanMatched.slice(1);
      const nice = cleanMatched;
      return nice ? nice.charAt(0).toUpperCase() + nice.slice(1) : fallbackLabel;
    }

    function parseMultiPositions(raw) {
      const noSelfIntro = String(raw || '')
        .replace(/(?:^|[,.!?]\s*)(?:я|сам\s+я|мы|работаю)\s+(?:ген\.?\s*директор\S*|директор\S*|руководител\S*|начальник\S*|собственник\S*|владел\S*|hr\S*|рекрутер\S*|менеджер\S*|бухгалтер\S*|администратор\S*)(?=\s*[,;.]|\s+(?:ищ|нуж|подскаж|хоч|план|нам|мне))/gi, ' ')
        .replace(/\d{1,2}\)\s+/g, ' ')
        .replace(/(?:^|\n)\s*\d{1,2}\.\s+/g, ' ');
      const spacedDots = noSelfIntro.replace(/([а-яёa-z0-9])\.(?=[а-яёa-z])/gi, '$1. ');
      const normalized = wordsToNumbers(expandRoleAbbreviations(spacedDots))
        .replace(/\b\d{4,}\b/g, ' ')
        .replace(/45\s?000|65\s?000|110\s?000|160\s?000/g, ' ')
        .replace(/10\s?%/g, ' ');

      let explicitWarr = null;
      const wMatch = normalized.match(/(?:гарант\S*\s*(?:на\s*)?|sla\s*)?(\d{1,2})\s*(?:мес|м\.)/);
      if (wMatch) explicitWarr = parseInt(wMatch[1], 10);
      else if (normalized.includes('год')) explicitWarr = 12;

      const cleaned = normalized.replace(/(\d{1,2})\s*(?:мес|м\.)/g, ' ');

      // 1. Collect all non-overlapping role spans across the entire sentence with leading word-boundary check
      const roleMatches = [];
      const occupied = new Array(cleaned.length).fill(false);

      ROLE_PATTERNS.forEach(pat => {
        const re = new RegExp(pat.re.source, 'gi');
        let m;
        while ((m = re.exec(cleaned)) !== null) {
          const start = m.index;
          const end = start + m[0].length;
          const prevChar = start > 0 ? cleaned[start - 1] : '';
          if (/[а-яёa-z0-9\-]/i.test(prevChar)) continue;
          if (pat.key === 'head' && /помощник\S*\s+$/.test(cleaned.slice(Math.max(0, start - 20), start))) continue;
          let overlap = false;
          for (let i = start; i < end; i++) {
            if (occupied[i]) { overlap = true; break; }
          }
          if (!overlap) {
            for (let i = start; i < end; i++) occupied[i] = true;
            roleMatches.push({
              start, end,
              key: pat.key,
              label: inferRoleLabel(m[0], pat.label),
              qty: 1,
              qtyInferred: true,
              isFallbackRole: false
            });
          }
        }
      });

      // 1b. Universal fallback: capture any rare profession not in dictionary paired with a number (e.g. "2 сомелье", "3 стеклодува"), even alongside known roles!
      const stopNouns = new Set([
        'чел','человек','человека','людей','сотрудник','сотрудника','сотрудников','вакансия','вакансии','вакансий','вакансию',
        'позиция','позиции','позиций','позицию','город','города','городе','городах','руб','рубль','рубля','рублей','тыс','тысяч','тысяча','миллион',
        'минут','минуты','минута','часа','часов','день','дня','дней','неделя','недели','недель','месяц','месяца','месяцев','год','года','году','лет','квартал','квартала',
        'этап','этапа','этапов','шаг','шага','шагов','вариант','варианта','вариантов','вопрос','вопроса','вопросов','офис','офиса','офисов','филиал','филиала','филиалов','магазин','магазина','магазине','магазинов','магазины','склад','склада','складе','складов','отдел','отдела','отделе','отделов','клиника','клиники','клинике','клиник','салон','салона','салоне','салонов','ресторан','ресторана','ресторане','кафе','цех','цеха','цехе','завод','завода','заводе','точка','точки','точку','точек','зал','зала','зале','объект','объекта','объекте','объектов','площадка','площадки','сети','сеть','компании','компанию','бизнес','бизнеса',
        'смена','смены','смен','штук','штуки','мест','места','место','процент','процента','процентов','раза','раз','оклад','оклада','зарплата','зарплаты',
        'кандидат','кандидата','кандидатов','финалист','финалиста','финалистов','анкет','анкета','анкеты','отклик','отклика','откликов','профиль','профиля','профилей',
        'досье','резюме','договор','договора','смета','сметы','тариф','тарифа','пакет','пакета','уровень','уровня','телефон','номер','номера',
        'есть','было','будет','стало','может','хочу','хотим','будем','давайте','скажем',
        'нужен','нужна','нужны','надо','найти','ищем','подбор','подобрать','можно','стоит','цена','прайс','всего','итого','плюс','также','через','около','более','менее',
        'коммерческий','финансовый','генеральный','технический','исполнительный','операционный','главный','старший','младший','ведущий'
      ]);
      const cityLowerSet = new Set(RU_CITIES.map(c => c.toLowerCase().replace(/ё/g, 'е')));
      const addRare = (rStart, rEnd, wordRaw, numRaw) => {
        for (let i = rStart; i < rEnd; i++) { if (occupied[i]) return; }
        const word = wordRaw.toLowerCase().replace(/ё/g, 'е');
        if (stopNouns.has(word) || cityLowerSet.has(word)) return;
        for (let i = rStart; i < rEnd; i++) occupied[i] = true;
        roleMatches.push({
          start: rStart,
          end: rEnd,
          key: 'expert',
          label: wordRaw.charAt(0).toUpperCase() + wordRaw.slice(1),
          qty: Math.max(1, parseInt(numRaw, 10)),
          qtyInferred: false,
          isFallbackRole: true
        });
      };
      const rareRe = /(?:^|\s)(\d{1,3})\s+([а-яёa-z\-]{4,})(?=\s|$|[.,;!?])/gi;
      let rm;
      while ((rm = rareRe.exec(cleaned)) !== null) {
        const numStart = rm.index + rm[0].indexOf(rm[1]);
        addRare(numStart, rm.index + rm[0].length, rm[2], rm[1]);
      }
      const rarePostRe = /(?:^|\s)([а-яёa-z\-]{4,})\s+(\d{1,3})(?=\s|$|[.,;!?])/gi;
      while ((rm = rarePostRe.exec(cleaned)) !== null) {
        const wStart = rm.index + rm[0].indexOf(rm[1]);
        addRare(wStart, rm.index + rm[0].length, rm[1], rm[2]);
      }

      // 1c. Clause-level fallback: capture rare/custom specializations (e.g. "машинист башенного крана", "сомелье") while rejecting cities, intents, names, and service phrases
      const clauseRe = /[^,;\n.]+/g;
      const intentOrServiceRe = /(?:рассчита|расч[её]т|стоимост|цен[ауы]|прайс|смет[ауы]|тариф|скидк|срок[аи]?|гаранти|продл|добав|контакт|остав|позвон|напис|связ|безнал|эдо|договор|ндс|предоплат|этап|отзыв|кейс|привет|здравств|спасиб|регион|город|удален|удалён|вся\s+рф|подмосков|област)/i;
      let cm;
      while ((cm = clauseRe.exec(cleaned)) !== null) {
        const segStart = cm.index;
        const segEnd = segStart + cm[0].length;
        if (roleMatches.some(r => r.start < segEnd && r.end > segStart)) continue;
        const subParts = cm[0].split(/\s+(?:и|а\s+также|плюс)\s+/i);
        let cursor = segStart;
        for (const subRaw of subParts) {
          const subIdx = cleaned.indexOf(subRaw, cursor);
          if (subIdx < 0) continue;
          cursor = subIdx + subRaw.length;
          if (roleMatches.some(r => r.start < cursor && r.end > subIdx)) continue;
          let cand = subRaw.trim();
          for (let pass = 0; pass < 3; pass++) {
            cand = cand
              .replace(/^(?:нам|мне|ещ[её]|добав(?:ь|ить)?|нуж(?:ен|на|ны|но)|ищ(?:ем|у)|найти|подобрать|требу(?:ется|ются)|ваканси[яию]|позици[яию]|в\s+штат|срочно|пожалуйста|и|а)\s+/i, '')
              .trim();
          }
          cand = cand
            .replace(/(?:^|\s)\d{1,3}\s*(?:чел\.?|человек\S*|сотрудник\S*|позиц\S*|ваканс\S*)?(?=\s|$)/gi, ' ')
            .replace(/\b(?:чел\.?|человек\S*|срочно|пожалуйста|в\s+штат|по\s+рф|рф|в\s+москв\S*|в\s+спб|удален\S*|удалён\S*)\b/gi, ' ')
            .replace(/[\/]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
          const candLow = cand.toLowerCase().replace(/ё/g, 'е');
          const nonRolePhrase = /^(?:привет|здравствуй\S*|добр\S*|спасибо|пожалуйста|да|нет|ок|окей|хорошо|понятно|ладно|давай\S*|сколько|когда|какие|почему|зачем|можно|есть|стоит|цена|прайс|гаранти\S*|договор\S*|смета|расчет|расчёт|контакты?|позвонить|написать|оставить|регион\S*|город\S*|москва|россия|игорь|иван|максим|александр|дмитрий|сергей|алексей|андрей|елена|ольга|наталья|татьяна|анна|мария|екатерина|яна|павел|роман|владимир|николай|михаил|денис|антон|артем|илья|кирилл|виктор|евгений|юрий|олег|вадим|руслан|тимур|станислав|константин|валерий|борис|глеб|никита|егор|светлана|ирина|юлия|анастасия|дарья|ксения|виктория|полина|алина|людмила|галина|лариса|валентина|надежда|любовь|вера|марина|оксана)$/i;
          if (
            cand.length >= 4 &&
            /[а-яёa-z]{4,}/i.test(cand) &&
            !intentOrServiceRe.test(candLow) &&
            !nonRolePhrase.test(candLow) &&
            !stopNouns.has(candLow) &&
            !cityLowerSet.has(candLow) &&
            !/\?/.test(subRaw)
          ) {
            const numInSub = subRaw.match(/\b(\d{1,3})\b/);
            const qtyVal = numInSub ? Math.max(1, parseInt(numInSub[1], 10)) : 1;
            roleMatches.push({
              start: subIdx,
              end: cursor,
              key: /машинист|крановщ|тракторист|рабоч|грузч|сварщ|слесар|монтажник|стропальщ|уборщ|охранник|курьер|повар|кассир|продавец/i.test(candLow) ? 'start' : 'expert',
              label: cand.charAt(0).toUpperCase() + cand.slice(1),
              qty: qtyVal,
              qtyInferred: !numInSub,
              isFallbackRole: true
            });
          }
        }
      }

      if (!roleMatches.length) return [];
      roleMatches.sort((a, b) => a.start - b.start);

      // 2. Collect all standalone numbers
      const numMatches = [];
      const numRe = /(?:^|\s)(\d{1,3})(?=\s|$|[.,;!?])/g;
      let nm;
      while ((nm = numRe.exec(cleaned)) !== null) {
        const numStr = nm[1];
        const idx = nm.index + nm[0].indexOf(numStr);
        const end = idx + numStr.length;
        if (occupied[idx]) continue;
        const after = cleaned.slice(end, end + 15).toLowerCase();
        const hasChelovek = /^\s*(?:чел|человек|сотруд|позиц|ваканс)/.test(after);
        numMatches.push({ idx, end, val: Math.max(1, parseInt(numStr, 10)), hasChelovek, used: false });
      }

      // 3. Bind each number to the right role (supports both "2 грузчика" and "оператор чпу 1")
      const startsWithRole = numMatches.length > 0 && roleMatches[0].start < numMatches[0].idx;
      numMatches.forEach(num => {
        const prevRole = [...roleMatches].reverse().find(r => !r.isFallbackRole && r.end <= num.idx && (num.idx - r.end) <= 26 && r.qtyInferred && !/[,;.]/.test(cleaned.slice(r.end, num.idx)));
        const nextRole = roleMatches.find(r => !r.isFallbackRole && r.start >= num.end && (r.start - num.end) <= 26 && r.qtyInferred && !/[,;.]/.test(cleaned.slice(num.end, r.start)));
        const preferPrev = prevRole && (num.hasChelovek || !nextRole || (startsWithRole && !prevRole.isFallbackRole));
        if (preferPrev) {
          prevRole.qty = num.val;
          prevRole.qtyInferred = false;
          num.used = true;
          return;
        }
        if (nextRole) {
          nextRole.qty = num.val;
          nextRole.qtyInferred = false;
          num.used = true;
          return;
        }
        const prevRoleFallback = [...roleMatches].reverse().find(r => !r.isFallbackRole && r.end <= num.idx && r.qtyInferred);
        if (prevRoleFallback) {
          prevRoleFallback.qty = num.val;
          prevRoleFallback.qtyInferred = false;
          num.used = true;
        }
      });

      // 4. Deduplicate identical role labels in the same message (e.g., "водитель погрузчика называют иначе карщик")
      const merged = [];
      roleMatches.forEach(r => {
        const existing = merged.find(x => x.label === r.label && x.key === r.key);
        if (existing) {
          if (existing.qtyInferred && !r.qtyInferred) {
            existing.qty = r.qty;
            existing.qtyInferred = false;
          } else if (!existing.qtyInferred && !r.qtyInferred) {
            existing.qty += r.qty;
          }
        } else {
          merged.push(r);
        }
      });

      return merged.map(r => {
        const t = tiers[r.key];
        const warrM = explicitWarr ? Math.max(t.minM, Math.min(t.maxM, explicitWarr)) : t.minM;
        return { tierKey: r.key, label: r.label, qty: r.qty, qtyInferred: r.qtyInferred, isFallbackRole: r.isFallbackRole, warrM };
      });
    }

    const ROLE_INFLECTION_RULES = [
      { re: /^водитель погрузчика \(карщик\)$/i, sg: 'Водитель погрузчика (карщик)', pl: 'Водители погрузчика (карщики)' },
      { re: /^водитель-экспедитор$/i, sg: 'Водитель-экспедитор', pl: 'Водители-экспедиторы' },
      { re: /^водител/i, sg: 'Водитель', pl: 'Водители' },
      { re: /^грузчик/i, sg: 'Грузчик', pl: 'Грузчики' },
      { re: /^кладовщ/i, sg: 'Кладовщик', pl: 'Кладовщики' },
      { re: /^комплектовщ/i, sg: 'Комплектовщик', pl: 'Комплектовщики' },
      { re: /^начальник склада$/i, sg: 'Начальник склада', pl: 'Начальники склада' },
      { re: /^главный бухгалтер$/i, sg: 'Главный бухгалтер', pl: 'Главные бухгалтеры' },
      { re: /^бухгалтер/i, sg: 'Бухгалтер', pl: 'Бухгалтеры' },
      { re: /^менеджер\S* по продажам$/i, sg: 'Менеджер по продажам', pl: 'Менеджеры по продажам' },
      { re: /^менеджер\S* по закупкам$/i, sg: 'Менеджер по закупкам', pl: 'Менеджеры по закупкам' },
      { re: /^менеджер\S* по персоналу$/i, sg: 'Менеджер по персоналу', pl: 'Менеджеры по персоналу' },
      { re: /^менеджер\S* маркетплейс/i, sg: 'Менеджер маркетплейсов', pl: 'Менеджеры маркетплейсов' },
      { re: /^офис-?менеджер/i, sg: 'Офис-менеджер', pl: 'Офис-менеджеры' },
      { re: /^hr-?менеджер/i, sg: 'HR-менеджер', pl: 'HR-менеджеры' },
      { re: /^менеджер/i, sg: 'Менеджер', pl: 'Менеджеры' },
      { re: /^роп$/i, sg: 'РОП', pl: 'РОПы' },
      { re: /^hrbp$/i, sg: 'HRBP', pl: 'HRBP' },
      { re: /^оператор чпу$/i, sg: 'Оператор ЧПУ', pl: 'Операторы ЧПУ' },
      { re: /^оператор/i, sg: 'Оператор', pl: 'Операторы' },
      { re: /^бизнес-?ассистент/i, sg: 'Бизнес-ассистент', pl: 'Бизнес-ассистенты' },
      { re: /^бизнес-?аналитик/i, sg: 'Бизнес-аналитик', pl: 'Бизнес-аналитики' },
      { re: /^аналитик/i, sg: 'Аналитик', pl: 'Аналитики' },
      { re: /^ассистент/i, sg: 'Ассистент', pl: 'Ассистенты' },
      { re: /^сотрудник\S* на склад/i, sg: 'Сотрудник на склад', pl: 'Сотрудники на склад' },
      { re: /^юрист/i, sg: 'Юрист', pl: 'Юристы' },
      { re: /^специалист\S* 1[сc]$/i, sg: 'Специалист 1С', pl: 'Специалисты 1С' },
      { re: /^it-?специалист/i, sg: 'IT-специалист', pl: 'IT-специалисты' },
      { re: /^специалист/i, sg: 'Специалист', pl: 'Специалисты' },
      { re: /^маркетолог/i, sg: 'Маркетолог', pl: 'Маркетологи' },
      { re: /^руководител/i, sg: 'Руководитель', pl: 'Руководители' },
      { re: /^инженер/i, sg: 'Инженер', pl: 'Инженеры' },
      { re: /^сварщик/i, sg: 'Сварщик', pl: 'Сварщики' },
      { re: /^токар/i, sg: 'Токарь', pl: 'Токари' },
      { re: /^слесар/i, sg: 'Слесарь', pl: 'Слесари' },
      { re: /^курьер/i, sg: 'Курьер', pl: 'Курьеры' },
      { re: /^кассир/i, sg: 'Кассир', pl: 'Кассиры' },
      { re: /^продав(?:ец|ц)/i, sg: 'Продавец', pl: 'Продавцы' },
      { re: /^повар/i, sg: 'Повар', pl: 'Повара' },
      { re: /^официант/i, sg: 'Официант', pl: 'Официанты' },
      { re: /^администратор/i, sg: 'Администратор', pl: 'Администраторы' },
      { re: /^уборщиц/i, sg: 'Уборщица', pl: 'Уборщицы' },
      { re: /^охранник/i, sg: 'Охранник', pl: 'Охранники' },
      { re: /^упаковщик/i, sg: 'Упаковщик', pl: 'Упаковщики' },
      { re: /^стикеровщик/i, sg: 'Стикеровщик', pl: 'Стикеровщики' },
      { re: /^сортировщик/i, sg: 'Сортировщик', pl: 'Сортировщики' },
      { re: /^дизайнер/i, sg: 'Дизайнер', pl: 'Дизайнеры' },
      { re: /^рекрутер/i, sg: 'Рекрутер', pl: 'Рекрутеры' },
      { re: /^логист/i, sg: 'Логист', pl: 'Логисты' },
      { re: /^экономист/i, sg: 'Экономист', pl: 'Экономисты' },
      { re: /^финансист/i, sg: 'Финансист', pl: 'Финансисты' },
      { re: /^сметчик/i, sg: 'Сметчик', pl: 'Сметчики' },
      { re: /^технолог/i, sg: 'Технолог', pl: 'Технологи' },
      { re: /^механик/i, sg: 'Механик', pl: 'Механики' },
      { re: /^электрик/i, sg: 'Электрик', pl: 'Электрики' },
      { re: /^врач/i, sg: 'Врач', pl: 'Врачи' }
    ];

    function formatRoleForQty(label, qty) {
      const clean = String(label || '').trim();
      if (!clean) return clean;
      const isPl = Number(qty) > 1;
      for (const rule of ROLE_INFLECTION_RULES) {
        if (rule.re.test(clean)) return isPl ? rule.pl : rule.sg;
      }
      if (/^машинист\b/i.test(clean)) {
        return isPl ? clean.replace(/^машинист\S*/i, 'Машинисты') : clean.replace(/^машинист\S*/i, 'Машинист');
      }
      if (/директор$/i.test(clean)) {
        const prefix = clean.slice(0, -8).trim();
        if (!isPl) return clean;
        const plPrefix = prefix.replace(/ий$/i, 'ие').replace(/ый$/i, 'ые').replace(/ой$/i, 'ые');
        return (plPrefix ? plPrefix + ' ' : '') + 'директора';
      }
      if (/[еоиу]$|бариста$/i.test(clean) && !/(?:ец|ист|ор|ер|арь)$/i.test(clean)) {
        return clean;
      }
      let sg = clean;
      if (/ов$/i.test(sg) && sg.length > 5) sg = sg.slice(0, -2);
      else if (/ей$/i.test(sg) && sg.length > 5) sg = sg.slice(0, -2) + 'ь';
      else if (/([ая])$/i.test(sg) && !/(?:щица|ница|иста|истка|ова|ева)$/i.test(sg) && sg.length > 4) {
        sg = sg.slice(0, -1);
      } else if (/([ыи])$/i.test(sg) && sg.length > 4) {
        const base = sg.slice(0, -1);
        sg = /[гкхжшщч]$/.test(base) ? base : base;
      }
      if (!isPl) return sg;
      if (/ец$/i.test(sg)) return sg.slice(0, -2) + 'цы';
      if (/ь$/i.test(sg)) return sg.slice(0, -1) + 'и';
      if (/[ая]$/i.test(sg)) return sg.slice(0, -1) + 'ы';
      if (/[гкхжшщч]$/i.test(sg)) return sg + 'и';
      if (/[бвдзлмнпрстфц]$/i.test(sg)) return sg + 'ы';
      return sg;
    }

    function renderCartSummaryCard(items) {
      const cart = calcCartTotals(items);
      if (!cart.details.length) return null;

      const first = cart.details[0];
      state.tier = first.tierKey;
      state.qty = Math.min(20, first.qty);
      state.warrM = first.warrM;
      renderCalculator();

      const rowsHtml = cart.details.map(d => `
        <div class="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <div class="min-w-0">
            <div class="font-bold text-white truncate">${escapeHtml(formatRoleForQty(d.label, d.qty))} × ${d.qty} чел.</div>
            <div class="text-[10px] text-slate-400 tabular-nums">${formatRub(d.unitPrice)}/чел. · ${d.warrM} мес. SLA${d.hasDisc ? ' · <span class="text-emerald-300">−10%</span>' : ''}</div>
          </div>
          <div class="font-extrabold text-[#F5F1E8] tabular-nums shrink-0">${formatRub(d.total)}</div>
        </div>
      `).join('');

      const cityLine = chatState.cities.length ? ` · ${chatState.cities.join(', ')}` : '';
      const card = document.createElement('div');
      card.className = 'rounded-xl border border-white/15 bg-dark-glass-grid p-3 text-[#F5F1E8] shadow-md space-y-2';
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
          <span class="text-[10px] font-bold uppercase tracking-wider text-[#FF9E85]">Смета${escapeHtml(cityLine)}</span>
          ${cart.discAmt > 0 ? `<span class="rounded bg-emerald-500/20 border border-emerald-400/40 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">Скидка −${formatRub(cart.discAmt)}</span>` : ''}
        </div>
        <div class="space-y-1.5 text-[11px]">${rowsHtml}</div>
        <div class="border-t border-white/10 pt-2 flex items-end justify-between">
          <div>
            <div class="text-[10px] text-slate-400">Позиций: ${cart.details.length} · Всего: ${cart.totalQty} чел.</div>
            ${cart.discAmt > 0 ? `<div class="text-[11px] text-slate-400 line-through tabular-nums">${formatRub(cart.rawTotal)}</div>` : ''}
          </div>
          <div class="text-lg font-black text-white tabular-nums">${formatRub(cart.total)}</div>
        </div>
        ${(() => {
          if (cart.discAmt > 0) return '';
          const near = cart.details
            .filter(d => d.groupQty < d.t.discAt)
            .sort((a, b) => (a.t.discAt - a.groupQty) - (b.t.discAt - b.groupQty))[0];
          if (!near) return '';
          const need = near.t.discAt - near.groupQty;
          return `<div class="rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] leading-snug text-emerald-200/95">Кстати, добавьте ещё <b>${need} чел.</b> категории «${escapeHtml(near.t.name.split(' (')[0])}» (всего от ${near.t.discAt} чел.) — и сработает скидка <b>−10%</b> на эту категорию.</div>`;
        })()}
      `;
      chatMsgs.appendChild(card);
      return card;
    }

    function addInlineNameCard() {
      const card = document.createElement('div');
      card.className = 'nf-chat-widget-box rounded-xl border border-[#162024]/12 bg-white p-3 shadow-xs space-y-2';
      card.innerHTML = `
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Как к вам обращаться?</div>
        <div class="flex gap-1.5">
          <input type="text" class="nf-name-inp flex-1 rounded-lg border border-[#162024]/15 bg-[#F7F6F2] px-2.5 py-1.5 text-[16px] sm:text-xs text-[#11171A] focus:border-[#E83E14] focus:outline-none" placeholder="Ваше имя">
          <button type="button" class="nf-name-btn shrink-0 rounded-lg bg-[#11171A] px-3 py-1.5 text-[11px] font-bold text-[#F5F1E8] hover:bg-[#E83E14] transition-colors">Далее →</button>
        </div>
      `;
      chatMsgs.appendChild(card);
      const inp = card.querySelector('.nf-name-inp');
      const btn = card.querySelector('.nf-name-btn');
      const submitName = () => {
        const name = (inp.value || '').trim();
        if (!name) return;
        const check = normalizeClientName(name);
        if (!check.isValidName) {
          let err = card.querySelector('.nf-name-err');
          if (!err) {
            err = document.createElement('div');
            err.className = 'nf-name-err text-[10px] font-medium text-[#E83E14]';
            card.appendChild(err);
          }
          err.textContent = 'Введите, пожалуйста, ваше имя (например: Игорь или Анна).';
          inp.focus();
          return;
        }
        card.remove();
        handleUserInput(name);
      };
      inp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        const formatted = capitalizeNameAndCompany(e.target.value);
        if (e.target.value !== formatted) {
          e.target.value = formatted;
          if (typeof pos === 'number') e.target.setSelectionRange(pos, pos);
        }
      });
      btn.addEventListener('click', submitName);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submitName(); } });
    }

    function addInlineContactCard() {
      const card = document.createElement('div');
      card.className = 'nf-chat-widget-box rounded-xl border border-white/15 bg-dark-glass-grid p-3 text-[#F5F1E8] shadow-md space-y-2';
      card.innerHTML = `
        <div class="text-[10px] font-bold uppercase tracking-wider text-[#FF9E85]">Куда направить смету и первые профили?</div>
        <div class="flex gap-1.5">
          <button type="button" data-ch="Telegram" class="nf-ch-btn flex-1 rounded-lg border border-[#E83E14] bg-[#E83E14]/20 py-1 text-[10px] font-bold text-white">Telegram</button>
          <button type="button" data-ch="MAX" class="nf-ch-btn flex-1 rounded-lg border border-white/15 bg-white/5 py-1 text-[10px] font-semibold text-slate-300">MAX</button>
          <button type="button" data-ch="Звонок" class="nf-ch-btn flex-1 rounded-lg border border-white/15 bg-white/5 py-1 text-[10px] font-semibold text-slate-300">Звонок</button>
        </div>
        <input type="text" class="nf-cont-name w-full rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[16px] sm:text-xs text-white placeholder-slate-400 focus:border-[#E83E14] focus:outline-none" placeholder="Ваше имя">
        <div class="flex gap-1.5">
          <input type="text" class="nf-cont-inp flex-1 min-w-0 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[16px] sm:text-xs text-white placeholder-slate-400 focus:border-[#E83E14] focus:outline-none" placeholder="@username или +7 999 123-45-67">
          <button type="button" class="nf-cont-btn shrink-0 rounded-lg bg-[#E83E14] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#FF4F24] transition-colors">Отправить</button>
        </div>
        <label class="flex items-start gap-2 cursor-pointer text-[10px] text-slate-300 leading-snug select-none">
          <input type="checkbox" class="nf-cont-consent mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-white/25 accent-[#E83E14] cursor-pointer">
          <span>Согласен(а) на обработку персональных данных и принимаю <a href="https://hrnewformat.ru/privacy" target="_blank" rel="noopener" class="underline hover:text-white">политику конфиденциальности</a></span>
        </label>
        <div class="nf-cont-err hidden text-[10px] font-medium text-[#FF9E85]"></div>
      `;
      chatMsgs.appendChild(card);

      const nameInp = card.querySelector('.nf-cont-name');
      const inp = card.querySelector('.nf-cont-inp');
      const btn = card.querySelector('.nf-cont-btn');
      const errEl = card.querySelector('.nf-cont-err');
      const consentEl = card.querySelector('.nf-cont-consent');

      if (chatState.userName) {
        nameInp.value = chatState.userName;
      }

      nameInp.addEventListener('input', (e) => {
        errEl.classList.add('hidden');
        const pos = e.target.selectionStart;
        const formatted = capitalizeNameAndCompany(e.target.value);
        if (e.target.value !== formatted) {
          e.target.value = formatted;
          if (typeof pos === 'number') e.target.setSelectionRange(pos, pos);
        }
      });

      const syncChatPlaceholder = () => {
        if (chatState.channel === 'Telegram') inp.placeholder = '@username или +7 999 123-45-67';
        else inp.placeholder = 'Например: +7 999 123-45-67';
        errEl.classList.add('hidden');
        inp.value = formatSmartContact(inp.value, chatState.channel === 'Telegram');
      };
      syncChatPlaceholder();

      inp.addEventListener('input', (e) => {
        errEl.classList.add('hidden');
        const formatted = formatSmartContact(e.target.value, chatState.channel === 'Telegram');
        if (e.target.value !== formatted) e.target.value = formatted;
      });

      card.querySelectorAll('.nf-ch-btn').forEach(b => {
        b.addEventListener('click', () => {
          chatState.channel = b.dataset.ch;
          card.querySelectorAll('.nf-ch-btn').forEach(x => {
            x.className = x === b
              ? 'nf-ch-btn flex-1 rounded-lg border border-[#E83E14] bg-[#E83E14]/20 py-1 text-[10px] font-bold text-white'
              : 'nf-ch-btn flex-1 rounded-lg border border-white/15 bg-white/5 py-1 text-[10px] font-semibold text-slate-300';
          });
          syncChatPlaceholder();
        });
      });

      const submitContact = () => {
        const rawName = (nameInp.value || '').trim();
        const nameCheck = normalizeClientName(rawName);
        const val = (inp.value || '').trim();

        if (!rawName || !nameCheck.isValidName) {
          errEl.textContent = 'Введите, пожалуйста, ваше имя (например: Игорь или Анна).';
          errEl.classList.remove('hidden');
          nameInp.focus();
          return;
        }
        if (!isValidSmartContact(val, chatState.channel)) {
          errEl.textContent = chatState.channel === 'Telegram'
            ? 'Укажите @username или полный номер телефона (+7 999 123-45-67).'
            : 'Введите полный номер телефона (10 цифр после +7 или 8).';
          errEl.classList.remove('hidden');
          inp.focus();
          return;
        }
        if (!consentEl?.checked) {
          errEl.textContent = 'Отметьте согласие на обработку персональных данных.';
          errEl.classList.remove('hidden');
          return;
        }

        const cleanName = nameCheck.displayName || rawName;
        chatState.userName = cleanName;
        chatState.contact = val;
        if (typeof window.nfSendLead === 'function') {
          try {
            const _cart = (typeof calcCartTotals === 'function') ? calcCartTotals(chatState.items) : { totalQty: 0, total: 0, discAmt: 0, details: [] };
            const _itemsList = Array.isArray(chatState.items) ? chatState.items : [];
            const _itemsTxt = _itemsList.length
              ? _itemsList.map(it => {
                  const _t = (tiers && tiers[it.tierKey]) ? tiers[it.tierKey] : null;
                  const _roleName = it.label || it.name || (_t ? _t.name : '') || it.tierKey || 'Позиция';
                  const _q = it.qty || 1;
                  const _w = it.warrM || (_t ? _t.minM : '');
                  return _roleName + ' — ' + _q + ' чел.' + (_w ? ' (гарантия ' + _w + ' мес.)' : '');
                }).join(', ')
              : '';
            const _cities = Array.isArray(chatState.cities) && chatState.cities.length
              ? chatState.cities.join(', ')
              : (chatState.city || '');
            const _ctxParts = [];
            if (_cart.totalQty > 0) {
              _ctxParts.push('Смета: ' + formatRub(_cart.total) + ' (' + _cart.totalQty + ' чел.)');
            }
            if (_cart.discAmt > 0) {
              _ctxParts.push('Скидка: −' + formatRub(_cart.discAmt));
            }
            if (_cities) {
              _ctxParts.push('Город: ' + _cities);
            }
            window.nfSendLead({
              source: 'Чат-бот Яна',
              name: cleanName,
              contact: val,
              channel: chatState.channel || '',
              vacancy: _itemsTxt || (chatState.lastQuery || ''),
              context: _ctxParts.join(' | ')
            });
          } catch (_e) {}
        }
        card.remove();
        addUserBubble(`${cleanName} · ${chatState.channel}: ${val}`);
        showBotTyping(() => {
          const namePrefix = `${cleanName}, всё записала!`;
          const cart = calcCartTotals(chatState.items);
          const estText = cart.totalQty > 0
            ? ` Смету на <b>${formatRub(cart.total)}</b> (${cart.totalQty} чел.) закрепила за вашим запросом.`
            : '';
          addBotBubble(`${namePrefix}${estText} Передала куратору — скоро выйдем на связь в <b>${escapeHtml(chatState.channel)}</b>. Подскажите, могу ли я ещё чем-нибудь помочь, или остались вопросы? Если на этом всё — ${getMskDayWish().toLowerCase()}`);
          addRatingWidget();
        });
      };
      btn.addEventListener('click', submitContact);
      nameInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!(inp.value || '').trim()) inp.focus();
          else submitContact();
        }
      });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submitContact(); } });
    }

    function addWarrantyConfiguratorCard() {
      if (!chatState.items.length) return;
      const draft = chatState.items.map(it => ({ ...it }));
      const card = document.createElement('div');
      card.className = 'nf-chat-widget-box rounded-xl border border-white/15 bg-dark-glass-grid p-3 text-[#F5F1E8] shadow-md space-y-2.5';

      const renderInner = () => {
        const total = calcCartTotals(draft).total;
        const rows = draft.map((it, idx) => {
          const t = tiers[it.tierKey];
          const pills = [];
          for (let m = t.minM; m <= t.maxM; m++) {
            const active = it.warrM === m;
            const cls = active
              ? 'border-[#E83E14] bg-[#E83E14] text-white'
              : 'border-white/15 bg-white/[0.06] text-slate-300 hover:border-white/40';
            pills.push(`<button type="button" data-idx="${idx}" data-m="${m}" class="nf-warr-pill rounded-lg border px-2 py-1 text-[10px] font-bold transition-colors ${cls}">${m} мес.${m === t.minM ? ' (база)' : ''}</button>`);
          }
          return `
            <div class="rounded-lg border border-white/10 bg-white/[0.04] p-2 space-y-1.5">
              <div class="flex items-center justify-between gap-2 text-[11px]">
                <span class="font-bold text-white truncate">${escapeHtml(formatRoleForQty(it.label, it.qty))} × ${it.qty} чел.</span>
                <span class="text-[10px] text-slate-400 shrink-0">+${formatRub(t.stepFee)}/мес.</span>
              </div>
              <div class="flex flex-wrap gap-1">${pills.join('')}</div>
            </div>
          `;
        }).join('');

        card.innerHTML = `
          <div class="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#FF9E85]">Настройка гарантии SLA</span>
            <button type="button" id="nfWarrMaxAll" class="text-[10px] font-semibold text-emerald-300 hover:underline">Максимум на все</button>
          </div>
          <div class="space-y-2 max-h-48 overflow-y-auto pr-0.5">${rows}</div>
          <div class="border-t border-white/10 pt-2 flex items-center justify-between gap-2">
            <div>
              <div class="text-[9px] uppercase tracking-wider text-slate-400">Новая сумма</div>
              <div class="text-sm font-black text-white tabular-nums">${formatRub(total)}</div>
            </div>
            <button type="button" id="nfWarrApply" class="rounded-lg bg-[#E83E14] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#D0320B] transition-colors">Применить</button>
          </div>
        `;

        card.querySelectorAll('.nf-warr-pill').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = parseInt(btn.dataset.idx, 10);
            const m = parseInt(btn.dataset.m, 10);
            draft[i].warrM = m;
            renderInner();
          });
        });

        card.querySelector('#nfWarrMaxAll')?.addEventListener('click', () => {
          draft.forEach(it => { it.warrM = tiers[it.tierKey].maxM; });
          renderInner();
        });

        card.querySelector('#nfWarrApply')?.addEventListener('click', () => {
          chatState.items = draft;
          card.remove();
          showBotTyping(() => {
            const lead = addBotBubble('Готово! Пересчитала смету с выбранными вами сроками гарантии SLA по каждой должности:');
            renderCartSummaryCard(chatState.items);
            addChips(['Добавить ещё вакансию', 'Оставить контакт'], handleChipChoice);
            scrollToElementTop(lead);
          }, 1200);
        });
      };

      renderInner();
      chatMsgs.appendChild(card);
      scrollChatBottom();
    }

    function addRatingWidget() {
      const box = document.createElement('div');
      box.className = 'nf-chat-widget-box rounded-xl border border-[#162024]/10 bg-white px-3 py-2 flex items-center justify-between gap-2';
      box.innerHTML = `
        <span class="text-[11px] font-medium text-slate-500">Была ли консультация полезной?</span>
        <div class="flex items-center gap-1.5">
          <button type="button" data-rate="up" class="nf-rate-btn rounded-lg border border-[#162024]/10 px-2 py-1 text-xs hover:border-emerald-400 hover:bg-emerald-50 transition">👍</button>
          <button type="button" data-rate="down" class="nf-rate-btn rounded-lg border border-[#162024]/10 px-2 py-1 text-xs hover:border-rose-300 hover:bg-rose-50 transition">👎</button>
        </div>
      `;
      chatMsgs.appendChild(box);
      box.querySelectorAll('.nf-rate-btn').forEach(b => {
        b.addEventListener('click', () => {
          learnFromDialogue('rate', b.dataset.rate);
          box.innerHTML = `<span class="text-[11px] font-semibold text-emerald-700">✓ Спасибо за оценку! Учла в работе и всегда на связи.</span>`;
        });
      });
    }

    function showBotTyping(cb, delayMs = 1850) {
      isBotTyping = true;
      const statusEl = document.getElementById('nfChatStatus');
      if (statusEl) statusEl.textContent = 'Яна печатает…';
      const typing = document.createElement('div');
      typing.className = 'flex items-center gap-2 pt-0.5';
      typing.innerHTML = `<img src="${YANA_AVATAR_SRC}" alt="Яна" class="h-6 w-6 shrink-0 rounded-full object-cover object-top border border-[#162024]/15 shadow-xs"><div class="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-[#162024]/10 bg-white/90 px-3 py-2 shadow-xs"><span class="text-[11px] font-medium text-slate-500">Яна печатает</span><span class="inline-flex items-center gap-1"><span class="nf-typing-dot h-1.5 w-1.5 rounded-full bg-[#E83E14]"></span><span class="nf-typing-dot h-1.5 w-1.5 rounded-full bg-[#E83E14]" style="animation-delay:0.15s"></span><span class="nf-typing-dot h-1.5 w-1.5 rounded-full bg-[#E83E14]" style="animation-delay:0.3s"></span></span></div>`;
      chatMsgs.appendChild(typing);
      scrollChatBottom();
      setTimeout(() => {
        typing.remove();
        isBotTyping = false;
        if (statusEl) statusEl.textContent = 'Онлайн · на связи и рада помочь';
        const firstNewIdx = chatMsgs.children.length;
        cb();
        const firstNewEl = chatMsgs.children[firstNewIdx];
        if (firstNewEl) {
          requestAnimationFrame(() => scrollToElementTop(firstNewEl));
        }
      }, delayMs);
    }

    function answerContextualIntent(rawText) {
      const q = rawText.toLowerCase();
      const namePrefix = chatState.userName ? `${escapeHtml(chatState.userName)}, ` : '';
      const cart = calcCartTotals(chatState.items);

      if (/точн\S* сумм|вс[ейё]\s*(мо|запрос|смет|итог)|общ\S* сумм|итого\s*сколько|сколько\s*(в\s*)?итог|весь\s*запрос|вместе\s*сколько/.test(q)) {
        if (cart.details.length > 0) {
          const lead = addBotBubble(`${namePrefix}итого по всему вашему запросу: <b>${formatRub(cart.total)}</b> за <b>${cart.totalQty} чел.</b>${cart.discAmt > 0 ? ` (уже со скидкой −${formatRub(cart.discAmt)})` : ''}.`);
          renderCartSummaryCard(chatState.items);
          addChips(['Продлить гарантию', 'Как происходит оплата?', 'Оставить контакт'], handleChipChoice);
          scrollToElementTop(lead);
          return true;
        }
      }

      if (/дорог|высок\S*\s+цен|больш\S*\s+бюджет|не\s*потяну|кусает|многовато|конкурент\S*\s+дешев|у\s*других\s+дешев|почему\s+так\s+дорог/.test(q)) {
        if (cart.details.length > 0) {
          const baseOnly = calcCartTotals(chatState.items.map(it => ({ ...it, warrM: tiers[it.tierKey].minM })));
          const slaSaving = cart.total - baseOnly.total;
          const slaHint = slaSaving > 0
            ? ` Если выбрать базовую гарантию вместо расширенной, смета сразу снизится на <b>${formatRub(slaSaving)}</b> (до <b>${formatRub(baseOnly.total)}</b>).`
            : '';
          addBotBubble(`${namePrefix}понимаю, сумма весомая. Но мы не берём 15–25% от годового оклада (один руководитель на рынке часто стоит 300–500 тыс. ₽), а оплата делится на <b>2 этапа</b>.${slaHint} Можно также запускать вакансии поэтапно — начать с 1–2 самых горящих.`);
          addChips(slaSaving > 0 ? ['Базовая гарантия (дешевле)', 'Как происходит оплата?', 'Оставить контакт'] : ['Как происходит оплата?', 'Запустить 1–2 ключевые роли', 'Оставить контакт'], handleChipChoice);
        } else {
          addBotBubble(`${namePrefix}мы фиксируем цену от 45 000 ₽ в договоре без процентов от оклада — на рынке агентств это в 2–3 раза выгоднее классических 15–25% от годового дохода. Оплата в 2 этапа: старт + результат после выхода сотрудника.`);
          addChips(['Рассчитать стоимость', 'Оставить контакт'], handleChipChoice);
        }
        return true;
      }

      if (/сами\s+найм|сами\s+поищ|свой\s+hr|свой\s+рекрутер|на\s+hh|на\s+хх|на\s+авито|зачем\s+агентств|зачем\s+вы/.test(q)) {
        addBotBubble(`${namePrefix}самостоятельный найм забирает 25–40 часов времени руководителя и HR на разбор сотен откликов и платный доступ к базам. Мы берём на себя отсев 97% анкет через STAR-интервью и закрытую базу 38 759+ профилей — вы смотрите только 3–5 лучших финалистов.`);
        addChips(['Сроки и гарантия', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/подума|посовет|согласоват|не\s+сейчас|позже|пока\s+не\s+готов/.test(q)) {
        addBotBubble(`${namePrefix}конечно, решение должно быть взвешенным. Могу зафиксировать текущий расчёт и направить вам короткое КП/смету в Telegram или MAX — его удобно показать партнёру или директору.`);
        addInlineContactCard();
        return true;
      }

      if (/не\s+подойд|уволит|кинете|обман|риск|боюсь|сомнева|а\s+вдруг/.test(q)) {
        addBotBubble(`${namePrefix}все риски закрыты договором (ОГРНИП 326385000027148, ЭДО, NDA) и гарантией бесплатной замены до 12 месяцев. По нашей статистике <b>96%</b> кандидатов успешно проходят испытательный срок, а если кто-то не справится — заменим бесплатно.`);
        addChips(['Как происходит оплата?', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/долго|быстрее|срочно|вчера|горит|ждать\s+не\s+можем/.test(q)) {
        addBotBubble(`${namePrefix}первых проверенных финалистов с HR-досье показываем <b>уже через 48 часов</b>, а типовые коммерческие и офисные позиции закрываем от 7 дней (средний цикл — 14 дней).`);
        addChips(['Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/скидк|дешевл|уступ|акци|бонус/.test(q)) {
        if (cart.details.length > 0) {
          const tips = cart.details.map(d => d.hasDisc
            ? `«${escapeHtml(formatRoleForQty(d.label, d.qty))}» (${d.qty} чел., всего в категории ${d.groupQty} чел.): скидка <b>−10%</b> уже применена (−${formatRub(d.discAmt)})`
            : `«${escapeHtml(formatRoleForQty(d.label, d.qty))}» (${d.qty} чел., в категории ${d.groupQty} из ${d.t.discAt} чел.): скидка <b>−10%</b> включается от ${d.t.discAt} чел.`
          ).join('; ');
          addBotBubble(`${namePrefix}${tips}. Подскажите, остались ли ещё вопросы по расчёту?`);
        } else {
          addBotBubble(`${namePrefix}да, действует скидка <b>−10%</b> на весь расчёт от 5 линейных сотрудников, от 4 экспертов, от 3 руководителей или от 2 C-Level позиций. Посчитать стоимость под вашу задачу?`);
        }
        addChips(['Рассчитать стоимость', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/(?:оплат|этап|предоплат|постоплат|договор|ндс|усн|(?<![а-яё])ип(?![а-яё])|эдо|nda|безнал|(?<![а-яё])сч[её]т|юридическ)/.test(q)) {
        addBotBubble(`${namePrefix}работаем официально (ОГРНИП 326385000027148), по ЭДО и NDA. Смета фиксируется в договоре без привязки к окладу, оплата — в 2 этапа (старт + результат после выхода). Остались ли ещё вопросы по условиям?`);
        addChips(['Сроки и гарантия', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/откуда|источник|канал|где\s+ищет|как\s+ищет/.test(q)) {
        addBotBubble(`Ищем по закрытой базе из <b>38 759+ проверенных анкет</b>, через целевой сорсинг и профильные сообщества, а затем отсеиваем до 97% лишних откликов через STAR-интервью. Могу ли я ещё чем-нибудь помочь или рассчитать смету?`);
        addChips(['Рассчитать стоимость', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/отлича|други[хм]\s*агентств|почему\s*(?:вы|вас|к\s*вам|выбира)|преимуществ/.test(q)) {
        addBotBubble(`${namePrefix}главные отличия HR NEW FORMAT:<br>• <b>Фикс в рублях от 45 000 ₽</b> вместо 15–20% от годового оклада.<br>• <b>Первые финалисты за 48 часов</b> с HR-досье и записью видеоинтервью (средний срок закрытия — 14 дней).<br>• <b>Настраиваемая гарантия до 12 мес.</b> с бесплатной заменой и <b>оплатой в 2 этапа по договору</b>.<br>• <b>База 38 759+ анкет</b> и отсев до 97% лишних откликов по STAR.<br>Для какой позиции сделать расчёт?`);
        addChips(['Рассчитать стоимость', 'Сроки и гарантия', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/как\s*отбира|отбор|как\s*ищете|откуда\s*(?:бер|наход)|метод|star|скрининг|отсев|проверяете/.test(q)) {
        addBotBubble(`${namePrefix}ищем по закрытой базе из <b>38 759+ проверенных профилей</b> и целевому сорсингу на профильных площадках. Каждого кандидата проводим через <b>STAR-интервью и кейсы</b> — отсеиваем до 97% нерелевантных откликов, чтобы вы смотрели только 3–5 сильных финалистов с HR-досье. На какую позицию сейчас важнее всего найти человека?`);
        addChips(['Рассчитать стоимость', 'Сроки и гарантия', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/срок|быстр|когда|48|сколько\s*дн|процесс|этап/.test(q)) {
        addBotBubble(`${namePrefix}первых финалистов с HR-досье показываем <b>уже через 48 часов</b>, средний цикл закрытия — 14 дней. Подскажите, на какую позицию сейчас важнее всего найти человека?`);
        addChips(['Рассчитать стоимость', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/гарант|замен|уйд[её]т|не\s*пройд|испытат|sla|продл/.test(q)) {
        addBotBubble(`${namePrefix}гарантия бесплатной замены фиксируется в договоре: от 1–3 мес. (линейный) до 4–12 мес. (Executive). Если сотрудник не пройдёт испытательный срок — заменим бесплатно. Подсказать точную стоимость или продлить срок?`);
        if (cart.details.length > 0) {
          addChips(['Расширить гарантию на весь расчёт', 'Оставить контакт'], handleChipChoice);
        } else {
          addChips(['Рассчитать стоимость', 'Оставить контакт'], handleChipChoice);
        }
        return true;
      }

      if (/(?:отправ\S*|переда\S*|скин\S*|направ\S*)(?:\s+\S+){0,2}\s+куратор|куратор\S*\s+(?:отправ|переда)|(?:отправ\S*|переда\S*)\s+(?:расч[её]т|смет|заявк)/.test(q)) {
        if (chatState.contact) {
          addBotBubble(`${namePrefix}ваш контакт (${escapeHtml(chatState.contact)}) уже сохранён — передала расчёт куратору, скоро выйдем на связь в <b>${escapeHtml(chatState.channel)}</b>.`);
        } else {
          addBotBubble(`${namePrefix}для отправки расчёта куратору нужны ваши контакты. Укажите удобный способ связи ниже — и я сразу передам заявку:`);
          addInlineContactCard();
        }
        return true;
      }

      if (/телефон|номер|почт|звон|созвон|связ|договорились|подходит|готов|отправ|оставить\s*контакт/.test(q)) {
        addBotBubble(`${namePrefix}наш прямой номер <b>8 (933) 188-08-88</b> или почта hr@new-formate.ru. Можете оставить Telegram, MAX или телефон ниже — передам куратору, скоро выйдем на связь:`);
        addInlineContactCard();
        return true;
      }

      if (/(?:^|\s)(?:и\s+вам|вам\s+тоже|взаимно|хорошего\s+(?:дня|вечера|утра|настроения)|доброго\s+(?:дня|вечера|утра)|спокойной\s+ночи|всех\s+благ|до\s+связи|приятного\s+(?:дня|вечера))/.test(q)) {
        const mutualWish = getMskDayWish().replace(/^Хорошего вам /i, 'хорошего ').replace(/^Доброй ночи.*/i, 'доброй ночи!');
        addBotBubble(`${namePrefix}спасибо, взаимно — и вам ${mutualWish} Если появятся новые задачи по подбору, просто напишите мне здесь.`);
        addChips(chatState.contact ? ['Начать новый расчёт'] : ['Оставить контакт', 'Начать новый расчёт'], (choice) => {
          if (choice.includes('новый расчёт')) initChat(true);
          else handleChipChoice(choice);
        });
        return true;
      }

      if (/^(?:нет|неа|не\s*нужно|пока\s*вс[её]|вс[её]\s*понятно|вопросов\s*нет|нет\s*вопросов|больше\s*нет|больше\s*ничего|хватит|пока|до\s*свидания|всего\s*доброго|удачи|счастливо)[!.,\s]*$/i.test(q) || /(?:вопросов\s+нет|нет\s+вопросов|больше\s+ничего|до\s+свидания|всего\s+доброго|спасиб\S*[,\s]+(?:пока|вс[её]|до\s*свидания|больше))/.test(q)) {
        addBotBubble(`${namePrefix}благодарю за обращение! ${getMskDayWish()} Если появятся новые задачи по подбору — я всегда на связи здесь.`);
        addChips(chatState.contact ? ['Начать новый расчёт'] : ['Оставить контакт', 'Начать новый расчёт'], (choice) => {
          if (choice.includes('новый расчёт')) initChat(true);
          else handleChipChoice(choice);
        });
        return true;
      }

      if (/^(?:спасиб|благодар|мерси)[!.,\s]*$/i.test(q) || (/спасиб|благодар/.test(q) && q.length < 40)) {
        addBotBubble(`${namePrefix}всегда рада помочь! Подскажите, остались ли ещё какие-нибудь вопросы или могу ли я ещё чем-нибудь помочь?`);
        addChips(['Вопросов нет, спасибо', 'Оставить контакт'], handleChipChoice);
        return true;
      }

      if (/^(?:да|ага|угу|ок|окей|хорошо|ладно|понял|понятно|ясно|верно|точно|соглас(?:ен|на)|логично|справедливо|отлично|супер|круто|класс|(?:да[,\s]+)?(?:вы\s+)?прав[ыа]?)[!.,\s]*$/i.test(q)) {
        if (cart.details.length > 0) {
          addBotBubble(`${namePrefix}рада, что мы на одной волне! Остались ли ещё какие-нибудь вопросы по смете и условиям или чем ещё могу помочь?`);
          addChips(cart.discAmt > 0 ? ['Добавить ещё вакансию', 'Продлить гарантию', 'Оставить контакт'] : ['Добавить ещё вакансию', 'Условия скидки −10%', 'Оставить контакт'], handleChipChoice);
        } else {
          addBotBubble(`${namePrefix}поэтому мы и берём весь первичный отсев на себя. Остались ли ещё какие-нибудь вопросы или чем ещё могу помочь? Можем сразу рассчитать смету под ваши вакансии.`);
          addChips(['Рассчитать стоимость', 'Как происходит оплата?'], handleChipChoice);
        }
        return true;
      }

      return false;
    }

    function handleChipChoice(choice) {
      clearChatWidgets();
      addUserBubble(choice);
      const q = choice.toLowerCase();
      showBotTyping(() => {
        if (q.includes('рассчитать стоимость')) {
          chatState.step = 'tier';
          addBotBubble('Напишите в одном сообщении любые должности и количество человек (например: «5 грузчиков, 2 менеджера и 1 РОП») — я сразу выведу точную смету. При увеличении количества человек по категории действует скидка <b>−10%</b>.');
          addChips([
            'Линейный / Офисный (45 000 ₽)',
            'Профильный эксперт (65 000 ₽)',
            'Руководитель / РОП (110 000 ₽)',
            'C-Level / Executive (160 000 ₽)'
          ], (t) => handleUserInput(t));
        } else if (q.includes('оставить контакт')) {
          addBotBubble('Оставьте удобный контакт — закреплю смету и сразу передам первые профили:');
          addInlineContactCard();
        } else if (q.includes('базовая гарантия')) {
          if (chatState.items.length > 0) {
            chatState.items = chatState.items.map(it => ({ ...it, warrM: tiers[it.tierKey].minM }));
            const cart = calcCartTotals(chatState.items);
            addBotBubble(`Пересчитала на базовую гарантию SLA — итоговая смета снизилась до <b>${formatRub(cart.total)}</b>:`);
            renderCartSummaryCard(chatState.items);
            addInlineContactCard();
          }
        } else if (q.includes('запустить 1')) {
          addBotBubble('Отличный подход: можем зафиксировать смету на 1–2 приоритетные позиции и сразу вывести по ним первых финалистов через 48 часов. Оставьте контакт — подберём оптимальный старт:');
          addInlineContactCard();
        } else if (q.includes('сроки и гарант')) {
          answerContextualIntent('сроки');
          answerContextualIntent('гарантия');
        } else if (q.includes('продлить гарант') || q.includes('расширить гарант')) {
          if (chatState.items.length > 0) {
            const lead = addBotBubble('Выберите количество месяцев гарантии для каждой должности — смета сразу пересчитается:');
            addWarrantyConfiguratorCard();
            scrollToElementTop(lead);
          } else {
            answerContextualIntent('гарантия');
          }
        } else if (q.includes('добавить ещ')) {
          chatState.appendNext = true;
          addBotBubble('Напишите, какие должности и сколько человек добавить к текущему расчёту (например: «2 кладовщика» или «1 РОП»).');
          chatInput?.focus();
        } else if (q.includes('оплата')) {
          answerContextualIntent('оплата и договор');
          addInlineContactCard();
        } else {
          handleUserInput(choice);
        }
      });
    }

    let isBotTyping = false;
    function handleUserInput(rawInput, replyObj = null) {
      const rawText = String(rawInput ?? '').trim().slice(0, 500);
      if (!rawText || isBotTyping) return;
      clearChatWidgets();
      addUserBubble(rawText, replyObj);
      const q = rawText.toLowerCase();

      const newCities = extractAllCities(rawText, chatState.step === 'city');
      if (newCities.length) {
        newCities.forEach(c => { if (!chatState.cities.includes(c)) chatState.cities.push(c); learnFromDialogue('city', c); });
      }

      showBotTyping(() => {
        if (/соединит|позови|свяжи|переведи|поговорить\s+с|жив(?:ой|ого|ым)|вы\s+(?:бот|робот)|ты\s+(?:бот|робот)/.test(q)) {
          addBotBubble('Я цифровой ассистент Яна — помогаю быстро рассчитать смету, но ваш запрос с радостью передам живому куратору. Наш прямой номер <b>8 (933) 188-08-88</b>, или оставьте контакт ниже — скоро выйдем на связь:');
          addInlineContactCard();
          return;
        }
        if (/(?:сколько\s*стои|поч[её]м|какая\s*цен|какая\s*стоим|во\s*сколько)/.test(q) && /(?:мес|гарант|продл|sla)/.test(q)) {
          const namePrefix = chatState.userName ? `${escapeHtml(chatState.userName)}, ` : '';
          const roleHint = parseMultiPositions(rawText);
          if (roleHint.length > 0) {
            const r = roleHint[0];
            const t = tiers[r.tierKey];
            addBotBubble(`${namePrefix}для категории <b>«${escapeHtml(r.label)}»</b> (${t.name}) базовая гарантия <b>${t.minM} мес.</b> уже включена в ставку ${formatRub(t.price)}. Продление стоит <b>+${formatRub(t.stepFee)}/мес.</b> за 1 чел. (максимум до ${t.maxM} мес.).`);
          } else {
            addBotBubble(`${namePrefix}базовая гарантия уже включена в ставку. Продление на <b>+1 месяц</b> за 1 чел. стоит:<br>• Линейный / офисный — <b>+7 500 ₽/мес.</b> (до 3 мес.)<br>• Профильный эксперт — <b>+10 000 ₽/мес.</b> (до 6 мес.)<br>• Руководитель / РОП — <b>+12 000 ₽/мес.</b> (до 9 мес.)<br>• Executive / C-Level — <b>+15 000 ₽/мес.</b> (до 12 мес.)`);
          }
          addChips(chatState.items.length > 0 ? ['Продлить гарантию', 'Добавить ещё вакансию', 'Оставить контакт'] : ['Рассчитать стоимость', 'Оставить контакт'], handleChipChoice);
          return;
        }
        const deficitRoleRe = /(?:чпу|накс|сварщик|токар|фрезеров|инструментальщ|дальнобой|водител\S*\s+(?:кат\.?\s*|категор\S*\s*)?(?:ce|се|e|е|d|д|c|с)(?=$|[^а-яёa-z])|(?<![а-яё])(?:кат\.?|категор\S*)\s*(?:ce|се|e|е)(?=$|[^а-яёa-z])|(?<![а-яё])гип(?![а-яё])|нострой|анестезиолог|реаниматолог|рентгенолог|хирург|медсестр|фельдшер|архитектор\s*1[сc]|senior\s*1[сc]|devops|(?<![a-z])rust(?![a-z])|golang|(?<![a-z])(?:ml|ai)[\s-]*инженер|пентест|кибербезопас|фстэк|кипиа|холодильщ|гидравлик)/i;
        if (deficitRoleRe.test(q)) {
          const namePrefixDef = chatState.userName ? `${escapeHtml(chatState.userName)}, ` : '';
          addBotBubble(`${namePrefixDef}эта позиция относится к <b>дефицитным профилям</b> с крайне ограниченным предложением на рынке труда. Мы не даём по ней стандартный фикс 45–65 тыс. ₽ и срок 48 часов, чтобы не обещать лишнего.<br><br>Оставьте, пожалуйста, контакт и укажите <b>зарплатную вилку на руки</b> — куратор бесплатно оценит рынок и назовёт реалистичную смету и срок (обычно <b>от 3–6 недель</b>) до договора:`);
          addInlineContactCard();
          return;
        }
        let parsedItems = parseMultiPositions(rawText);
        if (chatState.step === 'name' && parsedItems.length > 0 && parsedItems.every(it => it.isFallbackRole) && !/\d/.test(rawText)) {
          const nameProbe = normalizeClientName(rawText);
          if (nameProbe && nameProbe.isValidName) parsedItems = [];
        }
        if ((parsedItems.length === 0 || parsedItems.every(it => it.isFallbackRole)) && answerContextualIntent(rawText)) {
          return;
        }
        const isClarification = /одн[ао]\s+(?:ваканси|должност|позици)|называют\s+иначе|то\s*же\s*само|это\s+и\s+есть|синоним|объедин|исправ|уточн|имел\S*\s+в\s*виду/.test(q);
        if (parsedItems.length > 0) {
          if (isClarification && chatState.items.length > 0 && parsedItems.length === 1) {
            const target = parsedItems[0];
            const prevSame = chatState.items.filter(it => it.label === target.label || (target.label.includes('погрузчика') && (it.label === 'Водители' || it.label === 'Грузчики')));
            const prevMaxQty = prevSame.reduce((m, it) => Math.max(m, it.qty || 1), 1);
            if (target.qtyInferred && prevMaxQty > 1) {
              target.qty = prevMaxQty;
              target.qtyInferred = false;
            }
            const rest = chatState.items.filter(it => !prevSame.includes(it));
            chatState.items = [target, ...rest];
          } else if ((chatState.appendNext || /добав|ещ[её]|плюс|также/.test(q)) && chatState.items.length > 0) {
            chatState.appendNext = false;
            parsedItems.forEach(np => {
              const ex = chatState.items.find(it => it.label === np.label && it.tierKey === np.tierKey);
              if (ex) { ex.qty += np.qty; ex.qtyInferred = ex.qtyInferred && np.qtyInferred; }
              else if (chatState.items.length < 25) chatState.items.push(np);
            });
          } else {
            chatState.appendNext = false;
            chatState.items = parsedItems;
          }
          chatState.step = 'active'; chatState.items.forEach(it => learnFromDialogue('role', it.label));
          const nameGreet = chatState.userName ? `${escapeHtml(chatState.userName)}, ` : '';
          const cityText = chatState.cities.length ? ` (${escapeHtml(chatState.cities.join(', '))})` : '';
          const cart = calcCartTotals(chatState.items);

          const inferredRoles = chatState.items.filter(it => it.qtyInferred).map(it => `«${escapeHtml(formatRoleForQty(it.label, it.qty))}»`);
          const clarifyNote = inferredRoles.length
            ? ` Для ${inferredRoles.join(', ')} количество не было указано — поставила ${inferredRoles.length > 1 ? 'по 1 чел.' : '1 чел.'} (если больше, напишите число).`
            : '';
          const echoedRoles = cart.details.map(d => `<b>${escapeHtml(formatRoleForQty(d.label, d.qty))} · ${d.qty} чел.</b>`).join(', ');
          const leadVerb = isClarification ? 'спасибо за уточнение! Обновила расчёт' : 'приняла задачу';
          const lead = addBotBubble(
            `${nameGreet}${leadVerb}${cityText}: ${echoedRoles} Итого по смете (${cart.details.length} ${cart.details.length === 1 ? 'позиция' : (cart.details.length < 5 ? 'позиции' : 'позиций')}, ${cart.totalQty} чел.) — <b>${formatRub(cart.total)}</b>${cart.discAmt > 0 ? ` с учётом скидки −${formatRub(cart.discAmt)}` : ''}.${clarifyNote}`
          );
          renderCartSummaryCard(chatState.items);
          addChips(['Добавить ещё вакансию', 'Продлить гарантию', 'Оставить контакт'], handleChipChoice);
          scrollToElementTop(lead);
          return;
        }

        if (answerContextualIntent(rawText)) {
          return;
        }
        if (replyObj && replyObj.text && answerContextualIntent(replyObj.text + ' ' + rawText)) {
          return;
        }

        if (chatState.step === 'greeting') {
          if (/стоим|цен|прайс|калькулятор/.test(q)) {
            chatState.step = 'tier';
            addBotBubble('Напишите в одном сообщении любые должности и количество человек (например: «5 грузчиков, 2 менеджера и 1 РОП») — я сразу выведу точную смету. При увеличении количества человек по категории действует скидка <b>−10%</b>.');
            addChips([
              'Линейный / Офисный (45 000 ₽)',
              'Профильный эксперт (65 000 ₽)',
              'Руководитель / РОП (110 000 ₽)',
              'C-Level / Executive (160 000 ₽)'
            ], (t) => handleUserInput(t));
            return;
          }
          const nameRes = normalizeClientName(rawText);
          if (!nameRes.isValidName || !nameRes.name) {
            addBotBubble('Подскажите, пожалуйста, ваше имя (например: Игорь или Наталья), чтобы я могла корректно к вам обращаться.');
            addInlineNameCard();
            return;
          }
          chatState.userName = nameRes.name;
          chatState.step = 'city';
          const corrHint = nameRes.wasCorrected ? ' <span class="text-slate-500 text-[11px]">(поправила опечатку в написании; если верно иначе — напишите)</span>' : '';
          addBotBubble(`${escapeHtml(chatState.userName)}, очень приятно!${corrHint} Подскажите, кого сейчас нужно найти, сколько человек и в каком городе? Можно перечислить сразу несколько позиций.`);
          addChips(['Москва', 'Подмосковье', 'Вся РФ / Удалённо', 'Регионы РФ'], (c) => handleUserInput(c));
          return;
        }

        if (chatState.step === 'city') {
          chatState.step = 'tier';
          const cityLabel = chatState.cities.length ? chatState.cities.join(', ') : rawText;
          if (!chatState.cities.length && /^[а-яёa-z\-\s]{2,35}$/i.test(rawText) && !/не\s*зна|любо|пока\s*нет/i.test(rawText)) chatState.cities.push(rawText);
          addBotBubble(`Хорошо, работаем по направлению <b>${escapeHtml(cityLabel)}</b>. Напишите, какие должности и сколько человек требуется (можно списком):`);
          addChips([
            'Линейный / Офисный (45 000 ₽)',
            'Профильный эксперт (65 000 ₽)',
            'Руководитель / РОП (110 000 ₽)',
            'C-Level / Executive (160 000 ₽)'
          ], (t) => handleUserInput(t));
          return;
        }

        if (YANA_AI_ENDPOINT) {
          askYanaAIServer(rawText, chatState).then(ai => {
            if (ai && ai.reply) {
              addBotBubble(escapeHtml(ai.reply));
              addChips(Array.isArray(ai.chips) && ai.chips.length ? ai.chips : ['Рассчитать стоимость', 'Оставить контакт'], handleChipChoice);
              return;
            }
            const np = chatState.userName ? `${escapeHtml(chatState.userName)}, ` : '';
            addBotBubble(`${np}подскажите, остались ли ещё какие-нибудь вопросы по условиям подбора или чем ещё могу помочь? Если нужен расчёт — просто напишите должности и количество человек.`);
            addChips(['Рассчитать стоимость', 'Сроки и гарантия', 'Оставить контакт'], handleChipChoice);
          });
          return;
        }
        const namePrefix = chatState.userName ? `${escapeHtml(chatState.userName)}, ` : '';
        if (chatState.items.length > 0) {
          addBotBubble(`${namePrefix}остались ли ещё какие-нибудь вопросы по вашей смете или чем ещё могу помочь? Можем добавить позиции, настроить гарантию или передать расчёт куратору.`);
          addChips(['Добавить ещё вакансию', 'Продлить гарантию', 'Оставить контакт'], handleChipChoice);
        } else {
          addBotBubble(`${namePrefix}подскажите, остались ли ещё какие-нибудь вопросы по условиям подбора или чем ещё могу помочь? Если нужен расчёт — просто напишите должности и количество человек.`);
          addChips(['Рассчитать стоимость', 'Сроки и гарантия', 'Оставить контакт'], handleChipChoice);
        }
      });
    }

    function initChat(forceReset = false) {
      if (chatInitialized && !forceReset) return;
      chatInitialized = true;
      chatState.step = 'greeting';
      chatState.userName = '';
      chatState.cities = [];
      chatState.items = [];
      chatState.appendNext = false;
      chatMsgs.innerHTML = '';

      showBotTyping(() => {
        addBotBubble('Здравствуйте! Я Яна, цифровой ассистент HR NEW FORMAT. Знаю, сколько времени отнимает поиск «своих» людей — помогу по срокам и посчитаю точную смету на любое количество вакансий. Как к вам обращаться?');
        addInlineNameCard();
        addChips(['Рассчитать стоимость', 'Сроки и гарантия', 'Как отбираете кандидатов?', 'Чем вы отличаетесь?'], (q) => handleUserInput(q));
      }, 1200);
    }

    let chatAutoOpenedOnce = false;
    let chatReopenTimer = null;
    let chatProactiveCount = 0;

    function openChatPanel(focusInput = false) {
      if (chatReopenTimer) { clearTimeout(chatReopenTimer); chatReopenTimer = null; }
      initChat(false);
      chatToggle?.classList.add('hidden');
      if (chatPanel) {
        chatPanel.classList.remove('hidden', 'nf-chat-slide-up');
        chatPanel.style.display = 'flex';
        chatPanel.style.flexDirection = 'column';
        chatPanel.style.zIndex = '99999';
        if (window.innerWidth >= 1024) {
          chatPanel.style.width = '360px';
          chatPanel.style.height = 'auto';
          chatPanel.style.minHeight = '420px';
          chatPanel.style.maxHeight = 'calc(100dvh - 16px)';
          chatPanel.style.bottom = '0px';
          chatPanel.style.right = '16px';
          void chatPanel.offsetWidth;
          chatPanel.classList.add('nf-chat-slide-up');
        }
        if (chatMsgs) {
          chatMsgs.style.display = 'block';
          if (window.innerWidth >= 1024) {
            chatMsgs.style.minHeight = '260px';
            chatMsgs.style.maxHeight = 'min(330px, 52dvh)';
          }
          chatMsgs.style.overflowY = 'auto';
        }
      }
      if (window.innerWidth < 1024) document.body.style.overflow = 'hidden';
      if (focusInput && window.innerWidth >= 1024) setTimeout(() => chatInput?.focus(), 60);
    }
    function closeChatPanel() {
      if (chatPanel) {
        chatPanel.classList.add('hidden');
        chatPanel.classList.remove('nf-chat-slide-up');
        chatPanel.style.display = 'none';
      }
      chatToggle?.classList.remove('hidden');
      document.body.style.overflow = '';
      if (window.innerWidth >= 1024) scheduleChatReopen();
    }

    function scheduleChatReopen() {
      if (chatReopenTimer) clearTimeout(chatReopenTimer);
      if (chatState.contact || chatProactiveCount >= 2) return;
      chatReopenTimer = setTimeout(() => {
        const modalHidden = !document.getElementById('leadModal') || document.getElementById('leadModal').classList.contains('hidden');
        if (chatPanel && chatPanel.classList.contains('hidden') && modalHidden && !chatState.contact) {
          chatProactiveCount++;
          openChatPanel(false);
        }
      }, 45000);
    }

    chatToggle?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const isHidden = !chatPanel || chatPanel.classList.contains('hidden') || getComputedStyle(chatPanel).display === 'none';
      if (isHidden) {
        openChatPanel(true);
      } else {
        closeChatPanel();
      }
    }, true);

    chatReset?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      initChat(true);
    }, true);

    chatClose?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeChatPanel();
    }, true);

    const SUGGEST_ROLES = [
      { label: 'Бизнес-ассистент', keys: ['бизнес ас', 'бизнес-ас', 'бизнес асс', 'ассист'] },
      { label: 'Бизнес-аналитик', keys: ['бизнес ан', 'бизнес-ан', 'аналит'] },
      { label: 'Директор по развитию', keys: ['директор по раз', 'дир по раз', 'развит'] },
      { label: 'Финансовый директор', keys: ['фин дир', 'финдир', 'финанс'] },
      { label: 'Коммерческий директор', keys: ['ком дир', 'комдир', 'коммерч'] },
      { label: 'Генеральный директор', keys: ['ген дир', 'гендир', 'генераль'] },
      { label: 'Технический директор', keys: ['тех дир', 'техдир', 'технич'] },
      { label: 'Исполнительный директор', keys: ['исп дир', 'испдир', 'исполнит'] },
      { label: 'Операционный директор', keys: ['опер дир', 'опердир', 'операцион'] },
      { label: 'Оператор ЧПУ', keys: ['оператор чпу', 'чпу', 'операт'] },
      { label: 'Начальник склада', keys: ['нач склад', 'начальник склад', 'завсклад'] },
      { label: 'Начальник отдела продаж', keys: ['нач отд', 'роп', 'руководител'] },
      { label: 'Руководитель проекта', keys: ['рук про', 'руководитель про'] },
      { label: 'Главный бухгалтер', keys: ['глав бух', 'гл бух', 'главбух', 'бухгалт'] },
      { label: 'Помощник руководителя', keys: ['пом рук', 'помощник'] },
      { label: 'Системный администратор', keys: ['сис админ', 'сисадм', 'системн'] },
      { label: 'Менеджер по продажам', keys: ['менедж по прод', 'менеджер по прод', 'продаж'] },
      { label: 'Менеджер по закупкам', keys: ['менедж по зак', 'менеджер по зак', 'закуп'] },
      { label: 'Менеджер маркетплейсов', keys: ['менедж мп', 'маркетплейс'] },
      { label: 'Водитель погрузчика', keys: ['вод погр', 'погруз', 'карщик'] },
      { label: 'Водитель-экспедитор', keys: ['водит', 'экспедит'] },
      { label: 'Кладовщик', keys: ['кладов'] },
      { label: 'Грузчик', keys: ['грузч'] },
      { label: 'Комплектовщик', keys: ['комплектов'] },
      { label: 'Программист 1С', keys: ['1с', 'програм'] },
      { label: 'Бухгалтер', keys: ['бух'] },
      { label: 'Юрист', keys: ['юрист'] },
      { label: 'Маркетолог', keys: ['маркетол'] },
      { label: 'HR-менеджер', keys: ['hr', 'рекрут', 'кадр'] },
      { label: 'Офис-менеджер', keys: ['офис мен', 'офис-мен'] },
      { label: 'Токарь', keys: ['токар'] },
      { label: 'Сварщик', keys: ['сварщ'] },
      { label: 'Инженер', keys: ['инжен'] }
    ];

    function renderRoleSuggestions(val) {
      if (!chatSuggest) return;
      const raw = String(val || '');
      const tailMatch = raw.match(/(?:^|[,;]|\s+\d+\s+|\s+и\s+)([^,;\d]+)$/i);
      const tail = (tailMatch ? tailMatch[1] : raw).trim().toLowerCase();
      if (tail.length < 2) {
        chatSuggest.innerHTML = '';
        chatSuggest.classList.add('hidden');
        return;
      }
      const matches = SUGGEST_ROLES.filter(item => {
        const lbl = item.label.toLowerCase();
        if (lbl === tail) return false;
        return lbl.includes(tail) || item.keys.some(k => k.startsWith(tail) || tail.startsWith(k) || k.includes(tail));
      }).slice(0, 5);
      if (!matches.length) {
        chatSuggest.innerHTML = '';
        chatSuggest.classList.add('hidden');
        return;
      }
      chatSuggest.innerHTML = '';
      matches.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rounded-full border border-[#162024]/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#11171A] hover:border-[#E83E14] hover:text-[#E83E14] transition-colors';
        btn.textContent = item.label;
        btn.addEventListener('click', () => {
          const cur = chatInput.value || '';
          const idx = cur.toLowerCase().lastIndexOf(tail);
          const prefix = idx >= 0 ? cur.slice(0, idx) : '';
          chatInput.value = prefix + item.label + ' ';
          chatSuggest.innerHTML = '';
          chatSuggest.classList.add('hidden');
          chatInput.focus();
        });
        chatSuggest.appendChild(btn);
      });
      chatSuggest.classList.remove('hidden');
    }

    chatInput?.addEventListener('input', (e) => {
      renderRoleSuggestions(e.target.value);
    });

    chatForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const val = (chatInput.value || '').trim();
      if (!val) return;
      chatInput.value = '';
      if (chatSuggest) { chatSuggest.innerHTML = ''; chatSuggest.classList.add('hidden'); }
      const activeReply = chatReplyTarget;
      clearReplyTarget();
      handleUserInput(val, activeReply);
    }, true);

    // Настоящее фото-аватар Яны (base64 из прототипа) на кнопке и в шапке чата
    document.querySelectorAll('#nfChatToggle img, #nfChatPanel img').forEach(img => {
      img.src = YANA_AVATAR_SRC;
      img.style.objectFit = 'cover';
      img.style.objectPosition = 'top';
    });

    // Кнопка "Спросить у Яны" в блоке FAQ
    const faqBtn = document.getElementById('faqOpenYanaBtn');
    faqBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      openChatPanel(true);
    }, true);

    // Автооткрытие Яны при скролле на ПК (28% высоты страницы, 1 раз за загрузку)
    window.addEventListener('scroll', () => {
      if (chatAutoOpenedOnce || window.innerWidth < 1024) return;
      const y = window.scrollY || window.pageYOffset;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const frac = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      if (frac >= 0.28) {
        chatAutoOpenedOnce = true;
        const modal = document.getElementById('leadModal');
        const modalHidden = !modal || modal.classList.contains('hidden');
        if (chatPanel && modalHidden && (chatPanel.classList.contains('hidden') || getComputedStyle(chatPanel).display === 'none') && !chatState.contact) {
          chatProactiveCount++;
          openChatPanel(false);
        }
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootExactYana);
  } else {
    bootExactYana();
  }
  setTimeout(bootExactYana, 400);
})();