(()=>{
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const telegram=!!(window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData);
  let installPrompt=null;

  const css=document.createElement('style');
  css.textContent=`
    .pwa-install{position:fixed;z-index:1200;left:50%;bottom:calc(88px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(408px,calc(100% - 32px));padding:14px;background:var(--surface,#fff);color:var(--ink,#18211f);border:1px solid var(--line,#dce2de);border-radius:18px;box-shadow:0 14px 40px #0003;font-family:var(--ui,system-ui);display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center}
    .pwa-install img{width:52px;height:52px;border-radius:12px}.pwa-install b,.pwa-install span{display:block}.pwa-install span{font-size:13px;color:var(--muted,#5e6b67);margin-top:2px}.pwa-install button{font:inherit;border:0}.pwa-go{grid-column:1/-1;background:var(--accent,#1e7563);color:#fff;border-radius:12px;padding:12px;font-weight:700}.pwa-x{align-self:start;background:transparent;color:var(--muted,#5e6b67);font-size:22px;padding:0 4px}
    .pin-wall{position:fixed;z-index:2000;inset:0;background:#f2f4f1;color:#18211f;display:grid;place-items:center;padding:24px;font-family:system-ui,-apple-system,sans-serif}.pin-box{width:min(360px,100%);text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px}.pin-box img{width:94px;height:94px;border-radius:22px;box-shadow:0 10px 28px #1234}.pin-box h1{margin:4px 0 0;font-size:25px}.pin-box p{margin:0;color:#5e6b67}.pin-dots{display:flex;gap:12px;margin:6px}.pin-dots i{width:14px;height:14px;border-radius:50%;border:2px solid #1e7563}.pin-dots i.on{background:#1e7563}.pin-pad{display:grid;grid-template-columns:repeat(3,68px);gap:11px}.pin-pad button{width:68px;height:58px;border:0;border-radius:16px;background:#fff;color:#18211f;font:600 22px system-ui;box-shadow:0 2px 8px #1231}.pin-pad button:active{transform:scale(.96);background:#ddede8}.pin-msg{min-height:21px;color:#c8463b!important;font-size:14px}.pin-later{border:0;background:transparent;color:#5e6b67;padding:8px;font:14px system-ui}
  `;
  document.head.appendChild(css);

  const hash=async value=>{
    if(crypto.subtle){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('')}
    return btoa(value);
  };

  function pinWall(mode){
    let value='',first='';
    const wall=document.createElement('div');wall.className='pin-wall';
    wall.innerHTML=`<div class="pin-box"><img src="icons/icon-192.png" alt=""><h1>${mode==='create'?'Придумай личный код':'Твой китайский'}</h1><p>${mode==='create'?'Введи 4 цифры. Код будет защищать приложение на этом iPhone.':'Введи личный код'}</p><div class="pin-dots">${'<i></i>'.repeat(4)}</div><p class="pin-msg"></p><div class="pin-pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button>${n}</button>`).join('')}<button data-back>⌫</button><button>0</button><button data-clear>×</button></div>${mode==='create'?'<button class="pin-later">Настроить позже</button>':''}</div>`;
    document.body.appendChild(wall);
    const msg=wall.querySelector('.pin-msg'),dots=[...wall.querySelectorAll('.pin-dots i')];
    const draw=()=>dots.forEach((d,i)=>d.classList.toggle('on',i<value.length));
    const reset=text=>{value='';draw();msg.textContent=text||''};
    const submit=async()=>{
      if(mode==='create'){
        if(!first){first=value;reset('Повтори код ещё раз');return}
        if(value!==first){first='';reset('Коды не совпали. Попробуй снова');return}
        localStorage.setItem('hanzi-pin',await hash(value));sessionStorage.setItem('hanzi-unlocked','1');wall.remove();
      }else if(await hash(value)===localStorage.getItem('hanzi-pin')){sessionStorage.setItem('hanzi-unlocked','1');wall.remove()}
      else reset('Неверный код');
    };
    wall.querySelectorAll('.pin-pad button').forEach(button=>button.onclick=()=>{
      if(button.dataset.back!==undefined)value=value.slice(0,-1);
      else if(button.dataset.clear!==undefined)value='';
      else if(value.length<4)value+=button.textContent;
      draw();if(value.length===4)setTimeout(submit,120);
    });
    wall.querySelector('.pin-later')?.addEventListener('click',()=>wall.remove());
  }

  function installCard(){
    if(standalone||sessionStorage.getItem('pwa-card-closed'))return;
    const card=document.createElement('div');card.className='pwa-install';
    const text=telegram?'Открой страницу в Safari, затем установи её на экран «Домой».':ios?'Нажми кнопку «Поделиться» в Safari, затем «На экран Домой».':'Установи тренажёр отдельной иконкой на устройство.';
    card.innerHTML=`<img src="icons/icon-192.png" alt=""><div><b>Установить приложение</b><span>${text}</span></div><button class="pwa-x" aria-label="Закрыть">×</button><button class="pwa-go">${ios||telegram?'Показать инструкцию':'Установить'}</button>`;
    document.body.appendChild(card);
    card.querySelector('.pwa-x').onclick=()=>{sessionStorage.setItem('pwa-card-closed','1');card.remove()};
    card.querySelector('.pwa-go').onclick=async()=>{
      if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;card.remove();return}
      alert(telegram?'Нажми ⋯ в Telegram → «Открыть в Safari». В Safari нажми «Поделиться» → «На экран Домой».':'В Safari нажми значок «Поделиться» внизу экрана, затем выбери «На экран Домой» и нажми «Добавить».');
    };
  }

  addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installCard()});
  addEventListener('DOMContentLoaded',()=>{
    installCard();
    const saved=localStorage.getItem('hanzi-pin');
    if(saved&&!sessionStorage.getItem('hanzi-unlocked'))pinWall('unlock');
    else if(standalone&&!saved)pinWall('create');
  });
  if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
