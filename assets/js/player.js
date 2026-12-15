// Player comum a todos os algoritmos.
// Uso: const p = Vizalg.player(render); p.load(quadros);
// Cada quadro tem {msg, ...}; render(quadro, duraçãoMs) desenha na tela.
const Vizalg={player(render){
  const el=id=>document.getElementById(id);
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let frames=[],at=0,timer=null;
  const dur=()=>still.matches?0:[1300,1000,750,500,300][el('spd').value-1];
  function show(jump){
    render(frames[at],dur(),jump);
    el('msg').textContent=frames[at].msg;
    el('count').textContent=`${at+1} / ${frames.length}`;
    el('prev').disabled=!at;
    el('next').disabled=el('end').disabled=el('play').disabled=at===frames.length-1;
  }
  function stop(){clearTimeout(timer);timer=null;el('play').textContent='Reproduzir'}
  function tick(){timer=setTimeout(()=>{at++;show();at<frames.length-1?tick():stop()},dur()+700)}
  function play(){stop();if(at<frames.length-1){el('play').textContent='Pausar';tick()}}
  const go=i=>{stop();at=i;show()};
  el('prev').onclick=()=>go(at-1);
  el('next').onclick=()=>go(at+1);
  el('end').onclick=()=>{stop();at=frames.length-1;show(true)};
  el('play').onclick=()=>timer?stop():play();
  return{
    load(f){stop();frames=f;at=0;show();play()},
    warn(t){stop();el('msg').textContent=t},
    atEnd:()=>at===frames.length-1
  };
}};
