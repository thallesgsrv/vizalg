const $=id=>document.getElementById(id);
let m=4,min=1,uid=0,root,frames=[],at=0,timer=null;
const node=()=>({id:++uid,keys:[],kids:[]});
const leaf=n=>!n.kids.length;
const copy=n=>({id:n.id,keys:[...n.keys],kids:n.kids.map(copy)});
const show=n=>'['+n.keys.join(' ')+']';
function snap(msg,...hi){frames.push({t:copy(root),msg,hi:hi.map(n=>n.id)})}
function has(v){let n=root;for(;;){let i=0;while(i<n.keys.length&&v>n.keys[i])i++;if(n.keys[i]===v)return true;if(leaf(n))return false;n=n.kids[i]}}

function split(p,i){
  const l=p.kids[i],r=node(),mid=l.keys[min];
  r.keys=l.keys.splice(min+1);l.keys.pop();
  if(!leaf(l))r.kids=l.kids.splice(min+1);
  p.keys.splice(i,0,mid);p.kids.splice(i+1,0,r);
  snap(`Split: a mediana ${mid} sobe, formando ${show(l)} e ${show(r)}.`,p,l,r);
}
function add(v){
  if(has(v))return snap(`${v} já está na árvore. Nada muda.`);
  snap(`Inserir ${v}.`,root);
  if(root.keys.length===m-1){
    const nova=node();nova.kids=[root];
    snap(`A raiz ${show(root)} está cheia: a árvore vai crescer em altura.`,root);
    root=nova;snap('Cria uma raiz vazia acima da antiga.',nova);split(nova,0);
  }
  let n=root;
  while(!leaf(n)){
    let i=0;while(i<n.keys.length&&v>n.keys[i])i++;
    if(n.kids[i].keys.length===m-1){
      snap(`O nó ${show(n.kids[i])} está cheio: divide antes de descer.`,n.kids[i]);
      split(n,i);if(v>n.keys[i])i++;
    }
    n=n.kids[i];snap(`Desce para ${show(n)}.`,n);
  }
  let i=0;while(i<n.keys.length&&v>n.keys[i])i++;
  n.keys.splice(i,0,v);snap(`${v} entra na folha ${show(n)}.`,n);
}
function merge(p,i){
  const l=p.kids[i],r=p.kids[i+1],k=p.keys[i];
  l.keys.push(k,...r.keys);l.kids.push(...r.kids);
  p.keys.splice(i,1);p.kids.splice(i+1,1);
  snap(`Concatenação: o irmão está no mínimo, então ${k} desce do pai e forma ${show(l)}.`,l);
}
function fix(p,i){
  const c=p.kids[i],L=p.kids[i-1],R=p.kids[i+1];
  snap(`Underflow: o nó tem ${c.keys.length} chave(s) e o mínimo é ${min}.`,c);
  if(L&&L.keys.length>min){
    const down=p.keys[i-1],up=L.keys.pop();
    c.keys.unshift(down);p.keys[i-1]=up;if(!leaf(L))c.kids.unshift(L.kids.pop());
    snap(`Redistribuição pela esquerda: ${down} desce do pai e ${up} sobe do irmão.`,p,c,L);
  }else if(R&&R.keys.length>min){
    const down=p.keys[i],up=R.keys.shift();
    c.keys.push(down);p.keys[i]=up;if(!leaf(R))c.kids.push(R.kids.shift());
    snap(`Redistribuição pela direita: ${down} desce do pai e ${up} sobe do irmão.`,p,c,R);
  }else merge(p,L?i-1:i);
}
function rem(n,v){
  let i=0;while(i<n.keys.length&&v>n.keys[i])i++;
  if(leaf(n)){n.keys.splice(i,1);return snap(`Apaga ${v} da folha.`,n)}
  if(n.keys[i]===v){
    let s=n.kids[i+1];while(!leaf(s))s=s.kids[0];
    const suc=s.keys[0];
    snap(`${v} está num nó interno. O sucessor é ${suc}.`,n,s);
    n.keys[i]=suc;snap(`${suc} substitui ${v}. Agora falta remover ${suc} da folha.`,n,s);
    v=suc;i++;
  }else snap(`Desce para ${show(n.kids[i])}.`,n.kids[i]);
  rem(n.kids[i],v);
  if(n.kids[i].keys.length<min)fix(n,i);
}
function remove(v){
  if(!has(v))return snap(`${v} não está na árvore. Nada muda.`);
  snap(`Remover ${v}.`,root);
  rem(root,v);
  if(!root.keys.length&&!leaf(root)){root=root.kids[0];snap('A raiz ficou vazia: a árvore perde um nível.',root)}
  snap(`${v} removido.`);
}
function find(v){
  let n=root;
  for(;;){
    let i=0;while(i<n.keys.length&&v>n.keys[i])i++;
    snap(`Procura ${v} em ${show(n)}.`,n);
    if(n.keys[i]===v)return snap(`${v} encontrado.`,n);
    if(leaf(n))return snap(`${v} não está na árvore.`,n);
    n=n.kids[i];
  }
}

const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),layers=[0,1,2].map(()=>svg.appendChild(document.createElementNS(NS,'g')));
svg.setAttribute('role','img');$('view').append(svg);
const items=new Map();let raf=0;
const dur=()=>[1300,1000,750,500,300][$('spd').value-1];
function make(type,id){
  const el=document.createElementNS(NS,type==='e'?'path':'g');
  if(type==='b')el.innerHTML='<rect height="44" />';
  if(type==='k'){el.innerHTML=`<rect x="2" y="2" width="36" height="36" /><text x="20" y="26">${parseInt(id.slice(1))}</text>`;el.dataset.k=parseInt(id.slice(1))}
  layers['ebk'.indexOf(type)].append(el);return el;
}
function paint(it){
  const [a,b,c,d]=it.v;it.el.style.opacity=it.o;
  if(it.type==='e')it.el.setAttribute('d',`M${a} ${b}L${c} ${d}`);
  else{it.el.setAttribute('transform',`translate(${a} ${b})`);if(it.type==='b')it.el.firstChild.setAttribute('width',c)}
}
function draw(){
  const f=frames[at],T=new Map(),seen={};let depth=0;
  const own=n=>Math.max(1,n.keys.length)*40+4;
  const width=n=>n.w=Math.max(own(n),n.kids.reduce((s,k)=>s+width(k),0)+20*Math.max(0,n.kids.length-1));
  const W=width(f.t),full=Math.max(W+32,$('view').clientWidth);
  (function place(n,x,d){
    depth=Math.max(depth,d);
    const w=own(n),l=x+(n.w-w)/2,y=d*96+44,hi=f.hi.includes(n.id);
    T.set('b'+n.id,{type:'b',v:[l,y,w,0],cls:'box'+(hi?' hi':'')+(n.keys.length?'':' empty'),first:n.keys[0]});
    n.keys.forEach((k,i)=>{seen[k]=(seen[k]||0)+1;T.set('k'+k+(seen[k]>1?'b':''),{type:'k',v:[l+2+i*40,y+2,0,0]})});
    let cx=x+(n.w-n.kids.reduce((s,k)=>s+k.w,0)-20*(n.kids.length-1))/2;
    n.kids.forEach((c,i)=>{
      T.set('e'+c.id,{type:'e',v:[l+2+Math.min(i,n.keys.length)*40,y+44,cx+c.w/2,d*96+140]});
      place(c,cx,d+1);cx+=c.w+20;
    });
  })(f.t,(full-W)/2,0);
  svg.setAttribute('width',full);svg.setAttribute('height',depth*96+110);
  const go=[];
  for(const [id,t] of T){
    let it=items.get(id);
    if(!it){
      let from=[...t.v],o=0;
      if(t.type==='k'){
        const twin=items.get(id.replace('b',''));
        if(id.endsWith('b')&&twin){from=[...twin.v];o=1}else from[1]=-40;
      }else if(t.type==='b'){const k=items.get('k'+t.first);if(k)from=[k.v[0]-2,k.v[1]-2,44,0]}
      it={type:t.type,el:make(t.type,id),v:from,o};items.set(id,it);
    }
    if(it.type!=='e'){
      const moved=it.type==='k'&&(it.o===0||Math.abs(it.v[1]-t.v[1])>20);
      it.el.setAttribute('class',t.cls||'key'+(moved?' mv':''));
    }
    go.push({id,it,a:[...it.v],b:t.v,oa:it.o,ob:1});
  }
  for(const [id,it] of items)if(!T.has(id)){
    const b=[...it.v];
    if(it.type==='k'){b[1]+=70;it.el.setAttribute('class','key out')}
    go.push({id,it,a:[...it.v],b,oa:it.o,ob:0,dead:true});
  }
  cancelAnimationFrame(raf);
  const t0=performance.now(),D=dur();
  (function step(now){
    const p=Math.min(1,Math.max(0,(now-t0)/D)),e=p<.5?4*p*p*p:1-Math.pow(2-2*p,3)/2;
    for(const g of go){
      g.it.v=g.a.map((x,i)=>x+(g.b[i]-x)*e);g.it.o=g.oa+(g.ob-g.oa)*e;paint(g.it);
      if(p===1&&g.dead){g.it.el.remove();items.delete(g.id)}
    }
    if(p<1)raf=requestAnimationFrame(step);
  })(t0);
  const m0=f.msg,tag=/^Split/.test(m0)?['Split','w']:/^Redis/.test(m0)?['Redistribuição','w']:/^Concat/.test(m0)?['Concatenação','w']:/^(Underflow|A raiz ficou)/.test(m0)?['Atenção','d']:/^Apaga/.test(m0)?['Remoção','d']:['',''];
  $('tag').textContent=tag[0]&&tag[0]+':';$('tag').className=tag[1];
  $('txt').textContent=m0.replace(/^(Split|Redistribuição|Concatenação|Underflow): /,'');
  $('count').textContent=`${at+1} de ${frames.length}`;
  $('prev').disabled=!at;$('next').disabled=$('play').disabled=at===frames.length-1;
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='Reproduzir'}
function play(){
  stop();$('play').textContent='Pausar';
  timer=setInterval(()=>{if(at<frames.length-1){at++;draw()}if(at===frames.length-1)stop()},dur()+700);
}
function run(op,list){
  stop();
  if(!list.length){$('msg').textContent='Digite pelo menos um número inteiro, por exemplo 25.';return}
  frames=[];at=0;list.forEach(op);draw();play();
}
const input=()=>{const l=($('in').value.match(/-?\d+/g)||[]).slice(0,60).map(Number);$('in').value='';return l};
function reset(list,msg){
  stop();m=+$('ord').value;min=Math.floor((m-1)/2);root=node();
  frames=[];list.forEach(add);frames=[];snap(msg);at=0;draw();
  $('rules').textContent=`Ordem ${m}: cada nó tem no máximo ${m-1} chaves e, fora a raiz, no mínimo ${min}.`;
}
const ten=[10,20,30,40,50,60,70,80,90,100];
$('add').onclick=()=>run(add,input());
$('del').onclick=()=>run(remove,input());
$('find').onclick=()=>run(find,input().slice(0,1));
$('in').onkeydown=e=>{if(e.key==='Enter')$('add').click()};
$('ex').onclick=()=>reset(ten,'Árvore com 10, 20, …, 100 carregada.');
$('demo').onclick=()=>{reset(ten,'');run(remove,[100,90,50,40])};
$('clr').onclick=()=>reset([],'Árvore vazia. Insira uma chave.');
$('ord').onchange=()=>{const k=[];(function walk(n){n.keys.forEach(x=>k.push(x));n.kids.forEach(walk)})(root);reset(k,'Árvore remontada com a nova ordem.')};
$('view').onclick=e=>{const g=e.target.closest('.k');if(g&&at===frames.length-1)run(remove,[+g.dataset.k])};
$('prev').onclick=()=>{stop();at--;draw()};
$('next').onclick=()=>{stop();at++;draw()};
$('play').onclick=()=>timer?stop():play();
reset(ten,'Árvore com 10, 20, …, 100. Insira, remova ou clique numa chave.');
