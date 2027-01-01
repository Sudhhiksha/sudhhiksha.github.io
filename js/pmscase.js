/* ===== PMS case study: canvas layout (matches the hero) ===== */
(function(){
if(typeof CASES==='undefined'||typeof punchyHTML!=='function'||!CASES.pms)return;
const C=CASES.pms;
Object.assign(C,{
  cvTitle:'Portfolio<br>Management<br>Services',
  cvKick:'New product, built from scratch · Launched early 2026',
  cvDim:'Invest from ₹50 lakh · For clients, partners, ops',
  tldr:'PMS distribution at AssetPlus ran offline. I led research, set the rules and designed three connected products: a premium client app experience, partner tools on web and mobile, and the internal panels that keep every number current. In the first 30 days, ₹55 Cr of client assets came online.',
  shipped:['Client app: discovery, consultation, onboarding tracker, portfolio, holdings, reports','Partner web and app: learn, compare, share, track, report','Operations and business development panels'],
  research:[['30+','distributor interviews','A questionnaire I wrote, run with partners who already sell PMS, to map how it is discovered, sold and tracked today.'],['3','provider reports mapped','Every on-screen metric traced back to the monthly report that supplies it.']],
  needs:[['Partners','needed to see which providers and strategies they could offer, and how those strategies had performed, inside the tools they already use.'],['Clients','needed to know where their money stood at every step, without calling anyone.'],['Operations','needed to move onboarding forward and upload values without waiting on engineering.']],
  principles:[['Three phases, five steps','Documentation and verification, demat account activation, then fund transfer.'],['Where the money is, at a glance','Clients see the step they are on and what is already done.'],['Partners see it too','The same status sits in the partner’s client holdings.'],['A notification at every change','Each step sends one the moment it moves forward.'],['What happens next, and by when','Every step names the next one and when to expect it.']],_oldP2:[['No guessing','Missing data reads “Not Available”, so nobody mistakes a gap for a loss.'],['Every number says when','Provider reports arrive once a month, so old figures can pass for today’s. An as-of date sits on every strategy, portfolio and holding.'],['One report behind every figure','Reports used to sit in a separate portal for each provider, each with its own login. Now every metric maps to exactly one report, so clients and partners see the same number.'],['No silent 15 days','Onboarding took around 15 days, and every update meant a phone call. Each of the five steps now sends a notification and says what happens next, and by when.'],['Premium, not complicated','Clients who invest ₹50 lakh expect it to feel premium. A gold theme sets PMS apart, and the language stays plain.']],_oldP:[['Never a blank number','Missing data reads “Not Available”, never zero or empty.'],['Always say when','An as-of date sits on every strategy, portfolio and holding.'],['One source per number','Each metric maps to exactly one provider report.'],['No silent waits','Every state says what happens next, and by when.'],['Premium, not complicated','A gold theme sets PMS apart. The language stays plain.']],
  metricMap:[['Current value','Appraisal · Factsheet · Performance',1,1],['Investment','Portfolio Appraisal',1,1],['Total gains','Portfolio Appraisal',1,1],['Growth (XIRR)','Portfolio Factsheet',1,1],['Realised · unrealised gains','Performance Report',1,0],['Income · fees and expenses','Performance Report',1,0],['Returns (TWRR, absolute)','Performance Report',0,1]],
  journeys:[['Client','Learn and request','Reads what PMS is, sees the providers, requests a consultation in one tap.'],['Client','Track onboarding','Follows each strategy through five steps, with a notification at every change.'],['Client','Follow the portfolio','Sees value, gains and XIRR, drills into holdings, downloads monthly reports.'],['Partner','Explore and share','Compares strategies, reads performance against benchmark, shares one with a client.'],['Partner','Track the book','Follows client holdings, onboarding status, PMS book analytics and bulk reports.'],['Ops and BD','Keep it current','Start onboarding, move stages, upload values and reports, update strategy details.']],
  states:[['0 h','Request sent','Partner notified. Button disabled.'],['24–48 h','Call expected','Shown upfront, with the request time.'],['2 working days','Still waiting?','A gentle follow-up, not silence.'],['72 h','Reset','No activation, so the page starts fresh.']],
  phases:[['Documentation and verification',['Document submission','Verification','PMS house confirmation']],['Demat account activation',['Client code']],['Fund transfer',['Transfer and allocation']]],
  partnerTiles:[['Get PMS Ready','Product basics, benefits, training videos and FAQs'],['All Strategies','Card and table views, returns 1M to since inception, filters and sort'],['Strategy detail','Overview, performance against benchmark, fees and exit load'],['Share with client','Standard brief and scheme document, by email or live chat'],['Client holdings','XIRR, TWRR, absolute returns and live onboarding status'],['PMS stats','Total book, investors, monthly and yearly sales, holdings split'],['Reports','Per client or in bulk, monthly, in PDF or Excel'],['Resources','PMS filters across marketing, knowledge and events']]
});

const ICO=['<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><path d="M6 8v8M11 6h9M11 12h9M11 18h9"/>','<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>','<circle cx="9" cy="8" r="3"/><path d="M3 20c1-4 11-4 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5 5"/>','<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20h4"/>','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'];
const bcard=(p,i)=>`<div class="cv-bc"><span class="cv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[i]}</svg><em class="mono">${String(i+1).padStart(2,'0')}</em></span><b>${p[0]}</b><p>${p[1]}</p></div>`;
function cvBento(c){const P=c.principles;return `<div class="cv-bento"><div class="cv-bcol">${bcard(P[0],0)}${bcard(P[1],1)}</div><div class="cv-bmid"><figure class="cv-bph"><img src="img/pms/tracker-still.webp" alt="PMS client app screen" decoding="async"></figure></div><div class="cv-bcol r">${bcard(P[2],2)}${bcard(P[3],3)}${bcard(P[4],4)}</div></div>`}
const FLT=[[],[['portfolio','br']],[],[['holdrows','bl']]];
const HV=[['hold-current.webp','Current (invested)','Holdings switched to current value, with the invested amount below each'],['hold-returns.webp','Returns %','Holdings switched to returns, in rupees and percent'],['hold-alloc.webp','Allocation % (units)','Holdings switched to allocation share, with units held']];
const DM=[['landing','Landing']];
const MODES=()=>`<div class="pm-dm" data-mode="dark"><div class="pm-dmbar"><div class="pm-seg" role="group" aria-label="Theme"><button type="button" data-m="light" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>Light</button><button type="button" data-m="dark" aria-pressed="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>Dark</button></div></div><div class="pm-dmstage"><div class="pm-dmph">${DM.map(([k,l],i)=>`<div class="pm-dmscr${i===0?' on':''}" data-s="${k}"><img class="l" src="img/pms/dm-${k}-l.webp" alt="${l} screen, light mode" loading="lazy" decoding="async"><img class="d" src="img/pms/dm-${k}-d.webp" alt="${l} screen, dark mode" loading="lazy" decoding="async"></div>`).join('')}</div></div></div>`;
const LAYERS=[['cv-tldr','Overview'],['cv-problem','Observation'],['cv-research','Research'],['cv-who','Audiences'],['cv-bet','The bet'],['cv-moves','Key decisions'],['cv-modes','Light and dark'],['cv-partner','Partners and ops'],['cv-results','Results']];
const band=(f,w,h,alt,cls='')=>`<figure class="cv-band ${cls}"><img src="img/pms/${f}?v=2" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></figure>`;
const BANDS={'cv-moves':band('hdr-journey.webp',2400,1000,'Six client screens in order: learn, request, activate, go live, holdings, reports'),'cv-who':`<figure class="cv-band pm-land" aria-label="PMS start screen in the client app, with the gold coin"><div class="pm-ph"><img src="img/pms/landing.webp" width="390" height="844" alt="PMS start screen: Invest smarter with premium PMS solutions, with a gold coin and a Start investing with 50 Lakhs button" loading="lazy" decoding="async"></div><img class="pm-coin" src="img/pms/s/coin.webp" alt="" loading="lazy"></figure>`,'cv-problem':band('hdr-before-grey.webp',2400,860,'Illustration: three separate provider portal sign-in screens next to a log of calls to operations','pm-grey'),'cv-map':band('hdr-data.webp',2400,1100,'Holdings in current, returns and allocation views, holding analysis and report history'),'cv-journeys':band('hdr-journey.webp',2400,1000,'Six client screens in order: learn, request, activate, go live, holdings, reports'),'cv-states':band('hdr-consult.webp',2400,1060,'Consultation flow: landing, partner notified sheet, and the requested state with a 24 to 48 hour banner')};
const fr=(id,n,label,h,sub,body,cls='')=>`<section class="cv-fr ${cls}" id="${id}"><span class="cv-fl mono">Frame ${n} · ${label}</span>${BANDS[id]||''}<h2 class="cv-h">${h}</h2>${sub?`<p class="cv-sub">${sub}</p>`:''}${body}</section>`;
const ph=(s,a)=>`<figure class="cv-ph"><img src="${s}" alt="${a}" loading="lazy"></figure>`;
const OPSIMG={o:['ops-onboard','BackOps panel: onboarding dashboard with each client’s strategy, mode, progress out of five steps and status'],n:['ops-new','BackOps panel: initiate new onboarding form with client, provider, strategy, mode and amount'],c:['ops-clients','BackOps panel: client management with totals, filters and each client’s provider, partner, AUM and status'],f:['ops-feeds','BackOps panel: data feeds upload, with bulk upload by provider or client-based upload, and recent uploads']};
const OPSCOLS=()=>{const seen={};return [['c','o','f','n'],['n','f','o','c'],['f','n','c','o']].map((col,ci)=>`<div class="pm-ocol${ci===1?' b':ci===2?' c':''}">${col.map(k=>{if(k==='D')return `<div class="pm-oc dark"><span class="mono">Internal · Operations</span><b>PMS BackOps Panel</b><p>Start onboarding, move each stage, upload data feeds.</p></div>`;const [f,a]=OPSIMG[k];const first=!seen[k];seen[k]=1;return `<figure class="pm-oc"${first?'':' aria-hidden="true"'}><img src="img/pms/${f}.webp" alt="${first?a:''}" loading="lazy" decoding="async"></figure>`}).join('')}</div>`).join('')};
const TAKE=(t)=>`<aside class="pm-take"><span class="mono">The takeaway</span><p>${t}</p></aside>`;
const SHORT={
  before:[['Introduced offline','PMS was introduced offline, so only a limited set of partners and clients knew about it.'],['Pitched over calls','Providers and strategies were explained over phone calls, one conversation at a time.'],['Tracked over calls','Once a client agreed to invest, every update on where their money stood came through a call.'],['Reports on request','After investing, clients requested reports, opened each provider’s portal separately, or called the AssetPlus team.']],_oldBefore:[['Known only through a pitch','Most partners didn’t know AssetPlus offered PMS.'],['No way to compare','No view of providers, strategies or how they performed.'],['Status by phone','Clients called operations to ask where their application stood.'],['Reports behind portals','Each provider’s reports sat behind its own login.']],
  who:[['Clients','HNI investors, ₹50 lakh and above','Discover PMS, request a consultation, then track onboarding and the portfolio.'],['Partners','Distributors advising those clients','Compare strategies, share one with a client, track their PMS book.'],['Internal teams','Operations and business development','Move onboarding forward and keep every number current.']],
  moves:['A gold theme sets PMS apart. Clients learn first, then request a consultation in one tap. An internal expert calls to walk them through PMS, and onboarding begins from there.','Five steps in three phases, each with a notification. Up to 12 working days, shown upfront.','The latest three reports on every strategy, with monthly history one tap away. No provider logins.','Current value, returns and allocation, with growth shown as XIRR.'],
  ops:[['Operations panel','Start onboarding, move each stage, upload values and reports.'],['Business development panel','Keep strategy details, performance and documents current.']],
  results:[['₹55 Cr','of client assets brought online in the first 30 days'],['50','clients onboarded in the same 30 days'],['3','surfaces shipped: client app, partner web and app, internal panels']]
};
const MAP=c=>`<div class="pm-mapin"><p class="cv-note">Every number on Holdings has one source, so clients and partners see the same figure, from the same report.</p><div class="cv-grid g3 pm-lite">${c._oldP.slice(0,3).map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div><div class="cv-table" role="table"><div class="cv-tr th" role="row"><span role="columnheader">Metric</span><span role="columnheader">Source report</span><span role="columnheader">Client</span><span role="columnheader">Partner</span></div>${c.metricMap.map(([m,s,a,b])=>`<div class="cv-tr" role="row"><span role="cell"><b>${m}</b></span><span role="cell" class="mono">${s}</span><span role="cell">${a?'<i class="cv-yes" aria-label="Shown"></i>':'<i class="cv-no" aria-label="Not shown"></i>'}</span><span role="cell">${b?'<i class="cv-yes" aria-label="Shown"></i>':'<i class="cv-no" aria-label="Not shown"></i>'}</span></div>`).join('')}</div></div>`;
function canvasHTML(rt,k,nx){const c=C;let n=0;const N=()=>String(++n).padStart(2,'0');const S=SHORT;
  return `<div class="cv pm2" style="--gold:#B8892E">
  <aside class="cv-layers" aria-label="Case study sections"><div class="cv-lh"><span class="on">Layers</span><span>Assets</span></div><p class="cv-pg mono">Page · PMS</p><ul>${LAYERS.map(([id,t])=>`<li><a href="#${id}" data-cv="${id}"><i>#</i>${t}</a></li>`).join('')}</ul></aside>
  <div class="cv-main">

  ${fr('cv-tldr',N(),'Overview','From phone calls to a product','PMS has a minimum investment of ₹50 lakh. After investing, clients waited around 15 days with no way to see where their investment stood. Every update meant a phone call, and every report sat behind a different provider’s login. I designed what replaced those calls: a premium client experience, tools for partners, and the panels that keep every number current.','')}

  ${fr('cv-problem',N(),'The observation','How PMS ran before','Where partners, clients and operations got their information.',`<div class="cv-grid g4 pm-lite">${S.before.map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>${TAKE('From the first pitch to the monthly report, every step happened outside the app, over a call or an external portal.')}`)}

  ${fr('cv-research',N(),'Research','Start with the people, then the data','',`<div class="cv-grid g2 pm-lite">${c.research.map(([v,h,p])=>`<div class="cv-card big"><b class="cv-num">${v}</b><span class="mono">${h}</span><p>${p}</p></div>`).join('')}</div><h3 class="cv-h3">What it pointed to</h3><div class="cv-needs">${c.needs.map(([w,t])=>`<p><b>${w}</b> ${t}</p>`).join('')}</div>`)}

  ${fr('cv-who',N(),'Audiences','One product, three audiences','Each side sees the same data, shaped for what they need to do.',`<div class="cv-grid g3 cv-aud pm-lite">${S.who.map(([t,w,p],i)=>`<div class="cv-card a${i}"><span class="mono">${w}</span><b>${t}</b><p>${p}</p></div>`).join('')}</div>`)}

  ${fr('cv-bet',N(),'The bet','Transparency is the product','Every PMS investment opens an activation tracker, so clients can see where their investment stands and what comes next, without having to ask.',cvBento(c))}



  ${fr('cv-moves',N(),'Key decisions','How the client app closes each gap','',[[0,1],[1,1],['ov',0],['st',0],[3,0],[2,1]].map(([k,fl])=>k==='st'?{m:{h:'Each strategy, in one overview',img:'img/pms/dm-overview-l.webp',alt:'Strategy overview tab: current value, returns, XIRR, gains, fees, strategy documents and fund manager'},s:'Each strategy opens on an overview: current value, returns, XIRR and gains, with fees, strategy documents and the fund manager in one place.',f:[],k}:k==='ov'?{m:{h:'The portfolio overview, once it’s live',img:'img/pms/dashboard.webp',alt:'PMS portfolio overview with current value, investment and gains'},s:'When the last onboarding step completes, the tracker hands over to the portfolio overview: current value, investment and total gains, with growth shown as XIRR.',f:[],k}:{m:c.moves[k],s:S.moves[k],f:fl?(FLT[k]||[]):[],k}).map(({m,s,f,k},i)=>`<div class="cv-move ${i%2?'alt':''} ${k===3?'pm-wide':''}"><div class="cv-mt"><span class="mono">${String(i+1).padStart(2,'0')}</span><h3>${m.h}</h3><p>${s||m.p}</p></div><div class="cv-mv">${k===3?HV.map(([f,l,a])=>`<div class="pm-hv"><span class="mono">${l}</span>${ph('img/pms/'+f,a)}</div>`).join('')+(m.extra?`<div class="pm-hv"><span class="mono">Holding analysis</span>${ph(m.extra,m.extraAlt)}</div>`:''):ph(m.img,m.alt)+(m.extra?ph(m.extra,m.extraAlt):'')}${f.map(([fn,p],j)=>`<img class="cv-flt ${p}" style="--j:${j}" src="img/pms/s/${fn}.webp" alt="" loading="lazy">`).join('')}</div></div>${k===3?MAP(c):''}`).join(''))}

  ${fr('cv-modes',N(),'Light and dark','Designed for both themes','Every client screen has a dark version that keeps the gold accents readable. Switch between light and dark below.',MODES())}

  ${fr('cv-partner',N(),'Partners and ops','Built for the people behind the client too','Partner web and app, plus two internal panels.',`<h3 class="cv-h3">For partners</h3><ul class="cv-list">${['Learn what PMS is and get ready to offer it','Compare strategies and share the right one with a client','Follow each client’s holdings and onboarding status','See how their PMS book is growing and pull reports'].map(x=>`<li>${x}</li>`).join('')}</ul><h3 class="cv-h3">For internal teams</h3><ul class="cv-list">${['Operations move onboarding forward and upload values and reports','Business development keeps strategy details and documents current'].map(x=>`<li>${x}</li>`).join('')}</ul><div class="pm-ops-col" aria-label="PMS BackOps panel screens"><div class="pm-ops-in">${OPSCOLS()}</div></div>`)}

  ${fr('cv-results',N(),'Results','What it unlocked','',`<div class="pm-res">${S.results.map(([v,t])=>`<div class="pm-row"><b>${v}</b><p>${t}</p></div>`).join('')}</div><blockquote class="cv-line">${c.line}</blockquote><p class="cv-fine mono">${c.note}</p>`,'pm-dark')}

  <a class="cv-next" href="#route-${nx.id}" data-cursor="next"><span class="mono">Up next · ${nx.code}</span><b>${nx.title} →</b></a>
  </div></div>`;}
function init(){const root=document.querySelector('.sheet .cv');if(!root||root.dataset.init)return;root.dataset.init=1;const sc=root.closest('.sheet');
  const links=[...root.querySelectorAll('.cv-layers a')];
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.cv);if(t)sc.scrollTo({top:t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-70,behavior:'smooth'})}));
  const fs=LAYERS.map(([id])=>root.querySelector('#'+id)).filter(Boolean);
  const spy=()=>{if(!root.isConnected){sc.removeEventListener('scroll',spy);return}let cur=fs[0];const y=sc.getBoundingClientRect().top+140;fs.forEach(f=>{if(f.getBoundingClientRect().top<=y)cur=f});links.forEach(a=>a.parentElement.classList.toggle('sel',a.dataset.cv===cur.id))};
  sc.addEventListener('scroll',spy,{passive:true});spy();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:sc,threshold:.12});
  const dm=root.querySelector('.pm-dm');if(dm)dm.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){dm.dataset.mode=b.dataset.m;dm.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b))}if(b.dataset.s){dm.querySelectorAll('.pm-tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));dm.querySelectorAll('.pm-dmscr').forEach(x=>x.classList.toggle('on',x.dataset.s===b.dataset.s))}});
  if(dm&&dm.querySelectorAll('.pm-dmscr').length>1){const scr=[...dm.querySelectorAll('.pm-dmscr')],phn=dm.querySelector('.pm-dmph');let cur=0;const nxt=()=>{scr[cur].classList.remove('on');cur=(cur+1)%scr.length;scr[cur].classList.add('on')};phn.addEventListener('click',nxt);phn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();nxt()}});if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const t=setInterval(()=>{if(!dm.isConnected){clearInterval(t);return}nxt()},3200)}}
  root.querySelectorAll('.cv-fr').forEach(f=>io.observe(f))}
const _p=punchyHTML;
punchyHTML=function(rt,k,nx){if(rt.id==='pms'){requestAnimationFrame(()=>requestAnimationFrame(init));return canvasHTML(rt,k,nx)}return _p(rt,k,nx)};
const st=document.createElement('style');st.id='cv-css';st.textContent=`
#sheetBody.is-case:has(>.cv){max-width:none!important;padding:0!important;margin:0!important;width:100%!important}
.sheet .cv{--ink:#1F1F1F;--blue:#1C1CC8;--mut:#6B6B6B;--ln:#E6E6E6;position:relative;display:grid;grid-template-columns:200px minmax(0,1fr);gap:0;background:#fff radial-gradient(circle,#D9D9D9 1px,transparent 1.2px) 0 0/22px 22px;font-family:"Instrument Sans",Inter,sans-serif;color:var(--ink);margin:0 calc(-1*var(--sheet-pad,0px))}
.cv .mono{font-family:"JetBrains Mono",ui-monospace,monospace}
.cv-layers{position:sticky;top:64px;align-self:start;height:calc(100vh - 80px);background:#fff;border-right:1px solid var(--ln);padding:14px 10px;font-size:12px;overflow:auto}
.cv-lh{display:flex;gap:14px;font-weight:600;padding:0 6px 10px;border-bottom:1px solid var(--ln)}.cv-lh span{color:#9A9A9A}.cv-lh .on{color:var(--ink)}
.cv-pg{font-size:10.5px;color:#9A9A9A;margin:10px 6px 6px;text-transform:uppercase;letter-spacing:.04em}
.cv-layers ul{list-style:none;margin:0;padding:0}.cv-layers li a{display:flex;gap:8px;align-items:center;padding:6px 8px;border-radius:6px;color:#333;text-decoration:none;transition:background .15s}
.cv-layers li a i{font-style:normal;color:#B3B3B3;font-size:11px}.cv-layers li a:hover{background:#F3F3F7}
.cv-layers li.sel a{background:#E9E9FB;color:var(--blue)}.cv-layers li.sel a i{color:var(--blue)}
.cv-main{min-width:0;width:100%;max-width:1240px;margin:0 auto;box-sizing:border-box;padding:28px clamp(20px,4vw,64px) 80px;display:flex;flex-direction:column;gap:clamp(56px,7vw,96px)}
.cv-fr{position:relative;background:#fff;border:1px solid var(--ln);border-radius:4px;padding:clamp(22px,3.4vw,44px);opacity:.001;transform:translateY(18px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1)}
.cv-fr.in,.cv-hero{opacity:1;transform:none}
.cv-fl{position:absolute;top:-22px;left:0;font-size:11px;color:#8A8A8A;letter-spacing:.02em;white-space:nowrap}
.cv-fr:hover{border-color:var(--blue)}.cv-fr:hover .cv-fl{color:var(--blue)}
.cv-h{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(40px,5.4vw,76px);line-height:.92;letter-spacing:.005em;margin:0;color:var(--ink)}
.cv-sub{color:var(--mut);font-size:17px;line-height:1.5;margin:14px 0 0;max-width:62ch}
.cv-h3{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:32px;line-height:1;margin:40px 0 0}
.cv-p{font-size:clamp(18px,1.6vw,22px);line-height:1.5;max-width:60ch;margin:28px 0 0}
.cv-note{color:var(--mut);font-size:15px;line-height:1.5;margin:20px 0 0;max-width:64ch}
/* hero */
.cv-hero{padding-top:clamp(40px,5vw,64px);overflow:hidden}
.cv-open{display:flex;width:fit-content;align-items:center;gap:8px;padding:6px 12px;border:1px solid var(--ln);border-radius:999px;font-size:13px;background:#fff}.cv-open i{width:8px;height:8px;border-radius:50%;background:#14AE5C;box-shadow:0 0 0 4px rgba(20,174,92,.15)}
.cv-sel{position:relative;display:block;width:fit-content;max-width:100%;box-sizing:border-box;margin:26px 0 0;padding:6px 10px;outline:1px solid var(--blue)}
.cv-sel .h{position:absolute;width:9px;height:9px;background:#fff;border:1px solid var(--blue)}.cv-sel .tl{left:-5px;top:-5px}.cv-sel .tr{right:-5px;top:-5px}.cv-sel .bl{left:-5px;bottom:-5px}.cv-sel .br{right:-5px;bottom:-5px}
.cv-dim{position:absolute;left:50%;bottom:-30px;transform:translateX(-50%);background:var(--blue);color:#fff;font-size:11px;padding:3px 7px;border-radius:4px;white-space:nowrap}
.cv-title{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(64px,10.5vw,168px);line-height:.84;margin:0;color:var(--ink);letter-spacing:.005em}
.cv-dot{color:#D0443F}
.cv-lede{font-size:clamp(17px,1.5vw,20px);line-height:1.55;max-width:56ch;margin:52px 0 0;color:#333}
.cv-cur{position:absolute;display:flex;align-items:flex-start;gap:2px;pointer-events:none;animation:cvf 6s ease-in-out infinite}
.cv-cur svg{width:16px;height:16px;fill:#F24E1E;stroke:#fff;stroke-width:1}.cv-cur span{background:#F24E1E;color:#fff;font-size:12px;padding:3px 8px;border-radius:0 8px 8px;margin-top:12px}
.cv-cur.c1{right:12%;top:18%}.cv-cur.c2{right:5%;top:60%;animation-delay:-3s}.cv-cur.c2 svg{fill:#14AE5C}.cv-cur.c2 span{background:#14AE5C}
@keyframes cvf{0%,100%{transform:translate(0,0)}50%{transform:translate(-14px,10px)}}
.cv-shots{display:flex;gap:clamp(10px,2vw,24px);margin:40px 0 0;align-items:flex-end}
.cv-ph{margin:0;flex:1;max-width:240px;border-radius:28px;border:6px solid #111;background:#111;overflow:hidden;aspect-ratio:9/19;box-shadow:0 30px 60px -30px rgba(20,20,60,.35)}
.cv-ph img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.cv-shots .cv-ph:nth-child(2){transform:translateY(-24px)}
.cv-meta{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin:40px 0 0;padding:18px 0 0;border-top:1px solid var(--ln)}
.cv-meta dt{font-size:10.5px;text-transform:uppercase;letter-spacing:.06em;color:#9A9A9A}.cv-meta dd{margin:6px 0 0;font-size:14px;line-height:1.45}
/* stats */
.cv-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:28px 0 0}
.cv-stats>div{border-top:2px solid var(--ink);padding-top:12px}.cv-stats b{display:block;font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:clamp(52px,6vw,88px);line-height:.9;color:var(--blue)}
.cv-stats span{font-size:12px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em}
.cv-ship,.cv-list{list-style:none;padding:0;margin:24px 0 0;display:grid;gap:8px}
.cv-ship li,.cv-list li{position:relative;padding:12px 14px 12px 34px;border:1px solid var(--ln);border-radius:4px;font-size:15px;line-height:1.45;background:#fff}
.cv-ship li::before,.cv-list li::before{content:"";position:absolute;left:14px;top:18px;width:8px;height:8px;background:var(--blue);border-radius:2px}
/* cards */
.cv-grid{display:grid;gap:12px;margin:28px 0 0}.cv-grid.g3{grid-template-columns:repeat(3,minmax(0,1fr))}.cv-grid.g4{grid-template-columns:repeat(4,minmax(0,1fr))}.cv-grid.g2{grid-template-columns:repeat(2,minmax(0,1fr))}
.cv-grid.g5{grid-template-columns:repeat(6,minmax(0,1fr))}.cv-grid.g5>*{grid-column:span 2}.cv-grid.g5>:nth-child(n+4){grid-column:span 3}
@media (max-width:1100px){.cv-grid.g5{grid-template-columns:repeat(2,minmax(0,1fr))}.cv-grid.g5>*,.cv-grid.g5>:nth-child(n+4){grid-column:auto}.cv-grid.g5>:last-child{grid-column:1/-1}}
@media (max-width:600px){.cv-grid.g5{grid-template-columns:1fr}}
.cv-card{border:1px solid var(--ln);border-radius:4px;padding:18px;background:#FCFCFD;display:flex;flex-direction:column;gap:8px;transition:border-color .2s,transform .2s}
.cv-card:hover{border-color:var(--blue);transform:translateY(-2px)}
.cv-card .mono{font-size:11px;color:#8A8A8A;letter-spacing:.02em}.cv-card b{font-size:18px;line-height:1.2}.cv-card p{margin:0;color:var(--mut);font-size:14.5px;line-height:1.5}
.cv-card.big .cv-num{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:64px;line-height:.9;color:var(--blue)}
.cv-aud .a0{border-top:3px solid var(--gold)}.cv-aud .a1{border-top:3px solid var(--blue)}.cv-aud .a2{border-top:3px solid #14AE5C}
.cv-needs{display:grid;gap:10px;margin:16px 0 0}.cv-needs p{margin:0;font-size:17px;line-height:1.5;max-width:70ch;padding-left:16px;border-left:2px solid var(--blue)}
/* rules */
.cv-rules{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.cv-rules li{border:1px solid var(--ln);border-radius:4px;padding:16px;background:#fff;display:flex;flex-direction:column;gap:8px}
.cv-rules .mono{font-size:11px;color:var(--blue)}.cv-rules b{font-size:17px;line-height:1.2}.cv-rules p{margin:0;font-size:14px;color:var(--mut);line-height:1.5}
/* metric table */
.cv-table{margin:28px 0 0;border:1px solid var(--ln);border-radius:4px;overflow:hidden}
.cv-tr{display:grid;grid-template-columns:1.3fr 1.4fr .5fr .5fr;align-items:center;gap:12px;padding:12px 16px;border-top:1px solid var(--ln);font-size:15px;background:#fff}
.cv-tr.th{border-top:0;background:#F6F6F8;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#8A8A8A;font-family:"JetBrains Mono",monospace}
.cv-tr .mono{font-size:12.5px;color:var(--mut)}.cv-tr:not(.th):hover{background:#F7F7FE}
.cv-yes,.cv-no{display:inline-block;width:12px;height:12px;border-radius:50%}.cv-yes{background:var(--blue);box-shadow:0 0 0 4px rgba(28,28,200,.12)}.cv-no{border:1.5px solid #CFCFCF}
/* consultation track */
.cv-track{list-style:none;margin:32px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;position:relative}
.cv-track::before{content:"";position:absolute;left:6px;right:6px;top:31px;height:2px;background:linear-gradient(90deg,var(--blue),var(--gold))}
.cv-track li{position:relative;padding-right:16px}.cv-track .mono{font-size:12px;color:var(--blue)}
.cv-track i{display:block;width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid var(--blue);margin:10px 0 14px;position:relative;z-index:1}
.cv-track li:last-child i{border-color:var(--gold)}.cv-track b{font-size:18px}.cv-track p{margin:6px 0 0;color:var(--mut);font-size:14px;line-height:1.5}
.cv-phases{display:grid;grid-template-columns:3fr 1.2fr 1.2fr;gap:12px;margin:20px 0 0}
.cv-phase{border:1px solid var(--ln);border-radius:4px;padding:16px;background:#FCFCFD}.cv-phase .mono{font-size:11px;color:#8A8A8A}.cv-phase b{display:block;margin:6px 0 10px;font-size:17px}
.cv-phase ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}.cv-phase li{font-size:13px;padding:5px 10px;border-radius:999px;background:#EEEEFB;color:var(--blue)}
/* moves */
.cv-move{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:center;margin:40px 0 0;padding:40px 0 0;border-top:1px dashed var(--ln)}
.cv-move:first-of-type{border-top:0;padding-top:0}.cv-move.alt .cv-mt{order:2}
.cv-mt .mono{font-size:11px;color:var(--blue)}.cv-mt h3{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(32px,3.4vw,46px);line-height:.95;margin:10px 0 0}.cv-mt p{color:#444;font-size:16px;line-height:1.55;margin:14px 0 0}
.cv-mv{display:flex;gap:16px;justify-content:center;padding:28px;background:#F4F4F8;border-radius:4px}.cv-mv .cv-ph{max-width:220px}
.cv-chips{display:flex;flex-wrap:wrap;gap:6px;margin:18px 0 0}.cv-chips span{font-size:12.5px;padding:5px 10px;border:1px solid var(--ln);border-radius:999px;background:#fff}
.cv-chips.lg{margin-top:26px}.cv-chips.lg span{font-size:14px;padding:8px 14px}
.cv-chips.lg span::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#14AE5C;margin-right:8px;vertical-align:middle}
/* ops */
.cv-ops{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(260px,1fr);gap:16px;align-items:start}
.cv-link{display:flex;flex-direction:column;gap:8px;margin-top:24px;padding:22px;border-radius:4px;background:var(--blue);color:#fff;text-decoration:none;transition:transform .2s,box-shadow .2s}
.cv-link .mono{font-size:11px;opacity:.75;text-transform:uppercase;letter-spacing:.06em}.cv-link b{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:40px;line-height:.95;text-transform:uppercase}
.cv-link:hover{transform:translateY(-3px);box-shadow:0 18px 40px -18px rgba(28,28,200,.6)}
/* results */
.cv-line{margin:28px 0 0;padding:26px 28px;background:#111;color:#fff;border-radius:4px;font-size:clamp(20px,2vw,26px);line-height:1.35}
.cv-fine{font-size:11px;color:#9A9A9A;line-height:1.6;margin:18px 0 0;max-width:80ch}
.cv-next{display:block;padding:28px 0 0;border-top:1px solid var(--ink);color:var(--ink);text-decoration:none}.cv-next .mono{font-size:12px;color:#8A8A8A}
.cv-next b{display:block;font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:clamp(48px,6vw,96px);text-transform:uppercase;line-height:.95;margin-top:6px}.cv-next:hover b{color:var(--blue)}
.sheet .cv h1.cv-title,.sheet .cv h2.cv-h,.sheet .cv h3.cv-h3,.sheet .cv .cv-mt h3{font-family:"League Gothic",Anton,Impact,sans-serif!important;font-weight:400!important;letter-spacing:.005em!important;text-transform:uppercase!important}
.sheet .cv h1.cv-title{font-size:clamp(64px,10.5vw,168px)!important;line-height:.84!important}
.sheet .cv h2.cv-h{font-size:clamp(44px,5.6vw,80px)!important;line-height:.92!important}
.sheet .cv .cv-line{font-family:"Instrument Sans",Inter,sans-serif}
.cv-band{margin:calc(-1*clamp(22px,3.4vw,44px)) calc(-1*clamp(22px,3.4vw,44px)) clamp(28px,3.4vw,44px);overflow:hidden;border-bottom:0;background:#F3F1EC}
.cv-band.dark{background:#0E0E12;border-color:#0E0E12}
.cv-band.pm-grey{background:#D4D4D6}
.cv-band img{display:block;width:100%;height:auto;transform:scale(1.04);transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}
.cv-fr.in .cv-band img,.cv-hero .cv-band img{transform:none}
.cv-hero{padding-top:clamp(22px,3.4vw,44px)!important}
.cv-cover{margin-bottom:clamp(36px,4vw,56px)}
body:has(.sheet.open) .fs-dot{opacity:0!important;visibility:hidden!important}
@media (prefers-reduced-motion:reduce){.cv-band img{transform:none;transition:none}}
.cv-bento{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,1fr);gap:12px;margin:28px 0 0;align-items:stretch}
.cv-bcol{display:grid;gap:12px}.cv-bcol.r{grid-template-rows:repeat(3,1fr)}
.cv-bc{border:1px solid var(--ln);border-radius:16px;background:#FAFAFA;padding:22px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;transition:transform .25s,border-color .25s}
.cv-bc:hover{transform:translateY(-3px);border-color:var(--gold)}
.cv-ic{position:relative;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;color:#fff;background:radial-gradient(circle at 35% 30%,#E2C27A,#B8892E 70%);box-shadow:0 10px 24px -10px rgba(184,137,46,.8),inset 0 -3px 6px rgba(0,0,0,.12);margin-bottom:6px}
.cv-ic svg{width:24px;height:24px}.cv-ic em{position:absolute;right:-8px;top:-6px;font-style:normal;font-size:10px;background:#fff;color:var(--ink);border:1px solid var(--ln);border-radius:999px;padding:2px 6px}
.cv-bc b{font-size:17px;line-height:1.2}.cv-bc p{margin:0;color:var(--mut);font-size:14px;line-height:1.5}
.cv-bmid{position:relative;border-radius:18px;overflow:hidden;min-height:440px;background:radial-gradient(120% 80% at 50% 0%,#F6E9C9 0%,#EBD7A6 45%,#D9BD7E 100%);display:grid;place-items:end center;padding-top:36px}
.cv-bph{margin:0;width:62%;max-width:250px;border-radius:30px 30px 0 0;border:7px solid #141416;border-bottom:0;overflow:hidden;background:#141416;box-shadow:0 30px 60px -20px rgba(80,55,10,.55)}
.cv-bph img{display:block;width:100%;height:auto}
.cv-bfl{position:absolute;filter:drop-shadow(0 16px 28px rgba(60,40,0,.28))}
.cv-bfl.a{width:88%;left:6%;top:12%}.cv-bfl.b{width:58%;right:4%;top:46%}
@keyframes cvflo{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.cv-mv{position:relative;overflow:visible}
.cv-flt{position:absolute;z-index:2;filter:drop-shadow(0 18px 30px rgba(20,20,60,.22));opacity:0;transform:translateY(16px) scale(.96);transition:opacity .7s ease calc(.35s + var(--j)*.15s),transform .9s cubic-bezier(.2,.8,.2,1) calc(.35s + var(--j)*.15s)}
.cv-fr.in .cv-flt{opacity:1;transform:none}
.cv-flt.tr{width:58%;right:-5%;top:10%}.cv-flt.tl{width:56%;left:-5%;top:12%}.cv-flt.bl{width:56%;left:-5%;bottom:12%}.cv-flt.br{width:56%;right:-5%;bottom:10%}
@media (max-width:900px){.cv-bento{grid-template-columns:1fr}.cv-bmid{min-height:380px;order:-1}.cv-flt.tr,.cv-flt.br{right:0}.cv-flt.tl,.cv-flt.bl{left:0}}
@media (prefers-reduced-motion:reduce){.cv-bfl,.cv-fr.in .cv-flt{animation:none}.cv-flt{opacity:1;transform:none;transition:none}}
@media (max-width:1100px){.cv-rules{grid-template-columns:repeat(2,minmax(0,1fr))}.cv-grid.g4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:900px){.sheet .cv{grid-template-columns:1fr}.cv-layers{display:none}.cv-meta{grid-template-columns:repeat(2,minmax(0,1fr))}.cv-grid.g3,.cv-ops,.cv-move{grid-template-columns:1fr}.cv-move.alt .cv-mt{order:0}.cv-track{grid-template-columns:1fr 1fr;row-gap:24px}.cv-track::before{display:none}.cv-phases{grid-template-columns:1fr}}
@media (max-width:600px){.cv-grid.g2,.cv-grid.g4,.cv-rules,.cv-stats{grid-template-columns:1fr}.cv-tr{grid-template-columns:1.2fr 1fr .45fr .45fr;font-size:13px;padding:10px}.cv-cur{display:none}.cv-ph{border-width:4px;border-radius:20px}.cv-mv{padding:16px}.cv-track{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cv-fr{opacity:1;transform:none;transition:none}.cv-cur{animation:none}}
.pm-land{position:relative;display:grid;place-items:center;padding:clamp(40px,6vw,72px) 0 0;height:clamp(380px,46vw,560px);background:radial-gradient(42% 60% at 50% 100%,rgba(201,162,91,.32),transparent 70%),linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px) 0 0/44px 44px,linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px) 0 0/44px 44px,#0B0B0D!important}
.pm-land .pm-ph{align-self:start;width:min(300px,62%);padding:9px 9px 0;background:#1A1A1E;border-radius:38px 38px 0 0;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 40px 80px -30px rgba(201,162,91,.45)}
.pm-land .pm-ph img{display:block;width:100%;height:auto;border-radius:30px 30px 0 0}
.pm-land .pm-coin{position:absolute;width:clamp(90px,12vw,150px);left:calc(50% + min(150px,31%) - 10px);top:22%;filter:drop-shadow(0 24px 30px rgba(0,0,0,.6)) drop-shadow(0 0 30px rgba(201,162,91,.25));animation:pmcoin 6s ease-in-out infinite}
@keyframes pmcoin{50%{transform:translateY(-10px) rotate(-4deg)}}
.pm-land .pm-cap{position:absolute;left:clamp(18px,3vw,32px);bottom:16px;font-size:11px;letter-spacing:.06em;color:rgba(255,255,255,.55)}
@media(prefers-reduced-motion:reduce){.pm-land .pm-coin{animation:none}}

/* minimal flow, after the MySpace reference */
.cv.pm2 .cv-main{gap:clamp(72px,9vw,128px)}
.cv.pm2 .cv-fr{padding:clamp(28px,4.4vw,64px)}
.cv.pm2 .cv-sub{font-size:18px;max-width:56ch;margin-top:18px}
.cv.pm2 .cv-fr>.cv-grid,.cv.pm2 .cv-fr>.cv-table,.cv.pm2 .cv-fr>.cv-bento{margin-top:clamp(32px,4vw,52px)}
.cv.pm2 .pm-lite .cv-card{border:0;background:#F7F5F0;border-radius:14px;padding:22px 22px 24px}
.cv.pm2 .pm-lite .cv-card b{font-size:17px}.cv.pm2 .pm-lite .cv-card p{font-size:14.5px;line-height:1.5}
.cv.pm2 .cv-aud .cv-card{border-top:3px solid transparent}.cv.pm2 .cv-aud .a0{border-top-color:var(--gold)}.cv.pm2 .cv-aud .a1{border-top-color:var(--blue)}.cv.pm2 .cv-aud .a2{border-top-color:#14AE5C}
.cv.pm2 .cv-band.pm-walk{margin-bottom:0;margin-top:clamp(28px,3.4vw,44px);order:9}
.cv.pm2 #cv-tldr{display:flex;flex-direction:column}.cv.pm2 #cv-tldr .cv-fl{order:0}.cv.pm2 #cv-tldr .cv-h{order:1}.cv.pm2 #cv-tldr .cv-sub{order:2}
.cv.pm2 #cv-tldr .cv-band.pm-walk{margin:clamp(32px,4vw,52px) calc(-1*clamp(28px,4.4vw,64px)) calc(-1*clamp(28px,4.4vw,64px))}
.pm-take{margin-top:clamp(28px,3.4vw,40px);margin-left:auto;max-width:520px;background:linear-gradient(135deg,#C9A25B,#9A7224);color:#fff;border-radius:16px;padding:22px 26px;box-shadow:0 24px 50px -26px rgba(154,114,36,.7)}
.pm-take .mono{font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.pm-take p{margin:8px 0 0;font-size:19px;line-height:1.4;font-weight:500}
.cv.pm2 .cv-mt p{font-size:16px;max-width:40ch}
@media (min-width:901px){.cv.pm2 .cv-flt.br[src*="portfolio"]{width:46%;right:-12%;bottom:8%}}
.pm-mapin{margin:28px 0 0;padding:0;border-top:0}
.pm-mapk{font-size:11px;color:var(--gold)}.pm-mapin .cv-h3{margin-top:10px}
.pm-mapfig{margin:28px 0 0;border-radius:14px;overflow:hidden;background:#F3F1EC}.pm-mapfig img{display:block;width:100%;height:auto}
.pm-mini{list-style:none;margin:20px 0 0;padding:0;display:grid;gap:8px}
.pm-mini li{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:baseline;padding:8px 0;border-top:1px solid var(--ln)}
.pm-mini .mono{font-size:11px;color:var(--gold)}.pm-mini b{font-size:14px;font-weight:600}
.cv.pm2 .pm-tiles .cv-card{padding:18px}.cv.pm2 .pm-tiles .cv-card p{font-size:13.5px}
.cv.pm2 .pm-ops{margin-top:12px!important}.cv.pm2 .pm-ops .cv-card{background:#16140F;color:#F1ECE2}.cv.pm2 .pm-ops .cv-card p{color:#BDB4A2}.cv.pm2 .pm-ops .mono{color:#C9A25B}
.cv.pm2 .cv-fr.pm-dark{background:#16130E;border-color:#16130E;color:#F3EEE4}
.cv.pm2 .pm-dark .cv-h{color:#F3EEE4}.cv.pm2 .pm-dark .cv-fl{color:#9A8F7A}
.pm-res{margin-top:clamp(32px,4vw,52px)}
.pm-row{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:center;padding:clamp(22px,3vw,36px) 0;border-top:1px solid rgba(255,255,255,.12)}
.pm-row:last-child{border-bottom:1px solid rgba(255,255,255,.12)}
.pm-row b{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:clamp(64px,9vw,128px);line-height:.9;color:#E2BE76}
.pm-row p{margin:0;font-size:18px;line-height:1.45;color:#CFC6B4;max-width:32ch}
.cv.pm2 .pm-dark .cv-line{color:#F3EEE4;border-color:#C9A25B}.cv.pm2 .pm-dark .cv-fine{color:#8C826F}
@media(max-width:760px){.pm-row{grid-template-columns:1fr}.pm-take{margin-left:0}}
.cv-move.pm-wide{grid-template-columns:1fr}.cv-move.pm-wide .cv-mt{order:0}.cv-move.pm-wide .cv-mt p{max-width:60ch}
.cv-move.pm-wide .cv-mv{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:clamp(12px,2vw,24px);padding:clamp(20px,3vw,36px)}.cv-move.pm-wide .pm-hv{flex:0 1 210px}
.pm-hv{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:0}.pm-hv .mono{font-size:11px;letter-spacing:.04em;color:var(--gold);text-align:center}
.pm-hv .cv-ph{width:100%;max-width:210px}
@media(max-width:760px){.cv-move.pm-wide .pm-hv{flex-basis:calc(50% - 12px)}}
.pm-ops-col{position:relative;height:clamp(380px,46vw,600px);overflow:hidden;border-radius:16px;background:#EFEDE8;margin-top:28px}
.pm-ops-in{--oh:clamp(140px,16vw,240px);position:absolute;left:52%;top:50%;width:165%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,2.4vw,32px);transform:translate(-50%,-50%) rotate(-20deg)}
.pm-ocol{display:flex;flex-direction:column;gap:clamp(18px,2.4vw,32px)}.pm-ocol.b{margin-top:clamp(80px,12vw,180px)}.pm-ocol.c{margin-top:clamp(30px,5vw,80px)}
.pm-oc{margin:0;background:#fff;border-radius:18px;padding:10px;box-shadow:0 30px 60px -28px rgba(30,25,15,.35),0 0 0 1px rgba(0,0,0,.04)}
.pm-oc img{display:block;width:100%;height:var(--oh);object-fit:cover;object-position:top left;border-radius:10px}
.pm-oc.dark{box-sizing:border-box;height:calc(var(--oh) + 20px);overflow:hidden;background:#111;color:#fff;padding:clamp(18px,2.6vw,36px);display:flex;flex-direction:column;justify-content:center;gap:10px}
.pm-oc.dark .mono{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#C9A25B}
.pm-oc.dark b{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(26px,3.2vw,46px);line-height:.92}
.pm-oc.dark p{margin:0;color:#B9B3A6;font-size:15px}
.pm-dm{margin-top:clamp(28px,3.4vw,44px);border-radius:18px;overflow:hidden;transition:background .6s ease;background:#F3F1EC}
.pm-dm[data-mode=dark]{background:radial-gradient(60% 70% at 50% 90%,rgba(201,162,91,.22),transparent 70%),#0E0F12}
.pm-dmbar{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;padding:18px 20px}
.pm-seg{display:inline-flex;padding:4px;border-radius:999px;background:rgba(0,0,0,.06)}.pm-dm[data-mode=dark] .pm-seg{background:rgba(255,255,255,.08)}
.pm-seg button,.pm-tabs button{font:inherit;font-size:13px;border:0;cursor:pointer;background:transparent;color:#6b665c;padding:8px 14px;border-radius:999px;display:inline-flex;gap:6px;align-items:center;transition:background .3s,color .3s}
.pm-seg svg{width:15px;height:15px}
.pm-seg button[aria-pressed=true]{background:#fff;color:#1a1814;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.pm-dm[data-mode=dark] .pm-seg button{color:#a8a294}.pm-dm[data-mode=dark] .pm-seg button[aria-pressed=true]{background:linear-gradient(135deg,#C9A25B,#9A7224);color:#fff}
.pm-tabs{display:flex;flex-wrap:wrap;gap:4px}.pm-tabs button[aria-selected=true]{color:#9A7224;background:rgba(201,162,91,.16)}
.pm-dm[data-mode=dark] .pm-tabs button{color:#a8a294}.pm-dm[data-mode=dark] .pm-tabs button[aria-selected=true]{color:#E2BE76}
.pm-dmstage{display:grid;place-items:center;padding:12px 0 0;height:clamp(420px,48vw,600px);overflow:hidden}
.pm-dmph{position:relative;align-self:start;cursor:pointer;width:min(320px,70%);aspect-ratio:390/844;padding:10px 10px 0;background:#0a0a0a;border-radius:44px 44px 0 0;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 40px 80px -30px rgba(0,0,0,.5)}
.pm-dmscr{position:absolute;inset:10px 10px 0;border-radius:34px 34px 0 0;overflow:hidden;opacity:0;transition:opacity .45s ease}.pm-dmscr.on{opacity:1}
.pm-dmscr img{position:absolute;inset:0;width:100%;height:auto;display:block;transition:opacity .6s ease,filter .6s ease}
.pm-dmscr img.d{opacity:0}.pm-dm[data-mode=dark] .pm-dmscr img.d{opacity:1}
@media(prefers-reduced-motion:reduce){.pm-dm,.pm-dmscr,.pm-dmscr img{transition:none}}
`;document.head.appendChild(st);
if(document.querySelector('.sheet.open .dp')&&/route-pms/.test(location.hash))openRoute('pms');
})();
