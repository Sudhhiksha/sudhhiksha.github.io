/* ===== Launchpad case study: canvas layout, same structure as PMS ===== */
(function(){
if(typeof CASES==='undefined'||typeof punchyHTML!=='function'||!CASES.launchpad)return;
const C=CASES.launchpad;
Object.assign(C,{
  cvKick:'Designed, built in Claude, PR raised by me',
  cvDim:'7 stages · 1 next step on every card',
  tldr:'In one month, 36–40% of our support tickets were about one thing: client activation. Partners kept asking where their client’s onboarding stood and why the account still wasn’t activated, and the answer already existed in our data. It just sat where nobody could see it. So the real question was not how to answer those tickets faster, but how to make them unnecessary.',
  shipped:['A Launchpad tab in Clients: seven columns, one per stage','A card per client with the stored reason and one next step','Bulk actions for a whole column, plus Needs Your Action and Edit Columns','CleverTap events to track how partners use the board','A beta release to a set of partners, monitored from day one'],
  research:[['5','activation checks traced','Read the code to list every check that runs after a client submits, in the order it runs.'],['7','stages, no new statuses','Grouped the statuses the app already stores into seven columns a partner can read at a glance.']],
  checks:['Account type','PAN verification','Bank verification','KYC verification','BSE registration'],
  needs:[['Partners','needed to see every client in onboarding, why each one was stuck, and what to do next, without opening client pages one by one.'],['Clients','needed the right nudge at the right time: an activation link, a bank-proof reminder or a KYC link.'],['Support','needed fewer “where is my client?” questions that the data could already answer.']],
  stages:[['Prospects','#9A9AA3','Added to check fit, not a client yet'],['Signed Up','#2F6BFF','Account made, form not filled'],['Under Process','#F2A93B','We’re checking their details'],['Bank Verification','#F08A3C','Bank proof missing or under review'],['KYC Verification','#E0336E','KYC not done yet'],['Activated','#1FA45B','Ready to invest'],['Rejected','#E23B2E','Something failed, needs a fix']],
  principles:[['One next step','Every card offers one primary action, or says who it is waiting on.'],['Say who acts','Client, partner, AssetPlus or BSE: each card makes the owner clear.'],['Familiar by default','Built only from components partners already use in All Clients.']],
  anatomy:[['Signed Up','#2F6BFF','Account created, activation form not filled','Initiate Activation','Partner'],['Under Process','#F2A93B','Minor activation. Pending manual review','Waiting on AssetPlus','AssetPlus'],['Bank Verification','#F08A3C','Bank verification failed: invalid account number','Remind Client · Upload Proof','Partner or client'],['KYC Verification','#E0336E','First holder KYC invalid','Initiate KYC','Partner'],['Activated','#1FA45B','Ready to invest','Initiate Transaction','Partner'],['Rejected','#E23B2E','Bank account details missing','Reinitiate Activation','Partner']]
});
if(C.moves&&C.moves[0]&&/five screens/i.test(C.moves[0].h))C.moves[0].h='Meet Launchpad: one board for every client';
if(C.moves&&C.moves[0]&&C.moves[0].h)C.moves[0].h=C.moves[0].h.replace(/^Meet Launchpad:\s*/i,'').replace(/^./,s=>s.toUpperCase());
if(Array.isArray(C.stats)){C.stats=C.stats.filter(s=>!/^1 click/i.test(s[0]));if(C.stats.length<3){const has=v=>C.stats.some(s=>s[0]===v);C.stats.push(has('5')?['4','gaps found beyond the board']:['5','activation checks traced in code'])}}
const LAYERS=[['lp-tldr','Why'],['lp-problem','Observation'],['lp-research','Research'],['lp-stages','Checks to board'],['lp-bet','The bet'],['lp-anatomy','Card anatomy'],['lp-moves','Key decisions'],['lp-found','Gaps I closed'],['lp-role','My role'],['lp-results','Impact']];
const ICO=['<path d="M5 12h12"/><path d="M13 7l5 5-5 5"/>','<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-4 12.5-4 14 0"/>','<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16"/>'];
const fr=(id,n,label,h,sub,body,band='')=>`<section class="cv-fr" id="${id}"><span class="cv-fl mono">Frame ${n} · ${label}</span>${band}<h2 class="cv-h">${h}</h2>${sub?`<p class="cv-sub">${sub}</p>`:''}${body}</section>`;
const band=(f,alt)=>`<figure class="cv-band lp-band"><img src="${f}" alt="${alt}" loading="lazy" decoding="async"></figure>`;
const wb=(s,a)=>`<figure class="lp-wb"><i aria-hidden="true"></i><img src="${s}" alt="${a}" loading="lazy" decoding="async"></figure>`;
const pl=(s,a)=>`<figure class="lp-pl"><img src="${s}" alt="${a}" loading="lazy" decoding="async"></figure>`;
const fl=(f,p,j)=>`<img class="cv-flt ${p}" style="--j:${j}" src="img/lp/s/${f}.webp" alt="" loading="lazy">`;
const FLT=[[],[],[],[]];
const bcard=(p,i)=>`<div class="cv-bc"><span class="cv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[i]}</svg><em class="mono">${String(i+1).padStart(2,'0')}</em></span><b>${p[0]}</b><p>${p[1]}</p></div>`;
const TAKE=t=>`<aside class="pm-take lp-take"><span class="mono">The takeaway</span><p>${t}</p></aside>`;
const SH={
  before:[['No single view','Status was spread across filters, client pages and chat.'],['Stuck, but why?','“On Hold” didn’t say what was wrong, or who had to act.'],['One client at a time','Every link and reminder meant opening each client.']],
  moves:['Launchpad is the board that answers “where is my client?” before it turns into a ticket. Laid out like a Trello board, every client in onboarding sits in one of seven stage columns, and each card says why they’re stuck and what to do next. It lives as a tab inside Clients, one tap from All Clients.','Each card shows the stored reason in plain words, and one next step. Waiting on someone else? It says so.','Tick cards in one column, the rest fade, and one confirmation sends to all of them.','Needs Your Action filters the board to the cards a partner can move right now.'],
  found:[['50 at a time','Partners with many prospects and sign-ups made the board slow to load. Each column now loads the first 50 cards, and View more brings the next 50.'],['A 90-day default view','Old, dead-end clients piled up on the board. By default it now shows only clients from the last 90 days, which saves load time on both ends.'],['A date on every status','The system never recorded when a status changed. Now every change is stamped, which sets up “latest first” next: newer clients convert far better.']]
};
function html(rt,k,nx){const c=C;let n=0;const N=()=>String(++n).padStart(2,'0');const P=c.principles;const S=SH;
  return `<div class="cv lp pm2" style="--gold:#1F7A45">
  <aside class="cv-layers" aria-label="Case study sections"><div class="cv-lh"><span class="on">Layers</span><span>Assets</span></div><p class="cv-pg mono">Page · Launchpad</p><ul>${LAYERS.map(([id,t])=>`<li><a href="#${id}" data-cv="${id}"><i>#</i>${t}</a></li>`).join('')}</ul></aside>
  <div class="cv-main">
  ${fr('lp-tldr',N(),'Why','36–40% of tickets, one question','In one month, 36–40% of our support tickets were about client activation. Partners kept asking where their client’s onboarding stood, and why the account still wasn’t activated. The answer already existed in our data. It just sat where nobody could see it.',TAKE('The question wasn’t how to answer those tickets faster, but how to make them unnecessary.'))}

  ${fr('lp-problem',N(),'The observation','Status lived everywhere except one place','Three gaps sat behind those tickets.',`<div class="cv-grid g3 pm-lite">${S.before.map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`)}

  ${fr('lp-research',N(),'Research','Understand the existing system first','Before a client can start investing, their account has to pass a series of checks, one after another. If any one of them fails, activation stops right there. I read the code to find every check and the order it runs in.',`<h3 class="cv-h3">To be activated, every account has to pass five checks</h3><ol class="lp-checks">${c.checks.map((x,i)=>`<li><span class="mono">${i+1}</span>${x}</li>`).join('')}</ol>${TAKE('Activation stops at the first check that fails, so the board follows the same order.')}`)}

  ${fr('lp-stages',N(),'From checks to a board','Every client sits in one of seven stages','We grouped every status the app already tracks into seven stages. They follow the same order as the checks, and Rejected catches anything that fails. We also added Prospects to the board: possible clients who can move down the funnel faster, so partners can act on them early. At a glance, a partner can see where each client is and what’s holding them up.',`<ol class="lp-stg">${c.stages.map(([s,col,d])=>`<li style="--c:${col}"><i></i><b>${s}</b><span>${d}</span></li>`).join('')}</ol>`)}


  ${fr('lp-bet',N(),'The bet','Every card tells a partner what to do next','Knowing the stage isn’t enough. Partners need to know what to do. Three rules shaped every card.',`<div class="cv-bento lp-two"><div class="cv-bmid lp-mid"><div class="lp-colg"><figure class="lp-cc" style="--i:0"><img src="img/lp/s/col-signed.webp" alt="Signed Up card: stored reason and next step" loading="lazy" decoding="async"></figure><figure class="lp-cc" style="--i:1"><img src="img/lp/s/col-under.webp" alt="Under Process card: stored reason and next step" loading="lazy" decoding="async"></figure><figure class="lp-cc" style="--i:2"><img src="img/lp/s/col-bank.webp" alt="Bank Verification card: stored reason and next step" loading="lazy" decoding="async"></figure><figure class="lp-cc" style="--i:3"><img src="img/lp/s/col-kyc.webp?v=3" alt="KYC Verification card: stored reason and next step" loading="lazy" decoding="async"></figure><figure class="lp-cc" style="--i:4"><img src="img/lp/s/col-active.webp" alt="Activated card: stored reason and next step" loading="lazy" decoding="async"></figure><figure class="lp-cc" style="--i:5"><img src="img/lp/s/col-rejected.webp" alt="Rejected card: stored reason and next step" loading="lazy" decoding="async"></figure></div></div><div class="cv-bcol lp-rules">${bcard(P[0],0)}${bcard(P[1],1)}${bcard(P[2],2)}</div></div>`)}

  ${fr('lp-anatomy',N(),'Card anatomy','Why, what next, and who','Every card answers the same three questions. When there’s nothing for the partner to do, the card shows no button and simply says who it’s waiting on.',`<div class="cv-table lp-tab" role="table"><div class="cv-tr th" role="row"><span role="columnheader">Stage</span><span role="columnheader">Stored reason</span><span role="columnheader">Next step</span><span role="columnheader">Who acts</span></div>${c.anatomy.map(([s,col,r,a,w])=>`<div class="cv-tr" role="row"><span role="cell"><i class="lp-dot" style="background:${col}"></i><b>${s}</b></span><span role="cell">${r}</span><span role="cell" class="${/^Waiting/.test(a)?'lp-wait':'lp-act'}">${a}</span><span role="cell" class="mono">${w}</span></div>`).join('')}</div>`)}

  ${fr('lp-moves',N(),'Key decisions','Introducing Launchpad: where’s my client? Answered.','The answer to those 36–40% of tickets, built into the app. Partners see where every client stands and why, then act on it themselves, one client or a whole column at a time.',c.moves.map((m,o)=>[m,o]).filter(([m,o])=>o!==1).map(([m,o],i)=>`<div class="cv-move ${i%2?'alt':''}"><div class="cv-mt"><span class="mono">${String(m.n).replace(/^\d+/,String(i+1).padStart(2,'0'))}</span><h3>${m.h}</h3><p>${S.moves[o]||m.p}</p></div>${i===0?`<figure class="lp-show lp-show-mv"><div class="lp-show-in">${wb('img/lp/board.webp','The Launchpad board: seven stage columns with a card for every client')}</div></figure>`:`<div class="cv-mv lp-mv">${m.frame==='plain'?pl(m.img,m.alt):wb(m.img,m.alt)}${(FLT[o]||[]).map(([f,p],j)=>fl(f,p,j)).join('')}</div>`}</div>`).join(''))}

  

  ${fr('lp-found',N(),'Found along the way','Three gaps I closed while building','A test run with a busy partner showed what a real board has to handle. I fixed each gap before launch.',`<div class="cv-grid pm-lite lp-rs">${S.found.map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`+TAKE('Building the board meant planning for real data, not just the happy path.'))}

  ${fr('lp-role',N(),'My role','From the code to the PR, by me','I traced every activation check in the code, designed the board, built it in Claude and raised the PR myself, with CleverTap events to see how partners use it.',`<ol class="lp-checks lp-chain">${['Read the code','Design','Built in Claude','PR raised','CleverTap events'].map((x,i)=>`<li><span class="mono">${i+1}</span>${x}</li>`).join('')}</ol>`)}

  ${fr('lp-results',N(),'Impact','What it unlocks','Early results from the beta, with a set of partners, tracked through CleverTap from day one.',`<ul class="lp-shipd">${c.shipped.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pm-res lp-tg">${c.impact.filter(([v,t])=>!/KYC links sent in bulk/i.test(t)).map(([v,t])=>`<div class="pm-row"><b>${v}</b><p><span class="mono lp-tag">Early result</span>${t}</p></div>`).join('')}</div><div class="lp-next"><span class="mono">What’s next</span><p>Every status change now has a date, so the board can sort latest first. Newer clients convert far better, so partners will see them on top. Launchpad is also coming to the mobile app, so partners can check on every client from their phone.</p></div><blockquote class="cv-line">${c.line}</blockquote><p class="cv-fine mono">${c.note}</p>`).replace('<section class="cv-fr"','<section class="cv-fr pm-dark"')}

  <a class="cv-next" href="#route-${nx.id}" data-cursor="next"><span class="mono">Up next · ${nx.code}</span><b>${nx.title} →</b></a>
  </div></div>`}
function init(){const root=document.querySelector('.sheet .cv.lp');if(!root||root.dataset.init)return;root.dataset.init=1;const sc=root.closest('.sheet');
  const links=[...root.querySelectorAll('.cv-layers a')];
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.cv);if(t)sc.scrollTo({top:t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-70,behavior:'smooth'})}));
  const fs=LAYERS.map(([id])=>root.querySelector('#'+id)).filter(Boolean);
  const spy=()=>{if(!root.isConnected){sc.removeEventListener('scroll',spy);return}let cur=fs[0];const y=sc.getBoundingClientRect().top+140;fs.forEach(f=>{if(f.getBoundingClientRect().top<=y)cur=f});links.forEach(a=>a.parentElement.classList.toggle('sel',a.dataset.cv===cur.id))};
  sc.addEventListener('scroll',spy,{passive:true});spy();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:sc,threshold:.12});
  root.querySelectorAll('.cv-fr').forEach(f=>io.observe(f))}
const _p=punchyHTML;
punchyHTML=function(rt,k,nx){if(rt.id==='launchpad'){requestAnimationFrame(()=>requestAnimationFrame(init));return html(rt,k,nx)}return _p(rt,k,nx)};
const st=document.createElement('style');st.id='lp-css';st.textContent=`
.cv.lp .cv-ic{background:radial-gradient(circle at 35% 30%,#86D6A6,#1F7A45 70%);box-shadow:0 10px 24px -10px rgba(31,122,69,.7),inset 0 -3px 6px rgba(0,0,0,.12)}
.cv.lp .cv-bc:hover{border-color:#1F7A45}
.cv.lp .cv-bento.lp-two{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;grid-template-areas:none!important;gap:16px;align-items:stretch}
.cv.lp .lp-two>*{grid-column:auto!important;grid-row:auto!important;order:0!important}
.cv.lp .lp-two .lp-rules{display:grid!important;grid-template-rows:repeat(3,minmax(0,1fr))!important;gap:12px}
.cv.lp .lp-two .lp-mid{min-height:420px}
@media (max-width:760px){.cv.lp .cv-bento.lp-two{grid-template-columns:1fr!important}.cv.lp .lp-two .lp-rules{grid-template-rows:none!important}.cv.lp .lp-two .lp-mid{min-height:340px}}
.cv.lp .lp-mid{background:radial-gradient(120% 80% at 50% 0%,#EEF8F1 0%,#D4EEDD 50%,#B5E0C4 100%);place-items:center;padding:36px 0}
.lp-col{margin:0;width:58%;max-width:240px;filter:drop-shadow(0 30px 40px rgba(20,80,45,.28))}
.lp-col img{display:block;width:100%;height:auto}
.cv.lp .cv-bfl.lp-a{width:58%;left:4%;top:7%;right:auto}.cv.lp .cv-bfl.lp-b{width:62%;right:-4%;top:60%;left:auto}
.lp-mock{font-size:11.5px;color:#9A7A2E;margin:12px 0 0;letter-spacing:.02em}
.lp-checks{list-style:none;margin:18px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px;counter-reset:none}
.lp-checks li{display:flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border:1px solid var(--ln);border-radius:999px;background:#fff;font-size:14.5px}
.lp-checks li .mono{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#E8F4EC;color:#1F7A45;font-size:11px}
.lp-checks li:not(:last-child)::after{content:"→";margin-left:6px;color:#B0B0B8}
.lp-stg{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;position:relative}
.lp-stg li{border:1px solid var(--ln);border-radius:12px;padding:14px 12px;background:#fff;display:flex;flex-direction:column;gap:6px;border-top:3px solid var(--c)}
.lp-stg i{width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 18%,transparent)}
.lp-stg b{font-size:14.5px;line-height:1.2}.lp-stg span{font-size:12.5px;color:var(--mut);line-height:1.4}
.lp-tab .cv-tr{grid-template-columns:1fr 1.6fr 1.2fr .8fr}
.lp-wait{color:var(--mut);font-size:14px;font-style:italic}
.lp-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:8px;vertical-align:middle}
.lp-act{color:#4B3FC0;text-decoration:underline;text-underline-offset:3px;font-size:14px}
.lp-wb{margin:0;width:100%;border-radius:12px;overflow:hidden;background:#fff;border:1px solid #E3E3EA;box-shadow:0 30px 60px -30px rgba(20,20,60,.35)}
.lp-wb>i{display:block;height:24px;background:#F3F3F6 radial-gradient(circle at 14px 12px,#FF5F57 3.5px,transparent 4px),#F3F3F6;background-image:radial-gradient(circle at 14px 12px,#FF5F57 3.5px,transparent 4px),radial-gradient(circle at 28px 12px,#FEBC2E 3.5px,transparent 4px),radial-gradient(circle at 42px 12px,#28C840 3.5px,transparent 4px);border-bottom:1px solid #E7E7EC}
.lp-wb img{display:block;width:100%;height:auto}
.lp-pl{margin:0;width:100%}.lp-pl img{display:block;width:100%;height:auto;border-radius:12px}
.cv.lp .lp-mv{display:block;padding:28px}
.cv.lp .lp-mv .cv-flt.br{width:42%;right:-4%;bottom:-6%}.cv.lp .lp-mv .cv-flt.tl{width:30%;left:-3%;top:-4%}.cv.lp .lp-mv .cv-flt.bl{width:86%;left:3%;bottom:-5%}.cv.lp .lp-mv .cv-flt.tr{width:30%;right:-3%;top:-4%}
.lp-gal{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0 8px}.lp-gal figure{margin:0}.lp-gal figcaption{font-size:11.5px;color:var(--mut);margin-top:10px}
.cv-band.lp-band{background:#F4F6F5;padding:clamp(20px,3vw,40px)}.cv-band.lp-band img{border-radius:12px;box-shadow:0 30px 60px -30px rgba(20,20,60,.35)}
.cv-fr.in .cv-band.lp-band img{transform:none}
@media (max-width:1100px){.lp-stg{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (max-width:700px){.lp-stg{grid-template-columns:repeat(2,minmax(0,1fr))}.lp-gal{grid-template-columns:1fr}.lp-tab .cv-tr{grid-template-columns:1fr 1fr;row-gap:4px}.cv.lp .lp-mv{padding:16px}}
.cv.lp.pm2 .pm-take{background:linear-gradient(135deg,#2E9A5E,#17663A);box-shadow:0 24px 50px -26px rgba(23,102,58,.7)}
.cv.lp.pm2 .lp-checks{margin-top:24px}
.lp-show{margin:0 0 clamp(24px,3vw,40px);padding:clamp(28px,5vw,72px) clamp(16px,4vw,64px);border-radius:20px;background:radial-gradient(80% 70% at 80% 0%,rgba(134,214,166,.45),transparent 60%),linear-gradient(150deg,#1F7A45,#0E3D22);overflow:hidden}
.lp-show-in{position:relative;max-width:980px;margin:0 auto}
.lp-show .lp-wb{box-shadow:0 50px 100px -40px rgba(0,0,0,.6)}
.lp-sf{position:absolute;display:block;height:auto;filter:drop-shadow(0 24px 34px rgba(0,0,0,.4))}
.lp-sf.a{width:24%;left:-4%;bottom:-6%}.lp-sf.b{width:46%;right:-3%;bottom:-8%}
.cv.lp .lp-bstats{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:28px}
.cv.lp .lp-bstats b{color:#1F7A45}
.cv.lp .lp-show.lp-show-mv{margin:0}.cv.lp #lp-moves .lp-bstats{margin-top:0}
@media (max-width:700px){.lp-sf{display:none}.cv.lp .lp-bstats{grid-template-columns:1fr}}
.cv.lp .cv-grid.lp-rs{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width:700px){.cv.lp .cv-grid.lp-rs{grid-template-columns:1fr}}
.cv.lp #lp-moves .cv-move{grid-template-columns:1fr;gap:clamp(24px,3vw,40px);margin-top:clamp(64px,8vw,112px);padding-top:clamp(56px,7vw,96px);align-items:start}
.cv.lp #lp-moves .cv-move:first-of-type{margin-top:clamp(32px,4vw,52px);padding-top:0}
.cv.lp #lp-moves .cv-move.alt .cv-mt{order:0}
.cv.lp #lp-moves .cv-mt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:clamp(24px,4vw,64px);row-gap:0;align-items:start}.cv.lp #lp-moves .cv-mt h3{margin-top:10px}
.cv.lp #lp-moves .cv-mt .mono{grid-column:1}.cv.lp #lp-moves .cv-mt h3{grid-column:1}
.cv.lp #lp-moves .cv-mt p{grid-column:2;grid-row:1/3;max-width:46ch;margin:0}
.cv.lp #lp-moves .lp-mv{padding:clamp(28px,4.5vw,64px);border-radius:16px}
.cv.lp #lp-moves .lp-mv .cv-flt.br{width:24%;right:-2%;bottom:-5%}.cv.lp #lp-moves .lp-mv .cv-flt.bl{width:58%;left:2%;bottom:-4%}.cv.lp #lp-moves .lp-mv .cv-flt.tr{width:20%;right:-2%;top:-3%}
@media (max-width:760px){.cv.lp #lp-moves .cv-mt{grid-template-columns:1fr}.cv.lp #lp-moves .cv-mt p{grid-column:1;grid-row:auto;margin-top:12px}.cv.lp #lp-moves .lp-mv .cv-flt{display:none}}
.cv.lp.pm2 .lp-ba{margin-top:48px;padding-top:40px;border-top:1px dashed var(--ln)}
.cv.lp.pm2 .pm-dark .pm-row b{color:#7FD3A2}
.lp-shipd{list-style:none;margin:28px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.lp-shipd li{font-size:13.5px;color:#D6E6DC;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 14px}
.cv.lp.pm2 .pm-dark .lp-ph{color:#8FB39E;margin-top:14px}
.cv .lp-mid:has(.lp-colg){padding:28px 26px 48px!important;overflow:visible!important;height:auto!important;max-height:none!important;aspect-ratio:auto!important;align-self:stretch}
.lp-colg{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%;max-width:520px;align-items:start}
.lp-cc{margin:0;background:#fff;border-radius:14px;padding:6px;box-shadow:0 18px 34px -18px rgba(20,80,45,.35),0 0 0 1px rgba(20,80,45,.06);transform:rotate(calc((var(--i) - 2.5) * .6deg));transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.lp-cc:nth-child(even){margin-top:26px}
.lp-cc img{display:block;width:100%;height:auto;border-radius:10px}
.lp-cc:hover{transform:translateY(-4px) rotate(0)}
.cv .lp-rs{grid-template-columns:1fr 1fr!important}.cv .lp-rs>.cv-card:nth-child(3):last-child{grid-column:1/-1}
@media(max-width:760px){.cv .lp-rs{grid-template-columns:1fr!important}}
.lp-tag{display:inline-block;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#7FD3A2;border:1px solid rgba(127,211,162,.35);border-radius:999px;padding:3px 9px;margin:0 0 8px}
.lp-tg .pm-row p{display:flex;flex-direction:column;align-items:flex-start}
.lp-next{margin-top:clamp(28px,3.4vw,44px);padding:22px 24px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
.lp-next .mono{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#7FD3A2}.lp-next p{margin:8px 0 0;font-size:18px;line-height:1.45;color:#E6EFE9;max-width:52ch}
`;document.head.appendChild(st);
})();
