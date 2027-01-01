/* ===== Zero Board case study: canvas layout, pm2 minimal flow like the other case studies ===== */
(function(){
if(typeof CASES==='undefined'||typeof punchyHTML!=='function'||!CASES['zero-board'])return;
const C=CASES['zero-board'];
Object.assign(C,{
  cvKick:'Research to handoff, end to end',
  cvDim:'Five steps · one task at a time · web and app',
  principles:[['One task at a time','Only the next step is active. Everything else waits its turn.'],['Progress you can see','A count, a bar and a time estimate on every step.'],['Learn as you go','Coach marks explain why a step matters, right when it’s next.'],['Reward completion','Every finished step feels like a win, and the last one asks how it went.']],
  insights:[['Users didn’t know their first action after signing up.','A sequential, guided experience gave them a clear sense of direction.'],['Lack of progress visibility made onboarding feel endless.','A progress tracker with a count and time estimates made the finish line visible.'],['Completing small milestones encouraged users to keep going.','Each finished step unlocks the next, so every win builds momentum.'],['Too many options at once caused overwhelm.','Progressive learning, one action at a time, reduced overwhelm and improved retention.']],
  persona:{name:'Rohan Sharma',meta:'Independent financial advisor · 32 · Tier 2 city · recently moved from sales to finance',about:'Rohan is a new mutual fund distributor. He’s ambitious and comfortable with tech, but new to financial tools and online investment workflows. When he first logs in, he’s welcomed by a dashboard full of unfamiliar terms (AUM, SIPs, brokerage calculators) and several calls to action competing for attention. He wants to act quickly, but isn’t sure where to start.',quote:'I really want to get started, but I’m not sure which step to take first. I just need someone, or something, to guide me through it.',cols:[['Goals',['Understand the platform and how it helps manage clients','Complete the first transaction and feel confident','Build credibility with clients by looking ready','Stop depending on the support team']],['Pain points',['Too many calls to action, no idea what matters most','Jargon and technical steps like “Digi-KYC”','Unsure of the order: book a demo first, or add a client?','No sense of progress or visible completion']],['Needs',['A guided path in small, actionable steps','Visibility into what’s done and what’s next','Clear, jargon-free instructions','Reassurance that he’s doing it right']]]},
  goals:[['Increase first transactions','Make it easy and intuitive to complete the first action.'],['Simplify the journey','Reduce cognitive load with sequential steps.'],['Give clarity and feedback','Show progress and next steps, so partners always know what to do.'],['Reduce support dependency','Let partners find their way without frequent support calls.']],
  hmw:'How might we guide new partners through key milestones, so they complete their first transaction with clarity and confidence?',
  questions:['What should the first-time experience look like for a new partner?','Which parts of the existing dashboard are essential to keep?','How do we add guidance and feedback without adding complexity?','How do we make onboarding feel like progress, not work?'],
  interactions:[['Guided progression','Only one task is active at a time, reducing decision fatigue.'],['Motivational feedback','Contextual nudges and completion states reassure partners they’re on track.'],['Smart sync','Steps done elsewhere, like KYC, show up in Zero Board instantly.'],['Seamless continuation','Partners can carry on from anywhere in the product, without going back to the dashboard.'],['Scalable modules','Tasks, copy, states and order can change without a redesign.'],['CSAT feedback loop','After the last task, a short survey asks how onboarding felt.']],
  next:'Next: expand the modules, keep collecting CSAT feedback and refine the mobile experience further.',
  shipped:['A five-step checklist above the dashboard','Time estimates and a progress bar','Coach marks for every return state','Status messages inside the checklist','Swipeable task cards in the partner app','A CSAT survey after the first transaction']
});

{const mv=C.moves||[];const f=r=>mv.find(m=>r.test(m.h||''));
 const a=f(/guided start/i);if(a)Object.assign(a,{img:'img/zb/w-welcome.webp',still:null,gif:false,frame:'web',alt:'Welcome dialog after sign-up: Step 2, let’s move forward, with Schedule a Demo and Add your first client',p:'New partners are welcomed by name, then offered their first two moves, booking a demo or adding a client, instead of landing on a busy dashboard.'});
 const b=f(/one checklist/i);if(b)Object.assign(b,{img:'img/zb/w-check1.webp',gif:false,frame:'web',alt:'Onboarding checklist at 1 of 4 above the dashboard, with the demo done and Add Your First Client active',extra:'img/zb/w-check4.webp',extraAlt:'Onboarding checklist at 4 of 4 with every step completed'});
 const c=f(/coach marks/i);if(c)Object.assign(c,{img:'img/zb/w-next.webp',gif:false,frame:'web',alt:'Task completed dialog with a View Next Task button',extra:'img/zb/w-coach-client.webp',extraAlt:'Coach mark spotlighting Add Your First Client: click Add Client to start your next task'});
 const g=(C.gallery||[]).find(x=>/coach/i.test(x.h||''));if(g)g.items=[['img/zb/w-coach-demo.webp','Fresh start: book a demo first'],['img/zb/w-coach-client.webp','Demo done: add your first client'],['img/zb/w-locked.webp','Locked: finish the current task to unlock the next'],['img/zb/w-kyc-all.webp','All clients KYC-verified: add a client or transact']];}
const ID='zero-board';
const LAYERS=[['zb-why','Why'],['zb-problem','Observation'],['zb-ins','Insights'],['zb-persona','Persona'],['zb-goal','Goal'],['zb-flow','Flow'],['zb-bet','The bet'],['zb-wire','Wireframes'],['zb-moves','Key decisions'],['zb-int','Interactions'],['zb-states','Every state'],['zb-role','My role'],['zb-results','Impact']];
const ICO=['<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>','<path d="M4 18h16"/><path d="M4 18V8M10 18V5M16 18v-7"/>','<path d="M12 3a6 6 0 0 1 6 6c0 2.5-1.5 4-3 5v3H9v-3c-1.5-1-3-2.5-3-5a6 6 0 0 1 6-6z"/><path d="M10 21h4"/>','<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'];
const fr=(id,n,label,h,sub,body,band='')=>`<section class="cv-fr" id="${id}"><span class="cv-fl mono">Frame ${n} · ${label}</span>${band}<h2 class="cv-h">${h}</h2>${sub?`<p class="cv-sub">${sub}</p>`:''}${body}</section>`;
const ph=(s,a)=>`<figure class="cv-ph"><img src="${s}" alt="${a}" loading="lazy"></figure>`;
const pl=(s,a)=>`<figure class="lp-pl"><img src="${s}" alt="${a}" loading="lazy" decoding="async"></figure>`;
const bcard=(p,i)=>`<div class="cv-bc"><span class="cv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[i]}</svg><em class="mono">${String(i+1).padStart(2,'0')}</em></span><b>${p[0]}</b><p>${p[1]}</p></div>`;
const TAKE=(t,l='The takeaway')=>`<aside class="pm-take zb-take"><span class="mono">${l}</span><p>${t}</p></aside>`;
const G=(g,cls='')=>`<div class="zb-gal ${cls} c${g.cols}">${g.items.map(([s,c])=>`<figure><img src="${s}" alt="${c}" loading="lazy" decoding="async"><figcaption class="mono">${c}</figcaption></figure>`).join('')}</div>`;
function html(rt,k,nx){const c=C;let n=0;const N=()=>String(++n).padStart(2,'0');const P=c.principles;const gal=c.gallery||[];const M=c.moves.filter(m=>!/^Wireframes/i.test(m.h));
  return `<div class="cv zb pm2" style="--gold:#2B55B8">
  <aside class="cv-layers" aria-label="Case study sections"><div class="cv-lh"><span class="on">Layers</span><span>Assets</span></div><p class="cv-pg mono">Page · Zero Board</p><ul>${LAYERS.map(([id,t])=>`<li><a href="#${id}" data-cv="${id}"><i>#</i>${t}</a></li>`).join('')}</ul></aside>
  <div class="cv-main">
  ${fr('zb-why',N(),'Why','New partners, no clear first step','Many partners joining AssetPlus are new to financial distribution. After signing up, they landed on the dashboard with no clear first step, and many never reached their first transaction.',`<div class="cv-grid g2 pm-lite">${c.before.map(([i,h,p])=>`<div class="cv-card"><span class="mono">${i}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`+TAKE('The goal wasn’t to redesign the dashboard. It was to give a first-time partner one clear next step, every time they came back.'))}

  ${fr('zb-problem',N(),'The observation','What the data showed','Behaviour data, interviews and support tickets pointed the same way.',`<figure class="zb-shot"><img src="${c.beforeImg}" alt="${c.beforeAlt}" loading="lazy" decoding="async"><figcaption>${c.beforeCap}</figcaption></figure><div class="zb-ins"><b>${c.insight[0]}</b><p>${c.insight[1]}</p></div>`)}

  ${fr('zb-ins',N(),'Insights','What the research told us','Four patterns shaped the design direction, each with a response.',`<ol class="zb-ir">${c.insights.map(([a,b],i)=>`<li><span class="mono">0${i+1}</span><p>${a}</p><b>${b}</b></li>`).join('')}</ol>`)}

  ${fr('zb-persona',N(),'Persona','Who we designed for','',(()=>{const q=c.persona;return `<div class="em-per zb-per"><div class="zb-pt"><figure class="zb-pic" aria-hidden="true"><svg viewBox="0 0 200 210" preserveAspectRatio="xMidYMid slice"><rect width="200" height="210" fill="#DCE5F7"/><circle cx="100" cy="104" r="74" fill="#fff" opacity=".5"/><path d="M28 210c0-44 30-64 72-64s72 20 72 64z" fill="#2B55B8"/><path d="M84 146l16 26 16-26" fill="#EEF3FF"/><path d="M100 172v38" stroke="#18306E" stroke-width="2"/><rect x="88" y="118" width="24" height="32" rx="10" fill="#8FB0FF"/><g transform="translate(100 100) scale(.75) translate(-100 -100)"><ellipse cx="66" cy="98" rx="6" ry="9" fill="#8FB0FF"/><ellipse cx="134" cy="98" rx="6" ry="9" fill="#8FB0FF"/><ellipse cx="100" cy="94" rx="34" ry="40" fill="#9DBBFF"/><path d="M66 92c-3-34 16-46 36-46 24 0 37 15 32 46-3-14-13-24-34-24-18 0-29 10-34 24z" fill="#18306E"/></g></svg><span class="zb-bub">Which step first?</span></figure><div class="zb-pid"><span class="mono">Primary persona · validated through interviews</span><b>${q.name}</b><dl class="zb-pf">${q.meta.split(' · ').map((x,i)=>`<div><dt class="mono">${['Role','Age','Location','Background'][i]||'Detail'}</dt><dd>${x.replace(/^./,s=>s.toUpperCase())}</dd></div>`).join('')}</dl></div></div><div class="zb-pb"><blockquote class="em-quote"><p>“${q.quote}”</p></blockquote><p class="em-per-about">${q.about}</p></div><div class="em-per-cols">${q.cols.map(([h,l])=>`<div><span class="mono">${h}</span><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div>`})())}

  ${fr('zb-goal',N(),'Goal','Clear direction, one step at a time','The experience needed step-by-step guidance and feedback, so new partners could reach their first transaction with confidence.',`<div class="cv-grid g2 pm-lite">${c.goals.map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`+TAKE(c.hmw,'How might we'))}

  ${fr('zb-flow',N(),'Flow',c.flow.h,c.flow.sub,`<div class="zb-qs"><span class="mono">Four questions first</span><ol>${c.questions.map((q,i)=>`<li><span class="mono">0${i+1}</span>${q}</li>`).join('')}</ol></div><ol class="au-steps zb-steps">${c.flow.steps.map((s,i)=>`<li><span class="mono">Step ${i+1}</span><b>${s}</b></li>`).join('')}</ol>`+TAKE(c.flow.note))}

  ${fr('zb-bet',N(),'The bet','A checklist that steps aside when it’s done','Four rules shaped every screen.',`<div class="cv-bento zb-two"><div class="cv-bcol">${bcard(P[0],0)}${bcard(P[1],1)}</div><div class="cv-bcol r">${bcard(P[2],2)}${bcard(P[3],3)}</div></div>`,`<figure class="zb-mod"><img src="img/zb/modules.webp" alt="Modular step cards: each card holds a step, a title, a short description and one action, so steps can be added or reordered without a redesign" loading="lazy" decoding="async"><figcaption class="mono">One step, one card, one action · the direction these five steps set for the design</figcaption></figure>`)}

  ${fr('zb-wire',N(),'Wireframes','Structure first, pixels later',c.moves[0].p,`<div class="cv-chips zb-chips">${c.moves[0].chips.map(x=>`<span>${x}</span>`).join('')}</div>`,`<figure class="cv-band lp-band zb-band"><img src="${c.moves[0].img}" alt="${c.moves[0].alt}" loading="lazy" decoding="async"></figure>`)}

  ${fr('zb-moves',N(),'Key decisions','How Zero Board guides a partner to the first transaction','',M.map((m,i)=>`<div class="cv-move ${i%2?'alt':''}"><div class="cv-mt"><span class="mono">${String(i+1).padStart(2,'0')}${m.gif?' · Animated':''}</span><h3>${m.h}</h3><p>${m.p}</p></div><div class="cv-mv lp-mv ${m.frame==='phone'?'au-phmv':''}">${m.frame==='phone'?ph(m.img,m.alt):pl(m.img,m.alt)}${m.extra?(m.frame==='phone'?ph:pl)(m.extra,m.extraAlt):''}</div></div>`).join(''))}

  ${fr('zb-int',N(),'Key interactions','Small rules that keep it moving','',`<div class="cv-grid g3 pm-lite">${c.interactions.map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`)}

  ${fr('zb-states',N(),'Every state','Designed for every way back in','Every path a new partner can take was designed, not just the happy one.',`${gal.map((g,i)=>`<div class="zb-gh"><span class="mono">0${i+1}</span><div><b>${g.h}</b><p>${g.sub}</p></div></div>${G(g)}`).join('')}<div class="zb-edges"><span class="mono">Edge cases covered</span><ul>${c.edges.map(x=>`<li>${x}</li>`).join('')}</ul></div>`)}

  ${fr('zb-role',N(),'My role','Led end to end','From interviews and data to the developer handoff, aligning onboarding goals with activation metrics.',`<ol class="lp-checks zb-chain">${c.owned.map((o,i)=>`<li><span class="mono">${i+1}</span>${o}</li>`).join('')}</ol>`)}

  ${fr('zb-results',N(),'Impact','A first transaction, sooner','Measured within 8 weeks of launch.',`<ul class="lp-shipd">${c.shipped.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pm-res">${c.impact.map(([v,t])=>`<div class="pm-row"><b>${v}</b><p>${t}</p></div>`).join('')}</div><ul class="zb-qual">${c.qual.map(x=>`<li>${x}</li>`).join('')}</ul><blockquote class="cv-line">${c.line}</blockquote><p class="zb-next">${c.next}</p><p class="cv-fine mono">${c.note}</p>`).replace('<section class="cv-fr"','<section class="cv-fr pm-dark"')}

  <a class="cv-next" href="#route-${nx.id}" data-cursor="next"><span class="mono">Up next · ${nx.code}</span><b>${nx.title} →</b></a>
  </div></div>`}
function init(){const root=document.querySelector('.sheet .cv.zb');if(!root||root.dataset.init)return;root.dataset.init=1;const sc=root.closest('.sheet');
  const links=[...root.querySelectorAll('.cv-layers a')];
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.cv);if(t)sc.scrollTo({top:t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-70,behavior:'smooth'})}));
  const fs=LAYERS.map(([id])=>root.querySelector('#'+id)).filter(Boolean);
  const spy=()=>{if(!root.isConnected){sc.removeEventListener('scroll',spy);return}let cur=fs[0];const y=sc.getBoundingClientRect().top+140;fs.forEach(f=>{if(f.getBoundingClientRect().top<=y)cur=f});links.forEach(a=>a.parentElement.classList.toggle('sel',a.dataset.cv===cur.id))};
  sc.addEventListener('scroll',spy,{passive:true});spy();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:sc,threshold:.12});
  root.querySelectorAll('.cv-fr').forEach(f=>io.observe(f))}
const _p=punchyHTML;
punchyHTML=function(rt,k,nx){if(rt.id===ID){requestAnimationFrame(()=>requestAnimationFrame(init));return html(rt,k,nx)}return _p(rt,k,nx)};
const st=document.createElement('style');st.id='zb-css';st.textContent=`
.cv.zb .cv-ic{background:radial-gradient(circle at 35% 30%,#8FB0FF,#2B55B8 62%,#18306E 120%);box-shadow:0 10px 24px -10px rgba(43,85,184,.7),inset 0 -3px 6px rgba(0,0,0,.14)}
.cv.zb .cv-bc:hover{border-color:#2B55B8}
.cv.zb .cv-bcol.r{grid-template-rows:repeat(2,1fr)}
.cv.zb .cv-bento.zb-two{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;grid-template-areas:none!important;gap:16px;align-items:stretch}
.cv.zb .zb-two>*{grid-column:auto!important;grid-row:auto!important;order:0!important}
@media (max-width:760px){.cv.zb .cv-bento.zb-two{grid-template-columns:1fr!important}}
.cv.zb .zb-mid{background:radial-gradient(90% 70% at 70% 10%,rgba(143,176,255,.55),transparent 60%),linear-gradient(150deg,#3D6BD6,#18306E);display:flex;flex-direction:column;justify-content:center;gap:16px;padding:28px 18px}
.zb-mcard{margin:0;border-radius:10px;overflow:hidden;box-shadow:0 22px 40px -18px rgba(8,20,60,.6);transform:rotate(-2deg)}.zb-mcard.b{transform:rotate(2deg) translateX(6%)}.zb-mcard img{display:block;width:100%;height:auto}
.zb-pull{margin:26px 0 0;font-family:"League Gothic",Anton,Impact,sans-serif;font-size:clamp(30px,3.4vw,46px);line-height:1;text-transform:uppercase;color:#2B55B8}
.zb-shot{margin:clamp(28px,3.4vw,44px) 0 0;padding:clamp(14px,2.4vw,28px);border-radius:20px;background:#F3F5FA;border:1px solid var(--ln)}
.zb-shot img{display:block;width:100%;height:auto;border-radius:10px;box-shadow:0 24px 50px -30px rgba(20,30,70,.45)}
.zb-shot figcaption{margin-top:14px;font-size:14.5px;line-height:1.5;color:var(--mut);max-width:70ch}
.zb-ins{display:flex;gap:24px;align-items:center;margin:22px 0 0;padding:22px 26px;border-radius:16px;background:linear-gradient(120deg,#EAF0FD,#F3F6FD)}
.zb-ins b{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:clamp(56px,6vw,80px);line-height:.9;color:#2B55B8}
.zb-ins p{margin:0;font-size:16.5px;line-height:1.5;max-width:56ch}
.au-steps{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.au-steps li{position:relative;border:1px solid var(--ln);border-radius:14px;padding:16px;background:#fff;display:flex;flex-direction:column;gap:8px}
.au-steps li:not(:last-child)::after{content:"→";position:absolute;right:-11px;top:50%;transform:translateY(-50%);width:20px;height:20px;display:grid;place-items:center;background:#fff;border:1px solid var(--ln);border-radius:50%;font-size:11px;z-index:1}
.au-steps b{font-size:15.5px;line-height:1.35;font-weight:600}
.cv.zb .zb-steps .mono,.cv.zb .zb-steps li:not(:last-child)::after{color:#2B55B8}.cv.zb .zb-steps .mono{font-size:11px}
.cv.zb .zb-chips{margin-top:22px}
.cv-band.lp-band.zb-band{background:#F4F4F2}.cv.zb .cv-band.lp-band img{max-height:none;width:100%;margin:0 auto;box-shadow:none}
.cv.zb .cv-mv{background:radial-gradient(90% 80% at 50% 0%,#EAF0FD,#DCE6FA);border-radius:16px}
.cv.zb .au-phmv{display:flex;gap:16px;justify-content:center}.cv.zb .au-phmv .cv-ph{max-width:230px}
.zb-gh{display:grid;grid-template-columns:44px 1fr;gap:16px;align-items:baseline;margin:clamp(30px,3.6vw,48px) 0 16px;padding-top:18px;border-top:1px solid var(--ln)}
.zb-gh .mono{font-size:12px;color:#2B55B8}.zb-gh b{font-size:19px}.zb-gh p{margin:4px 0 0;color:var(--mut);font-size:15px}
.zb-gal{display:grid;gap:14px}.zb-gal.c2{grid-template-columns:repeat(2,minmax(0,1fr))}.zb-gal.c1{grid-template-columns:repeat(2,minmax(0,1fr))}
.zb-gal figure{margin:0;padding:12px;border-radius:14px;background:#F3F5FA;border:1px solid var(--ln)}
.zb-gal img{display:block;width:100%;height:auto;border-radius:8px;box-shadow:0 14px 30px -20px rgba(20,30,70,.45)}
.zb-gal figcaption{margin-top:10px;font-size:11px;letter-spacing:.04em;color:#2B55B8}
.zb-edges{margin-top:clamp(30px,3.6vw,48px)}.zb-edges .mono{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8A8A8A}
.zb-edges ul{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.zb-edges li{font-size:14px;padding:8px 14px;border-radius:999px;background:#EEF3FF;border:1px solid #CCDAF7;color:#18306E}
.cv.zb .zb-chain{margin-top:28px}.cv.zb .zb-chain li .mono{background:#EEF3FF;color:#2B55B8}
.cv.zb.pm2 .pm-take{background:linear-gradient(135deg,#3D6BD6,#18306E);box-shadow:0 24px 50px -26px rgba(24,48,110,.7)}
.cv.zb.pm2 .pm-dark .pm-row b{color:#9DBBFF}
.cv.zb.pm2 .lp-shipd li{color:#D9E1F2}
.lp-shipd{list-style:none;margin:28px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.lp-shipd li{font-size:13.5px;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 14px}
.zb-qual{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:0}.zb-qual li{padding:12px 0 12px 22px;border-top:1px solid rgba(255,255,255,.12);position:relative;color:#C9D3EA;font-size:15px}.zb-qual li::before{content:"";position:absolute;left:0;top:19px;width:8px;height:8px;border-radius:50%;background:#9DBBFF}
.zb-ir{list-style:none;margin:clamp(28px,3.4vw,44px) 0 0;padding:0}
.zb-ir li{display:grid;grid-template-columns:44px minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:baseline;padding:18px 0;border-top:1px solid var(--ln)}.zb-ir li:last-child{border-bottom:1px solid var(--ln)}
.zb-ir .mono{font-size:12px;color:#2B55B8}.zb-ir p{margin:0;color:var(--mut);font-size:15.5px;line-height:1.5}.zb-ir b{font-size:16.5px;line-height:1.45;font-weight:600}
.zb-ir li b::before{content:"→ ";color:#2B55B8}
@media(max-width:760px){.zb-ir li{grid-template-columns:36px 1fr}.zb-ir b{grid-column:2}}
.zb-per{margin-top:clamp(20px,2.6vw,32px);border-radius:18px;background:#F4F7FE;border:1px solid #DCE5F7;padding:clamp(20px,2.6vw,32px)}
.zb-per .em-per-id{display:flex;gap:16px;align-items:center}.zb-per .em-av{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#3D6BD6,#18306E);color:#fff;font-weight:600}
.zb-per .em-per-id .mono{font-size:11px;color:#2B55B8}.zb-per .em-per-id b{display:block;font-size:22px;margin:2px 0}.zb-per .em-per-id p{margin:0;color:var(--mut);font-size:14px}
.zb-per .em-per-about{margin:18px 0 0;font-size:16px;line-height:1.55;max-width:72ch}
.zb-per .em-quote{margin:18px 0 0;padding:20px 24px;border-left:3px solid #2B55B8;background:#fff;border-radius:0 14px 14px 0}.zb-per .em-quote p{margin:0;font-size:clamp(17px,1.5vw,20px);line-height:1.5}
.zb-per .em-per-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:20px}.zb-per .em-per-cols>div{background:#fff;border-radius:12px;padding:16px 18px}
.zb-per .em-per-cols .mono{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#2B55B8}.zb-per .em-per-cols ul{margin:10px 0 0;padding-left:18px;display:grid;gap:6px}.zb-per .em-per-cols li{font-size:14px;line-height:1.45}
@media(max-width:760px){.zb-per .em-per-cols{grid-template-columns:1fr}}
.cv.zb .zb-per{display:grid;grid-template-columns:minmax(220px,280px) minmax(0,1fr);grid-template-rows:auto 1fr;gap:clamp(20px,2.6vw,32px) clamp(24px,3.4vw,48px);align-items:start}
.cv.zb .zb-per .zb-pt{grid-row:1/3}
.zb-pf{margin:12px 0 0;display:grid}.zb-pf>div{display:grid;grid-template-columns:78px minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid var(--ln)}.zb-pf dt{font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#2B55B8;padding-top:2px}.zb-pf dd{margin:0;font-size:13.5px;line-height:1.4}
.cv.zb .zb-pb .em-quote{margin:0;padding:0 0 0 20px;background:none;border-radius:0}.cv.zb .zb-pb .em-quote p{font-size:clamp(20px,1.9vw,25px);line-height:1.35;font-weight:500;letter-spacing:-.01em}
.cv.zb .zb-per .em-per-cols{grid-column:2;margin-top:0;align-self:start}
@media(max-width:1100px){.cv.zb .zb-per .zb-pt{grid-row:auto}.cv.zb .zb-per .em-per-cols{grid-column:1/-1}}
.zb-pt{background:#fff;border-radius:16px;padding:12px;box-shadow:0 24px 50px -30px rgba(20,30,70,.45)}
.zb-pic{position:relative;margin:0;border-radius:12px;overflow:hidden}.zb-pic svg{display:block;width:100%;height:150px}
.zb-bub{position:absolute;right:10px;top:12px;font-size:12.5px;font-weight:600;color:#18306E;background:#fff;padding:7px 11px;border-radius:12px 12px 2px 12px;box-shadow:0 10px 20px -10px rgba(8,20,60,.5)}
.zb-pid{padding:14px 6px 6px}.zb-pid .mono{font-size:10.5px;color:#2B55B8}.zb-pid b{display:block;font-size:22px;margin:4px 0 10px}
.zb-ptags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}.zb-ptags li{font-size:12.5px;line-height:1.3;padding:5px 10px;border-radius:999px;background:#EEF3FF;border:1px solid #CCDAF7;color:#18306E}
.cv.zb .zb-pb .em-per-about{margin:18px 0 0;color:var(--mut)}
@media(max-width:760px){.cv.zb .zb-per{grid-template-columns:1fr}.cv.zb .zb-per .zb-pt{max-width:340px}.cv.zb .zb-per .em-per-cols{grid-column:1}}
.zb-qs{margin:28px 0 0}.zb-qs>.mono{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8A8A8A}
.zb-qs ol{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.zb-qs li{display:flex;gap:12px;padding:14px 16px;border-radius:12px;background:#F4F7FE;font-size:15px;line-height:1.45}.zb-qs li .mono{color:#2B55B8;font-size:11px;padding-top:3px}
@media(max-width:700px){.zb-qs ol{grid-template-columns:1fr}}
.zb-next{margin:22px 0 0;color:#C9D3EA;font-size:15.5px;line-height:1.5}
.cv.zb .lp-mv:has(>.lp-pl+.lp-pl){display:grid!important;grid-template-columns:1fr!important;gap:14px;padding:clamp(14px,2vw,24px)}
.cv.zb .lp-mv:has(>.lp-pl+.lp-pl)>.lp-pl{width:100%!important;max-width:none!important;margin:0!important}
.zb-mod{margin:clamp(24px,3vw,36px) 0 0}.zb-mod img{display:block;width:100%;height:auto;border-radius:18px}.zb-mod figcaption{margin-top:12px;font-size:11px;letter-spacing:.04em;color:#2B55B8}
#zb-bet .zb-mod{margin:clamp(16px,2vw,24px) 0 clamp(24px,3vw,40px)}
.cv.zb .zb-steps{grid-template-columns:repeat(5,minmax(0,1fr))}
@media (max-width:900px){.cv.zb .zb-steps{grid-template-columns:1fr 1fr}}
@media (max-width:600px){.cv.zb .zb-steps{grid-template-columns:1fr}}
@media (max-width:900px){.au-steps{grid-template-columns:1fr 1fr}.au-steps li::after{display:none}.zb-ins{flex-direction:column;align-items:flex-start}}
@media (max-width:600px){.au-steps,.zb-gal.c2,.zb-gal.c1{grid-template-columns:1fr}}
`;document.head.appendChild(st);
})();
