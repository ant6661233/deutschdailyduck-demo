(() => {
  const data = window.DD_GOETHE;
  const esc = safeText;
  const unitIndex = () => Math.max(0, Math.min(19, Number(localStorage.getItem('ddunit_' + currentLevel()) || 0)));
  const base = renderMiniTasks;
  const clean = s => normDe(s);
  const choice = (values) => values.map(v => '<option value="' + esc(v) + '">' + esc(v) + '</option>').join('');
  const checkText = (input, expected, output, task, type, record) => {
    const value = input.value.trim();
    if (!value) { output.textContent = 'Сначала напиши ответ.'; return; }
    const ok = clean(value) === clean(expected);
    if(record)window.DuckLab?.attempt(type==='Словарь'?'vocab':'grammar',ok);
    verdict(output,ok,ok?'':expected);
    output.className = 'exercise-feedback ' + (ok ? 'right' : 'retry');
    if(ok)award('extra'+task);if (!ok && record) logError({type, task, wrong:value, right:expected});
  };
  renderMiniTasks = function() {
    base();
    const host = document.getElementById('miniTasks');
    if (!host) return;
    document.getElementById('ddExtraPractice')?.remove();
    const level = currentLevel(), index = unitIndex(), group = data.groups[index];
    if(level==="B1"&&!group)return;
    const block = document.createElement('details');
    block.id = 'ddExtraPractice';
    block.className = 'lesson-block dd-extra';
    block.innerHTML = '<summary>Дополнительная практика · ' + (level === 'B1' ? '3 задания Goethe B1' : '2 задания') + '</summary><div class="dd-extra-body"></div>';
    host.closest('.lesson-block').after(block);
    const body = block.querySelector('.dd-extra-body');
    const add = (title, html) => {
      const el = document.createElement('div');
      el.className = 'exercise';
      el.innerHTML = '<p><b>' + esc(title) + '</b></p>' + html;
      body.append(el);
      return el;
    };
    const field = (hint) => '<input class="input dd-answer" autocapitalize="off" placeholder="' + esc(hint) + '"><button type="button" class="secondary dd-check">Проверить</button><div class="exercise-feedback"></div>';
    const bind = (el, expected, task, type, record) => {
      el.querySelector('.dd-check').onclick = () => checkText(el.querySelector('.dd-answer'), expected, el.querySelector('.exercise-feedback'), task, type, record);
    };
    if (level === 'B1') {
      const pairs = group.slice(0,2);
      const match = add('10 · Соедини слова и значения · Goethe B1', pairs.map(p =>
        '<label class="dd-match">' + esc(p.word) + '<select class="input"><option value="">Выбери перевод</option>' +
        choice(pairs.map(x => x.ru).reverse()) + '</select></label>').join('') +
        '<button type="button" class="secondary dd-check">Проверить</button><div class="exercise-feedback"></div>');
      match.querySelector('.dd-check').onclick = () => {
        const values = [...match.querySelectorAll('select')].map(s => s.value), out = match.querySelector('.exercise-feedback');
        if (values.some(v => !v)) {out.textContent = 'Выбери оба перевода.'; return;}
        const ok = values.every((v,i) => v === pairs[i].ru);
        values.forEach((v,i)=>window.DuckLab?.attempt('vocab',v===pairs[i].ru));
        verdict(out,ok);
        out.className = 'exercise-feedback ' + (ok ? 'right' : 'retry');
        if(ok)award("match");values.forEach((v,i) => {if(v !== pairs[i].ru) logError({type:'Словарь',task:'Перевод: ' + pairs[i].word,wrong:v,right:pairs[i].ru});});
      };
      const cloze = group[2], prompt = cloze.example.replace(cloze.mask, '___');
      const c = add('11 · Вставь слово · Goethe B1', '<p class="de">' + esc(prompt) + '</p>' + field('Одно слово'));
      bind(c, cloze.mask, 'Вставь слово: ' + prompt, 'Словарь', true);
      const recall = group[3];
      const r = add('12 · Вспомни немецкое слово · Goethe B1', '<p>' + esc(recall.ru) +
        '</p>' + field('По-немецки, с артиклем для существительных'));
      bind(r, recall.word, 'Перевод: ' + recall.ru, 'Словарь', true);
      const vocab = document.createElement('details');
      vocab.className = 'dd-words';
      vocab.innerHTML = '<summary>Слова урока · 4 слова</summary>' + group.map(p =>
        '<p><b>' + esc(p.word) + '</b> · ' + esc(p.ru) + '<br><span class="de">' + esc(p.example) + '</span></p>').join('');
      body.prepend(vocab);
    } else {
      const [gap, answer, ru, model] = data.extra[level][index];
      const c = add('10 · Вставь слово', '<p class="de">' + esc(gap) + '</p>' + field('По-немецки'));
      bind(c, answer, 'Вставь слово: ' + gap, 'Грамматика', true);
      const t = add('11 · Переведи на немецкий', '<p>' + esc(ru) + '</p>' + field('Напиши фразу'));
      bind(t, model, 'Перевод: ' + ru, 'Перевод', false);
      t.querySelector('.dd-check').addEventListener('click', () => {
        if(t.querySelector('.dd-answer').value.trim()) t.querySelector('.exercise-feedback').textContent += ' Возможны другие верные формулировки.';
      });
    }
  };
  const dialog = document.createElement('dialog');
  dialog.id = 'ddGoetheDictionary';
  dialog.setAttribute('aria-label','Словарь Goethe B1');
  dialog.innerHTML = '<div class="dd-dict-head"><b>Словарь Goethe B1</b><button type="button" class="outline dd-dict-close">Закрыть</button></div>' +
    '<p>Поиск по немецким словам. Русские пояснения и примеры доступны для слов уроков.</p>' +
    '<input class="input dd-dict-search" type="search" placeholder="Немецкое или русское слово" aria-label="Поиск по словарю"><div class="dd-dict-results"></div>';
  document.body.append(dialog);
  const search = dialog.querySelector('input'), results = dialog.querySelector('.dd-dict-results');
  const curated = new Map(data.groups.flat().map(p => [p.word.toLocaleLowerCase('de'),p]));
  const render = () => {
    const q = search.value.trim().toLocaleLowerCase('de');
    const found = q ? data.headwords.filter(h => h.toLocaleLowerCase('de').includes(q) || curated.get(h.split(',')[0].replace(' (Pl.)','').trim().toLocaleLowerCase('de'))?.ru.includes(q)) : [];
    results.replaceChildren();
    const status = document.createElement('p');
    status.textContent = q ? 'Найдено: ' + found.length + (found.length > 80 ? ' · показаны первые 80' : '') : 'Введи слово для поиска.';
    results.append(status);
    found.slice(0,80).forEach(h => {
      const el = document.createElement('p'), p = curated.get(h.split(',')[0].replace(' (Pl.)','').trim().toLocaleLowerCase('de'));
      el.textContent = h + (p ? ' · ' + p.ru + ' — ' + p.example : '');
      results.append(el);
    });
  };
  search.oninput = render;
  dialog.querySelector('.dd-dict-close').onclick = () => dialog.close();
  const card = document.createElement('section');
  card.className = 'sidecard';
  card.innerHTML = '<h3>Словарь Goethe B1</h3><button type="button" class="outline">Открыть словарь</button>';
  card.querySelector('button').onclick = () => {dialog.showModal();render();};
  document.querySelector('.sidebar').append(card);
})();
