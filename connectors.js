(() => {
  const data=window.DD_CONNECTORS;
  const esc=s=>safeText(s);
  const parse=entry=>entry.split('|').map(part=>{
    const [id,a,b]=part.trim().split('~');
    return {id,examples:[a,b]};
  });
  const lesson=(level,index)=>data.lessons[level]?.[index] ? parse(data.lessons[level][index]) : null;
  function rulesHtml(items){
    return '<div class="dd-connector-rules"><h3>Коннекторы · перевод и правила</h3>'+
      items.map(item=>{
        const [name,ru,rule]=data.rules[item.id];
        return '<div class="dd-connector-rule"><h4>'+esc(name)+' · '+esc(ru)+'</h4><p>'+esc(rule)+'</p>'+
          item.examples.map(ex=>'<p class="de">'+esc(ex)+'</p>').join('')+'</div>';
      }).join('')+'</div>';
  }
  function gapParts(item,example){
    const [,,,target,wrong]=data.rules[item.id];
    const rx=new RegExp('\\b'+target+'\\b','i'),match=rx.exec(example);
    if(!match)throw Error('Нет коннектора '+item.id+' в примере');
    return {before:example.slice(0,match.index),after:example.slice(match.index+match[0].length),
      answer:match[0],choices:[match[0],...wrong.split(',')]};
  }
  function report(out,ok,task,wrong,right){
    window.DuckLab?.attempt('connector',ok);
    verdict(out,ok,ok?'':right);
    out.className='exercise-feedback '+(ok?'right':'retry');
    if(ok)award('connector:'+task);if(!ok)logError({type:'Коннекторы',task,wrong,right});
  }
  function addTask(host,item,type,exampleIndex,label){
    const ex=item.examples[exampleIndex], rule=data.rules[item.id];
    const box=document.createElement('div');box.className='exercise dd-connector-task';
    const title=document.createElement('p');title.innerHTML='<b>'+esc(label)+'</b>';box.append(title);
    const out=document.createElement('div');out.className='exercise-feedback';out.setAttribute('aria-live','polite');
    if(type==='gap'){
      const gap=gapParts(item,ex),prompt=gap.before+'___'+gap.after;
      const p=document.createElement('p');p.className='de';p.textContent=prompt;box.append(p);
      const hint=document.createElement('p');hint.textContent='Смысл коннектора · '+rule[1];box.append(hint);
      const choices=document.createElement('div');choices.className='exercise-options';
      for(const [text] of shuffled(gap.choices)){
        const b=document.createElement('button');b.type='button';b.className='secondary exercise-option';b.textContent=text;
        b.onclick=()=>report(out,normDe(text)===normDe(gap.answer),'Коннектор: '+prompt,text,gap.answer);
        choices.append(b);
      }
      box.append(choices,out);
    }else if(type==='order'){
      const words=ex.replace(/[.!?]$/,'').split(/\s+/);
      const prompt=document.createElement('p');prompt.textContent='Собери предложение из слов.';box.append(prompt);
      const answer=document.createElement('p');answer.className='de dd-connector-answer';answer.textContent='…';
      const choices=document.createElement('div');choices.className='exercise-options';
      let chosen=[];
      const draw=()=>{
        answer.textContent=chosen.length?chosen.map(i=>words[i]).join(' '):'…';
        choices.querySelectorAll('button').forEach(b=>b.disabled=chosen.includes(Number(b.dataset.word)));
      };
      for(const [word,i] of shuffled(words)){
        const b=document.createElement('button');b.type='button';b.className='secondary exercise-option';b.textContent=word;b.dataset.word=i;
        b.onclick=()=>{chosen.push(i);draw();};choices.append(b);
      }
      const reset=document.createElement('button');reset.type='button';reset.className='outline';reset.textContent='Сбросить';
      reset.onclick=()=>{chosen=[];out.textContent='';draw();};
      const check=document.createElement('button');check.type='button';check.className='primary';check.textContent='Проверить';
      check.onclick=()=>{
        if(chosen.length!==words.length){out.textContent='Сначала выбери все слова.';return;}
        const value=chosen.map(i=>words[i]).join(' ');
        report(out,value===words.join(' '),'Порядок слов: '+rule[0]+' · '+ex,value,ex);
      };
      box.append(answer,choices,reset,check,out);
    }else{
      const p=document.createElement('p');p.className='de';p.textContent=rule[0];box.append(p);
      const choices=document.createElement('div');choices.className='exercise-options';
      const others=Object.values(data.rules).filter(r=>r[1]!==rule[1]&&r[0]!==rule[0]);
      const opts=[rule[1],...others.filter(r=>r[0].includes('…')===rule[0].includes('…')).slice(0,2).map(r=>r[1])];
      for(const [text] of shuffled(opts)){
        const b=document.createElement('button');b.type='button';b.className='secondary exercise-option';b.textContent=text;
        b.onclick=()=>report(out,text===rule[1],'Перевод коннектора: '+rule[0],text,rule[1]);choices.append(b);
      }
      box.append(choices,out);
    }
    host.append(box);
  }
  function practice(items,host,microSlot=null){
    const block=document.createElement('section');block.className='lesson-block dd-connector-practice';
    block.innerHTML='<h3>Практика коннекторов</h3>';host.append(block);
    if(microSlot!==null){
      const item=items[microSlot%2],type=microSlot<2?'gap':microSlot<4?'order':'meaning';
      addTask(block,item,type,type==='order'?1:0,'Коннектор · '+data.rules[item.id][0]);
    }else{
      items.forEach(item=>{
        addTask(block,item,'gap',0,'Вставь коннектор · '+data.rules[item.id][1]);
        addTask(block,item,'order',1,'Порядок слов · '+data.rules[item.id][1]);
      });
    }
  }
  const rulesBase=renderLessonRules;
  renderLessonRules=function(){
    rulesBase();
    const host=document.getElementById('lessonRules'),items=lesson(currentLevel(),Number(localStorage.getItem('ddunit_'+currentLevel())||0));
    if(host&&items&&!host.querySelector('.dd-connector-rules'))host.insertAdjacentHTML('beforeend',rulesHtml(items));
  };
  const tasksBase=renderMiniTasks;
  renderMiniTasks=function(){
    tasksBase();
    const host=document.getElementById('miniTasks'),items=lesson(currentLevel(),Number(localStorage.getItem('ddunit_'+currentLevel())||0));
    if(host&&items){const box=document.createElement('details');box.className='lesson-block';box.innerHTML='<summary>Дополнительно · союзы и связки</summary>';host.closest('.lesson-block').after(box);practice(items,box);}
  };
  // The six short B1 lessons in each module also contain rules and practice.
  const showBase=show;
  show=function(tag,html){
    showBase(tag,html);
    const m=/^B1 · Модуль (\d+) · (\d+)\/6/.exec(tag);
    if(!m)return;
    const slot=Number(m[2])-1,items=lesson('B1',Number(m[1])-1);
    if(!items||slot<0||slot>5)return;
    const host=document.getElementById('modalContent'),details=document.createElement('details');
    details.className='lesson-block dd-connector-micro';
    details.innerHTML='<summary>Коннекторы · правила и примеры</summary>'+rulesHtml(items);
    host.append(details);practice(items,host,slot);
  };
})();
