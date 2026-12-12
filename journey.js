// The garden owns navigation. Only one destination exists at a time.
(() => {
  const $=s=>document.getElementById(s);
  const routes=[null,'mengdie','lightbearer','cosmos','laugh'];
  const pictures=['','./shared/mountain.jpg','./shared/cliff.png','./shared/launch.jpg','./shared/ball.jpg'];
  const store=(name,val)=>{try{if(val!==undefined)sessionStorage.setItem('one-room.'+name,val);return sessionStorage.getItem('one-room.'+name)}catch{return null}};
  let mode=store('pace')==='full'?'full':'demo',echo=store('echo')==='1',trip=null;
  const pace=document.createElement('button');
  pace.type='button';pace.id='moon-pace';pace.title='切换第三扇门的登月时长';
  const label=()=>{pace.textContent='登月 · '+(mode==='demo'?'3 分钟':'全流程')};
  label();$('hud').appendChild(pace);
  pace.onclick=e=>{e.stopPropagation();mode=mode==='full'?'demo':'full';store('pace',mode);label();pace.blur()};
  pace.onpointerdown=e=>e.stopPropagation();
  function aperture(id){
    const v=document.createElement('div');v.id='passage';
    v.style.setProperty('--landscape','url("'+pictures[id]+'")');
    v.innerHTML='<div class="rail"></div><button id="way-back" type="button">‹ 回房间</button><div class="fault" hidden><p>暂时无法穿过这扇门</p><button id="way-retry" type="button">重新进入</button></div>';
    for(let i=0;i<26;i++){
      const s=document.createElement('i');s.className='spark';
      s.style.cssText='--x:'+(i*73%101)+'%;--t:'+(3+(i%6)*.68)+'s;--d:-'+(i*.711%7)+'s';v.appendChild(s);
    }
    v.querySelector('#way-back').onclick=leave;
    v.querySelector('#way-retry').onclick=()=>{if(!trip)return;const id=trip.id;drop();enter(id)};
    document.body.appendChild(v);return v;
  }
  function drop(){
    if(!trip)return;
    const {frame,timer,veil}=trip;trip=null;clearTimeout(timer);
    try{
      const w=frame.contentWindow;if(w.document.pointerLockElement)w.document.exitPointerLock();
      w.LunarPassage?.destroy?.();
    }catch{}
    frame.remove();veil.remove();
  }
  function leave(){
    if(!trip||trip.leaving)return;
    const t=trip;t.leaving=true;clearTimeout(t.timer);
    t.frame.style.transition='opacity .32s';t.frame.classList.remove('live');
    t.veil.classList.add('gone');
    window.worldAway=false;
    window.resumeRoom(t.id,t.ready);$('view').focus({preventScroll:true});
    if(t.id===4&&echo||t.delivered){
      const message=document.createElement('div');message.id='carry';
      message.textContent=t.delivered?'笑声抵达月球了。':'蓝兔收好了笑声，带它去第三扇门登月吧。';
      document.body.appendChild(message);setTimeout(()=>message.remove(),4600);
    }
    setTimeout(()=>{if(t===trip)drop()},390);
  }
  function fail(t){
    if(t!==trip||t.leaving||t.ready)return;
    t.veil.querySelector('.door-download')?.remove();
    t.veil.querySelector('.fault').hidden=false;
  }
  // Preload just the destination selected. Cancelled walks leave no hidden game.
  let prep=null;
  function makeFrame(id,early){
    const frame=document.createElement('iframe');
    frame.id=early?'preparing-world':'world-frame';
    frame.title=['','庄周梦蝶','引光者','奶蛙登月','奶蛙笑到最后'][id];
    frame.allow='autoplay; fullscreen';frame.tabIndex=-1;
    const query=new URLSearchParams();
    if(early){query.set('approach','1');frame.inert=true}
    if(id===3){query.set('mode',mode);query.set('echo',Number(echo))}
    if(id===4)query.set('go','1');
    frame.src='./worlds/'+routes[id]+'/'+(query.size?'?'+query:'');
    return frame;
  }
  window.cancelApproach=()=>{
    if(!prep)return;
    clearTimeout(prep.timer);prep.frame?.remove();prep=null;
  };
  window.approachWorld=id=>{
    if(prep?.id===id||trip)return;
    window.cancelApproach();
    // Door 4 has an immediate countdown and a monolithic script. Never start it early.
    if(id===4)return;
    prep={id};
    prep.timer=setTimeout(()=>{
      if(!prep||prep.id!==id)return;
      prep.frame=makeFrame(id,true);
      document.body.appendChild(prep.frame);
    },380);
  };
  function reveal(t){
    if(t.ready||t.leaving||trip!==t)return;
    t.ready=true;clearTimeout(t.timer);
    t.frame.classList.add('live');t.frame.focus();
    t.frame.dataset.ms=Math.round(performance.now()-t.at);
    t.veil.classList.add('gone');setTimeout(()=>t.veil.remove(),560);
  }
  function enter(id){
    id=Number(id);
    if(!routes[id]||trip)return;
    $('carry')?.remove();window.worldAway=true;
    if(document.pointerLockElement)document.exitPointerLock();
    const waiting=prep?.id===id&&prep.frame?prep:null;
    if(waiting)prep=null;else window.cancelApproach();
    const frame=waiting?.frame||makeFrame(id,false);
    const t=trip={id,frame,veil:aperture(id),at:performance.now()};
    // Some networks need more than a minute to fetch the first set of models.
    const note=document.createElement('div');
    note.className='door-download';
    note.setAttribute('role','status');
    note.textContent='正在载入'+['','庄周梦蝶','引光者','奶蛙登月','笑到最后'][id]+'的场景资源，首次进入可能需要一点时间。';
    t.veil.appendChild(note);
    t.timer=setTimeout(()=>fail(t),180000);
    frame.onerror=()=>fail(t);
    frame.dataset.pace=mode;
    frame.dataset.open='1';
    frame.inert=false;frame.id='world-frame';
    if(!waiting)document.body.appendChild(frame);
    else{
      frame.contentWindow.__openDoor?.();
      if(waiting.ready)requestAnimationFrame(()=>reveal(t));
    }
  }
  window.enterWorld=enter;
  window.addEventListener('message',e=>{
    if(e.origin!==location.origin)return;
    if(prep?.frame&&e.source===prep.frame.contentWindow&&e.data?.type==='hub:ready'){
      prep.ready=true;return;
    }
    const t=trip;
    if(!t||t.leaving||e.source!==t.frame.contentWindow)return;
    if(e.data?.door&&e.data.door!==t.id)return;
    switch(e.data?.type){
      case 'hub:ready':reveal(t);break;
      case 'hub:fault':fail(t);break;
      case 'hub:home':case 'lunar:home':leave();break;
      case 'east:echo':if(t.id===4){echo=true;store('echo','1');t.frame.contentWindow.__echoFound?.()}break;
      case 'lunar:complete':if(t.id===3&&echo){t.delivered=true;store('delivered','1')}break;
    }
  });
  addEventListener('keydown',e=>{if(e.key==='Escape'&&trip&&!trip.ready)leave()},true);
})();
