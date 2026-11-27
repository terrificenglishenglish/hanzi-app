/* ---------- GRAMMAR ---------- */
const GRAMMAR_AUDIO=["莫斯科比北京冷。","北京比莫斯科暖和。","这个杯子比那个杯子大。","电子书比纸质书便宜。","椅子下面有一只小狗。","学校里有一个商店。","桌子上有电脑。","这儿没有人。","你看起来有点儿累。","他看起来有点儿不舒服。","今天有点儿冷。","这个果汁有点儿甜。"];
const GRAMMAR_TOPICS=[
  {
    id:'bi',zh:'比',title:'Сравнение: кто больше, теплее или дешевле',
    formula:'A + 比 + B + прилагательное',
    note:'Сначала называем A, затем после 比 — с чем сравниваем, а в конце ставим признак. 很 здесь не нужен.',
    examples:[
      ['莫斯科比北京冷。','Mòsīkē bǐ Běijīng lěng.','В Москве холоднее, чем в Пекине.'],
      ['北京比莫斯科暖和。','Běijīng bǐ Mòsīkē nuǎnhuo.','В Пекине теплее, чем в Москве.'],
      ['这个杯子比那个杯子大。','Zhège bēizi bǐ nàge bēizi dà.','Эта чашка больше той.'],
      ['电子书比纸质书便宜。','Diànzǐshū bǐ zhǐzhìshū piányi.','Электронная книга дешевле бумажной.'],
    ],
    questions:[
      ['Как сказать «В Москве холоднее, чем в Пекине»?',['莫斯科比北京冷。','北京比莫斯科冷。','莫斯科很比北京冷。'],0,'После 比 стоит то, с чем сравниваем.'],
      ['Выбери правильный порядок.',['这个杯子比那个杯子大。','这个比杯子那个大杯子。','这个杯子很比那个杯子大。'],0,'A + 比 + B + прилагательное.'],
      ['Что означает 北京比莫斯科暖和？',['В Пекине теплее, чем в Москве.','В Москве теплее, чем в Пекине.','В Пекине и Москве одинаково тепло.'],0,'Перед 比 стоит место, которое теплее.'],
      ['Какая книга дешевле? 电子书比纸质书便宜。',['Электронная','Бумажная','Они стоят одинаково'],0,'便宜 — дешёвый.'],
      ['Вставь пропуск: 小猫 ___ 小狗小。',['比','有','在'],0,'比 вводит второй предмет сравнения.'],
    ],
  },
  {
    id:'you',zh:'有',title:'Где что находится: 有 и 没有',
    formula:'место + 有 / 没有 + человек или предмет',
    note:'Эта конструкция сообщает, что в каком-то месте что-то есть или отсутствует. Место ставим в начало.',
    examples:[
      ['椅子下面有一只小狗。','Yǐzi xiàmiàn yǒu yì zhī xiǎogǒu.','Под стулом есть маленькая собака.'],
      ['学校里有一个商店。','Xuéxiào lǐ yǒu yí ge shāngdiàn.','В школе есть магазин.'],
      ['桌子上有电脑。','Zhuōzi shàng yǒu diànnǎo.','На столе есть компьютер.'],
      ['这儿没有人。','Zhèr méiyǒu rén.','Здесь никого нет.'],
    ],
    questions:[
      ['Как сказать «На столе есть компьютер»?',['桌子上有电脑。','电脑有桌子上。','桌子上在电脑。'],0,'Сначала место, затем 有 и предмет.'],
      ['Что находится под стулом? 椅子下面有一只小狗。',['Маленькая собака','Компьютер','Книга'],0,'一只小狗 — одна маленькая собака.'],
      ['Вставь пропуск: 学校里 ___ 一个商店。',['有','比','坐'],0,'有 показывает наличие.'],
      ['Как сказать «Здесь никого нет»?',['这儿没有人。','这儿有人。','人没有这儿。'],0,'没有 — нет, отсутствует.'],
      ['Какое предложение построено правильно?',['椅子下面有小猫。','有椅子下面小猫。','小猫有下面椅子。'],0,'Место ставится перед 有.'],
    ],
  },
  {
    id:'seem',zh:'看起来',title:'Как кто-то выглядит: 看起来 и 有点儿',
    formula:'кто + 看起来 + 有点儿 + прилагательное',
    note:'看起来 значит «выглядеть, казаться». 有点儿 перед прилагательным смягчает фразу: «немного, слегка».',
    examples:[
      ['你看起来有点儿累。','Nǐ kànqǐlái yǒudiǎnr lèi.','Ты выглядишь немного уставшей.'],
      ['他看起来有点儿不舒服。','Tā kànqǐlái yǒudiǎnr bù shūfu.','Он выглядит так, будто немного плохо себя чувствует.'],
      ['今天有点儿冷。','Jīntiān yǒudiǎnr lěng.','Сегодня немного холодно.'],
      ['这个果汁有点儿甜。','Zhège guǒzhī yǒudiǎnr tián.','Этот сок немного сладкий.'],
    ],
    questions:[
      ['Как сказать «Ты выглядишь немного уставшей»?',['你看起来有点儿累。','你有点儿看起来累。','你比看起来累。'],0,'看起来 ставится перед описанием.'],
      ['Что означает 有点儿?',['немного; слегка','очень','совсем не'],0,'有点儿 смягчает степень признака.'],
      ['Выбери правильное предложение.',['今天有点儿冷。','今天比有点儿冷。','有点儿今天冷。'],0,'Время или тема ставится в начале.'],
      ['Он выглядит так, будто ему нездоровится.',['他看起来有点儿不舒服。','他不舒服比看起来。','他有看起来舒服。'],0,'看起来 + 有点儿 + 不舒服.'],
      ['Вставь пропуск: 这个果汁 ___ 甜。',['有点儿','比','没有'],0,'Здесь нужен смысл «немного сладкий».'],
    ],
  },
];

let GR=null;
function grammarHome(){
  cur='grammar';showTabs(true);C.grammar=C.grammar||{};
  app.innerHTML=`
    <div><div class="eyebrow">${GRAMMAR_TOPICS.length} темы · объяснения и практика</div><h1 style="margin-top:6px">Грамматика</h1></div>
    <p class="muted">Короткие правила из твоих уроков, понятные примеры и пять заданий после каждой темы.</p>
    <div class="lcards">${GRAMMAR_TOPICS.map((g,i)=>{const score=C.grammar[g.id];return `<button class="gcard" data-i="${i}" style="width:100%"><span class="gzh">${g.zh}</span><b>${esc(g.title)}</b><span class="small muted">${esc(g.formula)}</span>${score!=null?`<span class="pill k">лучший результат: ${score}/5</span>`:'<span class="pill todo">не пройдено</span>'}</button>`}).join('')}</div>`;
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>grammarTopic(+b.dataset.i));
}
function grammarTopic(i){
  const g=GRAMMAR_TOPICS[i];cur='grammarTopic';showTabs(true);window.scrollTo(0,0);
  app.innerHTML=`
    <div class="top"><button class="btn plain" id="back" style="width:auto;padding:8px 8px 8px 0">← Грамматика</button></div>
    <div><div class="eyebrow">Тема ${i+1} из ${GRAMMAR_TOPICS.length}</div><h1 style="margin-top:6px">${esc(g.title)}</h1></div>
    <div class="panel"><div class="eyebrow">Схема</div><div class="szh" style="margin-top:8px">${esc(g.formula)}</div><p class="muted" style="margin-top:8px">${esc(g.note)}</p></div>
    <div class="panel"><h2 style="margin-bottom:8px">Примеры</h2>${g.examples.map((x,k)=>`<div class="sent-row"><button class="speak ico" data-s="${k}" aria-label="Слушать">${ICON}</button><div class="sbody"><div class="szh-r">${esc(x[0])}</div><div class="spy-r">${esc(x[1])}</div><div class="sru-r">${esc(x[2])}</div></div></div>`).join('')}</div>
    <button class="btn" id="practice">Потренироваться · 5 заданий</button>`;
  $('#back').onclick=grammarHome;$('#practice').onclick=()=>grammarStart(i);
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>say(g.examples[+b.dataset.s][0]));
}
function grammarStart(i){GR={i,pos:0,score:0};showTabs(false);grammarQuestion()}
function grammarQuestion(){
  const g=GRAMMAR_TOPICS[GR.i],q=g.questions[GR.pos],opts=q[1];cur='grammarPractice';
  app.innerHTML=`<div class="top"><div class="grow"><div class="eyebrow">${esc(g.title)} · ${GR.pos+1} из ${g.questions.length}</div><div class="prog"><i style="width:${GR.pos/g.questions.length*100}%"></i></div></div><button class="btn plain" id="quit" style="width:auto;padding:8px">Выйти</button></div>
    <div class="card" style="min-height:190px"><div class="tr" style="font-size:21px">${esc(q[0])}</div></div>
    <div class="opts">${opts.map((x,k)=>`<button class="opt ${/[一-鿿]/.test(x)?'hzopt':''}" data-k="${k}">${esc(x)}</button>`).join('')}</div><div id="feedback"></div>`;
  $('#quit').onclick=()=>{showTabs(true);grammarTopic(GR.i)};
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.k,ok=k===q[2];if(ok)GR.score++;haptic(ok?'ok':'bad');
    app.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.k===q[2])x.classList.add('right');else if(+x.dataset.k===k)x.classList.add('wrong')});
    $('#feedback').innerHTML=`<p class="note">${ok?'<b style="color:var(--known)">Верно!</b>':'<b style="color:var(--new)">Посмотри правильный вариант.</b>'}<span>${esc(q[3])}</span></p><button class="btn" id="next">${GR.pos===g.questions.length-1?'Результат':'Дальше'}</button>`;
    $('#next').onclick=()=>{GR.pos++;GR.pos<g.questions.length?grammarQuestion():grammarDone()};
  });
}
function grammarDone(){
  const g=GRAMMAR_TOPICS[GR.i];C.grammar=C.grammar||{};C.grammar[g.id]=Math.max(C.grammar[g.id]||0,GR.score);saveC();showTabs(true);cur='grammarDone';
  app.innerHTML=`<div><div class="eyebrow">Тема пройдена</div><h1 style="margin-top:6px">${esc(g.title)}</h1></div><div class="card" style="min-height:180px"><div class="hz mid">${g.zh}</div><div class="tr">${GR.score} из ${g.questions.length}</div></div><p class="note">${GR.score===g.questions.length?'Отлично! Ты уверенно используешь эту конструкцию.':'Ошибки можно исправить: перечитай примеры и пройди задания ещё раз.'}</p><button class="btn" id="again">Ещё раз</button><button class="btn ghost" id="topic">Вернуться к правилу</button><button class="btn plain" id="all">Все темы</button>`;
  $('#again').onclick=()=>grammarStart(GR.i);$('#topic').onclick=()=>grammarTopic(GR.i);$('#all').onclick=grammarHome;
}
