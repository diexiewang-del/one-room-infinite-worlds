(() => {
  const id=Number(document.currentScript.dataset.door);
  const args=new URLSearchParams(location.search);
  const error=()=>parent.postMessage({type:'hub:fault',door:id},location.origin);
  async function launch(){
    if(id===3){
      const lunar=window.LunarPassage;
      if(!lunar)throw new Error('missing lunar runtime');
      await lunar.preparePortal();
      await window.__waitForDoor;
      lunar.setEcho(args.get('echo')==='1');
      await lunar.start((frameElement?.dataset.pace||args.get('mode'))==='full'?'full':'demo');
      if(lunar.getState().mode!=='play')return error();
      for(const el of document.querySelectorAll('button,a'))if(el.textContent.trim()==='返回四面窗')el.textContent='返回房间';
      window.__worldReady();
    }else{
      let started=false;
      const check=setInterval(()=>{
        const a=window.__app;
        if(!started&&a?.ready&&a.screen==='run'&&a.world&&window.__stage?.hero3d?.ready){
          started=true;window.__worldReady();
        }else if(started&&['home','lobby','title'].includes(a?.screen)){
          clearInterval(check);window.__hubReturn();
        }
      },75);
    }
  }
  const start=()=>launch().catch(e=>{console.error(e);error()});
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',start,{once:true});else start();
})();