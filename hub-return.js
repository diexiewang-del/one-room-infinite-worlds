// Shared by the four standalone worlds and the garden shell.
(() => {
  const door=Number(document.currentScript.dataset.door);
  const inside=parent!==window;
  const send=(type,extra={})=>inside&&parent.postMessage({type,door,...extra},location.origin);
  // Preload only on a committed route. A level cannot run ahead of the player.
  window.__doorOpen=!inside||!new URLSearchParams(location.search).has('approach')||!!frameElement?.dataset.open;
  window.__waitForDoor=window.__doorOpen?Promise.resolve():new Promise(resolve=>{
    window.__openDoor=()=>{window.__doorOpen=true;resolve()};
  });
  let fired=false, pending=0, echo=false;
  const b=document.createElement('button');
  window.__worldReady=()=>{
    if(fired)return;
    fired=true;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{send('hub:ready');document.documentElement.dataset.arrived=door;}));
  };
  window.__hubReturn=()=>{
    clearTimeout(pending);
    if(document.pointerLockElement)document.exitPointerLock();
    if(inside)send('hub:home');else location.replace('../../?door='+door);
  };
  const update=()=>{b.textContent=pending?'按住返回':document.pointerLockElement?'Esc 释放鼠标':echo?'‹ 带笑声回房':'‹ 回房间'};
  window.__echoFound=()=>{echo=true;update()};
  document.addEventListener('pointerlockchange',update);
  function cancel(){clearTimeout(pending);pending=0;update()}
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.repeat&&!pending){pending=setTimeout(window.__hubReturn,800);update()}},true);
  addEventListener('keyup',e=>{if(e.key==='Escape')cancel()},true);
  addEventListener('blur',cancel);
  function show(){
    b.id='hub-return'; b.type='button';b.title='回房间 · 长按 Esc';update();
    b.style.cssText='position:fixed;z-index:2147483646;pointer-events:auto;touch-action:manipulation;white-space:nowrap;padding:8px 14px;border-radius:24px;border:1px solid #fff6;background:rgba(16,26,32,.62);color:#fff;font:500 clamp(12px,1vw,14px)/1.15 "Microsoft Yahei",sans-serif;letter-spacing:.08em;cursor:pointer;backdrop-filter:blur(7px);'+(door<3?'top:max(12px,env(safe-area-inset-top));right:max(16px,env(safe-area-inset-right))':'top:'+(door===3?'42':'30')+'%;left:max(12px,env(safe-area-inset-left))');
    for(const key of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup'])b.addEventListener(key,e=>e.stopPropagation());
    b.onclick=e=>{e.preventDefault();e.stopPropagation();window.__hubReturn()};
    document.body.appendChild(b);
  }
  if(document.body)show();else document.addEventListener('DOMContentLoaded',show,{once:true});
})();