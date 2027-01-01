/* ===== Case study intro: full-bleed hero with a loader, title reveal and scroll parallax ===== */
(function(){
if(typeof CASES==='undefined'||typeof punchyHTML!=='function')return;
const BG={pms:'#F3F1EC'};const FULL={pms:1,'aum-share':1,launchpad:1,empanelment:1,engagement:1,'zero-board':1};const NEO={pms:1,launchpad:1,'aum-share':1,engagement:1,empanelment:1,transaction:1,'zero-board':1};
const IMG={pms:'img/pms/cover-hero.webp?v=3','zero-board':'img/zb/cover-hero3.webp?v=2','aum-share':'img/aum/cover-hero.webp',launchpad:'img/lp/cover-laptop.webp',engagement:'img/rc/cover-hero.webp',transaction:'img/tx/cover.webp',empanelment:'img/cs/cover-hero2.webp'};
const esc=s=>String(s==null?'':s).replace(/<[^>]*>/g,'');
function year(c){const m=esc(c&&c.eyebrow).match(/(20\d\d)(?!.*20\d\d)/);return m?m[1]:''}
const FLOATS={transaction:{phone:'img/tx/flow-still.webp',dir:'img/tx/s/',items:[['row-signed','tl','width:58%;left:-30%;top:12%'],['empty','tr','width:36%;right:-14%;top:4%'],['prospect','bl','width:58%;left:-30%;bottom:16%'],['msg-rejected','br','width:54%;right:-16%;bottom:8%']]},_empanelment:{web:'img/cs/hd/entry-new.webp',dir:'img/cs/s/',items:[['docs','tr','width:30%;right:-6%;top:-6%'],['steps','tl','width:30%;left:-8%;top:54%'],['otp-err','br','width:40%;right:-6%;bottom:-6%'],['help','mr','width:7%;right:30%;top:66%']]},_engagement:{phone:'img/rc/story-still.webp',dir:'img/rc/s/',items:[['sl-sun','tl','width:27%;left:-16%;top:8%'],['p-protector','tr','width:27%;right:-16%;top:4%'],['banner','bl','width:58%;left:-26%;bottom:10%'],['sl-saturn','br','width:25%;right:-12%;bottom:4%']]},_pms:{phone:'img/pms/tracker-still.webp',dir:'img/pms/s/',items:[['portfolio','tl'],['banner','tr'],['donut','mr'],['pdfs','br']]},'_aum-share':{phone:'img/aum/flow-still.webp',dir:'img/aum/s/',items:[['card-light','tl','width:30%;left:-12%;top:14%'],['strip','tr','width:58%;right:-22%;top:10%'],['card-trend','mr','width:28%;right:-14%;top:36%'],['aumbars','br','width:50%;right:-16%;bottom:8%']]},_launchpad:{web:'img/lp/board.webp',dir:'img/lp/s/',items:[['card-bank','tl'],['pills','tr'],['card-active','mr'],['bulkbar','br']]}};
function stage(F){return `<div class="cx-media cx-stage${F.web?' is-web':''}"><div class="cx-st">${F.web?`<div class="cx-win"><i aria-hidden="true"></i><img src="${F.web}" alt="" decoding="async" fetchpriority="high"></div>`:`<div class="cx-phone"><img src="${F.phone}" alt="" decoding="async" fetchpriority="high"></div>`}${F.items.map(([n,p,s],i)=>`<span class="cx-fw ${p}" style="--i:${i};${s||''}"><img src="${F.dir}${n}.webp" alt="" decoding="async"></span>`).join('')}</div></div>`}
function hero(rt){const c=CASES[rt.id]||{};const src=IMG[rt.id]||c.coverImg||(c.heroShots||[])[0];if(!src)return'';
  const tags=(rt.meta||[]).filter(t=>!/shipped|summited/i.test(t)).slice(0,3);const yr=year(c);
  const words=esc(rt.title).split(' ');const neo=NEO[rt.id];const chip=neo&&c.cvKick?c.cvKick:yr;
  const more=neo?`<div class="cx-more">${c.cvDim?`<p class="cx-dim">${c.cvDim}</p>`:''}${(c.meta||[]).length?`<dl class="cx-meta">${c.meta.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`:''}</div>`:'';
  const bg=BG[rt.id]||c.tint||'#F3F1EC';
  return `<section class="cx-hero cx-light${NEO[rt.id]?' cx-neo':''}${FULL[rt.id]?' cx-full':''}" style="--bg:${bg}" aria-label="${esc(rt.title)}"><i class="cx-bar" aria-hidden="true"></i>${neo?`<h1 id="sheetTitle" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);margin:0">${esc(rt.title)}</h1>`:''}
    ${FLOATS[rt.id]?stage(FLOATS[rt.id]):`<div class="cx-media"><img src="${src}" alt="" decoding="async" fetchpriority="high"></div>`}<div class="cx-shade" aria-hidden="true"></div>
    <div class="cx-copy">${neo&&c.eyebrow?`<p class="cx-eb">${c.eyebrow}</p>`:''}${chip?`<span class="cx-yr"><i></i>${chip}</span>`:''}
      <p class="cx-title" aria-hidden="true">${words.map((w,i)=>`<span class="cx-w"><span style="--d:${i}">${w}</span></span>`).join(' ')}</p>
      ${more}<div class="cx-tags">${tags.map(t=>`<span>${t}</span>`).join('')}</div></div>
    <button class="cx-down" type="button" aria-label="Scroll to the case study"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button></section>`}
function wrap(fn){return function(rt,k,nx){const h=hero(rt);const body=fn(rt,k,nx);if(!h)return body;requestAnimationFrame(()=>requestAnimationFrame(init));return h+`<div class="cx-body">${body}</div>`}}
punchyHTML=wrap(punchyHTML);
if(typeof caseHTML==='function')caseHTML=wrap(caseHTML);
let sc,hs,raf=0;
function onScroll(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(!hs||!hs.isConnected){sc&&sc.classList.remove('cx-over');return}
  const h=hs.offsetHeight,y=sc.scrollTop,p=Math.min(1,Math.max(0,y/h));hs.style.setProperty('--p',p.toFixed(3));sc.classList.toggle('cx-over',y<h-70&&(!hs.classList.contains('cx-light')||hs.classList.contains('cx-neo')))})}
function init(){sc=document.getElementById('sheet');hs=sc&&sc.querySelector('.cx-hero');if(!hs||hs.dataset.init)return;hs.dataset.init=1;
  if(!hs.classList.contains('cx-light')||hs.classList.contains('cx-neo'))sc.classList.add('cx-over');hs.classList.add('go');
  const img=hs.querySelector('img');const ready=()=>hs.classList.add('ld');if(img.complete)ready();else{img.addEventListener('load',ready,{once:true});img.addEventListener('error',ready,{once:true});setTimeout(ready,2500)}
  hs.querySelector('.cx-down').addEventListener('click',()=>sc.scrollTo({top:hs.offsetHeight-60,behavior:'smooth'}));
  if(!sc.dataset.cx){sc.dataset.cx=1;sc.addEventListener('scroll',onScroll,{passive:true})}onScroll()}
const st=document.createElement('style');st.id='cx-css';st.textContent=`
#sheet{overflow-x:hidden}
#sheet .cx-hero{position:sticky;top:0;z-index:0;height:100svh;min-height:520px;margin:-61px 0 0;width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;background:#0B0B0D;color:#fff;--p:0}
#sheetBody.is-case:has(>.cx-hero){overflow:visible}
.cx-media{position:absolute;inset:0;transform:translateY(calc(var(--p)*18%)) scale(calc(1 + var(--p)*.06))}
.cx-media img{width:100%;height:100%;object-fit:cover;object-position:50% 40%;display:block;opacity:0;transform:scale(1.12);filter:brightness(.35) saturate(.9);transition:opacity 1.1s ease,transform 1.8s cubic-bezier(.2,.8,.2,1),filter 1.6s ease}
.cx-hero.ld .cx-media img{opacity:1;transform:scale(1);filter:brightness(.92) saturate(1)}
.cx-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,8,10,.45) 0%,rgba(8,8,10,0) 22%,rgba(8,8,10,0) 45%,rgba(8,8,10,.78) 100%);opacity:calc(1 + var(--p)*.4)}
.cx-hero::after{content:"";position:absolute;inset:0;background:#0B0B0D;opacity:calc(var(--p)*.55);pointer-events:none}
.cx-bar{position:absolute;left:0;top:0;height:3px;width:100%;z-index:5;background:#D0443F;transform-origin:0 50%;transform:scaleX(0)}
.cx-hero.go .cx-bar{animation:cxbar 1.5s cubic-bezier(.65,0,.25,1) forwards}
@keyframes cxbar{0%{transform:scaleX(0);opacity:1}75%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
.cx-copy{position:absolute;left:clamp(20px,4vw,56px);right:clamp(20px,4vw,56px);bottom:clamp(28px,6vh,64px);z-index:2;transform:translateY(calc(var(--p)*-40px));opacity:calc(1 - var(--p)*1.6)}
.cx-yr{align-self:flex-start;width:fit-content;display:inline-flex;align-items:center;gap:8px;font:500 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.08em;padding:6px 10px;border-radius:999px;background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;transform:translateY(8px);transition:opacity .6s ease .7s,transform .6s cubic-bezier(.2,.8,.2,1) .7s}
.cx-yr i{width:6px;height:6px;border-radius:50%;background:#D0443F}
.cx-title{margin:14px 0 0;font-family:"Instrument Sans",Inter,sans-serif;font-weight:500;font-size:clamp(44px,7.2vw,112px);line-height:.98;letter-spacing:-.035em;max-width:14ch}
.cx-w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.06em}
.cx-w>span{display:inline-block;transform:translateY(105%);transition:transform 1s cubic-bezier(.2,.8,.2,1) calc(.55s + var(--d)*.08s)}
.cx-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px;opacity:0;transform:translateY(8px);transition:opacity .6s ease 1.1s,transform .6s cubic-bezier(.2,.8,.2,1) 1.1s}
.cx-tags span{font-size:13px;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.cx-hero.go .cx-w>span{transform:none}.cx-hero.go .cx-yr,.cx-hero.go .cx-tags{opacity:1;transform:none}
.cx-down{all:unset;cursor:pointer;position:absolute;right:clamp(20px,4vw,56px);bottom:clamp(28px,6vh,64px);z-index:3;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;border:1px solid rgba(255,255,255,.3);opacity:0;transition:opacity .6s ease 1.4s,background .2s}
.cx-down svg{width:18px;height:18px;animation:cxbob 2.2s ease-in-out 2s infinite}
.cx-down:hover{background:rgba(255,255,255,.12)}.cx-down:focus-visible{outline:2px solid #fff;outline-offset:3px}
.cx-hero.go .cx-down{opacity:calc(1 - var(--p)*3)}
@keyframes cxbob{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}
#sheet .cx-body{position:relative;z-index:1;background:var(--paper,#fff);border-radius:22px 22px 0 0;box-shadow:0 -30px 60px -30px rgba(0,0,0,.35);padding-top:28px;width:100vw;margin-left:calc(50% - 50vw)}
#sheet .cx-body>.dp,#sheet .cx-body>.cs,#sheet .cx-body>div:not(.cv){max-width:1040px;margin-left:auto;margin-right:auto;padding-left:clamp(0px,2vw,40px);padding-right:clamp(0px,2vw,40px)}
#sheet .cx-body>.cv{border-radius:22px 22px 0 0}
#sheet.cx-over .sheet-top{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-bottom-color:transparent!important;box-shadow:none!important}
#sheet.cx-over #sheetClose{color:#fff!important}#sheet.cx-over #sheetClose:hover{background:rgba(255,255,255,.14)!important}
#sheet.cx-over #sheetCode{color:rgba(255,255,255,.8)!important;border-color:rgba(255,255,255,.22);background:rgba(255,255,255,.08)}
#sheet .sheet-top{transition:background .3s ease,border-color .3s ease}
#sheet .cx-body .cv-hero .cv-cover{display:none}
#sheet .cx-hero.cx-light{background:var(--bg);color:#1A1A1D}
.cx-light .cx-media{left:auto;right:clamp(16px,3vw,48px);top:72px;bottom:40px;width:54%}
.cx-light .cx-media img{object-fit:contain;object-position:50% 50%;filter:none;transform:translateY(24px) scale(.98)}
.cx-light.ld .cx-media img{transform:none;filter:none}
.cx-light .cx-shade{display:none}
.cx-light::after{background:var(--bg)}
.cx-light .cx-copy{right:auto;width:min(42%,620px);top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;padding-top:40px;transform:translateY(calc(var(--p)*-40px))}
.cx-light .cx-title{font-size:clamp(44px,5.8vw,96px);max-width:12ch}
.cx-light .cx-yr,.cx-light .cx-tags span{background:rgba(255,255,255,.65);border:1px solid rgba(20,20,24,.08);color:#1A1A1D}
.cx-light .cx-down{color:#1A1A1D;border-color:rgba(20,20,24,.22)}
.cx-light .cx-down:hover{background:rgba(20,20,24,.06)}
#sheet .cx-hero.cx-neo{background:#07070A;color:#F4F4F2}
.cx-neo::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse at 68% 50%,#000 15%,transparent 72%);mask-image:radial-gradient(ellipse at 68% 50%,#000 15%,transparent 72%)}
.cx-neo::after{background:#07070A}
.cx-neo .cx-media{display:grid;place-items:center;perspective:1800px}
.cx-neo .cx-media img{width:auto;height:auto;max-width:100%;max-height:100%;box-sizing:border-box;padding:30px 10px 10px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:radial-gradient(circle at 16px 15px,#FF5F57 4px,transparent 4.5px),radial-gradient(circle at 32px 15px,#FEBC2E 4px,transparent 4.5px),radial-gradient(circle at 48px 15px,#28C840 4px,transparent 4.5px),#15151B;box-shadow:0 0 0 1px rgba(91,63,214,.35),0 50px 120px -30px rgba(91,63,214,.6),0 30px 60px -30px rgba(0,0,0,.8);transform:perspective(1800px) rotateY(-18deg) rotateX(8deg) translateY(30px) scale(.96)}
.cx-neo.ld .cx-media img{transform:perspective(1800px) rotateY(-10deg) rotateX(4deg);filter:none}
.cx-neo .cx-yr,.cx-neo .cx-tags span{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);color:#F4F4F2}
.cx-neo .cx-down{color:#fff;border-color:rgba(255,255,255,.3)}
.cx-neo .cx-down:hover{background:rgba(255,255,255,.12)}
.cx-neo .cx-title{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.005em;line-height:.86;font-size:clamp(60px,7.6vw,140px);max-width:10ch}
@media (max-width:700px){.cx-neo .cx-title{font-size:clamp(52px,16vw,84px)}}
@media (max-width:900px){.cx-neo.ld .cx-media img{transform:none}}
.cx-eb{margin:0 0 12px;font:500 11px/1.5 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:rgba(244,244,242,.55)}
.cx-more{opacity:0;transform:translateY(8px);transition:opacity .6s ease 1s,transform .6s cubic-bezier(.2,.8,.2,1) 1s}
.cx-hero.go .cx-more{opacity:1;transform:none}
.cx-dim{margin:18px 0 0;font:500 12px/1.5 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.04em;color:#A891F0}
.cx-lede{margin:16px 0 0;font-size:clamp(15px,1.1vw,17px);line-height:1.55;color:rgba(244,244,242,.78);max-width:52ch}
.cx-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 24px;margin:22px 0 0;padding-top:16px;border-top:1px solid rgba(255,255,255,.14)}
.cx-meta dt{font:500 10.5px/1.3 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:rgba(244,244,242,.5)}
.cx-meta dd{margin:5px 0 0;font-size:13.5px;line-height:1.45;color:#F4F4F2}
html.mg #sheet .cx-hero.cx-neo{color:#F4F4F2!important}
html.mg #sheet .cx-neo .cx-title{color:#F4F4F2!important}
html.mg #sheet .cx-neo .cx-yr,html.mg #sheet .cx-neo .cx-tags span{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.18)!important;color:#F4F4F2!important}
html.mg #sheet .cx-neo .cx-down{color:#fff!important;border-color:rgba(255,255,255,.3)!important}
.cx-neo .cx-tags{margin-top:18px}
@media (min-width:901px){.cx-neo .cx-title{font-size:clamp(40px,4.4vw,80px)}.cx-neo .cx-copy{padding-top:72px;padding-bottom:28px}}
@media (max-width:900px){#sheet .cx-hero.cx-neo{position:relative;height:auto;min-height:100svh;padding:76px 20px 40px;box-sizing:border-box}#sheet .cx-neo .cx-media{position:relative;inset:auto;left:auto;right:auto;top:auto;bottom:auto;width:auto;height:auto;transform:none}#sheet .cx-neo .cx-copy{position:relative;left:auto;right:auto;top:auto;bottom:auto;width:auto;margin-top:28px;padding:0;transform:none;opacity:1;display:flex}}
@media (max-width:480px){.cx-meta{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cx-more{transition:none!important;transform:none!important;opacity:1!important}}
@media (max-width:900px){.cx-light .cx-media{left:16px;right:16px;width:auto;top:76px;bottom:auto;height:46%}.cx-light .cx-copy{width:auto;right:20px;top:auto;bottom:36px;padding:0;display:block}}
@media (max-width:700px){.cx-title{font-size:clamp(40px,12vw,64px)}.cx-down{display:none}}
@media (prefers-reduced-motion:reduce){.cx-media,.cx-copy{transform:none!important}.cx-media img,.cx-w>span,.cx-yr,.cx-tags,.cx-down{transition:none!important;transform:none!important;opacity:1!important;filter:none!important}.cx-bar{display:none}.cx-down svg{animation:none}}

#sheet .cx-neo .cx-stage{display:grid;place-items:center}
.cx-st{position:relative;height:min(76%,620px);aspect-ratio:1/1.02}
#sheet .cx-neo .cx-stage img{all:unset;display:block;width:100%;height:auto}
.cx-phone{position:absolute;left:50%;top:50%;height:96%;aspect-ratio:390/844;margin:0;transform:translate(-50%,-46%) scale(.94)!important;opacity:0;border-radius:40px;border:8px solid #18181D;background:#18181D;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 60px 120px -40px rgba(91,63,214,.55),0 40px 80px -40px rgba(0,0,0,.9);transition:opacity 1s ease .2s,transform 1.4s cubic-bezier(.2,.8,.2,1) .2s}
.cx-hero.ld .cx-phone{opacity:1;transform:translate(-50%,-50%)!important}
.cx-fw{position:absolute;display:block;opacity:0;transform:translateY(22px) scale(.95);filter:drop-shadow(0 24px 40px rgba(0,0,0,.55));transition:opacity .8s ease calc(.7s + var(--i)*.14s),transform 1s cubic-bezier(.2,.8,.2,1) calc(.7s + var(--i)*.14s)}
.cx-hero.ld .cx-fw{opacity:1;transform:none}

@keyframes cxflo{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
.cx-fw.tl{width:52%;left:-14%;top:16%}.cx-fw.tr{width:54%;right:-18%;top:8%}.cx-fw.mr{width:26%;right:-16%;top:42%}.cx-fw.br{width:52%;right:-12%;bottom:6%}
@media (max-width:900px){.cx-st{height:auto;width:min(70vw,420px);margin:0 auto}.cx-fw.tl{left:-8%}.cx-fw.tr{right:-8%}.cx-fw.mr{right:-6%}.cx-fw.br{right:-6%}}
@media (prefers-reduced-motion:reduce){.cx-phone,.cx-fw{opacity:1!important;transform:translate(0,0)!important;transition:none!important}.cx-phone{transform:translate(-50%,-50%)!important}.cx-fw img{animation:none!important}}

.is-web .cx-st{height:auto;width:min(100%,760px);aspect-ratio:16/11}
.cx-win{position:absolute;left:50%;top:50%;width:92%;margin:0;transform:translate(-50%,-46%) scale(.95)!important;opacity:0;border-radius:14px;overflow:hidden;background:#15151B;border:1px solid rgba(255,255,255,.14);box-shadow:0 0 0 1px rgba(31,122,69,.35),0 60px 120px -40px rgba(31,164,91,.45),0 40px 80px -40px rgba(0,0,0,.9);transition:opacity 1s ease .2s,transform 1.4s cubic-bezier(.2,.8,.2,1) .2s}
.cx-win>i{display:block;height:26px;background-image:radial-gradient(circle at 16px 13px,#FF5F57 4px,transparent 4.5px),radial-gradient(circle at 32px 13px,#FEBC2E 4px,transparent 4.5px),radial-gradient(circle at 48px 13px,#28C840 4px,transparent 4.5px)}
.cx-hero.ld .cx-win{opacity:1;transform:translate(-50%,-50%)!important}
.is-web .cx-fw.tl{width:32%;left:-6%;top:56%}.is-web .cx-fw.tr{width:26%;right:-2%;top:2%}.is-web .cx-fw.mr{width:30%;right:-8%;top:40%}.is-web .cx-fw.br{width:62%;right:6%;bottom:-6%}
@media (max-width:900px){.is-web .cx-st{width:min(92vw,560px)}}
@media (prefers-reduced-motion:reduce){.cx-win{opacity:1!important;transform:translate(-50%,-50%)!important;transition:none!important}}

#sheet .cx-hero.cx-full .cx-media{position:absolute;inset:0;left:0;right:0;top:0;bottom:0;width:auto;height:auto;display:block;perspective:none}
#sheet .cx-hero.cx-full .cx-media img{width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;object-position:50% 30%;padding:0;border:0;border-radius:0;background:none;box-shadow:none;filter:none;transform:scale(1.06)}
#sheet .cx-hero.cx-full.ld .cx-media img{transform:none;filter:none}
#sheet .cx-hero.cx-full .cx-shade{display:block;opacity:1;background:linear-gradient(90deg,rgba(7,7,10,.9) 0%,rgba(7,7,10,.65) 32%,rgba(7,7,10,.12) 58%,rgba(7,7,10,0) 74%)}
#sheet .cx-hero.cx-full::before{display:none}
@media (max-width:900px){#sheet .cx-hero.cx-full .cx-media{position:absolute;inset:0;width:auto;height:auto}#sheet .cx-hero.cx-full .cx-shade{background:rgba(7,7,10,.72)}#sheet .cx-hero.cx-full .cx-copy{margin-top:auto}#sheet .cx-hero.cx-neo.cx-full{display:flex;flex-direction:column}}
#sheet .cv h1.cv-title,#sheet .cv h2.cv-h,#sheet .cv h3.cv-h3,#sheet .cv .cv-mt h3,#sheet .cv .cv-num,#sheet .cv .cv-stats b,#sheet .cv .cv-next b,#sheet .cv .cv-link b,#sheet .cv .em-pull,#sheet .cv .tx-pull,#sheet .cv .em-facts b,#sheet .cx-neo .cx-title{font-family:var(--f-display,"Bricolage Grotesque"),"Inter Tight",sans-serif!important;font-weight:600!important;text-transform:none!important;letter-spacing:-.03em!important;line-height:1!important}
#sheet .cv h2.cv-h{font-size:clamp(34px,4.4vw,62px)!important}
#sheet .cv h3.cv-h3{font-size:26px!important}
#sheet .cv .cv-mt h3{font-size:clamp(24px,2.4vw,32px)!important}
#sheet .cv .cv-stats b{font-size:clamp(40px,4.6vw,64px)!important}
#sheet .cv .cv-num{font-size:48px!important}
#sheet .cv .cv-next b{font-size:clamp(32px,4.2vw,60px)!important}
#sheet .cv .em-pull,#sheet .cv .tx-pull{font-size:clamp(22px,2.6vw,34px)!important;line-height:1.1!important}
#sheet .cv .em-facts b{font-size:36px!important}
#sheet .cx-neo .cx-title{font-size:clamp(36px,3.8vw,64px)!important;max-width:14ch}
@media (max-width:700px){#sheet .cx-neo .cx-title{font-size:clamp(36px,10vw,56px)!important}#sheet .cv h2.cv-h{font-size:clamp(30px,8vw,40px)!important}}

`;document.head.appendChild(st);
const s=document.getElementById('sheet');if(s&&s.classList.contains('open')&&/route-/.test(location.hash)&&typeof route==='function')route();
})();
