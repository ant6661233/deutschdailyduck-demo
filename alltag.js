window.Alltag=(()=>{
 const {$,esc,day,add,read,active,attempt}=DuckLab;
 // Each turn contains a prompt, an intent hint, an example and accepted lexical cues.
 const rows=[
 ['Arzttermin','Запись к врачу','Договорись о визите, объясни причину и уточни время.','die Praxis=кабинет врача|die Beschwerden=жалобы|der Termin=запись',[
 ['Praxis Weber, guten Tag. Was kann ich für Sie tun?','Попроси записать тебя на приём.','Ich möchte einen Termin vereinbaren.','termin|sprechstunde|arzt|untersuch|vorbeikommen'],
 ['Welche Beschwerden haben Sie?','Коротко назови причину обращения.','Ich habe seit gestern Kopfschmerzen.','schmerz|erkält|hust|fieber|kontroll|krank|weh|vorsorg|schnupfen|untersuch|impf|beschwer|grippe|müde|übel'],
 ['Passt es Ihnen morgen um zehn Uhr?','Подтверди время или попроси другое.','Ja, morgen um zehn passt mir gut.','ja|nein|passt|gern|kann|morgen|uhr|später|früher|zehn|leider|ander|danke|okay']]],
 ['Wohnung','Проблема в квартире','Сообщи о поломке и согласуй время визита.','die Heizung=отопление|kaputt=сломанный|der Handwerker=мастер',[
 ['Hausverwaltung Berger, guten Tag. Worum geht es?','Скажи, что отопление не работает.','Meine Heizung funktioniert nicht.','heizung|heizkörper|kalt|wärme'],
 ['Seit wann besteht das Problem?','Уточни, когда возникла проблема.','Seit gestern Abend.','seit|gestern|heute|tag|monat|woche|stunde|morgen|abend'],
 ['Kann der Handwerker heute um 16 Uhr kommen?','Согласуй удобное время.','Ja, ich bin ab 15 Uhr zu Hause.','ja|nein|uhr|hause|kann|passt|gern|leider|heute|morgen']]],
 ['Bürgeramt','Регистрация адреса','Уточни, какие документы взять на регистрацию.','der Wohnsitz=место жительства|der Pass=паспорт|der Nachweis=подтверждение',[
 ['Guten Morgen! Was möchten Sie erledigen?','Скажи, что хочешь зарегистрировать адрес.','Ich möchte meinen Wohnsitz anmelden.','anmeld|wohn|adresse|umgez|ummeld'],
 ['Haben Sie schon einen Termin?','Сообщи, есть ли запись.','Ja, ich habe einen Termin um neun.','termin|ja|nein|noch nicht|uhr'],
 ['Was möchten Sie noch wissen?','Спроси, какие документы нужны.','Welche Unterlagen muss ich mitbringen?','unterlag|dokument|mitbringen|pass|ausweis|brauche|bescheinigung']]],
 ['Vorstellungsgespräch','Собеседование','Расскажи о себе, своём опыте и готовности выйти на работу.','die Stelle=вакансия|die Erfahrung=опыт|ab sofort=немедленно',[
 ['Erzählen Sie mir kurz etwas über sich.','Представься и назови профессию.','Ich heiße Alex und arbeite als Designer.','ich|mein name|beruf|arbeite'],
 ['Welche Erfahrung bringen Sie mit?','Расскажи об опыте.','Ich habe drei Jahre in einem Büro gearbeitet.','jahr|monat|erfahrung|arbeit|praktik|bisher|gelernt|ausbildung|projekt'],
 ['Wann könnten Sie anfangen?','Назови дату выхода.','Ich könnte ab Montag anfangen.','ab |sofort|montag|morgen|woche|monat|anfang|start|januar|märz|april|heute']]],
 ['Bahnfahrt','Опоздание поезда','Узнай, когда отправится следующий поезд и где он остановится.','der Zug=поезд|die Verspätung=опоздание|das Gleis=путь',[
 ['Willkommen im Reisezentrum! Wie kann ich helfen?','Скажи, что ты опоздал на поезд.','Ich habe meinen Anschluss verpasst.','zug|anschluss|verpasst|verspät|bahn'],
 ['Wohin möchten Sie fahren?','Назови пункт назначения.','Ich möchte nach Berlin fahren.','nach|berlin|hamburg|münchen|köln|frankfurt|fahren|richtung'],
 ['Der nächste Zug fährt um 14 Uhr. Haben Sie noch Fragen?','Уточни номер пути.','Von welchem Gleis fährt er ab?','gleis|bahnsteig|wo |wohin']]],
 ['Reklamation','Возврат покупки','Объясни причину и попроси вернуть деньги.','der Kaufbeleg=чек|der Umtausch=обмен|die Rückgabe=возврат',[
 ['Hallo! Was kann ich für Sie tun?','Объясни, что хочешь вернуть товар.','Ich möchte diese Schuhe zurückgeben.','zurück|umtausch|kaputt|reklam|passt|defekt'],
 ['Haben Sie den Kassenbon dabei?','Ответь, сохранился ли чек.','Ja, hier ist der Kassenbon.','ja|nein|bon|beleg|hier|rechnung|leider'],
 ['Möchten Sie einen Gutschein oder Ihr Geld zurück?','Выбери возврат денег или ваучер.','Ich hätte gern mein Geld zurück.','geld|gutschein|zurück|erstattung|bar']]],
 ['Jobcenter','Письмо из Jobcenter','Уточни срок и способ передачи документов.','die Frist=срок|der Brief=письмо|einreichen=подавать',[
 ['Jobcenter, guten Tag. Was ist Ihr Anliegen?','Упомяни полученное письмо.','Ich habe einen Brief von Ihnen bekommen.','brief|schreiben|post|unterlagen|bekommen|erhalten'],
 ['Sie möchten Unterlagen nachreichen?','Уточни крайний срок.','Bis wann muss ich die Unterlagen einreichen?','wann|frist|zeit|wie lange|datum'],
 ['Im Brief steht Freitag. Haben Sie noch eine Frage?','Спроси, можно ли отправить их онлайн.','Kann ich die Unterlagen online schicken?','online|mail|digital|portal|hochladen|internet']]],
 ['Bank','Блокировка карты','Объясни ситуацию и уточни, как получить замену. Используй вымышленные данные.','die Bankkarte=банковская карта|sperren=блокировать|der Ersatz=замена',[
 ['Guten Tag, wie kann ich Ihnen helfen?','Сообщи о потере карты.','Ich habe meine Bankkarte verloren.','karte|verloren|gestohlen|weg|verlust'],
 ['Soll ich die Karte sperren?','Подтверди блокировку.','Ja bitte, sperren Sie die Karte sofort.','ja|bitte|sperr|sofort|unbedingt'],
 ['Was möchten Sie noch klären?','Спроси, как получить новую карту.','Wie bekomme ich eine neue Karte?','karte|neu|ersatz|wann|bekomm']]],
 ['Vertrag','Отмена договора','Узнай срок расторжения и запроси подтверждение.','der Vertrag=договор|kündigen=расторгать|schriftlich=письменно',[
 ['Kundenservice, guten Tag. Was möchten Sie ändern?','Скажи, что хочешь расторгнуть договор.','Ich möchte meinen Internetvertrag kündigen.','kündig|beenden|vertrag|auflösen'],
 ['Welche Frage haben Sie zur Kündigung?','Уточни срок расторжения.','Wann endet mein Vertrag?','wann|termin|frist|endet|datum|wie lange'],
 ['Ich prüfe das für Sie. Benötigen Sie eine Bestätigung?','Попроси письменное подтверждение.','Ja, bitte schicken Sie mir eine Bestätigung per E-Mail.','bestätigung|schriftlich|mail|post|brief|schick']]],
 ['Reparatur','Вызов мастера','Объясни, что сломалось, и спроси о стоимости.','die Waschmaschine=стиральная машина|die Reparatur=ремонт|die Anfahrt=выезд',[
 ['Reparaturservice, guten Tag. Worum geht es?','Назови сломанную технику.','Meine Waschmaschine ist kaputt.','maschine|ofen|kühlschrank|kaputt|defekt|spüler|gerät|herd'],
 ['Was genau funktioniert nicht?','Опиши поломку.','Die Maschine startet nicht mehr.','nicht|kein|wasser|laut|fehler|start|geräusch|kaputt'],
 ['Wir können am Dienstag vorbeikommen.','Спроси о стоимости выезда.','Was kostet die Anfahrt?','kost|preis|teuer|wie viel|wieviel|euro']]]
 ];
 // Match only the specific phrases we can explain. The script checks intent separately.
 const feedback=[
  [/\b(möchte|hätte|brauche|suche|habe)\s+(gern[e]?\s+)?(ein|eine)\s+Termin\b/i,'der Termin → einen Termin. Например, „Ich möchte einen Termin vereinbaren.“'],
  [/\b(mein|meine)\s+(Anschluss|Wohnsitz|Internetvertrag)\b.*\b(verpasst|anmelden|kündigen)\b/i,'Здесь нужно мужское окончание -en в Akkusativ, например „meinen Anschluss verpasst“.'],
  [/\b(ein|eine)\s+Brief\b.*\b(bekommen|erhalten)\b/i,'der Brief → einen Brief. „Ich habe einen Brief bekommen.“'],
  [/\b(mein|ein)\s+(Bankkarte|Karte|Waschmaschine|Heizung)\b/i,'У этих слов женский род. Используй meine или eine.'],
  [/\bich\s+(möchten|möchtest)\b/i,'С ich подходит форма möchte. „Ich möchte …“'],
  [/\bich\s+(haben|hast)\b/i,'С ich подходит форма habe. „Ich habe …“'],
  [/\bich\s+(bin|war)\b.{0,30}\b(verloren|verpasst)\b/i,'У verlieren и verpassen в Perfekt нужен глагол haben. „Ich habe … verloren.“'],
  [/\b(in|am)\s+(\d{1,2}|zehn|neun)\s+Uhr\b/i,'Для точного времени используй um. „Um zehn Uhr.“'],
  [/\bich\s+(muss|kann)\s+ich\b/i,'В этом предложении достаточно одного ich. „Ich kann …“']
 ];
 let online=false,run=0;
 const completed=i=>Object.values(read().days).some(d=>d['talk.'+i]);
 function list(){
  run++;
  show('ALLTAG',`<section id="alltagList"><h2>Жизнь в Германии</h2><p>Выбери ситуацию. Сначала разберём фразы, затем поговорим по-немецки.</p>
   <div class="dd-scenes">${rows.map(([t,r,desc],i)=>`<button data-scene="${i}"><span class="dd-kicker">${String(i+1).padStart(2,'0')} / ${t}</span><b>${r}</b><small>${desc}</small><span>${completed(i)?'Пройдено ✓':'Попробовать →'}</span></button>`).join('')}</div></section>`);
  document.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>begin(+b.dataset.scene));
  window.scrollTo(0,0)
 }
function begin(i,ai=false){
  const token=++run;
  const [title,ru,goal,words,turns]=rows[i],messages=[],tips=[];
  let pos=0,miss=0,busy=false;
  const replies=[];
  show('ALLTAG · '+currentLevel(),`<section class="dd-dialog"><button class="dd-link" id="toScenes">← Все ситуации</button><h2>${ru}</h2><p>${goal}</p>
   <div class="dd-chips">${words.split('|').map(p=>{const [w,r]=p.split('=');return `<button type="button" class="outline" data-phrase="${w}">${w} · ${r}</button>`}).join('')}</div>
   <div class="dd-row dd-mode"><b>${ai?'Свободный диалог · ИИ':'Диалог по сценарию'}</b><button class="dd-link" id="swap">${ai?'По сценарию':'С ИИ'}</button></div><div id="aiNotice" hidden></div>
   <div id="turns" aria-live="polite"></div><div id="lineHint"></div>
   <form id="sayForm"><textarea id="sayText" class="input" rows="2" maxlength="500" required placeholder="Ответь по-немецки…" aria-label="Твой ответ"></textarea>
   <div class="dd-flex"><button type="submit" class="primary">Ответить →</button><button type="button" class="outline" id="talkMic">Микрофон</button><button type="button" class="dd-link" id="talkEnd">Закончить</button></div>
   <p class="dd-muted" id="voiceInfo" role="status">Для диктовки браузер может использовать онлайн-службу.</p></form><div id="talkResult"></div></section>`);
  window.scrollTo(0,0);
  const form=$('sayForm'),input=$('sayText'),lines=$('turns'),hint=$('lineHint');
  const current=()=>token===run&&form.isConnected;
  $('toScenes').onclick=()=>{micSession?.cancel();stopSpeech();list()};
  for(const b of document.querySelectorAll('[data-phrase]'))b.onclick=()=>say(b.dataset.phrase);
  $('swap').onclick=()=>{
   if(ai){begin(i);return}
   const el=$('aiNotice');el.hidden=!el.hidden;
   el.innerHTML=online?'<p>Новый разговор начнётся с первой реплики. Текст сообщений получит OpenAI. Используй вымышленные данные.</p><button class="outline" id="allowAI">Начать разговор с ИИ</button>':'<p>Для свободной беседы нужен подключённый ИИ. Сейчас доступен сценарий с подсказками и разбором.</p>';
   if($('allowAI'))$('allowAI').onclick=()=>begin(i,true)
  };
  $('talkMic').onclick=()=>dictate('sayText',$('talkMic'),t=>{if(current())$('voiceInfo').textContent=t});
  function message(who,text){
   messages.push({role:who,content:text});
   const line=document.createElement('div');line.className='dd-bubble '+who;
   line.innerHTML=who==='assistant'?`<button class="dd-link" aria-label="Послушать">▶</button><span class="dd-sentence">${esc(text)}</span>`:esc(text);
   if(who==='assistant'){
    const listen=line.firstElementChild;
    listen.onclick=()=>say(text,.88,1,listen);
   }
   lines.append(line)
  }
  function prompt(){
   const [q,h,ex]=turns[pos];message('assistant',q);
   hint.innerHTML=`<p>${pos+1} / 3 · ${h}</p><details><summary>Подсказка</summary><p class="dd-sentence">${ex}</p><button class="dd-link" id="playHint">▶ Послушать</button></details>`;
   const listen=$('playHint');
   listen.onclick=()=>say(ex,.88,1,listen);
  }
  function finish(success){
   micSession?.cancel();form.hidden=true;hint.hidden=true;
   if(success){active();add({chats:1,['talk.'+i]:1});award('alltag:'+i)}
   const number=['реплик','реплика','реплики','реплики','реплики','реплик'][pos];
   $('talkResult').innerHTML=`<div class="dd-panel"><h3>${success?'Разговор завершён':ai&&pos===5?'Попробуй ещё раз':'Пауза'} · ${pos} ${number}</h3>
   ${tips.map(t=>`<p>${esc(t)}</p>`).join('')}
   ${ai?'':'<p class="dd-muted">Сценарий проверяет ключевые слова и отдельные частые ошибки. Произношение не оценивается.</p>'+replies.map((reply,j)=>`<div class="dd-reflection"><b>${turns[j][1]}</b><p>Твой ответ · ${esc(reply.text)}</p>${reply.tip?'<p class="dd-hint">'+esc(reply.tip)+'</p>':''}<p>Пример · <span class="dd-sentence">${turns[j][2]}</span></p></div>`).join('')}
   <div class="dd-flex"><button class="primary" id="againTalk">Повторить</button><button class="outline" id="otherTalk">Другие ситуации</button></div></div>`;
   $('againTalk').onclick=()=>begin(i,ai);$('otherTalk').onclick=list;
   $('talkResult').scrollIntoView({block:'nearest'})
  }
  $('talkEnd').onclick=()=>{if(!busy)finish(false)};
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}};
  form.onsubmit=async e=>{
   e.preventDefault();const text=input.value.trim();if(!text||busy||form.hidden)return;
   micSession?.cancel();stopSpeech();
   const notice=$('voiceInfo');notice.textContent='';
   if(!ai){
    const [,h,ex,cues]=turns[pos];
    const normalize=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
    const value=normalize(text);
    const ok=value.match(/[a-z]/g)?.length>=2&&cues.split('|').some(c=>c.length>=4
      ?value.includes(normalize(c))
      :new RegExp('(^|[^a-z])'+normalize(c.trim())+'($|[^a-z])').test(value));
    if(!ok){
     miss++;notice.textContent='Не уловил ключевую мысль. '+h+' Пример: '+ex;
     if(!hint.querySelector('.trySample')){
      const b=document.createElement('button');b.type='button';b.className='dd-link trySample';b.textContent='Попробовать с образцом';b.onclick=()=>{input.value=ex;input.focus()};hint.append(b)
     }
     return
    }
    replies.push({text,tip:feedback.find(([pattern])=>pattern.test(text))?.[1]});
    message('user',text);input.value='';pos++;
    if(pos===turns.length){tips.push(miss?'Попыток с уточнением: '+miss+'. Повтори диалог без подсказок.':'Во всех трёх репликах есть ключевые слова.');finish(true)}
    else prompt()
   }else{
    busy=true;for(const b of form.elements)b.disabled=true;notice.textContent='Собеседник отвечает…';
    try{
     const res=await fetch('/api/dialog',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scenario:title,level:currentLevel(),messages:[...messages,{role:'user',content:text}]}),signal:AbortSignal.timeout(30000)});
     if(!res.ok)throw Error();
     const obj=await res.json();if(!current())return;
     message('user',text);message('assistant',obj.reply);pos++;if(obj.tip)tips.push(obj.tip);
     input.value='';notice.textContent='';if(pos>=5||obj.done)finish(!!obj.done)
    }catch{if(current())notice.textContent='Нет ответа от ИИ. Текст сохранён в поле. Попробуй снова или переключись на сценарий.'}
    finally{busy=false;for(const b of form.elements)b.disabled=false}
   }
   if(current()&&!form.hidden){input.focus({preventScroll:true});form.scrollIntoView({block:'nearest'})}
  };
  if(ai)message('assistant',turns[0][0]);else prompt()
 }
 for(const row of rows)for(const part of row[3].split('|')){
  const word=part.split('=')[0].replace(/^(der|die|das) /,'').toLowerCase();
  if(!DuckWords.map.has(word))DuckWords.add(part)
 }
 if(!document.documentElement.hasAttribute('data-static-demo')&&window.fetch&&location.protocol!=='file:')fetch('/api/status',{cache:'no-store'}).then(r=>r.json()).then(x=>{online=!!x.ai}).catch(()=>{});
 return {list,begin,rows}
})();
