const errorKinds = {
 spelling: ['Орфография', 'Существительные в немецком пишутся с большой буквы. Сверь также умлауты ä, ö, ü и ß.', 'Ich kaufe ein Buch.'],
 order: ['Порядок слов', 'В утверждении спрягаемый глагол стоит на второй позиции. После weil, dass, obwohl он обычно уходит в конец придаточного.', 'Heute fahre ich mit dem Bus. / Ich fahre mit dem Bus, weil es regnet.'],
 article: ['Артикль и падеж', 'Род слова и его роль в предложении определяют форму артикля. У мужского рода ein в Akkusativ меняется на einen.', 'Das ist ein Tisch. / Ich kaufe einen Tisch.'],
 verb: ['Форма глагола', 'Сверь лицо, число и время. В Perfekt вспомогательный глагол спрягается, а причастие уходит в конец.', 'Sie liest den Brief. / Sie hat den Brief gelesen.'],
 connector: ['Союзы и связь фраз', 'Подбери союз по смысловой связи. Weil объясняет причину, obwohl вводит уступку, damit — цель.', 'Obwohl es regnet, gehen wir spazieren.'],
 grammar: ['Грамматика', 'Сверь форму слова и его роль в предложении. Если в ответе несколько отличий, разбери каждое отдельно.', 'Ich helfe dem Nachbarn.'],
 vocab: ['Лексика', 'Запоминай слово вместе с переводом, контекстом и артиклем, если это существительное.', 'die Rechnung = счёт. Kann ich bitte die Rechnung haben?'],
 reading: ['Понимание текста', 'Вернись к вопросу и найди фразу, на которую опирается ответ. Проверь, о ком и о каком действии идёт речь.', 'Mara bestellt eine Suppe. → Was bestellt Mara? Eine Suppe.'],
 listening: ['Аудирование', 'Прослушай фразу целиком, затем выдели слово или число, которое отвечает на вопрос.', 'Der Zug fährt um acht Uhr. → Wann? Um acht Uhr.'],
 dialog: ['Уместность ответа', 'Определи, что собеседник хочет узнать. Для Wann важно время, для Wo — место, для Warum — причина.', 'Wann treffen wir uns? → Um neun Uhr.'],
 dictation: ['Диктант', 'Слушай по частям. Сверь слова, окончания, заглавные буквы и порядок слов с образцом.', 'Am Montag komme ich später.'],
 other: ['Другое', 'Сопоставь исходное задание, свой ответ и образец. Попробуй решить ещё раз.', '']
};
const exerciseKinds = {1:'vocab',2:'grammar',3:'order',5:'reading',6:'listening',7:'grammar',8:'dialog'};
function classifyError(e){
 if(Object.hasOwn(errorKinds,e.skill))return e.skill;
 const type=e.type||'', task=e.task||'', right=strictDe(e.right), wrong=strictDe(e.wrong);
 if(/Порядок слов/i.test(type))return 'order';
 if(/Орфография/i.test(type))return 'spelling';
 if(/Артикль|Падеж|Род и число/i.test(type))return 'article';
 if(/Форма глагола/i.test(type))return 'verb';
 if(/Коннектор/i.test(type))return 'connector';
 if(/Лексика|Словарь|Повторение/i.test(type))return 'vocab';
 if(/Аудирование/i.test(type))return 'listening';
 const exercise=Number(task.match(/^(\d+) ·/)?.[1]);
 if(exerciseKinds[exercise])return exerciseKinds[exercise];
 if(/Грамматика|Диктант|Окончание/.test(type)){
  if(right!==wrong&&right.toLowerCase()===wrong.toLowerCase())return 'spelling';
  const tokens=s=>s.toLowerCase().split(' ').sort().join(' ');
  if(right!==wrong&&tokens(right)===tokens(wrong))return 'order';
  if(e.right==='Ich möchte gern einen Kaffee.'&&/\bein Kaffee\b/.test(e.wrong))return 'article';
  return type==='Диктант'?'dictation':'grammar';
 }
 if(type==='B1 · маршрут')return 'reading';
 return 'other';
}
function errorRule(e,key){
 const [title,rule,example]=errorKinds[key];
 const level=errorLevel(e);
 const unit=unitsFor(level).find(u=>u.title===e.topic);
 const lessonRule=unit&&['grammar','order','verb','article','connector'].includes(key)&&e.source==='авто' ? unit.rule:'';
 return {title,rule,example,lessonRule};
}
const sampleErrors=[
 {id:'sample1',level:'A2',type:'Задание',task:'3 · Выбери правильный порядок слов.',wrong:'Heute ich fahre mit dem Bus.',right:'Heute fahre ich mit dem Bus.',options:['Heute ich fahre mit dem Bus.','Heute fahre ich mit dem Bus.','Heute mit dem Bus ich fahre.']},
 {id:'sample2',level:'A2',type:'Грамматика',task:'Исправь: Ich möchte gern ein Kaffee.',wrong:'Ich möchte gern ein Kaffee.',right:'Ich möchte gern einen Kaffee.'},
 {id:'sample3',level:'B1',type:'Коннекторы',task:'Вставь союз со значением уступки. ___ es regnet, gehen wir spazieren.',wrong:'Weil',right:'Obwohl',options:['Weil','Obwohl','Damit']},
 {id:'sample4',level:'A2',type:'Диктант',task:'Запиши фразу на слух',wrong:'Ich kaufe ein buch.',right:'Ich kaufe ein Buch.',audio:'Ich kaufe ein Buch.',done:true},
 {id:'sample5',level:'A2',type:'Лексика',task:'Переведи «счёт» на немецкий.',wrong:'das Gericht',right:'die Rechnung'}
];
const activeSampleErrors=sampleErrors.map(e=>({...e}));
const exampleScores={order:[2,5],article:[4,7],connector:[6,8],spelling:[8,9],vocab:[9,10]};
function drawExampleReport(){
 const target=document.getElementById('sampleReport');
 if(!target||!window.DuckLab)return;
 const scores=Object.entries(exampleScores).map(([k,[ok,n]])=>({k,title:errorKinds[k][0],ok,n,pct:Math.round(100*ok/n)}));
 target.innerHTML='<div class="dd-row"><h3>Слабые места</h3><span class="dd-kicker">Пример · A2 и B1</span></div>'+DuckLab.bars(scores.sort((a,b)=>a.pct-b.pct))+'<p class="dd-muted">Попробуй решить задание ниже. Точность в примере изменится, а личный прогресс и звёзды останутся прежними.</p>'
}
const errorScreen=document.getElementById('modalContent');
function showErrorPage({demo=false,gate=false,list=null}={}){
 const rows=()=>gate?list.map(e=>getErrors().find(item=>String(item.id)===String(e.id))||e):demo?activeSampleErrors:getErrors().slice().reverse();
 const s=safeText;
 show(gate?'ПОВТОРЕНИЕ ПЕРЕД УРОКОМ':'ЖУРНАЛ', '<div class="page-intro error-intro"><div><h2>'+ (demo?'Пример журнала ошибок':'Мои ошибки') +'</h2><p>'+
  (demo?'Учебные примеры. Можно проверить ответ и открыть правило.':gate?'Повтори ошибки этого уровня, чтобы продолжить урок.':'Возвращайся к заданиям, которые вызвали трудности. Исправленные ответы остаются в истории.')+
  '</p></div><img src="duck-gallery/duck-4.svg" alt="" width="90" height="90"></div>'+
  '<div class="error-stats"><div><strong id="errNew"></strong><span>к повторению</span></div><div><strong id="errDone"></strong><span>исправлено</span></div></div>'+
  (demo?'<div class="dd-panel" id="sampleReport"></div><div class="page-tools"><a href="#errors">← К моим ошибкам</a></div>':'')+
  '<div class="page-filters"'+(gate?' hidden':'')+'><label>Статус<select id="errStatus" class="input"><option value="all">Все записи</option><option value="open">К повторению</option><option value="done">Исправленные</option></select></label>'+
  '<label>Уровень<select id="errLevel" class="input"><option value="">Все уровни</option><option>A2</option><option>B1</option><option>B2</option></select></label>'+
  '<label>Категория<select id="errType" class="input"><option value="">Все категории</option>'+
  Object.entries(errorKinds).map(([k,[name]])=>'<option value="'+k+'">'+s(name)+'</option>').join('')+'</select></label></div>'+
  '<div id="errorList"></div>'+
  (gate?'<button class="primary" id="errContinue" hidden>Продолжить урок →</button>':
  '<div class="page-tools"><a href="'+(demo?'#errors':'#errors-demo')+'">'+(demo?'← К моим ошибкам':'Посмотреть пример журнала →')+'</a></div>'+
  '<details class="review-help"><summary>Что проверяет приложение</summary>'+
  '<p><b>В упражнениях с выбором:</b> значение слова, форму, порядок слов, понимание текста и аудио, уместность ответа в диалоге. Проверка сверяет выбранный вариант с ключом.</p>'+
  '<p><b>В заданиях с вводом и диктантах:</b> написание, регистр, умлауты, формы и порядок слов сверяются с образцом. Проверка допускает Cafe и Café, игнорирует знаки препинания и лишние пробелы. В отдельных дополнительных заданиях может игнорироваться регистр. Другие верные формулировки могут отличаться от образца.</p>'+
  '<p><b>Свободные ответы:</b> для писем есть чеклист. Приложение не оценивает их грамматику, смысл и произношение автоматически. Ручную запись можно добавить из диктанта, выбрав категорию.</p></details>'));
 const host=document.getElementById('errorList'), status=document.getElementById('errStatus'), level=document.getElementById('errLevel'), category=document.getElementById('errType');
 function stats(){
  const all=rows();
  document.getElementById('errDone').textContent=all.filter(e=>e.done).length;
  document.getElementById('errNew').textContent=all.filter(e=>!e.done).length;
  if(gate)document.getElementById('errContinue').hidden=all.some(e=>!e.done);
 }
 function render(){
  stats();
  const shown=rows().filter(e=>(!level.value||errorLevel(e)===level.value)&&(!category.value||classifyError(e)===category.value)&&
   (status.value==='all'||(status.value==='done')===!!e.done));
  if(speechPlayback?.button&&host.contains(speechPlayback.button))stopSpeech();
  host.replaceChildren();
  if(!shown.length){
   host.innerHTML='<div class="page-empty"><h3>'+ (rows().length?'По этим фильтрам записей нет':'Журнал пока пуст')+'</h3><p>'+
    (rows().length?'Выбери другую категорию или статус.':'Ошибки из уроков появятся здесь. Можно потренироваться на примере журнала ниже.')+'</p></div>';return;
  }
  for(const e of shown){
   const key=classifyError(e), info=errorRule(e,key), node=document.createElement('article');
   node.className='error-card';
   node.innerHTML='<div class="error-task"><div class="error-meta"><span>'+s(errorLevel(e))+' · '+s(info.title)+'</span><span class="error-state'+(e.done?' fixed':'')+'">'+(e.done?'Исправлено':'К повторению')+'</span></div>'+
   (e.context?'<p class="de" lang="de">'+s(e.context)+'</p>':'')+
   '<h3>'+s(e.task||'Исправь свой ответ')+'</h3>'+(e.topic?'<p class="error-topic">'+s(e.topic)+(e.date?' · '+s(e.date):'')+'</p>':'')+
   '<details class="old-answer"><summary>Посмотреть прошлый ответ и образец</summary><dl><dt>Твой ответ</dt><dd>'+s(e.wrong)+'</dd><dt>Образец</dt><dd>'+s(e.right)+'</dd></dl></details>'+
   '<div class="retry-actions"><button type="button" class="outline retry-start">Решить ещё раз</button>'+
   (e.audio?'<button type="button" class="outline retry-hear">▶ Послушать</button>':'')+'</div><div class="error-retry" hidden></div></div>'+
   '<aside class="error-rule"><h4>'+s(info.title)+'</h4><p>'+s(info.rule)+'</p>'+
   (info.example?'<p class="rule-example" lang="de">'+s(info.example)+'</p>':'')+
   (info.lessonRule?'<details><summary>Правило из урока</summary><p>'+s(info.lessonRule)+'</p></details>':'')+'</aside>';
   host.append(node);
   if(e.audio){
    const listen=node.querySelector('.retry-hear');
    listen.onclick=()=>say(e.audio,.88,1,listen);
   }
   node.querySelector('.retry-start').onclick=()=>{
    const retry=node.querySelector('.error-retry');
    retry.hidden=false;node.querySelector('.old-answer').open=false;
    const options=Array.isArray(e.options)&&e.options.length>1&&e.options.includes(e.right);
    retry.innerHTML=(options?'<div class="error-options"></div>':'<form><label>Твой новый ответ<input class="input" spellcheck="false" autocapitalize="off" autocomplete="off"></label> <button class="primary">Проверить</button></form>')+
    '<div class="retry-result" aria-live="polite"></div>';
    const result=retry.querySelector('.retry-result');
    function check(value){
     if(!value.trim()){result.textContent='Введи ответ.';return}
     const ok=options?value===e.right:strictDe(value)===strictDe(e.right);
     verdict(result,ok);
     if(demo){
      const sample=exampleScores[key];
      if(sample){sample[0]+=Number(ok);sample[1]++;drawExampleReport()}
     }else window.DuckLab?.attempt(key,ok,errorLevel(e));
     if(!ok){result.append(' Сверься с правилом рядом и попробуй снова.');return}
     if(!e.done){
      if(demo)e.done=true;
      else {
       const all=getErrors(), record=all.find(x=>String(x.id)===String(e.id));
       if(record&&!record.done){record.done=true;saveErrors(all);award('review:'+record.id)}
      }
     }
     const badge=node.querySelector('.error-state');
     badge.textContent='Исправлено';badge.classList.add('fixed');
     retry.querySelectorAll('input,button').forEach(el=>{el.disabled=true});
     stats();
    }
    if(options){
     for(const [caption] of shuffled([...new Set(e.options)])){
      const opt=document.createElement('button');opt.type='button';opt.className='retryChoice';opt.textContent=caption;
      opt.onclick=()=>{retry.querySelectorAll('.retryChoice').forEach(b=>b.removeAttribute('data-state'));opt.dataset.state=caption===e.right?'ok':'bad';check(caption)};
      retry.querySelector('.error-options').append(opt);
     }
     retry.querySelector('button').focus();
    }else{
     const input=retry.querySelector('input');
     retry.querySelector('form').onsubmit=event=>{event.preventDefault();check(input.value)};
     input.focus();
    }
   };
  }
 }
 if(gate)document.getElementById('errContinue').onclick=()=>{
  localStorage.setItem('ddunlock_'+currentLevel(),todayKey());startDailyLesson();
 };
 status.onchange=level.onchange=category.onchange=render;
 if(!gate&&!demo)window.DuckLab?.addMap();
 if(demo)drawExampleReport();
 if(gate)window.DuckLab?.postpone(list);
 render();
}

