const pages = [
 ['study','Lernen · Учёба','Уроки и короткая практика'],
 ['alltag','Alltag · Жизнь в Германии','Разговоры и ситуации на каждый день'],
 ['errors','Fehler · Ошибки','Разбор и повторная проверка'],
 ['rules','Regeln · Правила','Грамматика A2–B2 с примерами'],
 ['words','Wörter · Слова','Личный словарь и карточки'],
 ['letters','Briefe · Письма','20 ситуаций на каждый уровень'],
 ['progress','Fortschritt · Прогресс','Успехи и история занятий'],
 ['sources','Quellen · Источники','Книги, словари и материалы курса']
];
const shell=document.querySelector('.shell');
const layout=document.querySelector('.layout');
const oldMain=layout.querySelector('main');
const workspace=document.createElement('main');
workspace.id='sectionPage';
const pageContent=document.getElementById('modalbg');
const studyPanel=document.createElement('section');
studyPanel.id='studyPanel';
const levelSelect=document.getElementById('levelSelect');
const homePanel=document.createElement('main');
homePanel.id='homePanel';
homePanel.innerHTML='<div class="page-intro"><h1>Твой немецкий</h1></div><div class="home-columns"><nav class="home-menu" aria-label="Разделы"></nav></div>';
const homeNav=homePanel.querySelector('.home-menu');
for(const [id,title,description] of pages){
 const link=document.createElement('a');link.href='#'+id;
 link.innerHTML='<div><strong>'+title+'</strong><small>'+description+'</small></div><span aria-hidden="true">→</span>';homeNav.append(link);
}
const pet=document.getElementById('pet');
homeNav.before(pet);
pet.querySelector('h3').textContent='Das Leben der Ente · Жизнь уточки';
menu.replaceChildren();
const secondaryNav=menu;
secondaryNav.className='page-nav';
secondaryNav.innerHTML='<a href="#home">Главная</a>'+pages.map(([id,title])=>'<a href="#'+id+'">'+title+'</a>').join('');
const bar=document.createElement('div');bar.className='section-bar';
bar.append(secondaryNav,levelSelect);levelSelect.setAttribute('aria-label','Уровень курса');
const week=document.getElementById('week');
const backup=oldMain.querySelector('[onclick="exportData()"]').closest('.lesson-block');
const settings=sidebar.querySelector('[onclick="soundSettings()"]');
const weekPanel=document.createElement('div');weekPanel.className='lesson-block study-week';
weekPanel.innerHTML='<h3>Ритм недели</h3>';
weekPanel.append(week);
const settingsPanel=document.createElement('details');settingsPanel.className='lesson-block study-settings';
settingsPanel.innerHTML='<summary>Настройки и резервная копия</summary>';
settingsPanel.append(settings,backup);
studyPanel.append(hero,course);
const shortPath=document.getElementById('b1PathPanel');
if(shortPath)course.after(shortPath);
studyPanel.append(document.querySelector('.dd-learning-home'),weekPanel,settingsPanel);
layout.hidden=true;
shell.append(homePanel,workspace);
workspace.append(bar,studyPanel,pageContent);
pageContent.removeAttribute('onclick');
pageContent.classList.add('page-surface');
const backButton=pageContent.querySelector('.close');backButton.textContent='← К разделу';
backButton.setAttribute('aria-label','Вернуться к разделу');
const outcome=(ok)=>'<img class="answer-duck" src="duck-gallery/duck-'+(ok?3:4)+'.svg" alt="">';
verdict=function(el,ok,sample){
 el.innerHTML='<span class="answer-verdict '+(ok?'answer-ok':'answer-no')+'">'+outcome(ok)+'<strong>'+(ok?'Верно':'Попробуй ещё раз')+'</strong></span>'+
  (sample?'<div class="de answer-sample">'+safeText(sample)+'</div>':'');
};
review=(list,gate)=>showErrorPage({gate,list});
openErrorReview=()=>{if(location.hash==='#errors')showErrorPage();else location.hash='errors'};
let currentPage='';
function refreshPage(){
 const route=location.hash.slice(1);
 const id=route==='errors-demo'?'errors':pages.some(row=>row[0]===route)?route:'home';
 document.querySelector('#ddWord[open]')?.close();
 closeModal();
 currentPage=id;
 homePanel.hidden=id!=='home';
 workspace.hidden=id==='home';
 studyPanel.hidden=id!=='study';
 document.body.classList.toggle('studying',id==='study');
 workspace.dataset.page=id;
 for(const link of secondaryNav.querySelectorAll('a')){
  if(link.hash==='#'+id)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 switch(id){
  case 'alltag':window.Alltag?.list();break;
  case 'progress':window.DuckLab?.profile();break;
  case 'errors':showErrorPage({demo:route==='errors-demo'});break;
  case 'rules':openRules();break;
  case 'words':wordSection();break;
  case 'letters':openLetterStudio();break;
  case 'sources':sources();break;
 }
 document.title=id==='home'?'DeutschDailyDuck':pages.find(r=>r[0]===id)[1]+' · DeutschDailyDuck';
 window.DuckLab?.refresh(id);window.scrollTo(0,0);
}
levelSelect.addEventListener('change',()=>{
 if(['letters','words','alltag','errors','progress'].includes(currentPage))refreshPage();else window.DuckLab?.refresh(currentPage);
});
window.addEventListener('hashchange',refreshPage);


const germanTaskLabels=['Wortschatz · Словарь','Lückentext · Заполни пропуск','Wortstellung · Порядок слов','Fehlerkorrektur · Исправь ошибку','Leseverstehen · Понимание текста','Hörverstehen · Аудирование','Grammatik · Грамматика','Dialog · Диалог','Schreiben · Письмо'];
function labelExercises(){
 for(const exercise of document.querySelectorAll('#modalContent .exercise')){
  if(exercise.querySelector(':scope > .exercise-german'))continue;
  const heading=exercise.querySelector('p b');
  const match=heading?.textContent.match(/^\s*(\d+)\s*·/);
  const number=Number(match?.[1]);
  let label=germanTaskLabels[number-1];
  if(!label){
   const text=heading?.textContent||'';
   label=/übersetz|перевед|перевод|слово|значени/i.test(text)?'Wortschatz · Словарь':
    /порядок/i.test(text)?'Wortstellung · Порядок слов':
    /диалог|ответ/i.test(text)?'Dialog · Диалог':
    /слуш|аудио/i.test(text)?'Hörverstehen · Аудирование':'Übung · Упражнение';
  }
  const title=document.createElement('span');
  title.className='exercise-german';title.textContent=label;
  exercise.prepend(title);
 }
}
new MutationObserver(labelExercises).observe(document.getElementById('modalContent'),{childList:true,subtree:true});
labelExercises();
