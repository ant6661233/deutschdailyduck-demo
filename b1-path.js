(() => {
  const groups = window.DD_B1_PATH, key = 'ddB1PathV1';
  const modes = ['Lesen','Grammatik','Hören','Dialog','Schreiben','Transfer'];
  const read = () => {
    try {const p = JSON.parse(localStorage.getItem(key) || '{}');return {done:p.done || {},drafts:p.drafts || {}};}
    catch {return {done:{},drafts:{}};}
  };
  const save = p => {try {localStorage.setItem(key,JSON.stringify(p));} catch {toast('Fortschritt konnte nicht gespeichert werden.');}};
  const id = (m,s) => m + '.' + s;
  const count = () => Object.values(read().done).filter(Boolean).length;
  let intended = null;
  function renderLesson(m,s) {
    const lesson = groups[m]?.lessons[s];
    if (!lesson) return;
    const p = read(), k = id(m,s);
    const choices = shuffled(lesson.choices);
    const source = window.DD_GOETHE.groups[m];
    show('B1 · Модуль ' + (m+1) + ' · ' + (s+1) + '/6',
      '<h2>' + safeText(lesson.title) + '</h2><p>' + safeText(groups[m].title) + ' · ' + modes[s] + ' · 5–10 минут</p>' +
      '<div class="lesson-block"><h3>' + (s===2?'Hören · слушай':s===1?'Grammatik · правило':'Lesen · ситуация') + '</h3>' +
      (s===2?'<button type="button" class="outline" id="b1Listen">▶ Прослушать</button><details><summary>Показать текст</summary><p class="de">' + safeText(lesson.text) + '</p></details>':'<p class="de">' + safeText(lesson.text) + '</p>') +
      '</div>' +
      '<div class="lesson-block"><h3>1 · Проверь понимание</h3><p>' + safeText(lesson.question) + '</p><div id="b1Choices" class="exercise-options"></div><div id="b1Feedback" class="exercise-feedback"></div></div>' +
      '<div class="lesson-block"><h3>2 · Скажи или напиши</h3><p>' + safeText(lesson.task) + '</p><textarea id="b1Draft" class="input" placeholder="Ответ по-немецки"></textarea><details><summary>Пример ответа</summary><p class="de">' + safeText(lesson.model) + '</p></details></div>' +
      '<details class="lesson-block"><summary>Слова модуля · Goethe B1</summary>' + source.map(w=>'<p><b>' + safeText(w.word) + '</b> · ' + safeText(w.ru) + '<br>' + safeText(w.example) + '</p>').join('') + '</details>' +
      '<div class="actions"><button class="primary" id="b1Done">Завершить занятие</button><button class="outline" id="b1Back">К маршруту</button></div><p id="b1Status"></p>');
    let correct = !!p.done[k];
    const host = document.getElementById('b1Choices'), feedback = document.getElementById('b1Feedback');
    choices.forEach(([text,index]) => {
      const b = document.createElement('button');
      b.type='button';b.className='secondary exercise-option';b.textContent=text;
      b.onclick=()=>{
        correct=index===0;
        verdict(feedback,correct);
        feedback.className='exercise-feedback '+(correct?'right':'retry');
        const skill=['reading','grammar','listening','dialog','reading','reading'][s];
        window.DuckLab?.attempt(skill,correct,'B1');
        if(!correct)logError({type:'B1 · маршрут',skill,level:'B1',topic:lesson.title,context:s===2?'':lesson.text,audio:s===2?lesson.text:'',task:lesson.question,wrong:text,right:lesson.choices[0],options:lesson.choices});
      };
      host.append(b);
    });
    const draft=document.getElementById('b1Draft');
    draft.value=p.drafts[k] || '';
    draft.oninput=()=>{const state=read();state.drafts[k]=draft.value;save(state);};
    const listen=document.getElementById('b1Listen');
    if(listen)listen.onclick=()=>{
      if(!('speechSynthesis' in window)){toast('Озвучивание недоступно');return;}
      say(lesson.text);
    };
    document.getElementById('b1Back').onclick=()=>{closeModal();renderB2Course();};
    document.getElementById('b1Done').onclick=()=>{
      const status=document.getElementById('b1Status');
      if(!correct){status.textContent='Сначала ответь на вопрос.';return;}
      if(!draft.value.trim()){status.textContent='Добавь короткий ответ по-немецки.';return;}
      const state=read();if(!state.done[k])award('path'+k);state.done[k]=true;state.drafts[k]=draft.value;save(state);
      renderB2Course();
      status.textContent='Занятие сохранено.';
      const next=document.createElement('button');next.className='outline';next.textContent='Следующее занятие →';
      next.onclick=()=>{const n=m*6+s+1;if(n<72)requestLesson(Math.floor(n/6),n%6);else {closeModal();renderB2Course();}};
      status.append(document.createElement('br'),next);
      document.getElementById('b1Done').disabled=true;
    };
  }
  function requestLesson(m,s) {
    const due=typeof pending==='function'?pending():[];
    if(due.length){intended=[m,s];review(due,true);return;}
    intended=null;renderLesson(m,s);
  }
  const startBase=startDailyLesson;
  startDailyLesson=function(){
    if(intended && !pending().length){const [m,s]=intended;intended=null;renderLesson(m,s);return;}
    startBase();
  };
  const closeBase=closeModal;
  closeModal=function(){intended=null;closeBase();};
  const courseBase=renderB2Course;
  renderB2Course=function(){
    courseBase();
    document.getElementById('b1PathPanel')?.remove();
    if(currentLevel()!=='B1')return;
    const m=Number(localStorage.getItem('ddunit_B1')||0);if(!groups[m])return;
    const p=read(), panel=document.createElement('section');panel.id='b1PathPanel';panel.className='sidecard b1-path';
    const completed=count();
    panel.innerHTML='<div class="sidehead"><h3>Маршрут B1 · 72 занятия</h3><span>' + completed + '/72</span></div>' +
      '<div class="progressline"><i style="width:'+(completed/72*100)+'%"></i></div>' +
      '<p><b>Модуль ' + (m+1) + ' · ' + safeText(groups[m].title) + '</b></p>' +
      '<div class="b1-path-buttons"></div><button type="button" class="primary b1-continue">Продолжить маршрут →</button>';
    const buttons=panel.querySelector('.b1-path-buttons');
    groups[m].lessons.forEach((l,s)=>{
      const b=document.createElement('button');b.type='button';b.className='outline';
      b.textContent=(p.done[id(m,s)]?'✓ ':'')+(s+1)+'. '+l.title;
      b.onclick=()=>requestLesson(m,s);buttons.append(b);
    });
    panel.querySelector('.b1-continue').onclick=()=>{
      for(let n=0;n<72;n++){const a=Math.floor(n/6),b=n%6;if(!p.done[id(a,b)]){requestLesson(a,b);return;}}
      requestLesson(m,0);
    };
    document.querySelector('#b2Course').after(panel);
  };
  renderB2Course();
})();
