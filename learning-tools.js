(() => {
  const STORE='ddLearningReviewV1', intervals=[1,3,7,14], nouns=window.DD_NOUNS;
  const localDay=(offset=0)=>{
    const d=new Date();d.setDate(d.getDate()+offset);
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  };
  const plus=(date,n)=>{
    const d=new Date(date+'T12:00:00');if(Number.isNaN(d.getTime()))return localDay(n);
    d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  };
  const wordId=w=>encodeURIComponent(w.trim().toLocaleLowerCase('de'));
  const esc=s=>safeText(s);
  const read=()=>{try{const p=JSON.parse(localStorage.getItem(STORE)||'{}');return {cards:p.cards||{}};}catch{return {cards:{}};}};
  const save=p=>{try{localStorage.setItem(STORE,JSON.stringify(p));}catch{toast('Не удалось сохранить повторение');}};
  const nounMap=new Map(nouns.map(n=>[n.word.toLocaleLowerCase('de'),n]));
  const seed=(p,id,meta)=>{
    if(!p.cards[id])p.cards[id]={...meta,step:0,due:null};
  };
  function advance(c,ok) {
    if(!ok){c.step=0;c.due=localDay(1);return;}
    if(c.step>=intervals.length){c.step=intervals.length+1;c.due=null;return;}
    c.due=localDay(intervals[c.step]);c.step++;
  }
  function sync(){
    const p=read();
    for(const n of nouns){
      seed(p,'w:'+wordId(n.word),{kind:'word',level:n.level,front:n.ru,back:n.word,example:n.plural});
      seed(p,'g:'+wordId(n.word),{kind:'gender',level:n.level,front:n.word.split(' ').slice(1).join(' '),back:n.word,plural:n.plural});
    }
    for(const group of window.DD_GOETHE.groups)for(const w of group){
      seed(p,'w:'+wordId(w.word),{kind:'word',level:'B1',front:w.ru,back:w.word,example:w.example});
    }
    for(const level of ['A2','B1','B2'])for(const u of unitsFor(level)){
      if(u.term && u.meaning)seed(p,'w:'+wordId(u.term),{kind:'word',level,front:u.meaning,back:u.term,example:''});
    }
    for(const e of getErrors()){
      if(e.srsKey && p.cards[e.srsKey]){
        const linked=p.cards[e.srsKey];
        if(e.done && !linked.resolved?.[String(e.id)]){
          if(linked.due && linked.due<=localDay())advance(linked,true);
          (linked.resolved||={})[String(e.id)]=true;
        }
        continue;
      }
      const id='e:'+String(e.id);
      if(!p.cards[id]){
        const level=e.level || (String(e.topic||'').match(/\b(A2|B1|B2)\b/)||[])[1] || currentLevel();
        const date=/^\d{4}-\d{2}-\d{2}$/.test(e.date||'')?e.date:localDay();
        p.cards[id]={kind:'error',level,front:e.task||('Исправь: '+e.wrong),back:String(e.right||''),example:e.wrong||'',step:e.done?1:0,due:plus(date,1),lastDone:!!e.done,errorId:String(e.id)};
      }
      const c=p.cards[id];
      if(e.done && !c.lastDone){advance(c,true);c.lastDone=true;}
    }
    save(p);return p;
  }
  const dueCards=p=>Object.entries(p.cards).filter(([,c])=>c.due && c.due<=localDay() && c.level===currentLevel())
    .sort((a,b)=>a[1].due.localeCompare(b[1].due));
  function grade(id,ok){
    const p=sync(),c=p.cards[id];if(!c)return;
    if(!ok||!c.due||c.due<=localDay())advance(c,ok);
    if(ok){
      const errors=getErrors();let changed=false;
      for(const e of errors)if((c.errorId===String(e.id)||e.srsKey===id)&&!e.done){e.done=true;(c.resolved||={})[String(e.id)]=true;changed=true;}
      if(c.kind==='error')c.lastDone=true;
      if(changed){saveErrors(errors);renderErrorSummary();}
    }
    save(p);refreshHome();
  }
  const logBase=logError;
  logError=function(o){logBase({...o,level:o.level||currentLevel()});sync();refreshHome();};
  let session=null;
  function pickNew(p,exclude){
    return Object.entries(p.cards).find(([id,c])=>c.kind==='word'&&c.level===currentLevel()&&c.step===0&&!c.due&&!exclude.has(id))?.[0];
  }
  function launchReview(five){
    const p=sync(),due=dueCards(p).map(([id])=>id);
    if(five){
      const id=due[0]||pickNew(p,new Set());
      session={ids:id?[id]:[],pos:0,five:true};
    }else{
      const ids=due.slice(0,10), seen=new Set(ids);
      while(ids.length<5){const id=pickNew(p,seen);if(!id)break;ids.push(id);seen.add(id);}
      session={ids,pos:0,five:false};
    }
    showCard();
  }
  function showCard(){
    if(!session)return;
    const id=session.ids[session.pos],p=sync(),c=p.cards[id];
    if(!c){show('ПОВТОРЕНИЕ','<h2>Готово ✓</h2><p>На сегодня всё.</p><button class="outline" id="ddFinish">Закрыть</button>');
      document.getElementById('ddFinish').onclick=()=>{session=null;closeModal();};return;}
    show(session.five?'5 МИНУТ':'ИНТЕРВАЛЬНОЕ ПОВТОРЕНИЕ',
      '<h2>'+(c.kind==='error'?'Исправь ошибку':'Вспомни по-немецки')+'</h2><p>'+esc(c.front)+'</p>'+
      '<textarea class="input" id="ddRecall" placeholder="Напиши или скажи ответ"></textarea>'+
      '<button class="outline" id="ddReveal">Показать ответ</button><div id="ddRating" hidden></div>');
    document.getElementById('ddReveal').onclick=()=>{
      const box=document.getElementById('ddRating');box.hidden=false;
      box.innerHTML='<p class="de"><b>'+esc(c.back)+'</b></p>'+(c.example?'<p>'+esc(c.example)+'</p>':'')+
        '<p>Сравни со своим ответом.</p><button class="secondary" id="ddAgain">Повторить</button> <button class="primary" id="ddKnow">Вспомнил(а)</button>';
      document.getElementById('ddAgain').onclick=()=>finishCard(id,false);
      document.getElementById('ddKnow').onclick=()=>finishCard(id,true);
    };
  }
  function finishCard(id,ok){
    if(!ok)logError({type:'Повторение',task:'Вспомни: '+read().cards[id].front,wrong:'Не вспомнил(а)',right:read().cards[id].back,srsKey:id});
    grade(id,ok);window.DuckLab?.practiceCard(id,ok);
    if(session.five){
      show('5 МИНУТ','<h2>Одно действие выполнено ✓</h2><p>Можно закончить здесь.</p><button class="primary" id="ddFinish">Закончить</button> <button class="outline" id="ddMore">Ещё одно</button>');
      document.getElementById('ddFinish').onclick=()=>{session=null;closeModal();};
      document.getElementById('ddMore').onclick=()=>{const p=sync(),ids=dueCards(p).map(([x])=>x).filter(x=>x!==id);
        const next=ids[0]||pickNew(p,new Set([id]));session={ids:next?[next]:[],pos:0,five:true};showCard();};
    }else{
      session.pos++;showCard();
    }
  }
  let lastNoun='';
  function trainer(){
    const available=nouns.filter(n=>n.level===currentLevel());
    const p=sync(), ranked=available.map(n=>({n,id:'g:'+wordId(n.word)}))
      .sort((a,b)=>(p.cards[a.id].due&&p.cards[a.id].due<=localDay()?-1:0)-(p.cards[b.id].due&&p.cards[b.id].due<=localDay()?-1:0));
    // Choose a due card first, otherwise vary the word.
    const due=ranked.filter(x=>p.cards[x.id].due&&p.cards[x.id].due<=localDay());
    const fresh=ranked.filter(x=>!p.cards[x.id].step&&!p.cards[x.id].due);
    const preferred=due.length?due:fresh.length?fresh:ranked;
    const candidates=preferred.filter(x=>x.n.word!==lastNoun);
    const pool=candidates.length?candidates:preferred;
    const word=pool[Math.floor(Math.random()*pool.length)]?.n;
    if(!word){toast('Нет слов для уровня');return;}
    lastNoun=word.word;
    const id='g:'+wordId(word.word), bare=word.word.split(' ').slice(1).join(' ');
    show('ARTIKEL · '+currentLevel(),'<h2>Род и множественное число</h2><p class="de">'+esc(bare)+'</p><p>'+esc(word.ru)+'</p>'+
      '<p>Выбери артикль.</p><div id="ddArticles" class="exercise-options"></div>'+
      '<label>Множественное число с артиклем<input class="input" id="ddPlural" placeholder="die …"></label>'+
      '<button class="primary" id="ddGenderCheck">Проверить</button><p id="ddGenderFeedback"></p>');
    let article='';
    for(const a of ['der','die','das']){
      const b=document.createElement('button');b.className='dd-gender dd-'+a;b.textContent=a;
      b.onclick=()=>{article=a;document.querySelectorAll('#ddArticles button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));};
      document.getElementById('ddArticles').append(b);
    }
    document.getElementById('ddGenderCheck').onclick=()=>{
      const plural=document.getElementById('ddPlural').value.trim(),out=document.getElementById('ddGenderFeedback');
      if(!article||!plural){out.textContent='Выбери артикль и введи множественное число.';return;}
      const ok=article===word.word.split(' ')[0]&&normDe(plural)===normDe(word.plural);
      verdict(out,ok,ok?'':word.word+' · '+word.plural);
      window.DuckLab?.attempt('article',ok);if(ok)award('gender:'+id);if(!ok)logError({type:'Род и число',task:'Артикль и множественное число: '+bare,wrong:article+' '+bare+' / '+plural,right:word.word+' / '+word.plural,srsKey:id});
      grade(id,ok);
      document.getElementById('ddGenderCheck').disabled=true;
      const next=document.createElement('button');next.className='outline';next.textContent='Следующее слово';next.onclick=trainer;out.after(next);
    };
  }
  function refreshHome(){
    const label=document.getElementById('ddDueCount');
    if(label)label.textContent=String(dueCards(read()).length);
  }
  const courseBase=renderB2Course;
  renderB2Course=function(){courseBase();refreshHome();};
  const home=document.createElement('section');home.className='sidecard dd-learning-home';
  home.innerHTML='<div class="sidehead"><h3>Закрепление</h3><span><b id="ddDueCount">0</b> к повторению</span></div>'+
    '<div class="dd-learning-actions"><button class="primary" id="ddFive">У меня 5 минут</button>'+
    '<button class="outline" id="ddReview">Интервальное повторение</button>'+
    '<button class="outline" id="ddGender">Род и множественное число</button></div>';
  document.querySelector('.hero').after(home);
  document.getElementById('ddFive').onclick=()=>launchReview(true);
  document.getElementById('ddReview').onclick=()=>launchReview(false);
  document.getElementById('ddGender').onclick=trainer;
  sync();refreshHome();
  // Color only known noun phrases in lesson text. Preserve the underlying text.
  const labels=new Map();
  for(const n of nouns){labels.set(n.word,n.word.split(' ')[0]);if(!labels.has(n.plural))labels.set(n.plural,'plural');}
  const knownPlurals=new Set(['die Medien','die Unterlagen']);
  for(const group of window.DD_GOETHE.groups)for(const w of group){
    if(/^(der|die|das) [A-ZÄÖÜ][a-zA-ZÄÖÜäöüß]+$/.test(w.word)&&!labels.has(w.word))
      labels.set(w.word,knownPlurals.has(w.word)?'plural':w.word.split(' ')[0]);
  }
  const pattern=new RegExp('(^|[^\\p{L}])('+[...labels.keys()].sort((a,b)=>b.length-a.length)
    .map(x=>x.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}])','gu');
  function colorize(){
    document.querySelectorAll('#modalContent .de, #modalContent .dd-words p b, #modalContent .flashword').forEach(el=>{
      if(el.closest('.dd-gender'))return;
      for(const node of [...el.childNodes]){
        if(node.nodeType!==3)continue;
        const str=node.textContent;pattern.lastIndex=0;
        let match,last=0,changed=false;const frag=document.createDocumentFragment();
        while((match=pattern.exec(str))){
          changed=true;frag.append(str.slice(last,match.index)+match[1]);
          const span=document.createElement('span'),label=labels.get(match[2]);
          span.className='dd-gender dd-'+label;span.textContent=match[2];
          span.title=label==='plural'?'Множественное число':'Артикль '+label;frag.append(span);last=pattern.lastIndex;
        }
        if(changed){frag.append(str.slice(last));node.replaceWith(frag);}
      }
    });
  }
  let scheduled=false;
  new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;colorize();});}})
    .observe(document.getElementById('modalContent'),{childList:true,subtree:true});
})();
