(() => {
  const pages = window.DD_BOOK;
  if (!Array.isArray(pages) || !pages.length) return;
  const key = 'dd_book_frank_position';
  const dialog = document.createElement('dialog');
  dialog.id = 'ddBookDialog';
  dialog.setAttribute('aria-label', 'Читалка книги');
  dialog.innerHTML = `
    <div class="book-toolbar"><span class="book-title">Илья Франк · Немецкая грамматика с человеческим лицом</span><button type="button" class="book-close" aria-label="Закрыть">×</button></div>
    <div class="book-controls"><select aria-label="Раздел книги" class="book-select"></select><input class="book-search" type="search" placeholder="Поиск по книге" aria-label="Поиск по книге"></div>
    <div class="book-results" hidden></div>
    <article class="book-scroll" tabindex="0"></article>
    <div class="book-footer"><button type="button" class="book-prev">← Назад</button><span class="book-count"></span><button type="button" class="book-next">Далее →</button></div>`;
  document.body.append(dialog);
  const q = s => dialog.querySelector(s);
  const select = q('.book-select'), article = q('.book-scroll'), results = q('.book-results'), search = q('.book-search');
  let index = 0, scrollTimer;
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify({index, scroll: article.scrollTop})); } catch {}
  };
  pages.forEach((p, i) => {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = (i + 1) + '. ' + p.title + (p.group && p.group !== p.title ? ' · ' + p.group : '');
    select.append(option);
  });
  function go(i, anchor, scroll = 0) {
    index = Math.max(0, Math.min(pages.length - 1, Number(i) || 0));
    select.value = String(index);
    article.innerHTML = pages[index].html;
    article.scrollTop = scroll;
    if (anchor) {
      const target = Array.from(article.querySelectorAll('[id]')).find(el => el.id === anchor);
      if (target) target.scrollIntoView({block:'start'});
    }
    q('.book-count').textContent = (index + 1) + ' / ' + pages.length;
    q('.book-prev').disabled = index === 0;
    q('.book-next').disabled = index === pages.length - 1;
    save();
  }
  window.openDDBookChapter = i => { if (!dialog.open) dialog.showModal(); go(i); };
  q('.book-close').onclick = () => dialog.close();
  q('.book-prev').onclick = () => go(index - 1);
  q('.book-next').onclick = () => go(index + 1);
  select.onchange = () => go(select.value);
  article.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(save, 150);
  });
  article.addEventListener('click', e => {
    const link = e.target.closest('[data-book-page]');
    if (!link) return;
    e.preventDefault();
    go(link.dataset.bookPage, link.dataset.anchor);
  });
  let texts;
  search.addEventListener('input', () => {
    results.replaceChildren();
    const term = search.value.trim().toLocaleLowerCase();
    results.hidden = term.length < 2;
    if (results.hidden) return;
    if (!texts) texts = pages.map(p => {
      const el = document.createElement('div');
      el.innerHTML = p.html;
      return el.textContent;
    });
    let count = 0;
    texts.forEach((t, i) => {
      const pos = t.toLocaleLowerCase().indexOf(term);
      if (pos < 0) return;
      count++;
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = pages[i].title + ' — …' + t.slice(Math.max(0, pos - 35), pos + term.length + 65) + '…';
      b.onclick = () => { go(i); search.value = ''; results.hidden = true; };
      results.append(b);
    });
    if (!count) results.textContent = 'Ничего не найдено.';
  });
  const card = document.createElement('section');
  card.className = 'sidecard';
  const heading = document.createElement('h3');
  heading.textContent = 'Грамматика · Илья Франк';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'outline';
  button.textContent = 'Открыть книгу';
  button.onclick = () => {
    let state = {};
    try { state = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch {}
    dialog.showModal();
    go(state.index || 0, null, state.scroll || 0);
  };
  card.append(heading, button);
  (document.querySelector('.sidebar') || document.body).append(card);
})();
