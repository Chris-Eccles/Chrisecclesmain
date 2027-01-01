/* The "type anything" preview. Order: ready-made worlds, then picture matching, then the free AI (if a worker address is set), then a starter look.
   Nothing the AI writes is ever shown. It only suggests plain words, a scene and a lettering style, which are checked against the lists here. */
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,W=window.INTERESTS,ROOT=document.body.dataset.root||'';
const AI=document.body.dataset.ai||'';
const BLOCK=/\b(f+u+c+k\w*|s+h+i+t\w*|c+u+n+t\w*|bitch\w*|wank\w*|twat\w*|dick\w*|cock|bollock\w*|arse\w*|porn\w*|sex\w*|nud(e|es|ity)|naked|boob\w*|tits|penis|vagina|rape\w*|nazi\w*|hitler|kkk|isis|terror\w*|suicid\w*|self.?harm\w*|kill\w*|murder\w*|gun|guns|knife|knives|stab\w*|drug\w*|weed|cocaine|heroin|ketamine|vap(e|es|ing)|smok(e|ing)|beer|vodka|alcohol|gambl\w*|casino|betting|n[i1]gg\w*|fagg?\w*|retard\w*|slut\w*|whore\w*|onlyfans)\b/i;
const SCENES={garden:['#d9c8f2','#6f9a84','#7a2460','classic','The Rose Court','Crown every topic. Then own exam day.','roses'],field:['#a9dcf7','#4f9d55','#1f5fd0','clean','Home Ground','Out of the gate, and on to exam day.','badges'],forest:['#ffdcae','#4f7d46','#b8441d','soft','Base Camp','One topic at a time, right up to exam day.','acorns'],sea:['#a5e2f3','#14759f','#e8452c','bold','Deep End','Dive in. Come up exam ready.','shells'],snow:['#b4daf5','#f0f6fb','#c92a2a','clean','The Summit','One topic closer to the top.','snowballs'],space:['#11183a','#5b4b9a','#ff9d4d','tech','Mission Control','Next stop, exam day.','stars'],city:['#cfdae4','#545a64','#d6202b','tall','Downtown','The fast route to exam day.','tickets'],stage:['#25124a','#6c2f8f','#ffc83d','bold','Centre Stage','Rehearse it. Then own exam day.','tickets'],room:['#ffe2c2','#f6eee2','#a3264f','soft','The Workshop','Built one topic at a time.','stickers']};
const TYPES=['clean','tall','bold','soft','classic','tech'],STOP=new Set('a an the and or of in on to for my our his her their with who is are really very love loves like likes into enjoys enjoy playing play plays watching watch making make going doing things stuff all anything everything he she they it big little some fan fans obsessed mad about son daughter child kid old year hot air nothing none idk dunno game games'.split(' '));
/* ---- words to a world ---- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ,&+/]/g,' ').replace(/\s+/g,' ').trim();
const one=w=>w.length>3?w.replace(/([aeo]l|[ao]r|ea)ves$/,'$1f').replace(/ies$/,'y').replace(/(ss|us|is)$/,'$1~').replace(/s$/,'').replace('~',''):w;
const near=(a,b)=>{if(a===b)return 0;if(a.length<6||Math.abs(a.length-b.length)>1)return 9;const m=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])m[i][j]=Math.min(m[i][j],m[i-2][j-2]+1)}return m[a.length][b.length]};
const ready=part=>{const p=part.split(' ').map(one).join(' ');let best,top=0;for(const w of W)for(const k of w.keys){const q=k.split(' ').map(one).join(' ');let s=0;if(p===q)s=100;else if(p.replace(/ /g,'')===q.replace(/ /g,''))s=90;else if((' '+p+' ').includes(' '+q+' '))s=40+q.length;else if(!q.includes(' ')&&p.split(' ').some(x=>near(x,q)<=(q.length>7?2:1)))s=20+q.length;if(s>top)top=s,best=w}return best};
let OBJ;const objects=()=>OBJ||(OBJ=fetch(ROOT+'objects.json').then(r=>r.json()).catch(()=>({})));
const find=(list,o)=>{const hits={};for(const raw of list){const w=one(raw);if(w.length<3||STOP.has(raw))continue;for(const n in o){const name=n.split('-').map(one),tags=o[n][0].split(' ').map(one);const s=n===raw||name.join('-')===w.replace(/ /g,'-')?10:name.includes(w)?6-name.length*.5:tags.includes(w)?3:name.some(x=>near(w,x)<=1)?2:0;if(s)hits[n]=(hits[n]||0)+s}}return Object.entries(hits).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
const place=(n,o)=>/space|planet|rocket|moon|star|comet|alien|satellite/.test(n)?'space':/fish|whale|dolphin|shark|shell|octopus|boat|ship|ferry|water-wave|crab|seal/.test(n)?'sea':/snow|ski|ice-|penguin|polar|mountain/.test(n)?'snow':/music|guitar|drum|micro?phone|trumpet|performing|film|clapper|video|ticket|firework|balloon/.test(n)?'stage':/car|motor|taxi|building|city|truck/.test(n)?'city':({3:'field',4:'room',5:'field',6:'field',7:'room'})[o[n]?.[1]]||'room';
const fill={garden:['rose','blossom','bird','sun'],field:['sun','deciduous-tree','blossom','bird'],forest:['evergreen-tree','mushroom','fox','fallen-leaf'],sea:['coral','tropical-fish','spiral-shell','sailboat'],snow:['snow-capped-mountain','evergreen-tree','snowflake','penguin'],space:['ringed-planet','comet','glowing-star','satellite'],city:['cityscape','bicycle','high-voltage','headphone'],stage:['sparkles','mirror-ball','ticket','glowing-star'],room:['books','pencil','light-bulb','potted-plant']};
const blend=(things,o,ai={})=>{const scene=SCENES[ai.scene]?ai.scene:place(things[0],o),d=SCENES[scene],hue=o[things[0]]?.[2],list=[...new Set([...things.slice(0,5),...fill[scene]])].slice(0,5);return{things:list,scene,sky:d[0],floor:d[1],main:hue||d[2],type:TYPES.includes(ai.type)?ai.type:d[3],name:d[4],line:d[5],item:d[6]}};
const askAI=async t=>{if(window.PREVIEW_AI)return window.PREVIEW_AI(t);if(!AI)return null;const c=new AbortController(),k=setTimeout(()=>c.abort(),7000);try{const r=await fetch(AI,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({likes:t}),signal:c.signal});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(k)}};
/* returns {world, how:'ready'|'matched'|'ai'|'starter'} or {stop:true} */
const make=async text=>{const t=norm(text).replace(/\bd ?& ?d\b/g,'dnd').slice(0,60);if(!t||BLOCK.test(t)||BLOCK.test(t.replace(/ /g,'')))return{stop:true};
 const whole=ready(t);const parts=t.split(/\s*(?:,|&|\+|\/|\band\b|\bor\b|\bwith\b|\bon\b|\bin\b)\s*/).filter(Boolean);
 if(whole&&whole.keys.some(k=>k.split(' ').map(one).join(' ')===t.split(' ').map(one).join(' '))){const ob=await objects(),n=[t,t.split(' ').map(one).join(' ')].map(x=>x.replace(/ /g,'-')).find(x=>ob[x]);return{world:n?{...whole,things:[...new Set([n,...whole.things])].slice(0,5)}:whole,how:'ready'}}
 const o=await objects(),got=parts.slice(0,3).map(p=>{const r=ready(p);if(r)return{w:r,t:[...new Set([...p.split(' ').map(x=>o[x]?x:one(x)).filter(x=>o[x]).slice(0,1),...r.things])]};const f=find(p.split(' '),o);return f.length?{t:f}:null}).filter(Boolean);
 if(got.length){const a=got[0],b=got[1],t3=[a.t[0],b?.t[0],a.t[1],got[2]?.t[0],b?.t[1],...a.t.slice(2)].filter(Boolean),base=a.w||got.find(g=>g.w)?.w;
  if(base&&!b)return{world:{...base,things:[...new Set(a.t)].slice(0,5)},how:'matched'};
  const m=blend([...new Set(t3)],o,base?{scene:base.scene}:{});if(base)m.pic=base.pic;return{world:base?{...m,sky:base.sky,floor:base.floor,type:base.type,main:b?.w?.main||base.main,name:base.name,line:base.line,item:base.item}:m,how:base?'matched':'near'}}
 const ai=await askAI(t);if(ai?.stop)return{stop:true};
 if(ai?.words){const f=[...new Set(ai.words.slice(0,8).map(w=>find([norm(String(w)),...norm(String(w)).split(' ')],o)[0]).filter(Boolean))];if(f.length>1)return{world:blend(f,o,ai),how:'ai'}}
 return{world:blend(['sparkles','light-bulb','rocket','artist-palette','headphone'],o,{scene:'room'}),how:'starter'}};
/* ---- drawing it ---- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))},lum=h=>{const c=rgb(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]},on=h=>lum(h)>.179?'#161513':'#ffffff';
/* One set of pictures per interest. Anything that isn't on the list gets the set for its setting. */
const PX=window.PICTURES,set=w=>PX.worlds[w.pic]||PX.worlds['scene-'+w.scene]||PX.worlds['scene-room'],svg=n=>`<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${PX.icons[n]||''}</svg>`;
/* k is how far each layer moves with the page: far things move less, near things more */
const DEPTH=[['bk',.05],['o o1',.1],['o o2',.18],['o o3',.24],['o o4',.42]];
const site=$('#site');
const draw=async world=>{const[pic,i1,i2]=set(world),w={...world,sky:PX.dark[pic]},urls=['pics/'+pic+'.webp',...(PX.objects[pic]||[]).slice(0,4).map((n,i)=>'pieces/'+n+(i?'-s':'')+'.webp')].map(u=>ROOT+u);await Promise.all(urls.map(u=>{const im=new Image;im.src=u;return Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,2500))])}));return()=>{
 const dark=lum(w.sky)<.16,page=dark?mix(w.sky,'#000000',.12):mix(w.sky,'#ffffff',.62),b=document.body;
 let main=dark&&PX.vivid[pic]||dark&&lum(w.main)<.17&&PX.glow[pic]||w.main;if(!dark&&lum(main)>.42)main=mix(main,'#000000',.35);while(dark&&lum(main)<.3)main=mix(main,'#ffffff',.2);
 const v={page,fg:dark?'#ffffff':'#161513',soft:dark?'#d5d3e4':'#4a4843',main,bfg:on(main),tint:dark?mix(w.sky,'#ffffff',.9):mix(w.sky,'#ffffff',.72),deep:dark?w.sky:mix(main,'#000000',.62),card:dark?mix(w.sky,'#ffffff',.07):'#ffffff'};
 for(const k in v)b.style.setProperty('--'+k,v[k]);b.dataset.type=w.type;
 const layers=document.createElement('div');layers.innerHTML=urls.map((u,i)=>i?`<button type="button" class="${DEPTH[i][0]}${i===1&&(PX.tall||[]).includes(pic)?' tall':''}" data-k="${DEPTH[i][1]}" tabindex="-1" aria-hidden="true"><i><img src="${u}" alt=""></i></button>`:`<img class="bk" data-k="${DEPTH[0][1]}" src="${u}" alt="">`).join('');
 const ph=$('.ph',site).cloneNode(false);ph.append(...$('.ph',site).childNodes);site.replaceChildren(...layers.childNodes,ph,$('#want'));move();
 $('.ics',site).innerHTML=[[i1,'Topics'],['calendar-dots','Plan'],[i2,'Practise'],['trophy','Progress']].map(([i,t])=>`<li>${svg(i)}${t}</li>`).join('');
 $('.nm',site).textContent=w.name;$('.ln',site).textContent=w.line;$('.qq',site).textContent=`Share 60 ${w.item} in the ratio 2\u00a0:\u00a03. How big is the larger share?`;
 $$('.ans button',site).forEach(x=>x.className='');$('output',site).textContent='';$('.bar i',site).style.width='34%';$('.pc',site).textContent='33 of 97 topics done';site.classList.remove('won');site.dataset.ready=1;
 $$('.fl img[data-p]').forEach(e=>{const n=+e.dataset.p,b=e.parentElement.matches('.s0,.h0');e.src=b?urls[1+n].replace('-s.','.'):urls[1+n]});$('#start .bg').src=urls[0];LOOK={page,card:v.card,soft:v.soft,things:urls.slice(1).map(u=>u.replace(ROOT,''))};drift()}};
/* the objects further down: only the ones on screen move */
let LOOK={},due=0;const near2=new Set,watch=new IntersectionObserver(l=>{l.forEach(x=>x.isIntersecting?near2.add(x.target):near2.delete(x.target));drift()},{rootMargin:'120px'});
function drift(){if(due||calm||!near2.size)return;due=requestAnimationFrame(()=>{due=0;const H=innerHeight/2;[...near2].map(e=>{const r=e.parentElement.getBoundingClientRect();return[e,(r.top+r.height/2-H)*e.dataset.k2]}).forEach(([e,y])=>{e.style.transform=`translate3d(0,${Math.max(-40,Math.min(12,y)).toFixed(1)}px,0)`})})}
$$('.fl').forEach(e=>watch.observe(e));addEventListener('scroll',drift,{passive:true});
/* depth: at most one small move per frame, and only while the preview is on screen */
let seen=true,wait=0,mx=0,my=0;
function move(){if(wait||calm)return;wait=requestAnimationFrame(()=>{wait=0;if(!seen)return;const y=site.getBoundingClientRect().top;$$('[data-k]',site).forEach(e=>{const k=+e.dataset.k;e.style.transform=`translate3d(${(-mx*k*110).toFixed(1)}px,${(Math.max(-110,Math.min(18,y*k))-my*k*70).toFixed(1)}px,0)`})})}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;site.classList.toggle('off',!seen);move()}).observe(site);addEventListener('scroll',move,{passive:true});
if(matchMedia('(hover:hover)').matches)$('#top').addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;move()});
site.addEventListener('click',e=>{const o=e.target.closest('.o');if(o&&!calm)$('i',o).animate([{transform:'none'},{transform:'translateY(-24px) rotate(-14deg) scale(1.08)'},{transform:'translateY(4px) rotate(6deg)'},{transform:'none'}],{duration:700,easing:'ease-out'})});
$$('.ans button',site).forEach(b=>b.onclick=()=>{if(site.classList.contains('won'))return;const ok=b.textContent==='36';b.className=ok?'yes':'no';$('output',site).textContent=ok?'Yes! 60 ÷ 5 = 12, and 3 × 12 = 36.':'Not yet. 2 + 3 makes 5 equal parts.';if(ok){site.classList.add('won');$('.bar i',site).style.width='35%';$('.pc',site).textContent='34 of 97 topics done';$$('.o',site).forEach((o,i)=>calm||setTimeout(()=>o.click(),i*70))}});
const OWN={fox:/fox/,wildlife:/lion|animal|safari|zoo|wildlife/,farm:/sheep|lamb|farm/,bird:/owl|bird/,insects:/butterfl|insect|bug/,ocean:/dolphin|ocean|sea/,rabbit:/rabbit|bunn/},odd=(w,t)=>{const r=OWN[set(w)[0]];return!!r&&!r.test(norm(t))};
/* ---- the form ---- */
const form=$('#try'),box=$('#likes'),msg=$('#said'),go=$('button',form);let run=0;
const show=async(text,from,first)=>{const me=++run;form.classList.add('busy');site.classList.add('busy');msg.textContent=first?'':'Building it now…';
 const t0=Date.now(),r=await make(text);if(me!==run)return;
 if(r.stop){form.classList.remove('busy');site.classList.remove('busy');msg.textContent='Let’s try something else. What do they love doing?';return}
 const put=await draw(r.world);if(!first)await new Promise(k=>setTimeout(k,Math.max(0,500-(Date.now()-t0))));if(me!==run)return;
 form.classList.remove('busy');site.classList.remove('busy');
 const done=()=>{put();if(first)return;try{sessionStorage.setItem('preview-look',JSON.stringify({likes:text.trim().slice(0,40),main:getComputedStyle(document.body).getPropertyValue('--main').trim(),type:r.world.type,...LOOK}))}catch{}msg.textContent=/starter|near|ai/.test(r.how)||odd(r.world,text)?'We’d design this one specially for them. Here’s a taste of how it could feel.':'There it is. Tap the pictures, or try the question.';document.body.classList.add('made')};
 const view=()=>{if(!first&&innerWidth<820)site.scrollIntoView({block:'start',behavior:'auto'})};
 if(first||calm||!document.startViewTransition){done();view();return}
 const a=from.getBoundingClientRect(),x=a.left+a.width/2,y=innerWidth<820?innerHeight*.35:a.top+a.height/2,vt=document.startViewTransition(()=>{done();view()});
 vt.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))}px at ${x}px ${y}px)`]},{duration:750,easing:'cubic-bezier(.3,0,.15,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})};
form.addEventListener('submit',e=>{e.preventDefault();if(!box.value.trim()){msg.textContent='Type something they love first.';box.focus();return}box.blur();show(box.value,go)});
box.addEventListener('focus',objects,{once:true});$$('#eg button').forEach(b=>b.onclick=()=>{box.value=b.textContent;show(b.textContent,b)});
window.previewTest={make,show,objects};show(box.dataset.start||'dinosaurs',go,true);
/* the three real demos, one at a time */
const pick=$$('.pick button');pick.forEach(x=>x.onclick=()=>pick.forEach(y=>{y.setAttribute('aria-pressed',y===x);$('#d-'+y.dataset.w).classList.toggle('on',y===x)}));
}
