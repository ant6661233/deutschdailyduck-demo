(()=>{
 const {$,esc,day,add,read,skills,counts,bars}=DuckLab;
 const icons={
  bolt:'M13 2 4 14h7l-1 8 10-13h-8z',
  chat:'M4 4h16v13H9l-5 4z M8 9h8 M8 13h5',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  chart:'M4 20v-6m6 6V9m6 11V4m5 16H2',
  menu:'M4 6h16M4 12h16M4 18h16',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  check:'m4 12 5 5L20 6',
  talk:'M2 12h2m3-5v10M11 3v18m4-15v12m4-9v6m3-3h-1'
 };
 const icon=k=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
 DuckLab.icon=icon;
 const base=document.createElement('section');base.id='ddStudy';studyPanel.prepend(base);
 hero.hidden=true;course.hidden=true;
 const tools=document.querySelector('.dd-learning-home');tools.querySelector('#ddFive').hidden=true;
 const shortLink=document.createElement('a');shortLink.href='#alltag';shortLink.className='outline';shortLink.textContent='Практика диалогов';tools.querySelector('.dd-learning-actions').append(shortLink);
 document.querySelector('.top').insertAdjacentHTML('beforeend',`<a class="dd-profile" href="#progress" aria-label="Прогресс и настройки">${icon('chart')}<span>Мой прогресс</span></a>`);
 bar.insertAdjacentHTML('afterbegin',`<button id="openMenu" aria-expanded="false" aria-controls="sections">${icon('menu')}<span></span></button>`);
 const collapse=()=>{$('openMenu').setAttribute('aria-expanded','false');bar.classList.remove('unfold')};
 $('openMenu').onclick=()=>{$('openMenu').setAttribute('aria-expanded',String(bar.classList.toggle('unfold')))};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')collapse()});
 document.addEventListener('click',e=>{if(!bar.contains(e.target)||e.target.closest('a'))collapse()});
 for(const a of secondaryNav.querySelectorAll('a'))a.textContent=a.textContent.split(' · ').at(-1);
 const unitName=u=>u.title.replace(/^(?:[AB][12]|\d+)\s*·\s*/,'').replace('Im Cafe','Im Café');
 function details(level){
  const notes=Object.entries(readNotes()).sort(([a],[b])=>b.localeCompare(a));
  return unitsFor(level).map((u,i)=>{
   const history=notes.filter(([key])=>key.endsWith('|'+level+'|'+i)).map(([,v])=>v);
   const v=history[0],done=history.some(x=>x.done);
   const progress=v?.draft&&(Object.keys(v.choices||{}).length||v.writing||v.talk||v.fields?.fixAnswer||v.fields?.dict0||v.fields?.dict1);
   return {name:unitName(u),u,i,done,draft:!!progress}
  })
 }
 function showStudy(){
  const l=currentLevel(),rows=details(l),row=rows.find(x=>x.u===unitFor(l))||rows[0],done=rows.filter(x=>x.done).length;
  const title=row.i===0&&l==='A2'?'Заказ и оплата в кафе':row.u.topic===row.u.title?row.u.rule.split('. ')[0]:row.u.topic;
  const modes=[['bolt','5 минут','Блиц','5 заданий'],['talk','15 минут','Практика','15 заданий'],['book','30 минут','Полный урок','Текст, речь и письмо']];
  base.innerHTML=`<div class="dd-hero">
   <div class="dd-cover" aria-hidden="true"><svg viewBox="0 0 2032 1080">
    <defs><image id="studyDuck" width="1472" height="1080" href="duck-state-full-v2.png"/></defs>
    <svg x="0" y="-4096" width="2032" height="4160" viewBox="0 0 1472 3" preserveAspectRatio="none" overflow="hidden"><use href="#studyDuck"/></svg>
    <svg x="0" y="0" width="562" height="1080" viewBox="0 0 3 1080" preserveAspectRatio="none" overflow="hidden"><use href="#studyDuck"/></svg>
    <use x="560" href="#studyDuck"/>
   </svg></div><div class="dd-copy">
   <div class="dd-kicker">${l} &nbsp; / &nbsp; Урок ${row.i+1} из ${rows.length}</div><h1>${esc(row.name)}</h1>
   <p>${esc(title)}</p><button class="primary" id="resumeLesson">Сменить урок ${icon('arrow')}</button>
   </div></div>
   <div class="dd-row dd-heading"><h2>Сколько есть времени?</h2></div>
   <div class="dd-modes">${modes.map(([ic,min,t,s],i)=>`<button data-mode="${i}"><span>${icon(ic)}${min}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>
   <div class="dd-row dd-heading"><h2>Уроки ${l}</h2><span class="dd-muted">Пройдено ${done} из ${rows.length}</span></div>
   <div class="dd-courses">${rows.map(r=>`<button data-unit="${r.i}" class="${r.i===row.i?'selected':''}">
    <span class="dd-number ${r.done?'complete':''}">${r.done?icon('check'):String(r.i+1).padStart(2,'0')}</span>
    <span><b>${esc(r.name)}</b><small>${esc(r.u.topic===r.u.title?r.u.term:r.i===0&&l==='A2'?'Заказ и оплата':r.u.topic)}</small></span>
    <small>${r.draft?'Черновик':r.done?'Пройден':r.i===row.i?'Выбран':''}</small>${icon('arrow')}</button>`).join('')}</div>`;
  $('resumeLesson').onclick=()=>base.querySelector('.dd-courses').scrollIntoView();
  if(row.draft||row.done)base.querySelector('[data-mode="2"] b').textContent=row.draft?'Продолжить':'Повторить';
  base.querySelectorAll('[data-mode]').forEach((b,i)=>b.onclick=()=>{if(i===2)startDailyLesson();else DuckLab.quiz(i===0?5:15);window.scrollTo(0,0)});
  base.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{setB2Unit(+b.dataset.unit);showStudy();base.scrollIntoView({block:'start'})});
 }
 const close=closeModal;
 closeModal=function(){
  const open=pageContent.classList.contains('show');
  if(open&&$('miniTasks')&&!finishing)saveNote(false);
  close();
  if(open){$('modalContent').replaceChildren();levelSelect.disabled=false;if(currentPage==='study')showStudy();window.scrollTo(0,0)}
 };
 let finishing=false;
 const finish=finishDailyLesson;
 finishDailyLesson=function(){finishing=true;try{finish()}finally{finishing=false}};
 const watch=new MutationObserver(()=>{
  levelSelect.disabled=pageContent.classList.contains('show')&&((['study','alltag'].includes(currentPage)&&!$('alltagList'))||!!$('roundForm'));
 });
 watch.observe(pageContent,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});
 const oldStart=startDailyLesson;
 startDailyLesson=function(){
  oldStart();
  if($('miniTasks')){
   const header=$('modalContent').querySelector('h2+p');if(header)header.textContent='Полный урок · 20–30 минут. Нажми на немецкое слово, чтобы открыть перевод.';
   $('modalTag').textContent=currentLevel()+' · '+unitName(unitFor(currentLevel()));
  }
 };
 window.addEventListener('pagehide',()=>{if(pageContent.classList.contains('show')&&$('miniTasks'))saveNote(false)});
 const coach=document.createElement('div');coach.id='coach';pet.after(coach);
 let variant=0;
 function coachText(){
  const p=petRead(),open=getErrors().filter(e=>!e.done&&errorLevel(e)===currentLevel()),weak=skills().find(x=>x.n>=2&&x.pct<80);
  const items=[];
  if(open.length)items.push(['Нашла кое-что в журнале. Разберём вместе?', 'К ошибкам','errors']);
  if(weak)items.push(['Давай подтянем тему «'+weak.title+'»?','Потренироваться','quick']);
  if(p.until<Date.now()+20*3600000&&p.food)items.push(['Проголодалась! У тебя есть корм.','Покормить','feed']);
  if(p.points<5)items.push(['До порции корма осталось собрать '+(5-p.points)+' ★. Сыграем?', 'Блиц','quick']);
  items.push(['Wie geht’s? Давай поговорим по-немецки.', 'К диалогам','alltag'],[state.days[day()]?'Сегодня уже занимались. Отличная работа!':'Начнём с урока «'+unitName(unitFor(currentLevel()))+'»?',state.days[day()]?'Мой прогресс':'К уроку',state.days[day()]?'progress':'study']);
  const [msg,link,route]=items[variant%items.length];
  coach.innerHTML=`<button id="anotherTip" title="Другой совет" aria-label="Другой совет"><img src="duck-logo.png" alt=""></button><span>${esc(msg)}</span><button class="dd-link" id="doTip">${link} →</button>`;
  $('anotherTip').onclick=()=>{variant++;coachText()};
  $('doTip').onclick=()=>{if(route==='quick'){location.hash='study';quick=true}else if(route==='feed')$('feed').click();else location.hash=route};
 }
 let quick=false;
 for(const id of ['feed','buy'])$(id).addEventListener('click',()=>{variant=0;coachText()});
 DuckLab.refresh=id=>{
  collapse();$('openMenu').querySelector('span').textContent=pages.find(p=>p[0]===id)?.[1].split(' · ')[1]||'Главная';
  if(id==='study'){showStudy();if(quick){quick=false;DuckLab.quiz(5,[],skills()[0]?.k)}}
  if(id==='home')coachText();
 };
 DuckLab.details=details;
 DuckLab.coachText=coachText;
})();
;(()=>{
 const {$,day,read,skills,bars,counts,details,esc}=DuckLab;
 const medals=[['✦','Первый шаг',1],['♛','Три дня занятий',3],['✿','Семь дней занятий',7],['☀','Две недели занятий',14],['◆','30 дней занятий',30]];
 function decorate(){
  const choice=localStorage.getItem('ddBadge73');
  const enabled=medals.find(([m,t,n])=>choice===m&&Object.values(state.days).filter(Boolean).length>=n);
  document.getElementById('ddMedal')?.remove();
  if(enabled)document.querySelector('.brand').insertAdjacentHTML('beforeend',`<span id="ddMedal" title="${enabled[1]}">${enabled[0]}</span>`)
 }
 decorate();
 const stat=(n,label)=>`<div><b>${n}</b><small>${label}</small></div>`;
 function activityCalendar(log){
  const today=day(), earliest=day(-364);
  const latest=new Date(today+'T12:00:00');
  const start=new Date(earliest+'T12:00:00');
  const monthAt=offset=>new Date(latest.getFullYear(),latest.getMonth()-offset,1,12);
  const monthName=new Intl.DateTimeFormat('de-DE',{month:'long'});
  const dateName=new Intl.DateTimeFormat('ru-RU',{year:'numeric',month:'long',day:'numeric'});
  const monthDistance=(latest.getFullYear()-start.getFullYear())*12+latest.getMonth()-start.getMonth();
  const lastPeriod=Math.floor(monthDistance/3);
  const grid=$('heatMonths');
  const older=$('heatOlder'),newer=$('heatNewer');
  const instruction='Нажми на день';
  let period=0;

  function monthHtml(month){
   const year=month.getFullYear(), index=month.getMonth();
   const title=monthName.format(month)+' '+year;
   const firstWeekday=(month.getDay()+6)%7;
   const length=new Date(year,index+1,0,12).getDate();
   const cells=Array.from({length},(_,i)=>{
    const number=i+1;
    const date=new Date(year,index,number,12);
    const iso=[year,String(index+1).padStart(2,'0'),String(number).padStart(2,'0')].join('-');
    const position=firstWeekday+i;
    const cellStyle=`grid-area:${Math.floor(position/7)+2}/${position%7+1}`;
    if(iso<earliest||iso>today)return `<span class="heat-inactive" style="${cellStyle}" aria-hidden="true">${number}</span>`;
    const n=log[iso]?.answers||0;
    const intensity=n>=12?4:n>=6?3:n?2:state.days[iso]?1:0;
    const info=dateName.format(date)+' · '+(n?'ответов: '+n:state.days[iso]?'было занятие':'без занятий');
    return `<button type="button" class="heat h${intensity}" style="${cellStyle}" data-date="${iso}" ${iso===today?'aria-current="date"':''} title="${info}" aria-label="${info}" tabindex="-1">${number}</button>`
   }).join('');
   const weekdays=['Mo','Di','Mi','Do','Fr','Sa','So'].map(name=>`<span lang="de">${name}</span>`).join('');
   return `<section class="heat-month"><h4 lang="de">${title}</h4><div class="heat-grid" role="group" aria-label="${title}">${weekdays}${cells}</div></section>`
  }

  function draw(){
   const oldest=monthAt(period*3+2),end=monthAt(period*3);
   const label=date=>monthName.format(date)+' '+date.getFullYear();
   $('heatPeriod').textContent=label(oldest)+' – '+label(end);
   $('heatDay').textContent=instruction;
   // Keep the arrows focusable when the currently displayed period reaches an edge.
   older.setAttribute('aria-disabled',String(period===lastPeriod));
   newer.setAttribute('aria-disabled',String(period===0));
   grid.innerHTML=[oldest,monthAt(period*3+1),end].map(monthHtml).join('');
   const buttons=Array.from(grid.querySelectorAll('.heat'));
   const current=grid.querySelector('[aria-current="date"]')||buttons.at(-1);
   if(current)current.tabIndex=0;
   for(const [index,button] of buttons.entries()){
    button.onclick=button.onfocus=()=>{
     const previous=grid.querySelector('.heat[tabindex="0"]');
     if(previous)previous.tabIndex=-1;
     button.tabIndex=0;
     $('heatDay').textContent=button.title
    };
    button.onkeydown=event=>{
     const shift={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[event.key];
     if(shift){event.preventDefault();buttons[index+shift]?.focus()}
    }
   }
  }
  older.onclick=()=>{if(period<lastPeriod){period++;draw()}};
  newer.onclick=()=>{if(period>0){period--;draw()}};
  draw()
 }
 function profile(){
  const log=read().days,week=counts(7),prior=counts(7,7),level=currentLevel();
  const past=Object.keys(state.days).filter(k=>state.days[k]),days=past.length,streak=$('streakHero').textContent;
  const rows=skills(level),prev=skills(level,7,7),current=skills(level,7);
  const completed=['A2','B1','B2'].map(l=>[l,details(l)]),units=completed.flatMap(a=>a[1]);
  const activity=n=>Array.from({length:7},(_,i)=>state.days[day(-n-i)]).filter(Boolean).length;
  const delta=n=>n>0?'+'+n:String(n);
  const score=s=>s.answers?Math.round((s.correct||0)/s.answers*100)+'%':'—';
  show('ПРОФИЛЬ',`<section class="dd-profile-page">
   <div class="dd-row"><h2>Мой прогресс</h2><button class="outline" id="settingsJump">Настройки</button></div>
   <div class="dd-stats">${stat(streak,'Дней подряд')+stat(units.filter(u=>u.done).length,'Уроков пройдено')+stat(getW().filter(x=>x.box>=3).length,'Слов на 3-й ступени и выше')+stat(getErrors().filter(e=>e.done).length,'Ошибок исправлено')}</div>
   <div class="dd-panel"><div class="dd-row"><h3>Календарь занятий</h3><div class="heat-controls"><button type="button" id="heatOlder" aria-label="Предыдущие три месяца">←</button><button type="button" id="heatNewer" aria-label="Следующие три месяца">→</button></div></div>
   <p class="dd-muted" id="heatPeriod" lang="de" aria-live="polite"></p>
   <div class="heat-months" id="heatMonths"></div>
   <div class="dd-row dd-muted"><span id="heatDay" aria-live="polite">Нажми на день</span><span>Меньше <i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> Больше</span></div></div>
   <div class="dd-panel"><h3>Последние 7 дней</h3>
   <div class="dd-stats">${stat(activity(0)+'/7','Дней с практикой')+stat(Math.round((week.seconds||0)/60),'Активных минут')+stat(week.answers||0,'Проверок')+stat(score(week),'Верных ответов')}</div>
   <p class="dd-muted">Неделей раньше · дней с практикой ${activity(7)} из 7, проверок ${prior.answers||0}, точность ${score(prior)}.</p>
   <p>Диалогов завершено · ${week.chats||0} &nbsp; / &nbsp; Порций съедено · ${week.meals||0}</p>
   <p class="dd-muted">Время и проверки считаем с начала работы в этой версии. Паузы дольше 45 секунд в расчёт не входят.</p></div>
   <div class="dd-panel"><div class="dd-row"><h3>Навыки ${level}</h3><a href="#errors">К ошибкам →</a></div>
   <p class="dd-muted">Точность за 30 дней, включая повторные ответы</p>
   ${rows.length?bars(rows):'<p>Пройди блиц, чтобы увидеть результаты по темам.</p><a href="#study">Выбрать занятие →</a>'}
   ${current.map(c=>{const p=prev.find(x=>x.k===c.k);return p?`<p>${c.title} · ${delta(c.pct-p.pct)} п. п. за неделю</p>`:''}).join('')}</div>
   <div class="dd-panel"><h3>Курсы</h3>${completed.map(([l,us])=>{const n=us.filter(u=>u.done).length;return `<div class="dd-progress-row"><b>${l}</b><div class="track"><i style="width:${100*n/us.length}%"></i></div><span>${n} из ${us.length}</span></div>`}).join('')}</div>
   <div class="dd-panel"><h3>Значки уточки</h3><p class="dd-muted">Выбери украшение для логотипа. Каждый день с практикой приближает следующий значок.</p><div class="dd-badges">
   ${medals.map(([m,t,n])=>`<button data-medal="${m}" aria-pressed="${localStorage.getItem('ddBadge73')===m}" ${days<n?'disabled':''}><b>${m}</b><small>${days>=n?t:days+' / '+n+' дн.'}</small></button>`).join('')}</div></div>
   <div class="dd-panel" id="profileSettings">
   <div class="profile-settings-heading"><h3>Настройки и перенос</h3>
   <button type="button" class="profile-info" id="progressHelpButton" aria-label="Зачем сохранять копию прогресса?" aria-haspopup="dialog"><span aria-hidden="true">i</span></button></div>
   <button id="speechSettings" class="outline">Голос и скорость речи</button>
   <p>Сохрани копию, чтобы продолжить занятия в другом браузере или на другом устройстве.</p>
   <div class="dd-flex"><button class="primary" onclick="exportData()">Скачать копию</button><label class="outline">Восстановить<input type="file" accept=".json" hidden onchange="importData(this)"></label></div>
   <div id="ddSync"></div>
   <dialog id="progressHelp" aria-labelledby="progressHelpTitle">
    <h3 id="progressHelpTitle">Зачем сохранять копию?</h3>
    <p>Пройденные уроки, слова, ошибки и звёзды хранятся в браузере, где ты занимаешься. Если открыть сайт на другом устройстве или очистить данные браузера, понадобится копия, чтобы вернуть свои занятия.</p>
    <ol>
     <li>Нажми <strong>«Скачать копию»</strong>. Браузер сохранит файл. Обычно он лежит в папке «Загрузки».</li>
     <li>Когда захочешь вернуть занятия, открой этот сайт, нажми <strong>«Восстановить»</strong> и выбери сохранённый файл. Если переносишь занятия на другое устройство, сначала перенеси туда файл.</li>
    </ol>
    <p>После подтверждения на сайте будет тот прогресс, который был на момент скачивания копии.</p>
    <form method="dialog"><button class="primary" autofocus>Понятно</button></form>
   </dialog></div></section>`);
  activityCalendar(log);
  document.querySelectorAll('[data-medal]').forEach(b=>b.onclick=()=>{
   if(localStorage.getItem('ddBadge73')===b.dataset.medal)localStorage.removeItem('ddBadge73');else localStorage.setItem('ddBadge73',b.dataset.medal);
   decorate();document.querySelectorAll('[data-medal]').forEach(v=>v.setAttribute('aria-pressed',String(v.dataset.medal===localStorage.getItem('ddBadge73'))))
  });
  $('settingsJump').onclick=()=>$('profileSettings').scrollIntoView();
  $('progressHelpButton').onclick=()=>$('progressHelp').showModal();
  $('speechSettings').onclick=()=>{soundSettings();$('modalContent').insertAdjacentHTML('beforeend','<button class="outline" id="profileBack">← К профилю</button>');$('profileBack').onclick=profile;window.scrollTo(0,0)};
  DuckLab.sync?.()
 }
 DuckLab.profile=profile;
 const previous=feed;
 feed=function(){const old=petRead().food;previous();if(petRead().food<old)DuckLab.add({meals:1})};
})();
refreshPage();
;(()=>{
 const {$}=DuckLab;
 DuckLab.sync=async()=>{
  const target=$('ddSync');
  if(!target||!window.fetch||location.protocol==='file:'||document.documentElement.hasAttribute('data-static-demo'))return;
  try{const response=await fetch('/api/status',{cache:'no-store'});if(!(await response.json()).transfer||!target.isConnected)return}catch{return}
  target.innerHTML=`<h4>Другой браузер на этом компьютере</h4><p>Открой эту же страницу в другом браузере. Создай код здесь и введи его там. Копия доступна 5 минут и только один раз.</p><div class="dd-flex"><button id="sendLocal" class="outline">Создать код</button><input id="takeKey" class="input" placeholder="Код из 12 знаков" aria-label="Код переноса" maxlength="16" style="max-width:210px"><button id="takeLocal" class="outline">Получить копию</button></div><p role="status" id="localNotice"></p>`;
  const post=async(path,data)=>{
   const response=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   if(!response.ok)throw Error();return response.json()
  };
  const msg=$('localNotice');
  $('sendLocal').onclick=async()=>{try{const {code}=await post('share',{app:'deutschdailyduck',version:1,data:snapshot()});msg.textContent='Одноразовый код · '+code.match(/.{4}/g).join(' ')}catch{msg.textContent='Не удалось создать код. Можно перенести данные файлом.'}};
  $('takeLocal').onclick=async()=>{
   try{const obj=await post('receive',{code:$('takeKey').value.toUpperCase().replace(/\s/g,'')});
    if(!target.isConnected)return;
    const json=JSON.stringify(obj);msg.textContent='Код использован. При отмене создай новый.';
    await importData({files:[{text:async()=>json}]})
   }catch{msg.textContent='Код не найден или уже истёк.'}
  }
 };
 if(currentPage==='progress')DuckLab.sync()
})();
