(()=>{
  const css=document.createElement('style');css.textContent=`
  .focus-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}.focus-actions .btn{min-height:74px;padding:13px 10px}.focus-actions b{display:block;font-family:var(--hz);font-size:24px;margin-bottom:3px}
  .focus-card{min-height:290px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:9px;cursor:pointer}.focus-card .hz{font-size:52px}.focus-example{padding-top:12px;border-top:1px solid var(--line);width:100%}.focus-example .hz{font-size:23px}
  .focus-count{display:flex;justify-content:space-between;align-items:center;gap:8px}.focus-list{display:flex;flex-direction:column}.focus-word{display:grid;grid-template-columns:minmax(72px,auto) 1fr auto;gap:10px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line);text-align:left}.focus-word .hz{font-size:24px}.focus-word .py{font-size:13px}.focus-word.known{opacity:.55}.focus-word .mark{width:34px;height:34px;border-radius:50%;border:1.5px solid var(--line);background:var(--surface);color:var(--muted);font-weight:800}.focus-word.known .mark{background:var(--known);border-color:var(--known);color:white}
  `;document.head.appendChild(css);

  let F=load('hz-focus',{known:{},pos:0});
  const saveF=()=>{try{localStorage.setItem('hz-focus',JSON.stringify(F));localStorage.setItem('hz-focus@t',String(Date.now()))}catch(e){};try{Store.set('hz-focus',F)}catch(e){}};
  const ids=()=>FOCUS_WORDS.map((_,i)=>i);
  const knownN=()=>Object.values(F.known).filter(Boolean).length;
  let fq=[],fp=0,front=true;

  window.currentHome=function(){
    cur='currentHome';showTabs(true);const k=knownN(),total=FOCUS_WORDS.length;
    app.innerHTML=`
      <div><div class="eyebrow">Актуальные слова · ${k} из ${total} уже знакомы</div><h1 style="margin-top:6px">Повторим то, что пока трудно</h1></div>
      <p class="muted">Эти слова выделены синим на твоём листе. Здесь можно переворачивать карточки, слушать произношение и закреплять слова в предложениях.</p>
      <div class="bar"><i style="width:${total?k/total*100:0}%;background:var(--known)"></i></div>
      <div class="focus-actions">
        <button class="btn" id="fcards"><b>卡</b>Карточки</button>
        <button class="btn ghost" id="fquiz"><b>选</b>Выбрать перевод</button>
        <button class="btn ghost" id="fcloze"><b>填</b>Вставить слово</button>
        <button class="btn ghost" id="flist"><b>表</b>Все слова</button>
      </div>
      ${k?`<button class="btn plain" id="freset">Сбросить отметки «знаю»</button>`:''}`;
    $('#fcards').onclick=focusCards;$('#fquiz').onclick=focusQuiz;$('#fcloze').onclick=focusCloze;$('#flist').onclick=focusList;
    $('#freset')?.addEventListener('click',()=>{F.known={};saveF();currentHome()});
  };

  function focusCards(){fq=shuffle(ids().filter(i=>!F.known[i]).concat(ids().filter(i=>F.known[i])));fp=0;front=true;focusCard()}
  function focusCard(){
    cur='focusCard';showTabs(false);if(fp>=fq.length)return currentHome();const i=fq[fp],w=FOCUS_WORDS[i];
    app.innerHTML=`
      <div class="top focus-count"><button class="btn plain" id="back" style="width:auto;padding-left:0">← Актуальные</button><span class="pill">${fp+1} / ${fq.length}</span></div>
      <div class="card focus-card" id="flip"><div class="hz">${esc(w[0])}</div><div id="answer"><p class="muted">Нажми, чтобы открыть ответ</p></div></div>
      <div class="row"><button class="btn ghost" id="again">Повторить</button><button class="btn" id="know">Знаю</button></div>`;
    const reveal=()=>{if(!front)return;front=false;$('#answer').innerHTML=`<div class="py">${esc(w[1])}</div><h2>${esc(w[2])}</h2><div class="focus-example"><div class="hz">${esc(w[3])}</div><div class="py">${esc(w[4])}</div><p>${esc(w[5])}</p><button class="speak sm" id="fsay">${ICON} слушать</button></div>`;$('#fsay').onclick=e=>{e.stopPropagation();say(w[0])}};
    $('#flip').onclick=reveal;$('#back').onclick=currentHome;
    $('#again').onclick=()=>{F.known[i]=false;saveF();fp++;front=true;focusCard()};
    $('#know').onclick=()=>{F.known[i]=true;saveF();haptic('ok');fp++;front=true;focusCard()};
  }

  function choices(i,field){return shuffle([i,...shuffle(ids().filter(x=>x!==i)).slice(0,3)]).map(j=>[j,FOCUS_WORDS[j][field]])}
  function focusQuiz(){
    cur='focusQuiz';showTabs(false);const pool=ids().filter(i=>!F.known[i]);const i=(pool.length?pool:ids())[Math.random()*(pool.length||FOCUS_WORDS.length)|0],w=FOCUS_WORDS[i];
    app.innerHTML=`<div class="top"><button class="btn plain" id="back" style="width:auto;padding-left:0">← Актуальные</button></div><div class="eyebrow">Выбери перевод</div><div class="card"><div class="hz">${esc(w[0])}</div><div class="py">${esc(w[1])}</div></div><div class="opts">${choices(i,2).map(([j,x])=>`<button class="opt" data-i="${j}">${esc(x)}</button>`).join('')}</div><div id="feedback"></div>`;
    $('#back').onclick=currentHome;app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===i;app.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.i===i)x.classList.add('right')});if(!ok)b.classList.add('wrong');F.known[i]=ok;saveF();haptic(ok?'ok':'bad');$('#feedback').innerHTML=`<div class="note">${ok?'Верно!':'Запомни:'} <b>${esc(w[0])}</b> — ${esc(w[2])}</div><button class="btn" id="next">Следующее слово</button>`;$('#next').onclick=focusQuiz})
  }

  function focusCloze(){
    cur='focusCloze';showTabs(false);const i=ids()[Math.random()*FOCUS_WORDS.length|0],w=FOCUS_WORDS[i],gap=w[3].replace(w[0],'＿＿');
    app.innerHTML=`<div class="top"><button class="btn plain" id="back" style="width:auto;padding-left:0">← Актуальные</button></div><div class="eyebrow">Вставь пропущенное слово</div><div class="card"><div class="hz mid">${esc(gap)}</div><div class="py">${esc(w[4])}</div><p>${esc(w[5])}</p></div><div class="opts grid2">${choices(i,0).map(([j,x])=>`<button class="opt hzopt" data-i="${j}">${esc(x)}</button>`).join('')}</div><div id="feedback"></div>`;
    $('#back').onclick=currentHome;app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===i;app.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.i===i)x.classList.add('right')});if(!ok)b.classList.add('wrong');F.known[i]=ok;saveF();haptic(ok?'ok':'bad');$('#feedback').innerHTML=`<div class="note"><b>${esc(w[0])}</b> · ${esc(w[1])}<br>${esc(w[2])}</div><button class="btn" id="next">Следующее предложение</button>`;$('#next').onclick=focusCloze})
  }

  function focusList(){
    cur='focusList';showTabs(false);app.innerHTML=`<div class="top"><button class="btn plain" id="back" style="width:auto;padding-left:0">← Актуальные</button><span class="pill">${knownN()} / ${FOCUS_WORDS.length}</span></div><h1>Все актуальные слова</h1><p class="muted">Нажми на слово, чтобы услышать. Галочкой отмечай то, что уже запомнила.</p><div class="panel focus-list">${FOCUS_WORDS.map((w,i)=>`<div class="focus-word ${F.known[i]?'known':''}" data-i="${i}"><div class="hz">${esc(w[0])}</div><div><div class="py">${esc(w[1])}</div><div>${esc(w[2])}</div></div><button class="mark" aria-label="${F.known[i]?'Повторить':'Знаю'}">${F.known[i]?'✓':'·'}</button></div>`).join('')}</div>`;
    $('#back').onclick=currentHome;app.querySelectorAll('.focus-word').forEach(r=>{const i=+r.dataset.i;r.onclick=e=>{if(e.target.closest('.mark')){F.known[i]=!F.known[i];saveF();focusList()}else say(FOCUS_WORDS[i][0])}})
  }
})();
