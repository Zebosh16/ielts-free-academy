/* ==========================================================================
   IELTS Surgical Academy — Core Surgical Lessons (#01–#32)
   Zero PII · Pure Official IELTS.org / IDP Band 8.0–9.0 Methodology
   ========================================================================== */

window.IELTS_CATEGORIES = [
  { id: "all", label: "Все уроки", badgeClass: "" },
  { id: "base", label: "🟢 База с нуля", badgeClass: "cat-base" },
  { id: "psych", label: "🧠 Как расти к 7–8+", badgeClass: "cat-psych" },
  { id: "listening", label: "🎧 Listening", badgeClass: "cat-listening" },
  { id: "reading", label: "📖 Reading", badgeClass: "cat-reading" },
  { id: "t1", label: "✍️ Writing 1 (Графики)", badgeClass: "cat-t1" },
  { id: "t2", label: "✍️ Writing 2 (Эссе)", badgeClass: "cat-t2" },
  { id: "speaking", label: "🎙️ Speaking", badgeClass: "cat-speaking" },
  { id: "articles", label: "📰 9 статей Band 9", badgeClass: "cat-articles" }
];

window.IELTS_LESSONS_CORE = [
  /* ===================== PSYCHOLOGY & BAND 8 LAWS (1–3) ===================== */
  {
    id: 1,
    category: "psych",
    impact: "Band 7 → 8.5",
    title: "Случайная описка vs одна и та же ошибка по кругу (секрет Band 8)",
    summary: "Экзаменатор простит 1–2 случайные опечатки, но если повторять одну и ту же ошибку 3 раза — оценка застрянет на 7.0.",
    previewBad: "3 раза забыл «the», 2 раза написал «Although,» → потолок 7.0",
    previewGood: "Убери свои 5–6 любимых ошибок → дорога на 8.0–8.5 открыта!",
    trapHtml: `
      <p>Многие школьники и студенты думают, что для Band 8 нужно зубрить 500 заумных слов. На самом деле по официальным правилам <code>IELTS.org</code> ошибки делятся на два вида:</p>
      <ul>
        <li><strong>Случайная описка:</strong> 1–2 мелкие опечатки допускаются даже на Band 8.0.</li>
        <li><strong>Повторяющаяся привычка:</strong> если одна и та же ошибка вылезает 2–3 раза (например: <code>Although,</code> с запятой, <code>ai</code> с маленькой буквы, <code>drawbacks is</code>, <code>less people</code>), экзаменатор сразу ставит потолок <strong>Band 6.5–7.0</strong>!</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li><strong>Шаг 1:</strong> Выпиши на один листок свои 5–6 самых частых ошибок из прошлых тренировок.</li>
        <li><strong>Шаг 2:</strong> Сначала убери эти повторы — и только потом добавляй красивые выражения.</li>
        <li><strong>Шаг 3:</strong> В конце Writing всегда оставляй <strong>6 минут</strong>, чтобы проверить текст именно на эти 6 ошибок.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Простое правило экзаменаторов:</strong></p>
      <p><code>Band 7.0</code> = хороший английский, но одна и та же ошибка повторяется снова и снова.<br>
      <code>Band 8.0–8.5</code> = <strong>большинство предложений вообще без ошибок</strong> + простые, точные фразы к месту.</p>`,
    quiz: {
      question: "Что сильнее всего роняет Writing с Band 8.0 до Band 7.0 у сильного студента?",
      options: [
        "Отсутствие редких латинских слов уровня C2",
        "Одна и та же грамматическая ошибка, повторённая 3–4 раза в тексте",
        "Длина эссе ровно 285 слов вместо 400"
      ],
      correct: 1,
      explanation: "Точно! Повторяющаяся ошибка классифицируется как системная (systematic error) и автоматически держит Grammar на Band 7.0."
    }
  },
  {
    id: 2,
    category: "psych",
    impact: "+1.5 Band защита",
    title: "Право на 5 ошибок: как не впасть в панику после 1 промаха",
    summary: "Для Band 8.0 можно ошибиться в 4–5 вопросах! Самое опасное — замереть из-за одного сложного вопроса и потерять ещё 4 лёгких.",
    previewBad: "Пропустил Q34 → замер на 5 сек в панике → потерял Q35, Q36, Q37",
    previewGood: "Пропустил 1 вопрос → сразу забыл о нём → забрал следующие 6 лёгких баллов",
    trapHtml: `
      <p>Главная причина провала — <strong>эффект домино</strong>:</p>
      <ul>
        <li>В <strong>Listening</strong> пропустил 1 слово → 5 секунд паникуешь → мимо пролетают ещё 3 простых ответа подряд.</li>
        <li>В <strong>Reading</strong> споришь с одним хитрым вопросом 4 минуты → не хватает времени на последние 5 лёгких вопросов в конце теста.</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li><strong>Помни про запас:</strong> 35–36 из 40 = уже <strong>Band 8.0</strong>, 37–38 из 40 = <strong>Band 8.5</strong>. Один трудный вопрос <strong>ничего не портит</strong>!</li>
        <li><strong>В Listening:</strong> пропустил слово — <strong>мгновенно бросай его</strong> и сразу смотри на следующий номер.</li>
        <li><strong>В Reading (правило 90 секунд):</strong> сидишь над вопросом дольше 1.5 минуты → ставь лучший вариант, нажми <strong>Flag</strong> (отложить) и иди дальше.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Мантра на экране экзамена:</strong><br>
      <em>«У меня есть бюджет 5 самых злых вопросов. Один упрямый вопрос не стоит четырёх лёгких в конце теста.»</em></p>`,
    quiz: {
      question: "В Part 4 Listening лектор проскочил ответ на Q34, и вы его не расслышали. Что делать в следующие 0.5 секунды?",
      options: [
        "Попытаться вспомнить фразу лектора и дописать Q34 по смыслу",
        "Мгновенно бросить Q34 и перевести взгляд на слово-якорь Q35",
        "Проверить орфографию Q31–Q33"
      ],
      correct: 1,
      explanation: "Да! В Part 4 аудио не останавливается: мгновенный прыжок на якорь Q35 спасает от потери 3–4 следующих баллов."
    }
  },
  {
    id: 3,
    category: "psych",
    impact: "Без просадок",
    title: "Математика 4 критериев (Правило «Без слабого звена»)",
    summary: "В Writing и Speaking оценка — среднее 4 равных критериев (по 25%). Один просевший критерий тянет вниз всю секцию.",
    previewBad: "TR 8.0 + CC 8.0 + LR 8.0 + GRA 6.0 = 7.5 → риск 7.0",
    previewGood: "Ровные 8.0 + 8.0 + 8.0 + 8.0 за счёт контроля объёма и вычитки",
    trapHtml: `
      <p>Многие пишут 390 слов «умными» конструкциями, не оставляя времени на проверку грамматики и абзацев:</p>
      <ul>
        <li>Даже если идеи (Task Response) и словарь (LR) на <strong>8.0</strong>, один провал в грамматике (6.5) или связности (6.0 из-за слитых абзацев) срезает итог до <strong>7.0–7.5</strong>.</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li><strong>В Writing:</strong> держите строгий объём (Task 1: <code>165–185 слов</code>, Task 2: <code>275–300 слов</code>), 4 чистых абзаца и всегда проверяйте ошибки в конце.</li>
        <li><strong>В Speaking:</strong> не гонитесь за редкими словами в ущерб беглости и произношению — ровные 8.0 по всем 4 критериям (Fluency, LR, GRA, Pronunciation) дают стабильный <strong>8.0–8.5</strong>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Проверка баланса:</strong><br>
      <code>(8.0 + 8.0 + 8.0 + 6.5) / 4 = 7.625 → 7.5</code><br>
      <code>(8.0 + 8.0 + 8.0 + 8.0) / 4 = 8.0</code> (надежнее, быстрее и спокойнее!)</p>`,
    quiz: {
      question: "Какая стратегия надёжнее даёт Band 8.0 в Writing Task 2?",
      options: [
        "Написать 400 слов сложной лексикой и закончить ровно на 40:00",
        "Написать 285 точных слов за 34 минуты и 6 минут вычищать грамматику и орфографию",
        "Вставить максимум идиом в каждый абзац"
      ],
      correct: 1,
      explanation: "Верно! 285 слов + 6-минутный сканер поднимают все 4 критерия одновременно без единого слабого звена."
    }
  },

  /* ===================== LISTENING SURGICAL FIXES (4–9) ===================== */
  {
    id: 4,
    category: "listening",
    impact: "+2–3 балла",
    title: "IDP Computer-Delivered: правило ровно 2 минут проверки",
    summary: "На компьютерном IELTS НЕТ 10 минут на перенос ответов — печатайте сразу в поля во время аудио!",
    previewBad: "Писать ответы на черновик и ждать 10 минут переноса",
    previewGood: "Печатать сразу в поля + 2 минуты на скан: пустые → лимит → -s",
    trapHtml: `
      <p>Кандидаты, готовившиеся по старым бумажным тестам, записывают ответы на лист бумаги и теряют 5–8 баллов, когда на компьютерном экране IDP (Inspera) в конце дают всего <strong>2 минуты</strong>.</p>
      <p>Вторая частая потеря: писать числа словами (<code>eighteenth</code> — риск опечатки) или дублировать символ валюты (<code>£50 pounds</code>).</p>`,
    fixHtml: `
      <ul>
        <li><strong>Печатайте ответы прямо в поля</strong> во время прослушивания!</li>
        <li><strong>Числа и даты — цифрами:</strong> <code>18</code>, <code>45</code>, <code>85</code> (быстрее и 0% опечаток). Если <code>£ / $ / km</code> уже стоит рядом с полем — <strong>НЕ повторяйте его</strong>!</li>
        <li><strong>Последние 2 минуты — 3-шаговый скан:</strong> ① пустые поля (угадать всё, штрафа нет!) → ② лимит слов (<code>ONE WORD AND/OR A NUMBER</code>) → ③ окончания <code>-s</code> и орфография.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Пример на экране Inspera:</strong><br>
      Поле: <code>Cost: £ [ ____ ] per night</code><br>
      ❌ <code>£85</code> или <code>85 pounds</code> → ✅ строго <code>85</code></p>`,
    quiz: {
      question: "На экране перед полем ввода стоит знак £, а лимит — ONE WORD AND/OR A NUMBER. Диктор говорит 'eighty-five pounds'. Что впечатать?",
      options: ["£85", "85", "eighty five pounds"],
      correct: 1,
      explanation: "Идеально! Знак £ уже напечатан вне поля, а цифра 85 исключает любые орфографические ошибки."
    }
  },
  {
    id: 5,
    category: "listening",
    impact: "+2–4 балла",
    title: "Буфер 4 секунды: ловушка «Передумал в последнюю секунду»",
    summary: "В Part 1–2 спикер почти всегда сначала называет ложный вариант, а через 2 секунды исправляется. Не выключайте ухо!",
    previewBad: "Услышал «9:30» → расслабился → пропустил «actually, now it's 10:15»",
    previewGood: "Напечатал ответ и держишь ухо открытым ещё ровно 4 секунды",
    trapHtml: `
      <p>Экзамен специально проверяет <strong>Self-Correction Distractors</strong>: диктор уверенно называет цену, дату или имя, кандидат расслабляется — и через 2 секунды звучит отмена.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Правило 4 секунд:</strong> впечатали услышанный ответ — <strong>держите внимание ещё 4 секунды</strong>, пока спикер не перейдёт к следующему пункту!</li>
        <li><strong>Красные флаги разворота:</strong> <code>actually</code> · <code>oh sorry</code> · <code>wait, no</code> · <code>used to be</code> · <code>originally</code> · <code>I meant</code> · <code>changed to</code> · <code>except</code>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Реальный сценарий Part 1:</strong><br>
      <em>“The kayak tour used to leave at <strong>9:30</strong>, oh sorry — from this month it’s been moved to <strong>10:15</strong>.”</em><br>
      ✅ Финальный ответ: <code>10:15</code></p>`,
    quiz: {
      question: "Диктор говорит: 'Registration was originally £40, though since May it’s risen to £45 — oh wait, students pay £35.' Вы студент. Какой ответ?",
      options: ["40", "45", "35"],
      correct: 2,
      explanation: "Точно! Маркер 'oh wait' + уточнение целевой группы ('students') перебивает оба предыдущих числа."
    }
  },
  {
    id: 6,
    category: "listening",
    impact: "6/6 на картах",
    title: "Map Labelling: правило «WE» для компаса и курсор мыши",
    summary: "Одно 1-секундное правило навсегда убирает путаницу между West и East на картах Part 2.",
    previewBad: "Спутать West (слева) и East (справа) в спешке → −2 балла подряд",
    previewGood: "Слово «WE» (МЫ): W всегда СЛЕВА, E всегда СПРАВА + курсор по карте",
    trapHtml: `
      <p>На стрессе Part 2 даже сильные студенты за долю секунды путают <strong>West</strong> и <strong>East</strong> (например, меняют местами букву <code>B</code> и <code>F</code> на карте) или теряют точку старта.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Закон «WE» (1 секунда):</strong> слово <code>W — E</code> («МЫ») читается слева направо → <strong>СЛЕВА всегда West (W)</strong>, <strong>СПРАВА всегда East (E)</strong>!</li>
        <li><strong>За 20 сек ДО старта аудио найдите 3 вещи:</strong> ① точку старта (<code>Main Entrance / You are here</code>), ② компас (<code>N/S/E/W</code>), ③ все уже подписанные здания-якоря.</li>
        <li><strong>Во время аудио:</strong> физически <strong>ведите курсор мыши прямо по карте</strong> за голосом спикера!</li>
        <li><strong>Точные предлоги:</strong> <code>opposite / facing</code> (напротив через дорогу) · <code>adjacent / beside</code> (вплотную рядом) · <code>just before</code> ≠ <code>just past</code>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Визуальный якорь компаса:</strong><br>
      <code>&nbsp;&nbsp;&nbsp;&nbsp;N</code><br>
      <code>W &lt;—+—&gt; E</code>  ← читается как слово <strong>WE</strong>!<br>
      <code>&nbsp;&nbsp;&nbsp;&nbsp;S</code></p>`,
    quiz: {
      question: "Диктор говорит: 'From the Main Gate, walk north along the main path and turn to the west wing.' В какую сторону экрана вы ведёте курсор?",
      options: ["Вверх, затем НАПРАВО", "Вверх, затем НАЛЕВО", "Вниз, затем НАЛЕВО"],
      correct: 1,
      explanation: "Бинго! North = вверх, West = налево (первая буква слова WE)."
    }
  },
  {
    id: 7,
    category: "listening",
    impact: "+2–3 балла Part 1",
    title: "Механическая диктовка фамилий и последняя буква посткода",
    summary: "Не угадывайте фамилию на слух и не теряйте финальную букву посткода, когда диктор поправляет середину кода.",
    previewBad: "Hargreaves → «Hargrapes» · BR4 7CL (поправка Q not C) → «BR4 7Q» (потеряли L!)",
    previewGood: "Печать механически букву за буквой + сохранение всей цепочки: BR4 7QL",
    trapHtml: `
      <p>Две классические потери Part 1, которые стоят 2 лёгких балла:</p>
      <ul>
        <li><strong>Угадывание фамилии:</strong> мозг слышит знакомое слово и пишет <code>Hargrapes</code> вместо продиктованного по буквам <code>H-A-R-G-R-E-A-V-E-S</code>.</li>
        <li><strong>Сброс хвоста посткода:</strong> диктор диктует <code>B-R-4-7-C-L</code>, затем поправляет <em>«sorry, Q not C»</em> — студент стирает конец и случайно стирает последнюю букву <code>L</code>!</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li><strong>Отключите «догадку» на диктовке:</strong> печатайте <strong>механически каждую букву</strong>, как робот-стенографист.</li>
        <li><strong>Точная правка кода:</strong> поправили 1 букву — кликни мышкой и замени ТОЛЬКО эту букву (<code>C → Q</code>), оставив <code>L</code> на месте (<code>BR4 7QL</code>).</li>
        <li><strong>3 звуковых замка:</strong> <code>oh</code> = цифра <code>0</code> · <code>double S</code> = <code>SS</code> · <code>fif<strong>TEEN</strong></code> (ударение в конце) vs <code><strong>FIF</strong>ty</code> (ударение в начале).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Британский посткод (шаблон на память):</strong><br>
      Почти всегда заканчивается на <strong>цифру + ДВЕ буквы</strong>: <code>BR4 7QL</code>, <code>SW1 4NP</code>, <code>OX2 6HT</code>. Если в конце осталась 1 буква — вы потеряли последнюю!</p>`,
    quiz: {
      question: "Диктор произнёс 'M-K-6-3-B-P — oh sorry, that’s D not B'. Какой правильный посткод?",
      options: ["MK6 3D", "MK6 3DP", "MK6 3BD"],
      correct: 1,
      explanation: "Точно! Меняем только B → D и обязательно сохраняем финальную букву P: MK6 3DP."
    }
  },
  {
    id: 8,
    category: "listening",
    impact: "10/10 в Part 3",
    title: "Part 3: Закон финального согласия (не брать 1-е мнение!)",
    summary: "В диалоге двух студентов первое прозвучавшее мнение почти всегда — приманка. Балл даёт то, на чём они СОШЛИСЬ.",
    previewBad: "Услышал первый аргумент студента А → сразу нажал A → промах",
    previewGood: "Дослушал разворот и поймал маркер согласия («Fair point / Good call»)",
    trapHtml: `
      <p>В Part 3 (академическая дискуссия студентов и тьютора) авторы теста намеренно проговаривают <strong>все 3 варианта A, B и C</strong> вслух. Первый студент уверенно защищает вариант A — и кандидат нажимает A до того, как второй студент мягко его отменит.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Правило финала:</strong> никогда не фиксируйте ответ до конца обмена репликами! Истинный ответ = <strong>итоговый консенсус</strong>.</li>
        <li><strong>Маркеры СОГЛАСИЯ (✅ БЕРЁМ):</strong> <code>Fair point</code> · <code>Good call</code> · <code>You're right</code> · <code>I suppose so</code> · <code>Let's go with that</code>.</li>
        <li><strong>Маркеры ВЕЖЛИВОГО ОТКАЗА (❌ ВЫЧЁРКИВАЕМ):</strong> <code>I see what you mean, <strong>but</strong>...</code> · <code>That's true, <strong>though</strong>...</code> · <code>I used to think that, <strong>however</strong>...</code> · <code>Not really...</code></li>
      </ul>`,
    modelHtml: `
      <p><strong>Классический диалог Part 3:</strong><br>
      — <em>A: “I think our introduction is too long.”</em> (Приманка A)<br>
      — <em>B: “Actually, it sets the context nicely. What worries me is our small sample size.”</em><br>
      — <em>A: “Yeah, <strong>fair point</strong> — let’s expand the survey first.”</em> → ✅ Ответ: <strong>sample size</strong>!</p>`,
    quiz: {
      question: "Студент A: 'Should we include graphs?' Студент B: 'I see what you mean, though raw tables might be clearer.' Студент A: 'Good call, let’s stick to tables.' Что они решили?",
      options: ["Включить графики", "Использовать таблицы", "Убрать все данные"],
      correct: 1,
      explanation: "Верно! 'I see what you mean, though...' = вежливый отказ от графиков, 'Good call' = финальное согласие на таблицы."
    }
  },
  {
    id: 9,
    category: "listening",
    impact: "9–10/10 в Part 4",
    title: "Part 4: Якоря лекции, «маяки», -s и Топ-15 слов-ловушек",
    summary: "10 вопросов без паузы в середине: заранее отметьте 1 якорь на пункт, ловите переходы лектора и множественное число.",
    previewBad: "Читать весь конспект целиком → потеряться на Q35 → пропустить -s",
    previewGood: "1 слово-якорь + часть речи на каждый пункт + маяки переключения",
    trapHtml: `
      <p>Part 4 — монолог длиной 5 минут <strong>без перерыва посередине</strong>. Если вы пытаетесь читать весь текст вопроса во время речи лектора или пропускаете окончание <code>-s</code> (<code>profit</code> вместо <code>profits</code>), легко потерять 3–4 балла.</p>`,
    fixHtml: `
      <ul>
        <li><strong>За 35 сек до Play:</strong> выделите в каждом из 10 пунктов <strong>1 слово-якорь</strong> (подзаголовок, термин, год) и определите <strong>часть речи</strong> пропуска.</li>
        <li><strong>Слушайте «маяки» лектора (переход к следующему вопросу):</strong> <code>Turning now to...</code> · <code>Another key factor...</code> · <code>In addition...</code> · <code>However, researchers found...</code> · <code>Finally...</code></li>
        <li><strong>95% ответов в Part 4 — точное слово из речи лектора</strong>, но обязательно слушайте <code>-s</code> в конце (<code>profits, colonies, tutors, advisors</code>).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Топ-15 орфографических ловушек Listening (выучить наизусть!):</strong><br>
      <code>accommodation</code> (2c, 2m) · <code>necessary</code> (1c, 2s) · <code>recommend</code> (1c, 2m) · <code>environment</code> · <code>government</code> · <code>February</code> · <code>Wednesday</code> · <code>library</code> · <code>restaurant</code> · <code>museum</code> · <code>calendar</code> · <code>separate</code> · <code>maintenance</code> · <code>schedule</code> · <code>archaeology</code>.</p>`,
    quiz: {
      question: "Какое из этих частых слов Listening написано 100% БЕЗ орфографической ошибки?",
      options: ["accomodation", "accommodation", "acommodation"],
      correct: 1,
      explanation: "Именно! Две 'c' и две 'm': a-cc-o-mm-odation (легко запомнить: 2 комнаты C и 2 кровати M)."
    }
  },

  /* ===================== ACADEMIC READING SURGICAL FIXES (10–16) ===================== */
  {
    id: 10,
    category: "reading",
    impact: "0 брошенных вопросов",
    title: "Тайминг 15–18–24–3 и Правило 90 секунд (без Ctrl+F!)",
    summary: "Не делите Reading как 20–20–20! Passage 1 — самый дешёвый, Passage 3 — самый коварный и требует 24 минуты.",
    previewBad: "Потратить 22 минуты на Passage 1 → угадывать наугад последние 8 вопросов",
    previewGood: "P1: 15 мин (45:00) · P2: 18 мин (27:00) · P3: 24 мин (03:00) · 3 мин скан",
    trapHtml: `
      <p>Сложность текстов Academic Reading растёт ступенькой. Если потратить 20–22 минуты на Passage 1 и 22 минуты на Passage 2, на самый сложный Passage 3 остаётся 15 минут — и сильный студент теряет 5–7 баллов просто из-за нехватки времени.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Жёсткие отсечки на таймере (отсчёт назад от 60:00):</strong>
          <br>Passage 1 → стоп на <code>45:00</code> (15 мин)
          <br>Passage 2 → стоп на <code>27:00</code> (18 мин)
          <br>Passage 3 → стоп на <code>03:00</code> (24 мин)
          <br>Финал → 3 минуты: лимиты слов, пустые клетки, Flagged!</li>
        <li><strong>Правило 90 секунд:</strong> застряли дольше 1.5 минуты → ставите лучший вариант + нажимаете <strong>Flag</strong> + идёте дальше.</li>
        <li><strong>Ctrl+F отключён!</strong> Сканируйте глазами строго по заглавным буквам (имена, города), цифрам (годы, %) и уникальным терминам.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Шкала Academic Reading:</strong><br>
      <code>35–36 / 40</code> = <strong>Band 8.0</strong> · <code>37–38 / 40</code> = <strong>Band 8.5</strong> · <code>39–40 / 40</code> = <strong>Band 9.0</strong>.<br>
      Штрафа за неверный ответ нет — <strong>ни одной пустой клетки!</strong></p>`,
    quiz: {
      question: "На часах экрана IDP осталось ровно 45:00, а вы всё ещё на вопросе №12 в Passage 1. Что нужно сделать?",
      options: [
        "Спокойно дочитать весь Passage 1 за 6 минут, чтобы точно взять 13/13",
        "Быстро закрыть №12–13 (или поставить Flag) и перейти к Passage 2",
        "Пропустить Passage 2 и сразу открыть Passage 3"
      ],
      correct: 1,
      explanation: "Верно! Жёсткая дисциплина 15–18–24–3 сохраняет свежую голову и полные 24 минуты на самый сложный Passage 3."
    }
  },
  {
    id: 11,
    category: "reading",
    impact: "Экономия 8–10 мин",
    title: "Параллельная атака: Headings и Which Paragraph — ВСЕГДА В КОНЕЦ!",
    summary: "Никогда не начинайте пассаж с «разбросанных» вопросов. Сначала решите вопросы ПО ПОРЯДКУ — и абзацы сложатся сами.",
    previewBad: "Начать с Which paragraph contains (Q14–18) → 8 минут хаотичной беготни",
    previewGood: "Сначала T/F/NG + Gap-Fill + MCQ → Headings / Which Paragraph в конце за 2 мин!",
    trapHtml: `
      <p>Вопросы <code>Matching Headings</code> и <code>Which paragraph contains...</code> идут <strong>НЕ по порядку текста</strong>. Если начинать с них, приходится перечитывать весь текст по 3–4 раза впустую.</p>`,
    fixHtml: `
      <ul>
        <li><strong>ПЕРВЫМИ решайте вопросы ПО ПОРЯДКУ:</strong> <code>T/F/NG</code>, <code>Y/N/NG</code>, <code>Gap-Fill / Summary</code>, <code>Sentence Endings</code>, <code>Multiple Choice</code>.</li>
        <li><strong>ПОСЛЕДНИМИ в пассаже:</strong> <code>Matching Headings</code> и <code>Which paragraph contains... (A–F)</code>!</li>
        <li><strong>Почему это магия:</strong> пока вы решаете вопросы по порядку сверху вниз (A → B → C → D), вы уже полностью поняли структуру каждого абзаца и закрываете Headings за <strong>2 минуты вместо 8</strong>!</li>
      </ul>`,
    modelHtml: `
      <p><strong>Боевой порядок внутри Passage 2:</strong><br>
      1. Пробежать глазами <code>Which paragraph</code> за 20 сек (чтобы подсознание отметило темы).<br>
      2. Решить <code>Gap-Fill</code> и <code>T/F/NG</code> (строго по порядку!).<br>
      3. Вернуться и мгновенно закрыть <code>Which paragraph / Headings</code>!</p>`,
    quiz: {
      question: "В Passage 2 даны: Q14–18 (Matching Headings), Q19–22 (T/F/NG), Q23–26 (Summary Gap-Fill). С чего начинать?",
      options: [
        "С Q14–18 (Matching Headings), потому что они идут первыми",
        "С Q19–26 (T/F/NG и Gap-Fill — они идут по порядку), а Q14–18 закрыть в конце пассажа",
        "Перейти сразу к Passage 3"
      ],
      correct: 1,
      explanation: "Да! Вопросы по порядку знакомят вас со всеми абзацами, и Headings в конце решаются в 3–4 раза быстрее и точнее."
    }
  },
  {
    id: 12,
    category: "reading",
    impact: "+2–3 балла Reading",
    title: "TRUE / FALSE / NOT GIVEN: «Тест Суда» и Радар ограничителей",
    summary: "Ноль знаний из жизни! Переверните утверждение на противоположное: доказано обратное = FALSE, тишина = NOT GIVEN.",
    previewBad: "Логически «додумать» факт из реальной жизни → спутать FALSE и NOT GIVEN",
    previewGood: "Тест отрицания + правый клик Highlight на словах only / all / never / first",
    trapHtml: `
      <p>Умные кандидаты проигрывают на <code>T/F/NG</code> из-за «слишком умного мозга»: они либо додумывают то, чего нет в тексте, либо пропускают одно маленькое слово-ограничитель (<code>only</code>, <code>all</code>, <code>first</code>, <code>mainly</code>).</p>`,
    fixHtml: `
      <ul>
        <li><strong>Закон Судьи:</strong> 0 знаний из реальной жизни — судите <strong>строго по буквальному тексту</strong> слева!</li>
        <li><strong>Тест отрицания (отличает FALSE от NOT GIVEN за 3 сек):</strong> переверните вопрос на противоположное утверждение.
          <br>→ Перевёрнутая версия <strong>прямо доказана текстом</strong> = <code>FALSE</code>.
          <br>→ В тексте нет доказательств ни «за», ни «против» (например, сравнивают 2 города, а в тексте сказано только про один) = <code>NOT GIVEN</code>.</li>
        <li><strong>Радар 70% всех FALSE (выделяйте маркером!):</strong> <code>only</code> · <code>exclusively</code> · <code>all</code> · <code>always</code> · <code>never</code> · <code>first</code> · <code>mainly</code> · <code>more than</code> · <code>identical</code>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Пример 1 (FALSE):</strong> Текст: <em>“Most researchers agree...”</em> | Вопрос: <em>“<strong>All</strong> researchers agree...”</em> → <strong>FALSE</strong> (прямой конфликт масштаба).<br>
      <strong>Пример 2 (NOT GIVEN):</strong> Текст: <em>“The bridge was built in 1920.”</em> | Вопрос: <em>“It was the <strong>first</strong> steel bridge in the region.”</em> → <strong>NOT GIVEN</strong> (про «первый» ни слова!).</p>`,
    quiz: {
      question: "Текст: 'Osaka introduced rooftop gardens in 2012.' Вопрос: 'Osaka adopted rooftop gardens earlier than Bristol.' Ваш вердикт?",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      correct: 2,
      explanation: "Бинго! В тексте нет никакого сравнения с Bristol — мы не можем ни подтвердить, ни опровергнуть. Это чистый NOT GIVEN."
    }
  },
  {
    id: 13,
    category: "reading",
    impact: "5/5 в Passage 3",
    title: "YES / NO / NOT GIVEN: Правило «БИНГО — Голос автора»",
    summary: "В Y/N/NG учитывается ТОЛЬКО позиция самого автора. Мнение критиков или учёных без оценки автора — это NOT GIVEN!",
    previewBad: "«Critics claim A is effective» → кандидат ставит YES (чужое мнение!)",
    previewGood: "Искать маркер голоса автора: «rightly» = YES · «however/in reality» = NO · тишина = NG",
    trapHtml: `
      <p>Главная ловушка Passage 3 — <strong>ловушка чужой речи</strong>. В тексте цитируются критики, историки или чиновники, а вопрос спрашивает: <em>«Согласен ли с этим утверждением АВТОР?»</em></p>`,
    fixHtml: `
      <ul>
        <li><strong><code>Critics claim A is good</code></strong> (и автор НЕ дал своей оценки) → на вопрос <em>«A is good»</em> ответ строго <strong><code>NOT GIVEN</code></strong>!</li>
        <li><strong><code>As critics rightly point out, A is good</code></strong> (или автор сам утверждает A) → <strong><code>YES</code> (Бинго — голос автора!)</strong>.</li>
        <li><strong><code>Critics claim A is good; however / in reality, A fails</code></strong> → <strong><code>NO</code></strong> (автор опроверг!).</li>
      </ul>`,
    modelHtml: `
      <p><strong>3 маркера голоса автора (выделять маркером в Passage 3!):</strong><br>
      ✅ Согласие автора: <code>rightly</code>, <code>persuasively</code>, <code>compellingly</code>, <code>indeed</code>.<br>
      ❌ Несогласие автора: <code>however</code>, <code>yet</code>, <code>overlooks</code>, <code>flawed</code>, <code>misguided</code>, <code>in reality</code>.</p>`,
    quiz: {
      question: "Текст: 'Some economists contend that shorter workweeks reduce national output.' (Дальше автор переходит к другой теме без оценки). Вопрос (Y/N/NG): 'Shorter workweeks reduce national output.'",
      options: ["YES", "NO", "NOT GIVEN"],
      correct: 2,
      explanation: "Абсолютно верно! Это мнение 'some economists', а не самого автора — его собственная оценка не дана (NOT GIVEN)."
    }
  },
  {
    id: 14,
    category: "reading",
    impact: "90–100% точность",
    title: "Matching Headings & Which Paragraph: «Палец в текст» + До последнего слова",
    summary: "Никогда не выбирайте букву по памяти! Найдите синонимы 2 ключевых слов внутри абзаца и дочитывайте заголовок до точки.",
    previewBad: "Угадать букву абзаца по памяти или бросить читать заголовок на середине",
    previewGood: "2 ключевых слова → найти точные синонимы в абзаце → дочитать до последнего слова!",
    trapHtml: `
      <p>Три причины ошибок в Headings и Matching Paragraph Information:</p>
      <ul>
        <li>Выбор абзаца «по памяти» без проверки глазами.</li>
        <li><strong>Ловушка «Точное слово»:</strong> слово из заголовка дословно стоит в мелком примере внутри абзаца B — в 85% случаев это обманка!</li>
        <li>Недочитывание хвоста заголовка (например, прочесть <em>«Measures to solve...»</em> и пропустить в конце <em>«...rising rents»</em>).</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li><strong>Алгоритм «Палец в текст»:</strong> выделите <strong>2 ключевых слова</strong> в утверждении/заголовке → откройте абзац → найдите глазами <strong>синонимы ОБОИХ понятий</strong> → совпало по главной мысли = ДА, нет = следующий абзац!</li>
        <li><strong>Всегда дочитывайте заголовок до САМОГО ПОСЛЕДНЕГО слова!</strong></li>
        <li><strong>Чтение «бутербродом» для Headings:</strong> 1-е + 2-е + последнее предложение абзаца — но если в середине есть <code>However / Yet / In reality</code>, главная мысль идёт <strong>ПОСЛЕ</strong> поворота!</li>
      </ul>`,
    modelHtml: `
      <p><strong>Пример проверки синонимов:</strong><br>
      Заголовок: <em>“How urban sociology links nocturnal trading to <strong>community trust</strong>”</em><br>
      В абзаце C глазами находим: <em>“sociologists observed that night markets build <strong>mutual aid and neighbourhood solidarity</strong>”</em> → 2 синонима совпали = 100% Бинго!</p>`,
    quiz: {
      question: "В абзаце D первые 2 предложения хвалят ночные рынки, а 3-е начинается с 'However, surging rents driven by influencers have forced traditional vendors out...' О чём будет верный заголовок?",
      options: [
        "The historic charm of traditional street food",
        "How rising commercial costs are displacing local traders",
        "Why tourists prefer open-air dining"
      ],
      correct: 1,
      explanation: "Точно! Поворотное слово 'However' переводит главную мысль абзаца на проблему роста аренды и вытеснения торговцев."
    }
  },
  {
    id: 15,
    category: "reading",
    impact: "100% на Matching",
    title: "Matching Features & Sentence Endings: Highlight всех имён + 2 замка",
    summary: "В Matching Features выделяйте все имена по всему тексту за 20 сек; в Sentence Endings используйте 2 замка (Грамматика + Синоним).",
    previewBad: "Проверить только 1-е упоминание учёного или упустить шапку «FIRST invented by»",
    previewGood: "Выделить ВСЕ упоминания имени маркером + проверять, кому принадлежит глагол!",
    trapHtml: `
      <p>В <code>Matching Features</code> одно и то же имя/группа часто встречается в <strong>двух разных абзацах</strong>, а рядом в одном предложении стоят два имени (<em>«Unlike Smith, Jones argued...»</em>).</p>
      <p>Также легко пропустить ограничитель в шапке таблицы — например, <code>FIRST invented or used by</code> (Индия первой применила ракеты как боевое оружие, хотя Европа тоже интересовалась позже!).</p>`,
    fixHtml: `
      <ul>
        <li><strong>Matching Features / People (НЕ по порядку):</strong> за 20 сек выделите маркером IDP <strong>все имена A–E по всему тексту</strong> → начинайте с того имени, которое встречается <strong>1 раз</strong> → всегда проверяйте шапку (<code>FIRST...</code>) и кому принадлежит глагол!</li>
        <li><strong>Matching Sentence Endings (ПО ПОРЯДКУ):</strong> прочитайте только левую половину → найдите место в тексте → закончите мысль в голове → проверьте концовки A–G через <strong>2 замка: ① Грамматическая стыковка ② Точный синоним до последнего слова</strong>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Сила Замка №1 (Грамматика) в Sentence Endings:</strong><br>
      Если левая часть заканчивается на <code>...scientists were innovative because</code>, концовка обязана начинаться с <code>[Подлежащее + Глагол]</code> (<code>they used old ways...</code>), что мгновенно вычёркивает половину лишних вариантов!</p>`,
    quiz: {
      question: "Текст: 'Unlike earlier historians who focused on static theories, Harkness traced how London practices evolved over time.' Вопрос: 'Who examined how methods changed over time?'",
      options: ["Earlier historians", "Harkness", "Both groups equally"],
      correct: 1,
      explanation: "Верно! Конструкция 'Unlike A, B...' отдаёт главный глагол ('traced how ... evolved') именно второму субъекту — Harkness."
    }
  },
  {
    id: 16,
    category: "reading",
    impact: "100% MCQ + Gap-Fill",
    title: "Multiple Choice, Choose TWO и хак «Двойной клик» в Gap-Fill",
    summary: "В MCQ не читайте варианты A–D заранее; в Choose TWO вычёркивайте FALSE/NG; в Gap-Fill копируйте слово двойным кликом!",
    previewBad: "Сначала читать A–D и поймать в мозг 3 ловушки с «точными словами из текста»",
    previewGood: "Вопрос → ответ в тексте своими словами → вычеркнуть 3 лишних; в Gap-Fill Ctrl+C/V",
    trapHtml: `
      <p>В <code>Multiple Choice</code> (особенно в 3-м тексте) 3 неправильных варианта всегда сделаны как приманки: ① знакомые слова из текста, но смысл наоборот; ② слишком резко (<code>always/only/completely</code>); ③ правда из текста, но ответ на ДРУГОЙ вопрос; ④ этого вообще нет в тексте.</p>
      <p>В <code>Gap-Fill</code> баллы теряют на опечатках при ручном наборе и если написать 2 слова там, где просили <code>ONE WORD ONLY</code>.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Multiple Choice (A–D, ПО ПОРЯДКУ):</strong> <strong>НЕ читай варианты A–D сначала!</strong> Прочитай сам вопрос → найди ответ в тексте → скажи его <strong>своими словами в голове</strong> → только потом открой A–D и вычеркни 3 лишних.</li>
        <li><strong>Choose TWO letters (A–E):</strong> проверяй каждую букву как мини-вопрос «правда или нет» — вычеркни 3 ложных → оставшиеся <strong>ровно 2 правды</strong> = твой ответ!</li>
        <li><strong>Супер-трюк для компьютера (Gap-Fill):</strong> сделай <strong>двойной клик</strong> по нужному слову слева (выделится чистое слово без точек и пробелов!) → <code>Ctrl+C</code> → <code>Ctrl+V</code> (0 опечаток!). И проверяй смысл пары (<code>building facades and <strong>rooftops</strong></code> — речь про части здания!).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Пример проверки контекста в Gap-Fill:</strong><br>
      Предложение: <em>“...cooling plants installed on building facades and ______.”</em><br>
      Слово <code>building</code> относится к ОБОИМ словам пары → подходит только часть здания (<code>rooftops</code>), а не слово из другого конца абзаца!</p>`,
    quiz: {
      question: "Какой первый шаг алгоритма для Multiple Choice (A–D) в Academic Reading?",
      options: [
        "Внимательно выучить все 4 варианта A–D, а потом искать их слова в тексте",
        "Прочитать ТОЛЬКО сам вопрос, найти ответ в тексте и сформулировать его своими словами",
        "Выбрать вариант, в котором больше всего дословных совпадений с абзацем"
      ],
      correct: 1,
      explanation: "Идеально! Дословные совпадения в A–D чаще всего и есть хитрые обманки; свой ответ из текста защищает от них на 100%."
    }
  },

  /* ===================== WRITING TASK 1 SURGICAL FIXES (17–21) ===================== */
  {
    id: 17,
    category: "t1",
    impact: "TA & CC → Band 8+",
    title: "Каркас 4 абзацев и Overview БЕЗ единой цифры",
    summary: "Без 4 чётких абзацев CC застревает на 6.0; без точного Overview (сдвиг + смена лидера + аутсайдер) TA не поднимется выше 6.5.",
    previewBad: "Слить текст в 1 абзац или написать цифры прямо в Overview",
    previewGood: "Intro (1–2 предл.) → Overview (0 цифр, 3 инсайта) → Body 1 → Body 2",
    trapHtml: `
      <p>Две смертельные ошибки Task 1: писать сплошной стеной текста без пустых строк (сразу потолок <strong>6.0</strong> по Coherence &amp; Cohesion) и вставлять конкретные проценты/цифры в Overview (либо просто перечислять «кто большой» вместо главного сдвига).</p>`,
    fixHtml: `
      <ul>
        <li><strong>Всегда ровно 4 абзаца с пустой строкой (Enter ×2):</strong>
          <br>1. <strong>Introduction (1–2 предл.):</strong> перефраз задания (<code>The chart illustrates...</code>).
          <br>2. <strong>Overview (2 предл., 0 ЦИФР!):</strong> ① главный тренд вверх/вниз, ② смена лидера (<code>overtook</code> / <code>narrowed the gap</code>), ③ аутсайдер или неизменная категория (<code>remained unchanged</code>).
          <br>3. <strong>Body 1:</strong> первая логическая группа (например, лидеры и растущие категории) со стартовой и финальной цифрами.
          <br>4. <strong>Body 2:</strong> вторая группа (падающие/стабильные) + сравнения (<code>whereas / while</code>).</li>
        <li><strong>Идеальный объём:</strong> <code>165–185 слов</code> за 18 минут + 2 минуты вычитки.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Band 9 Overview (0 цифр!):</strong><br>
      <em>“Overall, tennis remained the most popular sport throughout the period, while rugby and football experienced substantial growth, with rugby nearly catching up with the leader. By contrast, cricket declined sharply, whereas swimming stayed unchanged.”</em></p>`,
    quiz: {
      question: "Что КАТЕГОРИЧЕСКИ НЕЛЬЗЯ включать в абзац Overview в Writing Task 1?",
      options: [
        "Информацию о том, какая категория была лидером",
        "Конкретные цифры и проценты (например, 50,000 или 37%)",
        "Слова 'Overall,' или 'In general,'"
      ],
      correct: 1,
      explanation: "Точно! Все точные цифры идут строго в Body 1 и Body 2; Overview показывает только общую картину трендов."
    }
  },
  {
    id: 18,
    category: "t1",
    impact: "+1.5 Band LR/GRA",
    title: "Чёрный список из 8 ошибок Task 1 (убить навсегда!)",
    summary: "Восемь микро-ошибок («below», «most amount», «a fifth», «50,000», «nearly halved»), которые чаще всего воруют Band 8.0.",
    previewBad: "chart below · most proportion · almost fifth · 50 000 · fell in roughly half",
    previewGood: "illustrates · the largest share · almost a fifth · 50,000 · nearly halved",
    trapHtml: `
      <p>Даже при блестящей логике графика эти 8 повторяющихся микро-ошибок сразу опускают Lexical Resource и Grammar до 6.5–7.0:</p>
      <ul>
        <li>Копировать слово <code>below</code> из задания (под вашим ответом нет графика!).</li>
        <li>Писать <code>the most amount / most proportion</code>, <code>medium</code> (вместо <code>average</code>), <code>downgraded till</code>.</li>
        <li>Забывать артикли: <code>almost fifth</code>, <code>remained same</code>, <code>in the 2012</code>, <code>United States</code> без <code>the</code>.</li>
        <li>Ставить пробел в числе (<code>50 000</code>) или писать <code>fell in roughly half</code>.</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li>❌ <code>chart below</code> → ✅ <code>The chart illustrates...</code></li>
        <li>❌ <code>most amount / most proportion</code> → ✅ <code>the largest share / the highest figure</code></li>
        <li>❌ <code>medium</code> → ✅ <code>average</code> · ❌ <code>downgraded till</code> → ✅ <code>fell to</code></li>
        <li>❌ <code>almost fifth / remained same</code> → ✅ <code>almost <strong>a</strong> fifth / nearly <strong>a</strong> quarter / remained <strong>unchanged</strong></code></li>
        <li>❌ <code>in the 2012 / United States</code> → ✅ <code>in 2012 / <strong>the</strong> US / <strong>the</strong> UK / South Korea</code></li>
        <li>❌ <code>50 000</code> → ✅ <code>50,000</code> (запятая БЕЗ пробела!)</li>
        <li>❌ <code>fell in roughly half</code> → ✅ <code>nearly halved</code> или <code>fell by almost half</code></li>
        <li>❌ Домыслы вне графика (придумывать <em>«water bills»</em> или причины роста) → ✅ <strong>0 фантазий, только данные графика!</strong></li>
      </ul>`,
    modelHtml: `
      <p><strong>Идеальная строка Band 9:</strong><br>
      <em>“In contrast, cricket participation <strong>nearly halved</strong>, falling from just over <strong>20,000</strong> in 1997 to approximately <strong>10,000</strong> in 2017, whereas golf accounted for <strong>almost a fifth</strong> of total growth.”</em></p>`,
    quiz: {
      question: "Как безупречно по-английски сказать «участие в крикете снизилось почти вдвое — с более чем 20 000 до примерно 10 000»?",
      options: [
        "Cricket fell in roughly half from over 20 000 to 10 000.",
        "Cricket participation nearly halved, falling from just over 20,000 to approximately 10,000.",
        "Cricket downgraded till almost half from the 20,000."
      ],
      correct: 1,
      explanation: "Блестяще! Глагол 'nearly halved' + правильный формат чисел '20,000' без пробела = чистый Band 9."
    }
  },
  {
    id: 19,
    category: "t1",
    impact: "Естественный CC & LR",
    title: "Натуральные заходы в Body 1 / Body 2 и шкала силы глаголов",
    summary: "Не начинайте Body 1 с «Furthermore» или «In addition»! Подбирайте точную силу глагола под реальный размер скачка.",
    previewBad: "Body 1: «Furthermore, tennis led...» · описывать +3% словом «skyrocketed»",
    previewGood: "«Looking first at...» / «In 1997, tennis led...» + точная шкала глаголов",
    trapHtml: `
      <p><code>Furthermore</code> и <code>In addition</code> — связки добавления к предыдущему аргументу. Ставить их в самом начале Body 1 (сразу после Overview) звучит неестественно и режет Coherence &amp; Cohesion.</p>
      <p>Вторая ошибка — «перегревать» глаголы (писать <code>plummeted</code> про падение на 3%).</p>`,
    fixHtml: `
      <ul>
        <li><strong>Натуральные старты Body 1:</strong> <code>Looking first at...</code> · <code>Turning first to...</code> · или сразу с года/факта: <code>In 1997, tennis led the chart at 50,000...</code></li>
        <li><strong>Натуральные старты Body 2:</strong> <code>By contrast,</code> · <code>In stark contrast,</code> · <code>Regarding the remaining categories,</code></li>
        <li><strong>Точная шкала силы глаголов:</strong>
          <br>• <strong>Падение 20%+ / в 2×:</strong> <code>plummeted</code> / <code>nearly halved</code> / <code>fell steeply</code>
          <br>• <strong>Падение 10–19%:</strong> <code>fell markedly</code> / <code>declined sharply</code>
          <br>• <strong>Падение 2–6%:</strong> <code>edged down</code> / <code>dipped slightly</code>
          <br>• <strong>Рост в 2–4×:</strong> <code>doubled</code> / <code>trebled</code> / <code>surged</code>
          <br>• <strong>Рост 10–19%:</strong> <code>rose markedly</code> / <code>climbed significantly</code>
          <br>• <strong>Рост 2–6%:</strong> <code>edged upward</code> / <code>rose modestly</code>
          <br>• <strong>0 изменений:</strong> <code>remained unchanged at...</code> / <code>stayed static at...</code></li>
      </ul>`,
    modelHtml: `
      <p><strong>Обязательно давайте И старт, И финиш:</strong><br>
      ❌ <em>“Golf increased a bit from just over 30,000.”</em> (забыли финальную цифру!)<br>
      ✅ <em>“Golf <strong>edged upward</strong> from just over 30,000 in 1997 to roughly 34,000 in 2017.”</em></p>`,
    quiz: {
      question: "Какой заход в самое первое предложение Body 1 (сразу после Overview) звучит максимально естественно на Band 9?",
      options: [
        "Furthermore, tennis was the most popular sport in 1997.",
        "In addition, tennis led the chart in both years.",
        "Looking first at the most popular sports, tennis led the chart in 1997 at 50,000 participants."
      ],
      correct: 2,
      explanation: "Идеально! 'Looking first at...' плавно переводит читателя от общего обзора к первой группе точных данных."
    }
  },
  {
    id: 20,
    category: "t1",
    impact: "0 ошибок во временах",
    title: "Динамический vs Статический график и Замок времён",
    summary: "Вводная фраза про сам график — всегда Present Simple; данные прошлых лет — строго Past Simple; на статическом графике 0 глаголов роста!",
    previewBad: "На графике за 1 год (без динамики) писать «rose» или путать Past/Present для 2010",
    previewGood: "«The chart illustrates» (Present) + 1997/2010/2017 (Past) + в статике только сравнения",
    trapHtml: `
      <p>Две частые ловушки с временами:</p>
      <ul>
        <li>Путать время самого графика и время данных (например, писать <code>The chart illustrated</code> или описывать 2010 год в Present Simple).</li>
        <li>В <strong>статическом графике</strong> (даны только 1 год или нет лет вообще — например, расходы стран в 2022) писать глаголы движения <code>increased / fell</code>, хотя никакой динамики во времени нет!</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li><strong>Замок №1 (Intro):</strong> сам график лежит перед вами СЕЙЧАС → <code>The chart <strong>illustrates</strong> / <strong>compares</strong>...</code> (Present Simple), а действие внутри прошлых лет → <strong>Past Simple</strong> (<code>...how many adults <strong>participated</strong> in 1997 and 2017</code>).</li>
        <li><strong>Замок №2 (Годы):</strong> всё до текущего года (<code>1997</code>, <code>2010</code>, <code>2017</code>) = строго <strong>Past Simple</strong> (+ <code>By 2017, ... had surged</code>); будущий год (<code>2035</code>) = <code>is projected / forecast to</code>.</li>
        <li><strong>Замок №3 (Статический график = 1 год):</strong> <strong>ЗАПРЕЩЕНЫ</strong> <code>rose / fell / grew</code>! Используйте только сравнение размеров: <code>ranked first</code>, <code>twice as high as</code>, <code>lagged behind</code>, <code>exceeded</code>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Сравните динамику и статику:</strong><br>
      📈 <em>Динамика (1997–2017):</em> <code>Rugby <strong>surged</strong> from 20,000 to nearly 48,000.</code><br>
      📊 <em>Статика (только 2020):</em> <code>Spending in France <strong>was twice as high as</strong> that in Italy.</code></p>`,
    quiz: {
      question: "На столбчатой диаграмме показаны расходы 5 стран на образование только за 2015 год (без второго года). Какую фразу НЕЛЬЗЯ использовать?",
      options: [
        "Norway ranked first among the five nations in 2015.",
        "Spending in Norway was nearly twice as high as in Spain.",
        "Education spending rose sharply from Spain to Norway."
      ],
      correct: 2,
      explanation: "Точно! Между странами нет движения во времени — глагол 'rose' в статическом графике является ошибкой логики и лексики."
    }
  },
  {
    id: 21,
    category: "t1",
    impact: "Band 8.5 на Map & Process",
    title: "Карта (Map) и Процесс (Process): Passive Voice без пропусков",
    summary: "Карты группируем по сторонам света в Passive Voice; в Процессе нельзя пропустить ни одного шага на схеме.",
    previewBad: "Active Voice на карте («The town built a road») или пропуск 2 шагов в процессе",
    previewGood: "Map: Passive + стороны света · Process: число этапов + Present Passive + ВСЕ шаги",
    trapHtml: `
      <p>Кандидаты часто теряют баллы, когда выпадают редкие типы — Map или Process Diagram: описывают карту хаотично в Active Voice (<em>«They demolished the school»</em>) или выкидывают «мелкие» этапы из цикла производства.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Карта (Map «Было → Стало»):</strong>
          <br>• <strong>Overview:</strong> общая трансформация (из аграрной деревни → в туристический / жилой центр).
          <br>• <strong>Группировка:</strong> строго по сторонам света (север/центр в Body 1, юг/восток в Body 2).
          <br>• <strong>Passive Voice:</strong> <code>was demolished to make way for</code> · <code>was replaced by</code> · <code>was converted into</code> · <code>was relocated</code> · <code>remained intact</code>. *(Если 2000 → Now: Present Perfect Passive <code>has been replaced</code>; если Now → 2035: <code>is planned to be built</code>.)*</li>
        <li><strong>Процесс (Process / Cycle):</strong>
          <br>• <strong>Overview:</strong> точное <strong>число этапов</strong> + старт + финишный продукт.
          <br>• <strong>Строго Present Simple Passive:</strong> <code>is collected</code>, <code>are sorted</code>, <code>is heated</code>.
          <br>• <strong>Закон процесса:</strong> <strong>НЕ пропускайте ни один шаг!</strong> Объединяйте соседние этапы (<code>Once sorted, the bottles are washed and shredded...</code>).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Band 9 Map:</strong> <em>“To the north-west, the former farmland <strong>was cleared to make way for</strong> a residential complex, while the central park <strong>remained intact</strong>.”</em><br>
      <strong>Band 9 Process:</strong> <em>“Initially, raw beans <strong>are harvested</strong> and sun-dried; <strong>once roasted</strong>, they <strong>are ground</strong> into a fine paste.”</em></p>`,
    quiz: {
      question: "На карте показан город в 1995 году и «Today» (сегодня). Какую грамматическую форму лучше всего использовать для изменений, завершившихся к настоящему моменту?",
      options: [
        "Past Simple Active (The town replaced the factory)",
        "Present Perfect Passive (The factory has been replaced by a park)",
        "Future Simple (The factory will be replaced)"
      ],
      correct: 1,
      explanation: "Супер! Для пары 'Прошлый год → Today/Now' Present Perfect Passive ('has been replaced / converted') показывает идеальный грамматический контроль на Band 8.5–9.0."
    }
  },

  /* ===================== WRITING TASK 2 SURGICAL FIXES (22–27) ===================== */
  {
    id: 22,
    category: "t2",
    impact: "67% оценки Writing",
    title: "Железная клетка «15 предложений = 285 слов» + 4-минутный план",
    summary: "НЕ пишите 385 слов в спешке! Точная клетка на 275–300 слов (4 абзаца, по 5 предложений в Body) оставляет 6 минут на сканер.",
    previewBad: "Начать писать с 0-й минуты → 385 слов → 0 минут на проверку → Band 6.5–7.0",
    previewGood: "4 мин план (4 строчки) → 15 чётких предложений (285 слов) → 6 мин сканер",
    trapHtml: `
      <p>Когда кандидат начинает печатать сразу без плана, текст раздувается до 370–400 слов, мысли начинают повторяться, предложения удлиняются до 40 слов, а на вычитку остаётся ровно 0 секунд.</p>`,
    fixHtml: `
      <ul>
        <li><strong>0–4 мин · План (всего 4 строчки на листке):</strong> ① Тип вопроса (1–5) ② Чёткий Thesis (покрыть ВСЕ слова задания!) ③ Body 1 (1 идея + 1 пример) ④ Body 2 (1 сильнейшая идея + 1 пример).</li>
        <li><strong>4–34 мин · Ровно 15 предложений (~285 слов, 4 абзаца с Enter ×2):</strong>
          <br>• <strong>Intro (2–3 предл., ~45 слов):</strong> перефраз + прямой Thesis.
          <br>• <strong>Body 1 (5 предл., ~100 слов):</strong> <code>S1 Тезис → S2 Причина → S3 Последствие → S4 Пример (For example, S+V) → S5 Мини-вывод</code>.
          <br>• <strong>Body 2 (5 предл., ~105 слов):</strong> та же 5-шаговая клетка (ваша главная сторона!).
          <br>• <strong>Conclusion (2 предл., ~40 слов):</strong> повтор вердикта точным словом задания + итог. <strong>0 новых идей!</strong></li>
        <li><strong>34–40 мин:</strong> обязательный 6-минутный сканер!</li>
      </ul>`,
    modelHtml: `
      <p><strong>Правило длины одного предложения:</strong><br>
      Максимум <strong>2 строчки (~18–22 слова)</strong> и максимум <strong>2 грамматические части</strong> (через <code>although / because / whereas / which / who</code>). Короче = чище = выше Grammar!</p>`,
    quiz: {
      question: "Что должно быть в Conclusion (последнем абзаце) Task 2 на Band 8.0–9.0?",
      options: [
        "Один новый сильный аргумент, который не успели вставить в Body 2",
        "2 предложения: чёткий повтор вердикта точными словами вопроса + финальное обобщение, 0 новых идей",
        "Цитата известного политика и риторический вопрос"
      ],
      correct: 1,
      explanation: "Точно! Любая новая идея в Conclusion снижает Task Response и Coherence."
    }
  },
  {
    id: 23,
    category: "t2",
    impact: "Band 8.5–9.0 TR",
    title: "Карта всех 5 типов эссе Task 2 (где уступка, а где 1 сторона!)",
    summary: "90% сильных теряют Task Response, путая структуру типа: нельзя писать 50/50 в Opinion и нельзя критиковать сторону А со 2-й строчки в Discuss Both.",
    previewBad: "«Обе стороны правы» в Opinion или забыть своё мнение в Intro при Discuss Both",
    previewGood: "Точный шаблон позиции и распределения Body 1 / Body 2 для каждого из 5 типов",
    trapHtml: `
      <p>Официальные экзаменаторы <code>IELTS.org</code> жёстко режут <strong>Task Response до 6.0–6.5</strong>, если тип вопроса не совпадает со структурой ответа (например, в <em>Outweigh</em> нет сравнения «веса», а в <em>Discuss Both Views</em> собственное мнение спрятано только в последний абзац).</p>`,
    fixHtml: `
      <ul>
        <li><strong>1. Opinion (Agree / Disagree):</strong> <strong>1 чёткая сторона</strong> (НИКОГДА 50/50!). Body 1 = Причина #1 за вас (или 1 предл. уступки + <code>However,</code> ваша причина), Body 2 = Причина #2 за вас.</li>
        <li><strong>2. Discuss Both Views &amp; Give Opinion:</strong> своё мнение <strong>уже в Intro</strong>! Body 1 <strong>честно защищает чужую сторону (3–4 предл.)</strong> (<code>Proponents of A argue...</code>), Body 2 = ваша сторона глубже и сильнее!</li>
        <li><strong>3. Advantages Outweigh Disadvantages:</strong> Body 1 (<code>Admittedly,</code>) = слабая сторона (уступка); Body 2 (<code>Nevertheless,</code>) = побеждающая сторона тяжелее; обязательно слово <strong><code>outweigh</code></strong> в Intro и Conclusion!</li>
        <li><strong>4. Causes &amp; Solutions:</strong> кратко <strong>назвать</strong> причины и решения прямо в Intro (НЕ <em>«This essay will discuss...»</em>!); в Body 2 — конкретные механизмы (закон / налог / субсидия), привязанные к Body 1!</li>
        <li><strong>5. Two-Part Questions:</strong> ответ на <strong>ОБА</strong> вопроса в Intro; Body 1 = Вопрос #1, Body 2 = Вопрос #2 (равного размера).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Секрет разницы между Opinion и Outweigh:</strong><br>
      • В <strong>Opinion</strong> можно вообще не делать уступку (2 сильных абзаца за вашу сторону).<br>
      • В <strong>Outweigh</strong> уступка обязательна в Body 1 (<code>Admittedly, ...</code>), чтобы доказать, почему плюсы в Body 2 её <strong>перевешивают (far outweigh)</strong>!</p>`,
    quiz: {
      question: "Задание: 'Some people think governments should fund the arts, while others believe money should go to public services. Discuss both views and give your own opinion.' Как правильно построить Intro и Body 1?",
      options: [
        "Не писать своё мнение в Intro, а в Body 1 сразу раскритиковать финансирование искусства",
        "Дать своё мнение уже в Intro, а в Body 1 честно и уважительно объяснить аргументы чужой стороны (3–4 предложения)",
        "Посвятить оба абзаца Body 1 и Body 2 только своей точке зрения"
      ],
      correct: 1,
      explanation: "Идеально! Именно это даёт 'clear position throughout' и 'fully developed response' на Band 8.5–9.0."
    }
  },
  {
    id: 24,
    category: "t2",
    impact: "Убивает фрагменты",
    title: "Закон «Although A, B», запрет «Leaving... / Like...» и «. However,»",
    summary: "Три пунктуационных замка, которые мгновенно превращают обрывки предложений и склейки в безупречный Band 8.5 Grammar.",
    previewBad: "Although, we see benefits. · Leaving some jobless. · ...work, however, it helps.",
    previewGood: "Although A, B (без запятой!) · приклеить , leaving... · ТОЧКА + However,",
    trapHtml: `
      <p>Три системных «убийцы» Grammar, которые встречаются почти у каждого студента:</p>
      <ul>
        <li>Ставить запятую сразу после <code>Although,</code> или оставлять предложение с <code>Although</code> из одной части.</li>
        <li>Писать отдельный обрывок с <code>-ing</code> (<code>Leaving some shocked and jobless.</code>) или с <code>Like...</code> (<code>Like protests in France.</code>).</li>
        <li>Склеивать два независимых предложения запятой перед <code>however / therefore</code> (comma splice!).</li>
      </ul>`,
    fixHtml: `
      <ul>
        <li><strong>Замок 1 (Although):</strong> после <code>Although</code> <strong>НИКОГДА нет запятой</strong>, и всегда <strong>2 части</strong> (<code>Although [A], [B].</code>). Если часть одна — используйте только <code>However,</code>!</li>
        <li><strong>Замок 2 (0 обрывков):</strong> никогда отдельным предложением <code>Leaving... / Giving...</code> (приклеивайте запятой к предыдущей части!) и никогда <code>Like...</code> → всегда <code>For example, [Подлежащее] + [Глагол].</code></li>
        <li><strong>Замок 3 (. However,):</strong> перед <code>However / Therefore / Consequently / Moreover / Nevertheless</code> всегда <strong>ТОЧКА (.)</strong>, а после — <strong>ЗАПЯТАЯ (,)</strong>!</li>
      </ul>`,
    modelHtml: `
      <p>❌ <em>“Although, this creates better jobs. Leaving some workers shocked. Like the protests in France.”</em><br>
      ✅ <em>“<strong>Although</strong> automation displaces routine roles<strong>,</strong> it creates more creative work<strong>, leaving</strong> fewer citizens in hazardous jobs. <strong>For example,</strong> European retraining funds <strong>have helped</strong> thousands transition smoothly.”</em></p>`,
    quiz: {
      question: "Какое предложение грамматически 100% БЕЗУПРЕЧНО на Band 9?",
      options: [
        "Although, remote work reduces commuting time, it can weaken teamwork.",
        "Remote work reduces commuting time, however, it can weaken teamwork.",
        "Although remote work reduces commuting time, it can weaken teamwork."
      ],
      correct: 2,
      explanation: "Бинго! После 'Although' нет запятой, и в предложении ровно 2 связанные части (A, B)."
    }
  },
  {
    id: 25,
    category: "t2",
    impact: "0 ошибок в глаголах",
    title: "Четыре грамматических замка: Plural Switch, Modal+Base, If-No-Will, Fewer",
    summary: "Переходите на множественное число везде — это одним движением убирает ошибки согласования глаголов и местоимений his/her.",
    previewBad: "drawbacks is · might reduces · if governments will invest · less people",
    previewGood: "drawbacks are · might reduce · if governments invest · fewer people",
    trapHtml: `
      <p>На скорости печати в эссе вылетают 4 классические ошибки согласования: <code>drawbacks is</code>, <code>might reduces</code>, <code>if ... will</code> и <code>less people</code>. В сумме они образуют системный паттерн на Band 6.5–7.0.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Замок 1 (Plural Switch):</strong> пишите про группы во <strong>множественном числе</strong> (<code>workers / graduates / commuters / drawbacks <strong>are</strong></code>) — это убивает 80% ошибок с артиклем <code>a/an</code>, окончанием <code>-s</code> у глаголов и неуклюжим <code>his/her</code>!</li>
        <li><strong>Замок 2 (Modal + Base):</strong> после <code>can / may / might / will / should / must</code> стоит <strong>голый глагол БЕЗ -s</strong> (<code>might reduce</code>, НЕ <code>might reduces</code>).</li>
        <li><strong>Замок 3 (If / When / Once — 0 will):</strong> внутри условия <code>will</code> запрещён! <code>If governments <strong>invest</strong>..., citizens <strong>will</strong> benefit.</code></li>
        <li><strong>Замок 4 (Fewer vs Less):</strong> для людей и всего исчисляемого — строго <strong><code>fewer</code></strong> (<code>fewer workers / fewer cars</code>); <code>less</code> — только для неисчисляемого (<code>less time / less money</code>).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Проверка одной фразой (4 замка сразу!):</strong><br>
      <em>“If policymakers <strong>subsidise</strong> public rail, <strong>fewer commuters</strong> <strong>will rely</strong> on private cars, which <strong>may reduce</strong> urban emissions.”</em></p>`,
    quiz: {
      question: "Найдите предложение БЕЗ единой грамматической ошибки:",
      options: [
        "If cities will expand metro lines, less people will drive.",
        "If cities expand metro lines, fewer people will drive.",
        "If cities expand metro lines, this might reduces traffic."
      ],
      correct: 1,
      explanation: "Безупречно! Present Simple после 'If' ('expand') + исчисляемое 'fewer people' + 'will drive'."
    }
  },
  {
    id: 26,
    category: "t2",
    impact: "CC & LR → Band 8.5+",
    title: "Слишком много связок, разговорные слова и дословный перевод с русского",
    summary: "Если ставить связку («Firstly, Moreover...») в каждом предложении — балл упрётся в 7.0! Связывай мысли просто: «This shift...» и убери сокращения.",
    previewBad: "Firstly... Moreover... Furthermore... + can't / So, / juridical / adopt",
    previewGood: "Макс. 2–3 связки на абзац + «This shift / Such policies» + 0 сокращений",
    trapHtml: `
      <p>Многие школьники ставят умную связку в начале КАЖДОГО предложения (<code>Firstly, / Moreover, / Furthermore, / Consequently,</code>). Экзаменаторы называют это «роботом» и ставят максимум <strong>Band 7.0</strong>.</p>
      <p>А ещё балл роняют разговорные слова (<code>So,</code>, <code>But,</code>, <code>can't</code>, <code>kicked out</code>, <code>As we know</code>) и дословный перевод русских слов (<code>juridical</code> вместо <code>legal</code>, <code>adopt</code> вместо <code>adapt</code>).</p>`,
    fixHtml: `
      <ul>
        <li><strong>Не перебарщивай со связками:</strong> максимум <strong>2–3 явные связки на абзац</strong>! Остальные предложения связывай простыми словами: <code>This shift...</code> (Этот сдвиг) · <code>Such policies...</code> (Такие меры) · <code>These pressures...</code> (Это давление).</li>
        <li><strong>0 сокращений и разговорных слов:</strong> пиши полностью <code>cannot / will not / are not / do not</code>. Вычеркни: <code>So,</code> · <code>But,</code> · <code>And</code> (в начале) · <code>As we know</code> · <code>of course</code> · <code>Imagine</code> · <code>?</code> · <code>kicked out</code> (→ <code>displaced from</code>) · <code>for better good</code> (→ <code>for the greater good</code>).</li>
        <li><strong>Частые ошибки перевода → как правильно:</strong> <code>legal</code> (не <em>juridical</em>) · <code>theoretical</code> (не <em>theoritical</em>) · <code>prospects</code> (не <em>prospective</em>) · <code>in contrast to</code> (не <em>in reverse to</em>) · <code>adapt</code> (адаптироваться, не <em>adopt</em>!) · <code>who</code> (для людей, не <em>that</em>).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Band 9 сцепка БЕЗ лишних связок:</strong><br>
      <em>“Housing costs have outpaced wages across major capitals. <strong>This imbalance</strong> pushes young families to the outskirts, lengthening daily commutes. <strong>Such pressures</strong> ultimately erode both productivity and community ties.”</em></p>`,
    quiz: {
      question: "Как естественно на Band 9 исправить фразу «Workers must adopt to AI, in reverse to past generations; so, they can't ignore retraining»?",
      options: [
        "Workers must adopt to AI, in reverse to past generations. So, they can't ignore retraining.",
        "Workers must adapt to AI, in contrast to past generations. Consequently, they cannot ignore retraining.",
        "Firstly, workers must adapt to AI. Moreover, they won't ignore retraining."
      ],
      correct: 1,
      explanation: "Супер! 'adapt' (адаптироваться), 'in contrast to', точка + 'Consequently,', и полное 'cannot' без сокращения."
    }
  },
  {
    id: 27,
    category: "t2",
    impact: "Сильный рост +1.0 Band",
    title: "6-минутный финальный сканер (минуты 34–40 = самый дорогой блок!)",
    summary: "Последние 6 минут перед сдачей приносят больше баллов, чем любые 100 лишних слов. Прогоняйте текст строго в 4 коротких прохода.",
    previewBad: "Печатать до 39:55 и сдать эссе с «ai», «in US», «2000's» и опечатками",
    previewGood: "Ровно 4 прохода в минутах 34–40: Заглавные → Фрагменты → Глаголы → Вопрос",
    trapHtml: `
      <p>В 90% случаев разница между <strong>Band 7.0</strong> и <strong>Band 8.0</strong> прячется в 5–7 мелких опечатках и артиклях, которые вы сами отлично видите глазами — если оставить себе 6 минут на целенаправленный скан!</p>`,
    fixHtml: `
      <ul>
        <li><strong>Проход 1 (1 мин — Заглавные и артикли):</strong> проверить <code>AI</code> (ЗАГЛАВНЫЕ!), <code>the US</code>, <code>the UK</code>, <code>in the 2000s</code> (без апострофа!), <code>in the long term</code>, <code>the best</code>, строчные <code>university / world</code>.</li>
        <li><strong>Проход 2 (2 мин — Обрывки и стиль):</strong> просканировать глазами все <code>Although</code> (0 запятых сразу после!), нет ли <code>Leaving... / Like... / So, / But, / ? / '</code> (сокращений).</li>
        <li><strong>Проход 3 (2 мин — Глаголы и числа):</strong> проверить <code>drawbacks are</code>, <code>modal + base</code>, <code>if + Present (0 will)</code>, <code>fewer people</code>.</li>
        <li><strong>Проход 4 (1 мин — Вопрос и абзацы):</strong> перечитать сам вопрос и убедиться, что Intro + Conclusion отвечают на КАЖДОЕ слово задания, и в тексте ровно <strong>4 абзаца с пустыми строками</strong>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Заглавные, которые чаще всего «слетают» на клавиатуре:</strong><br>
      ❌ <code>ai</code> · <code>in US</code> · <code>2000's</code> · <code>University</code> (в середине фразы)<br>
      ✅ <code>AI</code> · <code>in the US</code> · <code>in the 2000s</code> · <code>university</code></p>`,
    quiz: {
      question: "Какой вариант написания 100% корректен для академического эссе IELTS?",
      options: [
        "In 2000's, ai transformed workplaces in US.",
        "In the 2000s, AI transformed workplaces in the US.",
        "In the 2000s, ai transformed workplaces in the University."
      ],
      correct: 1,
      explanation: "Безупречно! 'In the 2000s' (без апострофа), 'AI' заглавными, и 'the US' с артиклем the."
    }
  },

  /* ===================== SPEAKING SURGICAL FIXES (28–32) ===================== */
  {
    id: 28,
    category: "speaking",
    impact: "Прыжок 6.5 → 8.5–9.0",
    title: "Главный секрет Speaking: «На 15% медленнее · Как разговор с другом · Чистая точка»",
    summary: "Одно простое правило сразу улучшает и беглость, и грамматику, и словарный запас — без зубрёжки.",
    previewBad: "Тараторить от волнения → глотать окончания, повторять «very, very» и обрываться на «or...»",
    previewGood: "Говори чуть спокойнее + пауза 0.5 сек вместо «like» + красиво закончи фразу",
    trapHtml: `
      <p>Когда ученик волнуется и начинает говорить слишком быстро, мозг не успевает следить за предлогами и окончаниями, вылетают слова-паразиты (<code>like</code>, <code>something ×5</code>, <code>very, very</code>), а фраза обрывается на полуслове (<code>...they can work for or...</code>).</p>`,
    fixHtml: `
      <ul>
        <li><strong>1. Темп на 15% спокойнее:</strong> вы даёте мозгу 0.3 секунды запаса, чтобы грамматика и красивые связки слов выходили чисто без запинок.</li>
        <li><strong>2. «Собеседник за чашкой кофе»:</strong> говорите живо, с сокращениями (<code>I'd say</code>, <code>it's</code>), выделяя голосом <strong>1–2 главных слова</strong> в каждой фразе (<em>sentence stress</em> — на Band 8–9 важнее акцента!).</li>
        <li><strong>3. 0.5 сек тишины вместо «э-э-э / like»:</strong> официальный стандарт <code>IELTS.org</code>: пауза подумать об ИДЕЕ (<em>content hesitation</em>) <strong>НЕ снижает балл</strong>!</li>
        <li><strong>4. Чистая точка в конце ответа:</strong> договорили мысль → интонация вниз → спокойная улыбка (если экзаменатор перебил — это ОТЛИЧНЫЙ знак, он держит тайминг!).</li>
      </ul>`,
    modelHtml: `
      <p><strong>3 элегантные фразы «купить 3 секунды на мысль» в Part 3:</strong><br>
      • <em>“That’s a fascinating angle — I haven’t really thought about it that way before, but I’d say…”</em><br>
      • <em>“Off the top of my head, I’d argue that…”</em><br>
      • <em>“It really depends on the context, I suppose…”</em></p>`,
    quiz: {
      question: "Экзаменатор мягко перебил вас ровно на 2:00 в Part 2 и перешёл к следующему вопросу. Что это означает?",
      options: [
        "Вы допустили серьёзную ошибку и теряете балл за Fluency",
        "Отличный знак! Вы уверенно выдержали полные 2 минуты, и экзаменатор просто соблюдает строгий тайминг",
        "Нужно попросить ещё 30 секунд, чтобы закончить историю"
      ],
      correct: 1,
      explanation: "Да! Остановка на 2:00 в Part 2 — абсолютно нормальный и позитивный сигнал: вы не замолчали раньше времени."
    }
  },
  {
    id: 29,
    category: "speaking",
    impact: "Идеальный старт",
    title: "Part 1: Движок «1–2–STOP» (20 секунд, 2–3 живых предложения)",
    summary: "В Part 1 нельзя отвечать 1 словом «Yes/No», но и уходить в 1-минутный монолог тоже ошибка. Держите ритм 1–2–STOP!",
    previewBad: "Говорить 60 секунд в Part 1 → повторяться и устать до главного Part 3",
    previewGood: "Прямой ответ (перефраз!) → Причина → 1 короткая живая деталь → STOP",
    trapHtml: `
      <p>В Part 1 экзаменатор задаёт 10–12 быстрых вопросов за 4–5 минут. Если кандидат даёт длинные 8-предложенческие монологи, он начинает ходить по кругу (<em>«and I like it, I think that's what I like about it...»</em>) и сам провоцирует лишние оговорки.</p>`,
    fixHtml: `
      <ul>
        <li><strong>Формула 1–2–STOP (ровно 2–3 предложения, ~15–20 сек):</strong>
          <br>1. <strong>Прямой ответ</strong> (с перефразом слов экзаменатора!).
          <br>2. <strong>Короткая причина</strong> (<code>mostly because...</code>).
          <br>3. <strong>1 живая деталь / пример</strong> (<code>For instance,...</code>) → <strong>чистая точка!</strong></li>
        <li><strong>Если нужно сказать «смотря что»:</strong> <code>It depends, really. For focused work, I prefer X, whereas for creative projects, I'd rather Y.</code> — коротко, элегантно, Band 9!</li>
      </ul>`,
    modelHtml: `
      <p><strong>Examiner:</strong> <em>“Are you more of an indoor or an outdoor person?”</em><br>
      <strong>Band 9 (3 предложения, 18 сек):</strong><br>
      <em>“To be honest, I’m definitely more of an outdoors person. I love staying active and being around people rather than sitting inside all day. Even a simple evening stroll or an hour of ice skating completely recharges my battery.”</em></p>`,
    quiz: {
      question: "Какая идеальная длина ответа на один вопрос в IELTS Speaking Part 1?",
      options: [
        "Одно короткое предложение (5 секунд)",
        "2–3 живых предложения (~15–20 секунд): прямой ответ + причина + короткая деталь",
        "Полный рассказ на 1.5 минуты с тремя примерами"
      ],
      correct: 1,
      explanation: "Точно! 2–3 точных живых предложения демонстрируют уверенный Band 9 без повторов и усталости."
    }
  },
  {
    id: 30,
    category: "speaking",
    impact: "Band 8.5–9.0 Part 2",
    title: "Part 2: Часы на 4 якоря + 3 Мастер-Истории + 3rd Conditional",
    summary: "Не пишите предложения за 1 минуту подготовки — набросайте 4 якоря и вставьте 1 предложение с «If I hadn't...» для Band 9 Grammar!",
    previewBad: "Пытаться записать весь монолог → затихнуть на 1:15 или сбиться с Past Simple",
    previewGood: "4 якоря (25с + 45с + 30с + 20с) + строгий Past Simple + 1 Conditional в финале",
    trapHtml: `
      <p>Две частые потери в Part 2: сбиваться с Past Simple на Present в истории о прошлом (<em>«Last year I go there and meet...»</em>) и останавливаться на 1:15, когда «кончились идеи».</p>`,
    fixHtml: `
      <ul>
        <li><strong>4 якоря на листке (по 2–3 слова, за 60 секунд):</strong>
          <br>1. <strong>When &amp; Where (25 сек):</strong> контекст (<code>Past Simple</code> + <code>used to</code>).
          <br>2. <strong>What Happened / Vivid Details (45 сек):</strong> 1 конкретный яркий эпизод.
          <br>3. <strong>Challenge / Feeling (30 сек):</strong> что почувствовали, в чём была трудность.
          <br>4. <strong>Reflection + 3rd Conditional (20 сек):</strong> чему научились + <strong><code>If I hadn’t gone through that, I wouldn’t be where I am today.</code></strong></li>
        <li><strong>Хак «3 Мастер-Истории» (закрывают 85% всех карточек):</strong> ① Наставник / вдохновляющий человек ② Любимый город / место ③ Сложный проект / перелом плана, которым гордитесь.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Сильная финальная фраза для Part 2 (отлично помогает показать сложную грамматику!):</strong><br>
      <em>“Looking back, it was a tough lesson at the time, yet <strong>if that setback hadn’t happened, I probably wouldn’t have discovered</strong> how resilient and resourceful I could be.”</em></p>`,
    quiz: {
      question: "Какая грамматическая вставка в последние 20 секунд Part 2 отлично помогает усилить оценку за грамматику?",
      options: [
        "Повторить 5 раз фразу 'I really liked it'",
        "Естественный 3rd / Mixed Conditional: 'If that hadn’t happened, I wouldn’t be where I am today'",
        "Вставить письменную связку 'In conclusion, furthermore...'"
      ],
      correct: 1,
      explanation: "Бинго! Естественный Conditional в живой рефлексии мгновенно доказывает экзаменатору свободное владение сложными структурами."
    }
  },
  {
    id: 31,
    category: "speaking",
    impact: "Главный мотор Band 9",
    title: "Part 3: 3-предложенческий движок общества + «Double-edged sword»",
    summary: "В Part 3 уходите от «я лично» к обществу и поколениям; формула «Позиция → Причина → Having said that...» закрывает любой вопрос!",
    previewBad: "Говорить только о себе или застревать с письменным «Firstly, Secondly, In conclusion»",
    previewGood: "Уровень общества/поколений + «Having said that, it's a double-edged sword...» → точка!",
    trapHtml: `
      <p>Part 3 — главный полигон для Band 8.5–9.0. Письменные связки (<code>Firstly, Secondly, Furthermore, In conclusion</code>) звучат как заученное эссе, а ответы «только про себя» ограничивают развитие абстрактной темы.</p>`,
    fixHtml: `
      <ul>
        <li><strong>3-предложенческая формула Band 9 (~35–45 сек):</strong>
          <br>1. <strong>Взвешенная позиция на уровне общества:</strong> <code>From a broader perspective, I’d say…</code>
          <br>2. <strong>Глубокая причина / пример поколений:</strong> <code>The main driving force is… / Compared with our parents’ generation…</code>
          <br>3. <strong>Вторая сторона + чистый вывод:</strong> <code>Having said that, it’s a double-edged sword because… Still, on balance, I think…</code></li>
        <li><strong>Живые разговорные связки (вместо письменных!):</strong> <code>To be completely honest,</code> · <code>Having said that,</code> · <code>On top of that,</code> · <code>At the end of the day,</code> · <code>In the long run</code>.</li>
      </ul>`,
    modelHtml: `
      <p><strong>Examiner:</strong> <em>“Does international tourism do more harm than good to historic cities?”</em><br>
      <strong>Band 9 (3 фразы, ~35 сек):</strong><br>
      <em>“Honestly, I’d say it’s a classic <strong>double-edged sword</strong>. On the economic side, global visitors inject vital revenue into local businesses and help fund the restoration of historic landmarks. <strong>Having said that,</strong> unchecked mass tourism can reshape local traditions and price out long-term residents, so cities really need smart caps to keep that balance.”</em></p>`,
    quiz: {
      question: "Какая связка звучит естественно и на Band 9 именно в устной речи Speaking Part 3 (а не как сухое письменное эссе)?",
      options: [
        "Firstly... Secondly... Furthermore... In conclusion...",
        "Having said that, it’s a bit of a double-edged sword because...",
        "As we know, every coin has two sides in this modern world."
      ],
      correct: 1,
      explanation: "Да! 'Having said that...' + 'a double-edged sword' звучит абсолютно живо, естественно и аналитически точно."
    }
  },
  {
    id: 32,
    category: "speaking",
    impact: "Чистая речь Band 9",
    title: "Топ-10 ошибок дословного перевода с русского в речи (Speaking)",
    summary: "Десять частых оговорок («feel myself», «besides me», «in love in», «wind off», «every young people») — убери их и сразу получишь +1.5 балла!",
    previewBad: "feel myself safe · right besides me · fell in love in · wind off · every young people",
    previewGood: "feel completely safe · right beside me · fell in love WITH · unwind · every young person",
    trapHtml: `
      <p>Даже ребята с хорошим английским теряют баллы в Speaking, когда машинально переводят русские фразы слово в слово:</p>`,
    fixHtml: `
      <ul>
        <li>1. ❌ <code>feel myself / feel yourself safe</code> → ✅ <strong><code>feel completely safe</code></strong> (в английском НЕТ <code>myself</code> после <code>feel</code>!)</li>
        <li>2. ❌ <code>right besides me</code> → ✅ <strong><code>right beside me</code></strong> (<code>besides</code> = «кроме того», <code>beside</code> = «рядом»!)</li>
        <li>3. ❌ <code>in here</code> → ✅ просто <strong><code>here</code></strong></li>
        <li>4. ❌ <code>fall in love in</code> → ✅ <strong><code>fall in love WITH</code></strong></li>
        <li>5. ❌ <code>by the help of</code> → ✅ <strong><code>with the help of</code></strong></li>
        <li>6. ❌ <code>to wind off</code> → ✅ <strong><code>to unwind</code></strong> / <strong><code>to wind down</code></strong></li>
        <li>7. ❌ <code>every young people</code> → ✅ <strong><code>every young person</code></strong> или <strong><code>all young people</code></strong></li>
        <li>8. ❌ <code>in big amount</code> → ✅ <strong><code>in abundance</code></strong> / <strong><code>a wealth of opportunities</code></strong></li>
        <li>9. ❌ <code>living costs aren't the most scared part</code> → ✅ <strong><code>the most daunting / scary part</code></strong> (<code>scared</code> — про людей, <code>scary/daunting</code> — про вещи!)</li>
        <li>10. ❌ <code>opportunities to thrive for</code> / <code>hotel I stayed there</code> → ✅ <strong><code>opportunities to thrive</code></strong> (без <code>for</code>) / <strong><code>the hotel where I stayed</code></strong> (без лишнего <code>there</code>) · <strong><code>end up + -ing</code></strong> (<code>ended up being</code>) · <strong><code>at the time</code></strong> (о прошлом, не <em>at the moment</em>!).</li>
      </ul>`,
    modelHtml: `
      <p><strong>Быстрая перепрошивка (прочитать вслух 2 раза!):</strong><br>
      <em>“I <strong>felt completely safe</strong> there, with the sea <strong>right beside me</strong>. I really <strong>fell in love with</strong> the calm atmosphere—it was the perfect place <strong>to unwind</strong>, and the costs weren’t as <strong>daunting</strong> as I had expected <strong>at the time</strong>.”</em></p>`,
    quiz: {
      question: "Выбери предложение, в котором исправлены ВСЕ ошибки дословного перевода с русского:",
      options: [
        "I felt myself very comfortable in here, and I fell in love in the mountains right besides the city.",
        "I felt really comfortable here, and I fell in love with the mountains right beside the city.",
        "Every young people can find opportunities to thrive for in big amount."
      ],
      correct: 1,
      explanation: "10 из 10! 'felt comfortable' (без myself), 'here' (без in), 'fell in love with', 'right beside' — чистейший нативный английский!"
    }
  }
];
