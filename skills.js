window.DuckLab=(()=>{
 const $=id=>document.getElementById(id),esc=safeText,key='ddPractice73';
 const valid=x=>!!x&&typeof x.days==='object'&&!!x.days&&Object.entries(x.days).every(([day,r])=>
  /^\d{4}-\d\d-\d\d$/.test(day)&&r&&Object.entries(r).every(([k,n])=>/^[a-zA-Z0-9._-]{1,90}$/.test(k)&&Number.isSafeInteger(n)&&n>=0));
 function read(){try{const x=JSON.parse(localStorage.getItem(key));if(valid(x))return x}catch{}return {days:{}}}
 const day=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
 function add(stats){
  const x=read(),d=x.days[day()]??={};
  for(const [k,v] of Object.entries(stats))d[k]=(d[k]||0)+v;
  try {localStorage.setItem(key,JSON.stringify(x))}catch{toast('Не удалось сохранить статистику')}
 }
 function active(){
  if(!state.days[day()]){state.days[day()]=true;save()}
 }
 const tag=(k,level=currentLevel())=>level+'.'+k;
 function attempt(kind,ok,level=currentLevel()){
  if(!Object.hasOwn(errorKinds,kind))kind='other';
  const t=tag(kind,['A2','B1','B2'].includes(level)?level:currentLevel());add({[t+'.n']:1,[t+'.ok']:+!!ok,answers:1,correct:+!!ok});active();
 }
 function practiceCard(id,ok){add({cards:1});active();if(ok)award('word:'+id)}
 function counts(days=30,offset=0){
  const from=day(1-days-offset),until=day(-offset),totals={};
  for(const [date,stats] of Object.entries(read().days))if(date>=from&&date<=until){
   for(const [k,v] of Object.entries(stats))totals[k]=(totals[k]||0)+v;
  }
  return totals;
 }
 function skills(l=currentLevel(),days=30,offset=0){
  const totals=counts(days,offset);
  return Object.keys(errorKinds).map(k=>{
   const t=tag(k,l),n=totals[t+'.n']||0,ok=totals[t+'.ok']||0;
   return {k,title:errorKinds[k][0],n,ok,pct:n?Math.round(100*ok/n):null}
  }).filter(x=>x.n).sort((a,b)=>a.pct-b.pct||b.n-a.n)
 }
 function grammarSkill(answer){
  if(/^(der|die|das|den|dem|des|ein|eine|einer|eines|einem|einen)$/i.test(answer))return 'article';
  if(/^(weil|deshalb|ob|obwohl|desto|bevor|während|sodass|damit|falls|nachdem)$/i.test(answer))return 'connector';
  if(/^(möchte|hätte|treffe|hast|muss|tut|sollst|ziehe|bin|gegessen|eröffnen|ist|hat|prüfe|teile|werden|würde|wäre|beginnt|getroffen|angekommen waren|waren|geprüft|speichere|gelesen habe|habe|lesen)$/i.test(answer))return 'verb';
  return 'grammar'
 }
 function choice(i,ok,box){
  const u=unitFor(currentLevel());
  const k=[2,7].includes(i)?grammarSkill(i===2?u.answer:u.grammarOpts[0]):exerciseKinds[i]||'grammar';
  attempt(k,ok);
  if(!ok){
   const hint= i===1?'Вспомни, как это слово употребляется в тексте выше.': i===5?'Перечитай текст и найди ответ на вопрос «'+u.readQ+'».': i===6?'Послушай ещё раз. Обрати внимание на вопрос «'+u.listenQ+'».':i===8?'Реплика собеседника: '+u.dialog:i===3?errorKinds.order[1]:u.rule;
   const el=document.createElement('p');el.className='dd-hint';el.textContent=hint;box.append(el)
  }
  return k
 }
 function bars(rows,train=false){
  return rows.map(({k,title,n,ok,pct})=>`<div class="skill">${train?'<button class="dd-link" data-train="'+k+'">'+esc(title)+' →</button>':'<span>'+esc(title)+'</span>'}<div class="track"><i style="width:${pct}%;background:${pct<50?'#f39c87':pct<80?'#ebbf80':'#90d4b0'}"></i></div><b>${pct}%</b><small>${ok} из ${n}</small></div>`).join('')
 }
 function addMap(){
  const target=document.querySelector('.error-stats');
  target.insertAdjacentHTML('afterend','<section id="weakMap" class="dd-panel"></section>');
  function draw(){
   const level=$('errLevel').value||currentLevel(),rows=skills(level);
   const open=getErrors().filter(e=>!e.done&&errorLevel(e)===level);
   $('weakMap').innerHTML=`<div class="dd-row"><h3>Слабые места</h3><span class="dd-muted">${level} · 30 дней</span></div>
    ${rows.length?bars(rows,true)+'<p class="dd-muted">Точность учитывает повторные попытки. Нажми на тему, чтобы её потренировать.</p>':'<p>После первой проверки здесь появится точность по темам. Начни с короткой тренировки.</p>'}
    <div class="dd-chips">${[...new Set(open.map(classifyError))].filter(k=>!rows.some(r=>r.k===k)).map(k=>'<button class="outline" data-train="'+k+'">'+errorKinds[k][0]+' · '+open.filter(e=>classifyError(e)===k).length+' →</button>').join('')}</div>
    <div class="dd-flex"><button class="primary" id="workWeak">${rows.length||open.length?'Проработать слабые места':'Проверить себя'} →</button>${!rows.length?'<a href="#errors-demo">Посмотреть пример</a>':''}</div>`;
   function train(skill){
    if(level!==currentLevel()){setLevel(level);levelSelect.value=level}
    const rank=e=>rows.findIndex(x=>x.k===classifyError(e));
    const pool=open.filter(e=>!skill||classifyError(e)===skill).sort((a,b)=>rank(a)-rank(b)).slice(0,5);
    DuckLab.quiz(5,pool,skill||rows[0]?.k)
   }
   $('workWeak').onclick=()=>train('');
   for(const b of $('weakMap').querySelectorAll('[data-train]'))b.onclick=()=>train(b.dataset.train)
  }
  $('errLevel').addEventListener('change',draw);
  $('errorList').addEventListener('click',e=>{if(e.target.closest('.retryChoice'))draw()});
  $('errorList').addEventListener('submit',draw);draw()
 }
 function postpone(list){
  const next=$('errContinue');
  next.insertAdjacentHTML('beforebegin','<button class="outline" id="skipReview">Отложить повторение до завтра</button> ');
  $('skipReview').onclick=()=>{localStorage.setItem('ddunlock_'+currentLevel(),todayKey());startDailyLesson()}
 }
 let last=0;
 const touch=()=>{if(currentPage!=='home'&&currentPage!=='progress')last=Date.now()};
 for(const event of ['pointerdown','keydown','input','scroll'])document.addEventListener(event,touch,{passive:true});
 setInterval(()=>{if(!document.hidden&&Date.now()-last<45000&&currentPage!=='home'&&currentPage!=='progress')add({seconds:5})},5000);
 return {$,esc,day,add,read,valid,active,attempt,choice,grammarSkill,practiceCard,counts,skills,bars,addMap,postpone}
})();
(()=>{
 const {$,esc,attempt,active,add}=DuckLab;
 function task(u,i,k){
  const pair={
   vocab:['Что означает «'+u.term+'»?',u.meaning,termChoiceDistractorsFinal[currentLevel()][i]],
   order:['Собери предложение',u.order,u.orderWrong],
   grammar:[u.gap,u.answer,u.gapWrong],
   reading:[u.readQ,u.readAns,u.readWrong,u.read],
   listening:[u.listenQ,u.listenAns,u.listenWrong,'',u.listen],
   dialog:[u.dialog,u.dialogAns,u.dialogWrong],
   second:[u.grammar,u.grammarOpts[0],u.grammarOpts.slice(1)],
   dictation:['Запиши услышанную фразу',u.translation,[],'',u.translation],
   spelling:['Исправь фразу: '+u.bad,u.good,[]]
  }[k];
  if(k==='article'){
   const ns=DD_NOUNS.filter(n=>n.level===currentLevel()),n=ns[i%ns.length],a=n.word.split(' ')[0];
   return {id:'noun'+i,k,task:'Какой артикль? ___ '+n.word.slice(4)+' · '+n.ru,right:a,options:['der','die','das'],hint:n.word+' · '+n.plural}
  }
  if(k==='connector'){
   const data=[['Es regnet, ___ ich gehe trotzdem spazieren.','aber','dass','weil'],['Ich bleibe zu Hause, ___ ich krank bin.','weil','denn','aber'],['___ ich müde bin, lese ich noch.','Obwohl','Aber','Trotzdem'],['Ich lerne viel, ___ ich die Prüfung bestehe.','damit','denn','aber'],['Ich weiß, ___ du morgen kommst.','dass','aber','denn']];
   const [q,a,...b]=data[i%data.length];return {id:'link'+i%data.length,k,task:q,right:a,options:[a,...b],hint:errorKinds.connector[1]}
  }
  if(!pair)return task(u,i,'grammar');
  const [q,right,wrong,context,audio]=pair;
  const skill=['grammar','second'].includes(k)?DuckLab.grammarSkill(right):k;
  return {id:k+i,k:skill,topic:u.title,task:q,right,options:[right,...(wrong||[])],context,audio,hint:['grammar','second','order','spelling'].includes(k)?u.rule:errorKinds[k][1]}
 }
 function quiz(size,errors=[],focus=''){
  const level=currentLevel(),units=unitsFor(level),base=units.indexOf(unitFor(level));
  const queue=errors.map(e=>({...e,k:e.k||classifyError(e),task:e.task||'Исправь: '+e.wrong,original:e.id}));
  const kinds=['vocab','grammar','listening','order','dialog','reading','second','grammar','dictation','dialog','vocab','order','reading','listening','spelling'];
  const append=t=>{if(t.right&&queue.length<size&&!queue.some(x=>x.task===t.task&&x.right===t.right))queue.push(t)};
  if(focus&&focus!=='other'){
   for(let n=0;queue.length<size&&n<units.length;n++){
    const i=(base+n)%units.length;
    for(const k of (['verb','grammar'].includes(focus)?['grammar','second']:[focus])){
     const t=task(units[i],i,k);if(t.k===focus)append(t)
    }
   }
  }
  for(let n=0;queue.length<size&&n<60;n++){
   const i=(base+Math.floor(n/5))%units.length;
   append(task(units[i],i,kinds[n%kinds.length]));
  }
  let ix=0,hits=0,trouble=[],fail=false;
  const returnTo=()=>{if(currentPage==='errors')refreshPage();else closeModal();window.scrollTo(0,0)};
  const tag=focus||errors.length?'РАБОТА НАД ОШИБКАМИ':size===5?'БЛИЦ · 5 МИН':'ПРАКТИКА · 15 МИН';
  function draw(){
   window.scrollTo(0,0);
   const item=queue[ix];
   if(!item){
    add({rounds:1});active();
    show(tag,`<div class="dd-panel dd-end"><img src="duck-logo.png" alt=""><h2>${hits} из ${queue.length} с первой попытки</h2><p>${trouble.length?'Попробуй ещё раз только то, что вызвало трудности.':'Всё получилось с первой попытки! Можно переходить к следующему уроку.'}</p><div class="dd-flex">${trouble.length?'<button class="primary" id="redo">Повторить сложное</button>':''}<button class="outline" id="quizExit">Готово</button><a href="#progress">Мой прогресс →</a></div></div>`);
    $('quizExit').onclick=returnTo;if($('redo'))$('redo').onclick=()=>quiz(trouble.length,trouble,focus);return
   }
   fail=false;
   const opts=[...new Set(item.options||[])].filter(Boolean);
   const choices=opts.length>1&&opts.includes(item.right);
   show(tag,`<section class="dd-panel dd-round">
    <div class="dd-row"><b>${esc(errorKinds[item.k][0])}</b><span>${ix+1} / ${queue.length}</span></div>
    <div class="track"><i style="width:${100*ix/queue.length}%"></i></div>
    ${item.context?'<p class="de">'+esc(item.context)+'</p>':''}<h2>${esc(item.task)}</h2>
    ${item.audio?'<button class="outline" id="hearRound">▶ Послушать</button><details class="dd-transcript"><summary>Показать текст</summary><p class="de" lang="de">'+esc(item.audio)+'</p></details>':''}
    <form id="roundForm">${choices?shuffled(opts).map(([v,i])=>`<button class="outline pick" type="button" data-i="${i}">${esc(v)}</button>`).join(''):'<input class="input" aria-label="Ответ" required placeholder="Напиши по-немецки" autocomplete="off"><button class="primary">Проверить</button>'}</form>
    <div id="roundResult" role="status"></div>
    <button class="primary" id="roundNext" hidden>${ix+1===queue.length?'Итоги':'Дальше'} →</button>
    <button class="dd-link" id="earlyExit">Закончить сейчас</button></section>`);
   const form=$('roundForm'),out=$('roundResult');
   if(item.audio)$('hearRound').onclick=()=>say(item.audio);
   $('earlyExit').onclick=returnTo;
   function check(v,b){
    if(!v.trim()||!$('roundNext').hidden)return;
    const ok=choices?v===item.right:strictDe(v)===strictDe(item.right);
    attempt(item.k,ok);
    if(b){b.classList.add(ok?'good':'bad');b.disabled=true}
    const saved=getErrors().find(e=>!e.done&&errorLevel(e)===level&&(e.id===item.original||(e.task===item.task&&e.right===item.right)));
    if(!ok){
     if(!fail)trouble.push(item);fail=true;
     if(!saved)logError({task:item.task,wrong:v,right:item.right,topic:item.topic||unitFor(level).title,type:errorKinds[item.k][0],options:opts,audio:item.audio||'',skill:item.k,context:item.context||''});
     out.innerHTML=`<p class="dd-hint">${esc(item.hint||errorKinds[item.k][1])}</p><details><summary>Посмотреть ответ</summary><p class="de">${esc(item.right)}</p></details>`;
     return
    }
    if(!fail)hits++;
    if(saved){
     const rows=getErrors(),e=rows.find(x=>x.id===saved.id);e.done=true;saveErrors(rows);award('review:'+e.id)
    }else award('practice:'+item.id);
    for(const n of form.elements)n.disabled=true;
    out.innerHTML='<p class="dd-green">Верно · '+esc(item.right)+'</p>';
    $('roundNext').hidden=false;$('roundNext').focus();
   }
   for(const b of form.querySelectorAll('button[data-i]'))b.onclick=()=>check(opts[b.dataset.i],b);
   form.onsubmit=e=>{e.preventDefault();if(!choices)check(form.querySelector('input').value)};
   $('roundNext').onclick=()=>{ix++;draw()};
  }
  draw()
 }
 DuckLab.quiz=quiz
})();
