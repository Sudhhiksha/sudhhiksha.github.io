/* ===== Partner recap case study: canvas layout, pm2 minimal flow like PMS, Launchpad, AUM and Onboarding ===== */
(function(){
if(typeof CASES==='undefined'||typeof punchyHTML!=='function'||!CASES.engagement)return;
const C=CASES.engagement;
Object.assign(C,{
  cvKick:'Concept, visual design and motion',
  cvDim:'18 slides · one universe · ready to post',
  principles:[['One number per slide','Every slide holds a single number and one line of meaning.'],['Metaphor matches meaning','Steady fixed deposits became Jupiter. Tax-saving NPS became Saturn’s rings.'],['Partner first','Every slide carries the partner’s own name and ARN.'],['Made to be posted','9:16 images, ready for stories and feeds.'],['End on identity','The last slide reads like a badge, not a chart.']],
  worlds:[['Orders','A cluster of galaxies','Hundreds of orders “came together to shape your wealth universe”'],['New clients','A constellation','New faces joining the partner’s sky'],['Top client','The Sun','The biggest star of the year'],['Busiest month','Mercury','Peak activity “at Mercury speed”'],['AUM','Earth','“Full of life”, the world everything else orbits'],['Biggest SIP and lumpsum','The Moon','Moonshot investments'],['Fixed deposits','Jupiter','“Big, steady, dependable”'],['NPS','Saturn','“Rings of smart tax savings”'],['SIF','Neptune','“Where only a few venture”']],
  shipped:['An 18-slide recap in four acts, played like stories','A world for every metric, from galaxies to Saturn','Three investor types to close the story','Share-ready 9:16 slides and a home-screen banner']
});
const ID='engagement';
const LAYERS=[['rc-why','Why'],['rc-idea','The idea'],['rc-arc','Story arc'],['rc-bet','The bet'],['rc-worlds','Metric to world'],['rc-moves','Key decisions'],['rc-role','My role'],['rc-results','Impact']];
const ICO=['<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10 12h4"/>','<circle cx="12" cy="12" r="5"/><path d="M3 12c3-3 15-3 18 0"/>','<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-4 12.5-4 14 0"/>','<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>','<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>'];
const fr=(id,n,label,h,sub,body,band='')=>`<section class="cv-fr" id="${id}"><span class="cv-fl mono">Frame ${n} · ${label}</span>${band}<h2 class="cv-h">${h}</h2>${sub?`<p class="cv-sub">${sub}</p>`:''}${body}</section>`;
const ph=(s,a)=>`<figure class="cv-ph"><img src="${s}" alt="${a}" loading="lazy"></figure>`;
const pl=(s,a)=>`<figure class="lp-pl"><img src="${s}" alt="${a}" loading="lazy" decoding="async"></figure>`;
const fl=(f,p,j)=>`<img class="cv-flt ${p}" style="--j:${j}" src="img/rc/s/${f}.webp" alt="" loading="lazy">`;
const FLT=[];
const bcard=(p,i)=>`<div class="cv-bc"><span class="cv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[i]}</svg><em class="mono">${String(i+1).padStart(2,'0')}</em></span><b>${p[0]}</b><p>${p[1]}</p></div>`;
const TAKE=t=>`<aside class="pm-take rc-take"><span class="mono">The takeaway</span><p>${t}</p></aside>`;
function html(rt,k,nx){const c=C;let n=0;const N=()=>String(++n).padStart(2,'0');const P=c.principles;
  return `<div class="cv rc pm2" style="--gold:#4B3A9E">
  <aside class="cv-layers" aria-label="Case study sections"><div class="cv-lh"><span class="on">Layers</span><span>Assets</span></div><p class="cv-pg mono">Page · Partner recap</p><ul>${LAYERS.map(([id,t])=>`<li><a href="#${id}" data-cv="${id}"><i>#</i>${t}</a></li>`).join('')}</ul></aside>
  <div class="cv-main">
  ${fr('rc-why',N(),'Why','A great year, buried in a dashboard','A partner’s year lives in rows of numbers: AUM, orders, new clients, SIPs. They could see them any day, but nothing marked the year or made it feel earned.',`<div class="cv-grid g3 pm-lite">${c.before.map(([i,h,p])=>`<div class="cv-card"><span class="mono">${i}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`+TAKE('The question wasn’t how to show partners their numbers. It was how to turn a year of work into something they’d be proud to post.'))}

  ${fr('rc-idea',N(),'The idea','Map every metric to the sky','Every metric got a celestial body whose character matches what the number means, so the whole year reads as one story.',`<div class="rc-strip">${['sl-orders','sl-clients','sl-sun','sl-earth','sl-saturn'].map((s,i)=>`<img src="img/rc/s/${s}.webp" alt="" loading="lazy" style="--r:${(i-2)*3}deg">`).join('')}</div>`)}

  ${fr('rc-arc',N(),'Story arc',c.flow.h,c.flow.sub,`<ol class="au-steps rc-steps">${c.flow.steps.map((s,i)=>`<li><span class="mono">Act ${i+1}</span><b>${s}</b></li>`).join('')}</ol><p class="rc-pull">One number. One world. One line.</p>`)}

  ${fr('rc-bet',N(),'The bet','Their year, written in the stars','Five rules shaped every slide.',`<div class="cv-bento"><div class="cv-bcol">${bcard(P[0],0)}${bcard(P[1],1)}</div><div class="cv-bmid rc-mid"><figure class="rc-card"><img src="img/rc/s/p-protector.webp" alt="The Protector investor type slide" loading="lazy"></figure><img class="cv-bfl a rc-a" src="img/rc/s/sl-earth.webp" alt="" loading="lazy"><img class="cv-bfl b rc-b" src="img/rc/s/p-creator.webp" alt="" loading="lazy"></div><div class="cv-bcol r">${bcard(P[2],2)}${bcard(P[3],3)}${bcard(P[4],4)}</div></div>`)}

  ${fr('rc-worlds',N(),'Metric to world','Every number gets its own world','Nine metrics, nine worlds, each with its own line.',`<ol class="rc-ws">${c.worlds.map(([m,w,y],i)=>`<li><span class="mono">${String(i+1).padStart(2,'0')}</span><b>${m}</b><em>${w}</em><p>${y}</p></li>`).join('')}</ol>`)}

  ${fr('rc-moves',N(),'Key decisions','How a spreadsheet became a universe','The calls that turned rows of numbers into a story partners wanted to share.',c.moves.map((m,i)=>`<div class="cv-move ${i%2?'alt':''}"><div class="cv-mt"><span class="mono">${m.n}${m.gif?' · Animated':''}</span><h3>${m.h}</h3><p>${m.p}</p></div><div class="cv-mv lp-mv ${m.frame==='phone'?'au-phmv':''}">${m.frame==='plain'?pl(m.img,m.alt):ph(m.img,m.alt)}${(FLT[i]||[]).map(([f,p],j)=>fl(f,p,j)).join('')}</div></div>`).join(''))}

  ${fr('rc-role',N(),'My role','From the theme to the last pixel of motion','I owned the recap end to end, from the first concept to the final motion.',`<ol class="lp-checks rc-chain">${c.owned.map((o,i)=>`<li><span class="mono">${i+1}</span>${o}</li>`).join('')}</ol>`)}

  ${fr('rc-results',N(),'Impact','What happened after launch','Partners didn’t just open the recap. They posted it, with their own name on it.',`<ul class="lp-shipd">${c.shipped.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pm-res">${c.impact.map(([v,t])=>`<div class="pm-row"><b>${v}</b><p>${t}</p></div>`).join('')}</div><blockquote class="cv-line">${c.line}</blockquote><p class="cv-fine mono">${c.note}</p>`).replace('<section class="cv-fr"','<section class="cv-fr pm-dark"')}

  <a class="cv-next" href="#route-${nx.id}" data-cursor="next"><span class="mono">Up next · ${nx.code}</span><b>${nx.title} →</b></a>
  </div></div>`}
function init(){const root=document.querySelector('.sheet .cv.rc');if(!root||root.dataset.init)return;root.dataset.init=1;const sc=root.closest('.sheet');
  const hero=document.querySelector('#sheet .cx-hero');if(hero&&!hero.querySelector('.rc-sky')){hero.classList.add('rc-stars');const k=document.createElement('div');k.className='rc-sky';k.setAttribute('aria-hidden','true');k.innerHTML='<i></i><i></i><i></i>';hero.prepend(k)}
  const links=[...root.querySelectorAll('.cv-layers a')];
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.cv);if(t)sc.scrollTo({top:t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-70,behavior:'smooth'})}));
  const fs=LAYERS.map(([id])=>root.querySelector('#'+id)).filter(Boolean);
  const spy=()=>{if(!root.isConnected){sc.removeEventListener('scroll',spy);return}let cur=fs[0];const y=sc.getBoundingClientRect().top+140;fs.forEach(f=>{if(f.getBoundingClientRect().top<=y)cur=f});links.forEach(a=>a.parentElement.classList.toggle('sel',a.dataset.cv===cur.id))};
  sc.addEventListener('scroll',spy,{passive:true});spy();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:sc,threshold:.12});
  root.querySelectorAll('.cv-fr').forEach(f=>io.observe(f))}
const _p=punchyHTML;
punchyHTML=function(rt,k,nx){if(rt.id===ID){requestAnimationFrame(()=>requestAnimationFrame(init));return html(rt,k,nx)}return _p(rt,k,nx)};
const st=document.createElement('style');st.id='rc-css';st.textContent=`
.cv.rc .cv-ic{background:radial-gradient(circle at 35% 30%,#9C8CF0,#4B3A9E 62%,#141033 120%);box-shadow:0 10px 24px -10px rgba(75,58,158,.7),inset 0 -3px 6px rgba(0,0,0,.14)}
.cv.rc .cv-bc:hover{border-color:#4B3A9E}
.cv.rc .rc-mid{background:radial-gradient(70% 50% at 30% 20%,rgba(120,150,255,.35),transparent 60%),radial-gradient(60% 50% at 80% 85%,rgba(200,140,60,.3),transparent 60%),#07081A;place-items:center;padding:36px 0}
.rc-card{margin:0;width:50%;max-width:200px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.6))}.rc-card img{display:block;width:100%;height:auto}
.cv.rc .cv-bfl.rc-a{width:34%;left:3%;top:8%;right:auto;transform:rotate(-8deg)}.cv.rc .cv-bfl.rc-b{width:34%;right:3%;left:auto;top:auto;bottom:6%;transform:rotate(8deg)}
.rc-strip{display:flex;justify-content:center;align-items:flex-end;margin:clamp(28px,3.4vw,44px) 0 0;padding:clamp(28px,4vw,56px) 10px;border-radius:20px;background:radial-gradient(70% 90% at 50% 100%,rgba(110,90,230,.35),transparent 70%),radial-gradient(1px 1px at 40px 30px,#fff,transparent),radial-gradient(1px 1px at 160px 90px,rgba(255,255,255,.6),transparent),#07081A;background-size:100% 100%,220px 140px,220px 140px,auto}
.rc-strip img{width:18%;max-width:170px;margin:0 -1.2%;border-radius:12px;transform:rotate(var(--r)) translateY(calc(var(--r)*var(--r)/9*1px));box-shadow:0 24px 40px -18px rgba(0,0,0,.8);transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.rc-strip img:hover{transform:translateY(-10px) scale(1.04);z-index:2}
.au-steps{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.au-steps li{position:relative;border:1px solid var(--ln);border-radius:14px;padding:16px;background:#fff;display:flex;flex-direction:column;gap:8px}
.au-steps li:not(:last-child)::after{content:"→";position:absolute;right:-11px;top:50%;transform:translateY(-50%);width:20px;height:20px;display:grid;place-items:center;background:#fff;border:1px solid var(--ln);border-radius:50%;font-size:11px;z-index:1}
.au-steps b{font-size:15.5px;line-height:1.35;font-weight:600}
.cv.rc .rc-steps .mono,.cv.rc .rc-steps li:not(:last-child)::after{color:#4B3A9E}.cv.rc .rc-steps .mono{font-size:11px}
.rc-pull{margin:26px 0 0;font-family:"League Gothic",Anton,Impact,sans-serif;font-size:clamp(30px,3.4vw,46px);line-height:1;text-transform:uppercase;color:#4B3A9E}
.rc-ws{list-style:none;margin:clamp(28px,3.4vw,44px) 0 0;padding:0}
.rc-ws li{display:grid;grid-template-columns:44px minmax(0,1fr) minmax(0,1fr) minmax(0,1.4fr);gap:18px;align-items:baseline;padding:16px 0;border-top:1px solid var(--ln)}
.rc-ws li:last-child{border-bottom:1px solid var(--ln)}
.rc-ws .mono{font-size:12px;color:#4B3A9E}.rc-ws b{font-size:17px}.rc-ws em{font-style:normal;color:#4B3A9E;font-weight:600;font-size:16px}.rc-ws p{margin:0;color:var(--mut);font-size:15px;line-height:1.5}
@media(max-width:760px){.rc-ws li{grid-template-columns:36px 1fr}.rc-ws em,.rc-ws p{grid-column:2}}
.cv.rc .cv-mv{background:radial-gradient(80% 80% at 50% 30%,rgba(110,90,230,.35),transparent 70%),#07081A;border-radius:16px}
.cv.rc .au-phmv{display:flex;gap:16px;justify-content:center}.cv.rc .au-phmv .cv-ph{max-width:230px}
.cv.rc .lp-mv .cv-flt.bl[src*="banner"]{width:62%;left:2%;bottom:10%}
.cv.rc #rc-moves .cv-move{grid-template-columns:1fr!important;gap:clamp(24px,3vw,40px);margin-top:clamp(64px,8vw,112px);align-items:start}
.cv.rc #rc-moves .cv-move:first-of-type{margin-top:clamp(32px,4vw,52px)}
.cv.rc #rc-moves .cv-move .cv-mt,.cv.rc #rc-moves .cv-move .cv-mv{order:0!important;grid-column:1!important}
.cv.rc #rc-moves .cv-mt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:clamp(24px,4vw,64px);row-gap:0;align-items:start}
.cv.rc #rc-moves .cv-mt .mono,.cv.rc #rc-moves .cv-mt h3{grid-column:1}.cv.rc #rc-moves .cv-mt h3{margin-top:10px}
.cv.rc #rc-moves .cv-mt p{grid-column:2;grid-row:1/3;max-width:46ch;margin:0}
.cv.rc #rc-moves .cv-mv{padding:clamp(28px,4.5vw,64px)}
.cv.rc #rc-moves .au-phmv .cv-ph{max-width:300px}
.cv.rc #rc-moves .lp-pl{max-width:960px;margin:0 auto}
@media (max-width:760px){.cv.rc #rc-moves .cv-mt{grid-template-columns:1fr}.cv.rc #rc-moves .cv-mt p{grid-column:1;grid-row:auto;margin-top:12px}.cv.rc #rc-moves .cv-mv{padding:20px}}
.cv.rc .rc-chain{margin-top:28px}.cv.rc .rc-chain li .mono{background:#EEEAFB;color:#4B3A9E}
.cv.rc.pm2 .pm-take{background:linear-gradient(135deg,#6A57D6,#2A1F6E);box-shadow:0 24px 50px -26px rgba(42,31,110,.7)}
.cv.rc.pm2 .pm-dark .pm-row b{color:#C9C0FF}
.cv.rc.pm2 .lp-shipd li{color:#DDD8F5}
.lp-shipd{list-style:none;margin:28px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.lp-shipd li{font-size:13.5px;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 14px}
#sheet .cx-hero.rc-stars{background:radial-gradient(60% 50% at 80% 15%,rgba(110,90,230,.32),transparent 70%),radial-gradient(50% 45% at 10% 85%,rgba(70,110,255,.2),transparent 70%),radial-gradient(45% 35% at 95% 95%,rgba(200,140,60,.14),transparent 70%),#05060F}
.rc-sky{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.rc-sky i{position:absolute;inset:-10%;background-repeat:repeat}
.rc-sky i:nth-child(1){background-image:radial-gradient(1px 1px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 120px 80px,rgba(255,255,255,.7),transparent),radial-gradient(1px 1px at 200px 160px,rgba(255,255,255,.5),transparent),radial-gradient(1px 1px at 60px 210px,rgba(201,192,255,.8),transparent);background-size:240px 240px;opacity:1}
.rc-sky i:nth-child(2){background-image:radial-gradient(1.5px 1.5px at 70px 50px,#fff,transparent),radial-gradient(1.5px 1.5px at 300px 260px,rgba(201,192,255,.9),transparent),radial-gradient(1px 1px at 180px 340px,#fff,transparent);background-size:380px 380px;animation:rcsky 5s ease-in-out infinite}
.rc-sky i:nth-child(3){background-image:radial-gradient(2px 2px at 140px 120px,#fff,transparent),radial-gradient(2px 2px at 460px 400px,rgba(255,236,200,.9),transparent);background-size:560px 560px;animation:rcsky 7s ease-in-out -2s infinite}
@keyframes rcsky{50%{opacity:.2}}
@media (prefers-reduced-motion:reduce){.rc-sky i{animation:none!important}}
@media (max-width:900px){.au-steps{grid-template-columns:1fr 1fr}.au-steps li::after{display:none}}
@media (max-width:700px){.rc-strip img{width:22%}.rc-strip img:nth-child(1),.rc-strip img:nth-child(5){display:none}}
@media (max-width:600px){.au-steps{grid-template-columns:1fr}}
`;document.head.appendChild(st);
})();
