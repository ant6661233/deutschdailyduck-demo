const prompts={
 A2:`Дочь заболела|Напиши классной руководительнице. Назови дочь и класс, объясни причину и срок отсутствия, попроси домашнее задание.
Опоздание на курс|Напиши преподавателю. Объясни, что случилось с автобусом, когда приедешь и что хочешь узнать о начале урока.
Поход в зоопарк|Пригласи друга. Укажи день, предложи место встречи и напомни, что взять с собой.
Приём у врача|Напиши в регистратуру. Опиши жалобу, попроси время после обеда и оставь номер телефона.
Потерянный рюкзак|Обратись в бюро находок. Укажи маршрут автобуса, опиши рюкзак и перечисли вещи внутри.
Сосед и кот|Попроси соседа присмотреть за котом. Скажи, когда уезжаешь, где корм и как передашь ключ.
Новая квартира|Расскажи подруге о переезде. Дай адрес, опиши комнату и пригласи на чай.
Нет горячей воды|Сообщи хозяину квартиры, где живёшь, с какого дня нет воды и когда можешь встретить мастера.
Бассейн для сына|Напиши в бассейн. Назови возраст сына, спроси о занятиях для новичков и цене.
День рождения|Ответь на приглашение. Поблагодари, скажи, с кем придёшь, и предложи принести десерт.
Отказ от встречи|Напиши другу. Извинись, объясни, почему занят, и предложи другое время.
Столик в кафе|Забронируй стол. Назови дату и время, количество гостей и попроси место у окна.
Посылка у соседа|Поблагодари соседа за посылку. Скажи, когда вернёшься, и спроси, можно ли зайти вечером.
Забытая куртка|Напиши в школу. Назови место, где сын оставил куртку, опиши её и спроси, когда можно забрать.
На вокзале|Напиши сестре. Укажи время прибытия поезда, попроси встретить и опиши свой чемодан.
Продам велосипед|Ответь покупателю. Опиши состояние велосипеда, назови цену и договорись об осмотре.
Пикник класса|Напиши родителям класса. Предложи парк, скажи, что принесёшь, и спроси, кто возьмёт напитки.
Возврат книги|Напиши другу. Извинись за задержку, кратко скажи, понравилась ли книга, и договорись о возврате.
Комната в отеле|Напиши в отель. Назови даты поездки, спроси цену номера и уточни, входит ли завтрак.
Первый рабочий день|Напиши руководителю. Уточни время начала смены, адрес входа и необходимую одежду.`,
 B1:`Школьная экскурсия|Дочь пропустила поездку из-за болезни. Напиши организатору, объясни обстоятельства, предложи справку и уточни условия возврата денег.
Перенос родительской встречи|Напиши учителю сына. Объясни конфликт с рабочей сменой, предложи два срока и назови тему разговора.
Место в детском саду|Напиши заведующей. Расскажи о ребёнке, обоснуй нужные часы присмотра и уточни порядок записи в очередь.
Пробная стажировка|Обратись в мастерскую. Расскажи об опыте, объясни выбор профессии и укажи доступные недели.
Повреждённая покупка|Напиши продавцу. Укажи заказ, опиши повреждение и попроси замену с бесплатной доставкой.
Шум после ремонта|Напиши соседям. Объясни, когда слышен шум, как он мешает семье, и предложи договориться о тихих часах.
Переход в вечернюю группу|Обратись в языковую школу. Объясни изменение графика, укажи текущий уровень и спроси об условиях перевода.
Пропущенный экзамен|Напиши в экзаменационный центр. Объясни причину пропуска, назови подтверждающий документ и попроси новую дату.
Помощь при переезде|Напиши друзьям. Опиши объём работы, распредели задачи и предложи способ добраться.
Счёт за интернет|Напиши провайдеру. Сравни сумму с тарифом, укажи спорную услугу и попроси исправленный счёт.
Подмена на работе|Напиши коллеге. Объясни причину просьбы, укажи нужную смену и предложи ответную помощь.
Языковой обмен|Ответь на объявление. Представься, опиши трудности с немецким и предложи формат встреч.
Задержка поезда|Напиши перевозчику. Укажи маршрут, опиши последствия опоздания и запроси информацию о компенсации.
Ремонт велосипеда|Напиши мастерской. Опиши повторную поломку, напомни о прошлом ремонте и попроси бесплатную проверку.
Летний лагерь|Обратись к организаторам. Расскажи об интересах сына, сообщи об аллергии и уточни возможность особого питания.
Субботник во дворе|Обратись к жильцам дома. Объясни цель, предложи план работ и попроси принести инструменты.
Работа из дома|Попроси руководителя о временной удалённой работе. Обоснуй срок, опиши задачи и предложи способ связи.
Потеря абонемента|Напиши в спортклуб. Объясни, где мог потерять карту, попроси блокировку и уточни стоимость новой.
Отмена бронирования|Напиши владельцу квартиры для отпуска. Объясни изменение планов, предложи новые даты и уточни судьбу аванса.
Волонтёрство|Напиши в приют для животных. Объясни мотивацию, расскажи о навыках и предложи расписание помощи.`,
 B2:`Пропуск контрольной|Напиши директору школы после болезни дочери. Обоснуй просьбу о пересдаче, предложи подтверждение и обсуди справедливые условия оценивания.
Цифровые учебники|Напиши школьному совету. Сопоставь затраты и пользу, учти семьи без техники и предложи пробный период.
Опасный переход|Обратись в муниципалитет. Опиши риск по дороге в школу, приведи наблюдение и сравни два способа решения.
Отказ в повышении|Напиши руководителю. Сопоставь результаты работы с критериями, запроси обоснование и предложи план пересмотра.
Спорная оценка проекта|Обратись к куратору. Укажи спорный критерий, подкрепи позицию примерами и попроси независимую проверку.
Сокращение часов библиотеки|Напиши городскому совету. Опиши последствия для учащихся, учти бюджет и предложи компромисс.
Задержка поставки|Напиши деловому партнёру. Объясни причины задержки, оцени влияние на сроки и предложи компенсацию.
Оплата обучения|Обратись к работодателю. Покажи пользу курса для отдела, представь расчёт расходов и предложи разделить затраты.
Доступность здания|Напиши управлению центра. Опиши препятствия для посетителей, расставь приоритеты улучшений и запроси сроки.
Перерасчёт отопления|Напиши управляющей компании. Сопоставь показания со счётом, запроси детализацию и предложи совместную проверку.
Ошибочная публикация|Напиши редактору. Укажи неточность в статье, объясни последствия для читателей и предложи формулировку исправления.
Конфликт в команде|Обратись к менеджеру. Представь позиции сторон, объясни влияние на проект и предложи порядок переговоров.
Транспортная реформа|Напиши в редакцию. Оцени новый маршрут, сопоставь интересы пассажиров и предложи критерии оценки изменений.
Условия аренды офиса|Напиши собственнику. Объясни ограничения договора для команды, предложи поправки и обозначь встречную уступку.
Экологичная упаковка|Напиши поставщику. Сравни два материала, запроси данные о стоимости и предложи тестовую партию.
Хранение данных|Обратись к администрации учебной платформы. Уточни цель сбора данных, обоснуй опасения и предложи вариант с меньшим объёмом сведений.
Практика за рубежом|Напиши комиссии. Свяжи программу с профессиональными целями, опиши вклад в принимающую организацию и план обмена опытом.
Закрытие районного клуба|Обратись к мэрии. Покажи социальную роль клуба, разбери причину закрытия и предложи альтернативное финансирование.
Гибкий график|Напиши в отдел кадров. Сопоставь потребности двух подразделений, предложи общие часы и опиши контроль результатов.
Итоги конференции|Напиши организаторам. Оцени содержательную часть, аргументируй критику формата и предложи план следующей встречи.`
};
for(const level in prompts)prompts[level]=prompts[level].split('\n');


function voiceList(){
 const rank=v=>/natural|neural|premium/i.test(v.name)?4:/katja|online/i.test(v.name)?3:/^de-DE$/i.test(v.lang)?2:1;
 return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^de[-_]|^de$/i.test(v.lang)).sort((a,b)=>rank(b)-rank(a));
}
function audioPrefs(){return JSON.parse(localStorage.getItem('ddSpeech32')||'{"name":"","rate":1}')}
let speechPlayback=null;
function setSpeechLabel(playback,label,accessibleLabel=label){
 if(!playback.button)return;
 playback.button.textContent=label;
 if(playback.labelAttr!==null)playback.button.setAttribute('aria-label',accessibleLabel);
}
function clearSpeechPlayback(){
 const playback=speechPlayback;
 speechPlayback=null;
 if(playback)setSpeechLabel(playback,playback.label,playback.labelAttr);
}
function stopSpeech(){
 clearSpeechPlayback();
 const synth=window.speechSynthesis;
 if(!synth)return;
 synth.cancel();
 if(synth.paused)synth.resume();
}
function speakFromPosition(playback){
 const synth=window.speechSynthesis,start=playback.position;
 const utterance=new SpeechSynthesisUtterance(playback.text.slice(start));
 const voices=voiceList(),pref=audioPrefs();
 const voice=voices.find(v=>v.name===pref.name)||voices[0];
 utterance.lang=voice?.lang||'de-DE';
 if(voice)utterance.voice=voice;
 utterance.rate=Math.max(.5,Math.min(1.3,playback.rate*pref.rate));
 utterance.pitch=playback.pitch;
 playback.utterance=utterance;
 const isCurrent=()=>speechPlayback===playback&&playback.utterance===utterance;
 utterance.onboundary=event=>{
  if(isCurrent()&&event.charIndex>=0&&start+event.charIndex<playback.text.length){
   playback.position=start+event.charIndex;
  }
 };
 function finish(error){
  if(!isCurrent())return;
  playback.utterance=null;
  if(playback.paused)return;
  clearSpeechPlayback();
  if(error&&!['interrupted','canceled'].includes(error))toast('Проверь немецкий голос в настройках озвучки');
 }
 utterance.onend=()=>finish();
 utterance.onerror=event=>finish(event.error);
 setSpeechLabel(playback,'⏸ Пауза','Поставить на паузу');
 synth.speak(utterance);
}
function say(text,rate=.88,pitch=1,button=null){
 const synth=window.speechSynthesis;
 if(!synth||!window.SpeechSynthesisUtterance){toast('Озвучивание недоступно в этом браузере');return}
 const current=speechPlayback;
 if(button&&current?.button===button){
  current.paused=!current.paused;
  if(current.paused){
   setSpeechLabel(current,'▶ Продолжить','Продолжить озвучивание');
   // Android can end the utterance on pause. Keep the last reported boundary for resuming.
   if(/Android/i.test(navigator.userAgent)){
    current.utterance=null;
    synth.cancel();
   }else synth.pause();
  }else if(current.utterance&&(synth.speaking||synth.pending)){
   setSpeechLabel(current,'⏸ Пауза','Поставить на паузу');
   synth.resume();
  }else{
   if(synth.paused)synth.resume();
   speakFromPosition(current);
  }
  return;
 }
 document.getElementById('myAudio')?.pause();
 micSession?.cancel();
 stopRecording();
 stopSpeech();
 speechPlayback={
  button,label:button?.textContent,labelAttr:button?.getAttribute('aria-label'),
  text,rate,pitch,position:0,paused:false,utterance:null
 };
 speakFromPosition(speechPlayback);
}
function listVoices(){
 const sel=document.getElementById('voiceSelect');if(!sel)return;
 const voices=voiceList(),pref=audioPrefs();
 sel.replaceChildren(new Option('Автовыбор · '+(voices[0]?.name||'системный голос de-DE'),''));
 voices.forEach(v=>sel.add(new Option(v.name+(v.localService?' · на устройстве':' · онлайн'),v.name)));
 if(voices.some(v=>v.name===pref.name))sel.value=pref.name;
}
window.speechSynthesis?.addEventListener?.('voiceschanged',listVoices);
function soundSettings(){
 show('ОЗВУЧКА','<h2>Немецкая речь</h2><label>Голос<select class="input" id="voiceSelect"></select></label><p>Автовыбор предпочитает Natural и Neural, если браузер их предлагает. Для онлайн-голосов текст передаётся службе браузера.</p><label>Темп <output id="tempo"></output><input id="speed" type="range" min="0.75" max="1.25" step=".05"></label><p><button class="primary" id="listenTest">▶ Послушать пример</button></p>');
 listVoices();
 const speed=document.getElementById('speed'),sel=document.getElementById('voiceSelect');
 speed.value=audioPrefs().rate;
 const save=()=>{document.getElementById('tempo').textContent=Math.round(+speed.value*100)+'%';localStorage.setItem('ddSpeech32',JSON.stringify({name:sel.value,rate:+speed.value}))};
 document.getElementById('tempo').textContent=Math.round(+speed.value*100)+'%';
 sel.onchange=speed.oninput=save;
 const sample=document.getElementById('listenTest');
 sample.onclick=()=>say('Guten Morgen! Ich möchte gern einen Kaffee und ein Stück Kuchen.',.88,1,sample);
}
let recording=null,playback='';
function stopRecording(dispose=false){
 const r=recording;recording=null;
 if(r){clearTimeout(r.timer);r.disposed=dispose;
 if(r.device?.state==='recording')r.device.stop();
 r.stream?.getTracks().forEach(t=>t.stop());r.button.textContent='Записать и послушать'}
 if(dispose&&playback){URL.revokeObjectURL(playback);playback='';document.getElementById('myAudio')?.removeAttribute('src')}
}
async function recordMe(){
 if(recording){stopRecording();return}
 micSession?.cancel();stopSpeech();
 const hint=document.getElementById('voiceHint'),player=document.getElementById('myAudio');
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){hint.textContent='Браузер не поддерживает запись здесь. Открой в Chrome или Edge, либо используй Win + H в поле ответа.';return}
 stopRecording(true);player.hidden=true;
 const r=recording={button:document.getElementById('rec')},chunks=[];
 r.button.textContent='Отменить';hint.textContent='Разреши доступ к микрофону в браузере.';
 try{
  r.stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(recording!==r||!player.isConnected){r.stream.getTracks().forEach(t=>t.stop());return}
  const device=r.device=new MediaRecorder(r.stream);
  device.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  device.onstop=()=>{
   if(r.disposed||!player.isConnected||(recording&&recording!==r))return;
   if(recording===r)stopRecording();
   if(!chunks.length){hint.textContent='Пустая запись. Проверь выбранный микрофон.';return}
   player.src=playback=URL.createObjectURL(new Blob(chunks,{type:device.mimeType}));player.hidden=false;
   hint.textContent='Запись готова. Послушай себя и сравни с примером.';
  };
  device.onerror=()=>{stopRecording(true);hint.textContent='Запись прервалась. Проверь устройство ввода.'};
  device.start();hint.textContent='Идёт запись · до 60 секунд. Нажми «Стоп», когда закончишь.';r.button.textContent='Стоп';r.timer=setTimeout(()=>stopRecording(),60000);
 }catch(e){if(recording!==r)return;stopRecording();hint.textContent=({NotAllowedError:MIC_ERRORS['not-allowed'],NotFoundError:MIC_ERRORS['audio-capture'],NotReadableError:'Микрофон занят другим приложением. Освободи его и повтори.'})[e.name]||'Запись недоступна ('+e.name+'). Можно использовать Win + H.'}
}
window.addEventListener('pagehide',()=>{micSession?.cancel();stopRecording(true)});
const HOUR=3600000;
function validPet(p){return ['points','food','until'].every(k=>Number.isSafeInteger(p[k])&&p[k]>=0)&&Array.isArray(p.won)&&p.won.every(t=>typeof t==='string')&&typeof p.day==='string'}
function petRead(){
 const p=JSON.parse(localStorage.getItem('ddPet32')||'null')||{points:0,food:0,until:Date.now()+72*HOUR,day:todayKey(),won:[]};
 if(p.day!==todayKey()){p.day=todayKey();p.won=[]}return p;
}
function petSave(p){
 try{localStorage.setItem('ddPet32',JSON.stringify(p))}catch{toast('Не удалось сохранить состояние утки');return false}
 paintPet(p);return true;
}
function award(id){
 const p=petRead(),key=/^(word|gender|review):/.test(id)?id:noteKey()+'|'+id;
 if(p.won.includes(key))return;
 p.won.push(key);p.points++;petSave(p);
}
function buyFood(){const p=petRead();if(p.points<5){animateBuyEffect();toast('Для покупки корма нужно 5 ★');return}p.points-=5;p.food++;if(petSave(p))animateBuyEffect()}
function feed(){const p=petRead(),now=Date.now();if(!p.food||p.until-now>=71*HOUR){animateFeedEffect();toast(!p.food?'Сначала купи корм за 5 ★':'Уточка уже сыта');return}
 p.food--;p.until=Math.min(now+72*HOUR,Math.max(now,p.until)+24*HOUR);if(!petSave(p))return;animateFeedEffect();toast('Уточка поела!')}
function paintPet(p=petRead()){
 const q=id=>document.getElementById(id);
 if(!q('satiety'))return;
 const hours=Math.min(72,Math.max(0,(p.until-Date.now())/HOUR)),f=hours/72;
 const percent=Math.ceil(f*100);
 const state=percent>=50?'full':percent>=20?'middle':'hungry';
 const states={
  full:{src:'duck-state-full-v2.png',color:'#8571c8',label:'Сыта',alt:'Сытая уточка'},
  middle:{src:'duck-state-middle-v2.png',color:'#839066',label:'Проголодалась',alt:'Проголодавшаяся уточка'},
  hungry:{src:'duck-state-hungry-v2.png',color:'#c6b868',label:'Очень голодна',alt:'Голодная уточка'}
 };
 const pet=q('pet'),art=pet.querySelector('.demo-art'),choice=states[state];
 if(q('duckScenes')){
   pet.classList.toggle('smooth-full',state==='full');
   pet.classList.toggle('smooth-hungry',state==='hungry');
 }
 if(art){art.src=choice.src;art.alt=choice.alt;art.classList.toggle('hungry-art',state==='hungry')}
 pet.style.backgroundImage='linear-gradient(to right,'+choice.color+' 0%, '+choice.color+' 15%, #21100e 65%)';
 q('satiety').value=f;q('petCaption').textContent=choice.label+' · '+percent+'%';
 q('points').textContent=p.points;q('portions').textContent=p.food;
 q('feed').setAttribute('data-unavailable',String(!p.food||hours>=71));q('buy').setAttribute('data-unavailable',String(p.points<5));
 const stops=[[0,0,0],[103,10,39],[223,33,58],[242,164,204]],x=3*f,i=Math.min(2,Math.floor(x));
 const color=stops[i].map((c,k)=>(c+(stops[i+1][k]-c)*(x-i))/[242,164,204][k]);
 q('tint').setAttribute('values',color[0]+' 0 0 0 0 0 '+color[1]+' 0 0 0 0 0 '+color[2]+' 0 0 0 0 0 1 0');
 const counter=q('lessonPoints');if(counter)counter.textContent='★ '+p.points;
}

