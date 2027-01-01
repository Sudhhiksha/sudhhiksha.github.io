/* ===== Onboarding without uncertainty (empanelment): canvas layout, same structure as the other case studies ===== */
(function(){
if(typeof CASES==='undefined'||typeof caseHTML!=='function'||!CASES.empanelment)return;
const C=CASES.empanelment;
Object.assign(C,{
  cvKick:'Research to shipped, end to end',
  cvDim:'Every document listed upfront · one continuous flow',
  shipped:['A sign-up that lists every document before the first field','A persistent stepper, so progress is always visible','Email and phone verified separately, with inline errors','Documents Required, one tap away at every step','Guided bank details with the ₹1 penny drop explained','An automatic redirect to the dashboard at the end']
});
if(Array.isArray(C.impact)&&!C.impact.some(r=>/median/i.test(r[1]||'')))C.impact.unshift(['4 min','median time to complete empanelment over the 3 months after release, down from 6–10 min before']);
if(Array.isArray(C.impact)&&!C.impact.some(r=>/top of the funnel/i.test(r[1]||''))){const i=C.impact.findIndex(r=>/median/i.test(r[1]||''));C.impact.splice(i+1,0,['+12%','increase in conversion from the top of the funnel to an account created'])}
if(Array.isArray(C.impact))C.impact=C.impact.filter(r=>!/14%/.test(r[0]||''));
if(Array.isArray(C.impact)&&!C.impact.some(r=>/support tickets/i.test(r[1]||'')))C.impact.push(['Fewer','support tickets about empanelment, now that every step and every failed check explains itself']);
{const HD={'img/cs/before-manual.webp':'img/cs/hd/before-manual.webp','img/cs/before-express.webp':'img/cs/hd/before-express.webp','img/cs/entry-new.webp':'img/cs/hd/entry-new.webp','img/cs/stepper.webp':'img/cs/hd/stepper.webp','img/cs/otp-states.webp':'img/cs/hd/otp-states.webp','img/cs/docs-modal.webp':'img/cs/hd/docs-modal.webp','img/cs/bank-guide.webp':'img/cs/hd/bank-guide.webp','img/cs/penny-drop.webp':'img/cs/hd/penny-drop.webp','img/cs/success.webp':'img/cs/hd/success.webp'};const m=o=>{if(o&&HD[o.img])o.img=HD[o.img]};(C.before||[]).forEach(m);(C.screens||[]).forEach(s=>{m(s);if(s.before)m(s.before);if(s.after)m(s.after);(s.pair||[]).forEach(m)});if(HD[C.hero])C.hero=HD[C.hero];if(C.wire&&HD[C.wire.img])C.wire.img=HD[C.wire.img]}
const ID='empanelment';
const LAYERS=[['em-why','Why'],['em-problem','Observation'],['em-before','Old flow'],['em-insights','Insights'],['em-bet','The bet'],['em-wire','Wireframes'],['em-moves','Key decisions'],['em-phase','Rollout'],['em-role','My role'],['em-results','Impact']];
const ICO=['<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>','<path d="M12 8v5"/><circle cx="12" cy="16.5" r=".8"/><circle cx="12" cy="12" r="9"/>','<path d="M4 12a8 8 0 1 0 3-6.3"/><path d="M4 4v4h4"/>','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>'];
const fr=(id,n,label,h,sub,body,band='')=>`<section class="cv-fr" id="${id}"><span class="cv-fl mono">Frame ${n} · ${label}</span>${band}<h2 class="cv-h">${h}</h2>${sub?`<p class="cv-sub">${sub}</p>`:''}${body}</section>`;
const band=(f,alt)=>`<figure class="cv-band lp-band em-band"><img src="${f}" alt="${alt}" loading="lazy" decoding="async"></figure>`;
const wb=(s,a)=>`<figure class="lp-pl em-pl"><img src="${s}" alt="${a}" loading="lazy" decoding="async"></figure>`;
const fl=(f,p,j)=>`<img class="cv-flt ${p}" style="--j:${j}" src="img/cs/s/${f}.webp" alt="" loading="lazy">`;
const FLT={1:[['steps','tl']],3:[['help','br']],4:[['bank-hint','bl']]};
const bcard=(p,i)=>`<div class="cv-bc"><span class="cv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[i]}</svg><em class="mono">${String(i+1).padStart(2,'0')}</em></span><b>${p[2]}</b><p><span class="em-prob">${p[0]}.</span> ${p[1]}</p></div>`;
const TAKE=t=>`<aside class="pm-take em-take"><span class="mono">The takeaway</span><p>${t}</p></aside>`;
const SH={
  signals:[['Support tickets','Clustered around one question: “What should I upload?”'],['Drop-offs','Happened again and again, the moment documents appeared unexpectedly.'],['Ops team','Repeated the same explanations to partner after partner.']],
  insights:[['Progress visibility builds confidence','People kept going when they could see where they were and what was left.'],['Small milestones encourage completion','Breaking onboarding into smaller steps reduced anxiety.'],['Silent failures erode trust','No feedback on a failed check meant confusion and drop-offs.'],['One size didn’t fit all','Every ARN type was treated the same, causing needless manual checks.'],['Progressive disclosure reduces overwhelm','Asking for things in context felt manageable. Asking all at once didn’t.']],
  caps:['Value and social proof first, and every document you’ll need, before a single field. The list changes with the ARN type you pick, so it only shows the documents that apply to you.','A persistent stepper shows what’s done and what’s next.','Email and phone verified separately, with inline errors. One failed OTP no longer sinks the other.','Shown upfront for your ARN type, and one tap away at every step.','Where to find each number, and the ₹1 penny drop explained before it happens.','An automatic redirect to the dashboard, so the first real action is seconds away.']
};
const X='img/cs/x/';
const sc=(f,cls,lbl,a)=>`<figure class="em-sc ${cls}"><img src="${X}${f}.webp?v=1" alt="${a}" loading="lazy" decoding="async">${lbl?`<figcaption class="mono">${lbl}</figcaption>`:''}</figure>`;
const dk=(...a)=>`<div class="em-stk em-deck"><div class="em-dk">${a.map(([f,l,al],i)=>`<figure class="em-sc d${i}" data-k="${i}"><img src="${X}${f}.webp?v=1" alt="${al}" loading="lazy" decoding="async"></figure>`).join('')}</div><ol class="em-dkl mono">${a.map(([f,l],i)=>`<li><button type="button" data-k="${i}" aria-pressed="${i===0}">${l}</button></li>`).join('')}</ol></div>`;
const NUM=i=>String(i+1).padStart(2,'0');
const LOGIN=n=>`<div class="cv-move em-wide"><div class="cv-mt"><span class="mono">${String(n).padStart(2,'0')} · Coming back</span><h3>Next time, a login that shows partners they’re in good company</h3><p>Once set up, returning partners log in to testimonials from other partners and a preview of the product, not a bare form.</p></div><div class="em-stk em-two">${sc('entry2b','t','Log in · partner testimonials','Login screen with partner testimonials')}${sc('entry1b','t','Log in · product preview','Login screen with a product preview')}</div></div>`;
const RESUME=n=>`<div class="cv-move em-wide"><div class="cv-mt"><span class="mono">${String(n).padStart(2,'0')} · Resume</span><h3>Never sent back to the start</h3><p>Once phone and email are verified, everything entered on the first screen is saved. A partner who leaves and comes back picks up where they stopped, without filling it in again or redoing either OTP.</p></div><div class="cv-grid g3 pm-lite">${[['Saved after OTP','Details from the first screen are stored as soon as both OTPs pass.'],['Come back any time','Returning partners land where they left off, not on an empty form.'],['Verify once','Phone and email stay verified, so there is no second round of OTPs.']].map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div></div>`;
const VIS={
 0:`<div class="em-stk em-one">${sc('entry3','o1','','Sign-up screen listing every document needed')}</div>`,
 1:`<div class="em-stk em-one">${sc('stepper','o1','','Account verification with a persistent stepper')}</div>`,
 2:`<div class="em-stk em-trio">${sc('otp2','m','','Email OTP rejected while phone is verified')}${sc('otp3','','','OTP fields, empty')}${sc('otp1','','','Both OTPs entered')}</div>`,
 3:`<div class="em-stk em-one">${sc('docs-anim','o1 em-rd','','Animation: tapping the floating documents button opens Documents Required over the Personal details step, then closes it')}</div>`,
 4:`<figure class="em-colg" style="margin:0;border-radius:22px;overflow:hidden;box-shadow:0 30px 60px -36px rgba(20,40,100,.45)"><img src="${X}bank-collage3.webp" alt="Collage of the bank details screens: empty form, account mismatch, IFSC check with where-to-find-it guidance, the ₹1 penny drop dialog and setup complete" loading="lazy" decoding="async" style="display:block;width:100%;height:auto"></figure>`,
 5:`<div class="em-stk em-one">${sc('bsucc','o1','','Setup complete with an automatic redirect')}</div>`
};
function html(rt,k,nx){const c=C;let n=0;const N=()=>String(++n).padStart(2,'0');const P=c.problems;const S=SH;
  return `<div class="cv em pm2" style="--gold:#2459C4">
  <aside class="cv-layers" aria-label="Case study sections"><div class="cv-lh"><span class="on">Layers</span><span>Assets</span></div><p class="cv-pg mono">Page · Empanelment</p><ul>${LAYERS.map(([id,t])=>`<li><a href="#${id}" data-cv="${id}"><i>#</i>${t}</a></li>`).join('')}</ul></aside>
  <div class="cv-main">
  ${fr('em-why',N(),'Why','A sign-up that felt simple, until it wasn’t','Empanelment is the first thing every new partner does. It was meant to be quick. For many, it turned into a flow where things stopped working, documents appeared without warning, and support became necessary.',`<div class="cv-grid g2 pm-lite">${c.context.facts.map(([v,t])=>`<div class="cv-card big"><b class="cv-num">${v}</b><span class="mono">${t}</span></div>`).join('')}</div>`+TAKE('The goal wasn’t to remove verification. It was to make it feel clear, fair and manageable.'))}

  ${fr('em-problem',N(),'The observation','Different signals, one root cause','The patterns were hard to ignore.',`<div class="cv-grid g3 pm-lite">${S.signals.map(([a,b],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${a}</b><p>${b}</p></div>`).join('')}</div><div class="em-per"><div class="em-per-id"><span class="em-av" aria-hidden="true">AV</span><div><span class="mono">Primary persona · validated through interviews</span><b>Amit Verma</b><p>Independent financial advisor · 32 · Tier 2 city · new to the platform</p></div></div><p class="em-per-about">Amit has just started working independently and wants to finish onboarding so he can start serving clients. He’s motivated, but this is his first verification-heavy sign-up. He expects the process to guide him, not leave him guessing.</p><blockquote class="em-quote"><p>“${c.quote[0]}”</p></blockquote><div class="em-per-cols">${[['Goals',['Sign up without confusion or rework','Understand what each step asks for, and why','Get started quickly','Avoid calls and manual follow-ups']],['Pain points',['Unclear how many steps there are','Anxious when new requirements appear','Frustrated when the flow resets','Unsure if a problem is his mistake or a system check']],['Needs',['A clear, step-by-step path','Visibility into what’s next','Early awareness of documents','Reassurance that issues are recoverable']]].map(([h,l])=>`<div><span class="mono">${h}</span><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div>`+TAKE('Different signals. Same root cause: a lack of clarity.'))}

  ${fr('em-before',N(),'Old flow','A closer look at the old flow','Two entry points, with the same three gaps: documents requested without notice, no indication of the steps remaining, and failed checks with no explanation.',`<div class="em-old">${[['Manual flow','em-om',[['old-step1','Old Step 1, Personal Details form, asking again for details the ARN and PAN already hold'],['old-step4','Old Step 4, Bank Details form with a free-form upload and no feedback until Next']]],['Express flow','em-oe',[['old-sign','Old express sign-up: ARN, email and phone, with no hint of what comes next'],['old-otp','Old OTP verification dialog with one combined submit for email and mobile OTPs']]]].map(([l,cls,ims],k)=>`<div class="em-og"><div class="em-ost ${cls}">${ims.map(([f,a])=>`<figure><img src="img/cs/x/${f}.webp?v=1" alt="${a}" loading="lazy" decoding="async"></figure>`).join('')}</div><div class="em-onote"><span class="mono em-lbl">${l}</span><ol>${(c.before[k].notes||[]).map(x=>`<li>${x}</li>`).join('')}</ol></div></div>`).join('')}</div>`)}

  ${fr('em-insights',N(),'Insights','What the research told us','Behaviour, support patterns and onboarding data pointed to five insights.',`<ol class="em-ins">${S.insights.map(([h,p],i)=>`<li><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></li>`).join('')}</ol>`)}

  ${fr('em-bet',N(),'The bet','Prepare people, don’t surprise them','The signals and insights above kept pointing to the same four problems. Each one became a principle.',`<div class="cv-bento em-bento"><div class="cv-bcol">${bcard(P[0],0)}${bcard(P[1],1)}</div><div class="cv-bmid em-mid"><figure class="em-doc"><img src="img/cs/s/docs.webp" alt="The Documents Required dialog" loading="lazy"></figure><img class="cv-bfl a em-a" src="img/cs/s/steps.webp" alt="" loading="lazy"><img class="cv-bfl b em-b" src="img/cs/s/help.webp" alt="" loading="lazy"></div><div class="cv-bcol r em-r">${bcard(P[2],2)}${bcard(P[3],3)}</div></div><p class="em-pull">${c.pull}</p>`)}

  ${fr('em-wire',N(),'Wireframes','Low fidelity first','Four questions guided every iteration.',`<ol class="au-steps em-q">${c.questions.map((q,i)=>`<li><span class="mono">0${i+1}</span><b>${q}</b></li>`).join('')}</ol>`+TAKE(c.hmw),band('img/cs/x/wireframes-sketch.webp','Hand-drawn low-fidelity wireframes of the new flow: sign-up with documents listed, stepper with separate OTPs, inline OTP error, Documents Required, guided bank details, penny drop and completion'))}

  ${fr('em-moves',N(),'Key decisions','Onboarding that begins with clarity, not forms','',c.screens.map((s,i)=>(VIS[i]?`<div class="cv-move em-wide"><div class="cv-mt"><span class="mono">${NUM(i)} · ${s.tag}</span><h3>${s.title}</h3><p>${S.caps[i]||s.cap||''}</p></div>${VIS[i]}</div>`:`<div class="cv-move ${i%2?'alt':''}"><div class="cv-mt"><span class="mono">${NUM(i)} · ${s.tag}</span><h3>${s.title}</h3><p>${S.caps[i]||(s.before?s.after.cap:s.cap)}</p></div><div class="cv-mv lp-mv">${s.before?`<div class="em-ba"><div><span class="mono">Before</span>${wb(s.before.img,s.before.alt)}</div><div><span class="mono em-after">After</span>${wb(s.after.img,s.after.alt)}</div></div>`:s.pair?`<div class="em-pair">${s.pair.map(p=>wb(p.img,p.alt)).join('')}</div>`:wb(s.img,s.alt)}${(FLT[i]||[]).map(([f,p],j)=>fl(f,p,j)).join('')}</div></div>`)+(i===c.screens.length-1?RESUME(i+2)+LOGIN(i+3):'')).join(''))}

  ${fr('em-phase',N(),'Rollout','Shipped in two phases, not one big switch','The old sign-up ran two flows. Express handled only individual ARNs, while Manual handled every ARN type, and there are more than 10. Replacing both at once was too big a jump, so the work was split.',`<div class="cv-grid g2 pm-lite">${[['Phase 1 · A new structure','Rebuilt the flow and replaced Express, while Manual kept running for every other ARN type.'],['Phase 2 · One flow for every ARN','Merged the remaining ARN types into the new flow, so partners and developers deal with one flow instead of two.']].map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`+TAKE('Phasing kept sign-ups running throughout and gave the developers one manageable piece at a time, with every ARN case handled before the merge.'))}

  ${fr('em-role',N(),'My role','Research to shipped, end to end','I followed the work from the first support signals to the shipped flow.',`<ol class="lp-checks em-chain">${['Support signals','Interviews','Insights','Wireframes','Design','Shipped'].map((x,i)=>`<li><span class="mono">${i+1}</span>${x}</li>`).join('')}</ol>`)}

  ${fr('em-results',N(),'Impact','What changed','What changed after the redesigned flow went live.',`<ul class="lp-shipd">${c.shipped.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pm-res">${c.impact.map(([v,t])=>`<div class="pm-row"><b>${v}</b><p>${t}</p></div>`).join('')}</div><blockquote class="cv-line">${c.reflection}</blockquote><p class="cv-fine mono">${c.note}</p>`).replace('<section class="cv-fr"','<section class="cv-fr pm-dark"')}

  <a class="cv-next" href="#route-${nx.id}" data-cursor="next"><span class="mono">Up next · ${nx.code}</span><b>${nx.title} →</b></a>
  </div></div>`}
function init(){const root=document.querySelector('.sheet .cv.em');if(!root||root.dataset.init)return;root.dataset.init=1;const sc=root.closest('.sheet');
  const links=[...root.querySelectorAll('.cv-layers a')];
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.cv);if(t)sc.scrollTo({top:t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-70,behavior:'smooth'})}));
  const fs=LAYERS.map(([id])=>root.querySelector('#'+id)).filter(Boolean);
  const spy=()=>{if(!root.isConnected){sc.removeEventListener('scroll',spy);return}let cur=fs[0];const y=sc.getBoundingClientRect().top+140;fs.forEach(f=>{if(f.getBoundingClientRect().top<=y)cur=f});links.forEach(a=>a.parentElement.classList.toggle('sel',a.dataset.cv===cur.id))};
  sc.addEventListener('scroll',spy,{passive:true});spy();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:sc,threshold:.12});
  root.querySelectorAll('.cv-fr').forEach(f=>io.observe(f));
  root.addEventListener('click',e=>{const t=e.target.closest('.em-deck [data-k]');if(!t)return;const d=t.closest('.em-deck'),k=t.dataset.k,fs=[...d.querySelectorAll('.em-dk>.em-sc')],n=fs.length,pos=x=>+x.className.match(/\bd(\d)/)[1];const f=fs.find(x=>x.dataset.k===k);const p=f?pos(f):0;if(!p)return;fs.forEach(x=>{const q=pos(x);x.classList.remove('d'+q);x.classList.add('d'+((q-p+n)%n))});d.querySelectorAll('.em-dkl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))})}
const _c=caseHTML;
caseHTML=function(rt,k,nx){if(rt.id===ID){requestAnimationFrame(()=>requestAnimationFrame(init));return html(rt,k,nx)}return _c(rt,k,nx)};
const st=document.createElement('style');st.id='em-css';st.textContent=`
.cv.em .cv-ic{background:radial-gradient(circle at 35% 30%,#7FA8FF,#2459C4 65%);box-shadow:0 10px 24px -10px rgba(36,89,196,.7),inset 0 -3px 6px rgba(0,0,0,.12)}
.cv.em .cv-bc:hover{border-color:#2459C4}
.em-prob{color:#2459C4;font-weight:600}
.em-bento .em-r{grid-template-rows:repeat(2,1fr)}
.cv.em .em-mid{background:radial-gradient(120% 80% at 50% 0%,#EEF3FF 0%,#D6E2FB 55%,#B9CCF5 100%);place-items:center;padding:40px 0}
.em-doc{margin:0;width:70%;max-width:300px;filter:drop-shadow(0 30px 40px rgba(20,50,120,.28))}.em-doc img{display:block;width:100%;height:auto}
.cv.em .cv-bfl.em-a{width:46%;left:2%;top:5%;right:auto}.cv.em .cv-bfl.em-b{width:15%;right:8%;bottom:8%;top:auto;left:auto}
.em-vs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:28px 0 0}
.em-vs>div{border:1px solid var(--ln);border-radius:16px;padding:22px;background:#FAFAFA}.em-vs .real{background:#FFF4F2;border-color:#F6D4CE}
.em-vs .mono{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8A8A8A}.em-vs .real .mono{color:#C0392B}
.em-vs p{margin:10px 0 0;font-size:clamp(17px,1.5vw,20px);line-height:1.45}
.em-facts{display:flex;flex-wrap:wrap;gap:28px;margin:22px 0 0}.em-facts b{display:block;font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:44px;line-height:1;color:#2459C4}.em-facts span{font-size:11.5px;color:var(--mut)}
.em-quote{margin:26px 0 0;padding:24px 26px;border-left:3px solid #2459C4;background:#F3F6FD;border-radius:0 14px 14px 0}
.em-quote p{margin:0;font-size:clamp(17px,1.5vw,20px);line-height:1.5}.em-quote cite{display:block;margin-top:12px;font-style:normal;font-size:11.5px;color:var(--mut)}
.em-before{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:28px 0 0}
.em-lbl{display:block;margin:16px 0 8px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#C0392B}
.em-notes{list-style:none;margin:0;padding:0;display:grid;gap:6px}.em-notes li{position:relative;padding-left:18px;font-size:14.5px;line-height:1.45;color:#444}.em-notes li::before{content:"×";position:absolute;left:0;color:#C0392B;font-weight:700}
.em-pull{margin:26px 0 0;font-family:"League Gothic",Anton,Impact,sans-serif;font-size:clamp(30px,3.4vw,46px);line-height:1;text-transform:uppercase;color:#2459C4}
.cv.em .em-q .mono,.cv.em .em-q li:not(:last-child)::after{color:#2459C4}
.em-hmw{background:linear-gradient(120deg,#EEF3FF,#F3F6FD)}.em-hmw .cv-num{color:#2459C4}
.em-ask{margin:22px 0 0;font-size:18px;line-height:1.45}.em-ask .mono{display:block;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8A8A8A;margin-bottom:6px}
.cv-band.em-band{background:#F4F6FB}.cv.em .cv-band.lp-band img{max-height:none;width:100%;max-width:100%;margin:0 auto}
.em-ba{display:grid;grid-template-columns:1fr 1fr;gap:12px}.em-ba .mono{display:block;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:#C0392B;margin-bottom:6px}.em-ba .em-after{color:#1FA45B}
.em-pair{display:grid;gap:12px}
.em-pl img{box-shadow:0 24px 50px -28px rgba(20,30,70,.45)}
.cv.em .lp-mv .cv-flt.tl{width:34%;left:-3%;top:-4%}.cv.em .lp-mv .cv-flt.br{width:11%;right:2%;bottom:4%}.cv.em .lp-mv .cv-flt.bl{width:52%;left:-3%;bottom:-5%}
.em-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width:900px){.em-vs,.em-before,.em-ba{grid-template-columns:1fr}}
.cv.em.pm2 .pm-take{background:linear-gradient(135deg,#3B73E0,#1B3F96);box-shadow:0 24px 50px -26px rgba(27,63,150,.7)}
.cv.em.pm2 .pm-dark .pm-row b{color:#8FB2FF}
.cv.em.pm2 .lp-shipd li{color:#DCE5FA}
.lp-shipd{list-style:none;margin:28px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.lp-shipd li{font-size:13.5px;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 14px}
.em-ins{list-style:none;margin:clamp(28px,3.4vw,44px) 0 0;padding:0;display:grid;gap:0}
.em-ins li{display:grid;grid-template-columns:56px minmax(0,1fr) minmax(0,1.2fr);gap:20px;align-items:baseline;padding:18px 0;border-top:1px solid var(--ln)}
.em-ins li:last-child{border-bottom:1px solid var(--ln)}
.em-ins .mono{color:#2459C4;font-size:12px}.em-ins b{font-size:18px}.em-ins p{margin:0;color:var(--mut);font-size:15px;line-height:1.5}
@media(max-width:760px){.em-ins li{grid-template-columns:40px 1fr}.em-ins p{grid-column:2}}
.em-per{margin-top:clamp(28px,3.4vw,44px);border-radius:18px;background:#F4F7FE;border:1px solid #DCE5F7;padding:clamp(20px,2.6vw,32px)}
.em-per-id{display:flex;gap:16px;align-items:center}.em-av{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#3B73E0,#1B3F96);color:#fff;font-weight:600;letter-spacing:.04em}
.em-per-id .mono{font-size:11px;color:#2459C4;letter-spacing:.04em}.em-per-id b{display:block;font-size:22px;margin:2px 0}.em-per-id p{margin:0;color:var(--mut);font-size:14px}
.em-per-about{margin:18px 0 0;font-size:16px;line-height:1.55;max-width:70ch}
.em-per .em-quote{margin:18px 0 0}
.em-per-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:20px}
.em-per-cols>div{background:#fff;border-radius:12px;padding:16px 18px}.em-per-cols .mono{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#2459C4}
.em-per-cols ul{margin:10px 0 0;padding-left:18px;display:grid;gap:6px}.em-per-cols li{font-size:14px;line-height:1.45}
@media(max-width:760px){.em-per-cols{grid-template-columns:1fr}}
.cv.em .cv-move.em-wide{grid-template-columns:1fr;gap:clamp(20px,2.4vw,32px)}
.cv.em .em-wide .cv-mt{max-width:640px}
.em-stk{position:relative;width:100%;border-radius:22px;background:radial-gradient(120% 90% at 50% 0%,#F3F6FD 0%,#E3EAF8 60%,#D3DEF4 100%);padding:clamp(18px,3vw,44px);box-sizing:border-box}
.em-sc{margin:0;min-width:0}
.em-sc img{display:block;width:100%;height:auto;border-radius:12px;box-shadow:0 1px 0 rgba(20,40,90,.06),0 30px 60px -30px rgba(20,40,100,.55),0 0 0 1px rgba(20,40,90,.08)}
.em-sc figcaption{margin-top:12px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#2459C4}
.em-trio{display:grid;grid-template-columns:1.85fr 1fr;grid-template-rows:auto auto;gap:clamp(16px,2vw,28px) clamp(16px,2vw,28px);align-items:start}
.em-trio .m{grid-row:1/3}
.em-sc.em-rd img{border-radius:clamp(16px,2.2vw,26px)}
.em-one{display:grid;place-items:center}.em-one .o1{width:88%}
@media(max-width:760px){.em-trio{grid-template-columns:1fr}.em-trio .m{grid-row:auto}.em-one .o1{width:100%}}
.em-two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,2vw,28px);align-items:start}
@media(max-width:760px){.em-two{grid-template-columns:1fr}}
.em-dk{display:grid;width:76%;margin:0 auto;padding:13% 0 0;transform:translateX(-9%)}
.em-deck{padding:clamp(28px,4.5vw,64px) clamp(18px,3vw,44px) clamp(22px,3vw,40px)}
.em-deck .em-dkl{justify-content:center}
@media(max-width:760px){.em-dk{width:84%;transform:translateX(-7%)}}
.em-dk>.em-sc{grid-area:1/1;transform-origin:100% 0}
.em-dk>.d0{position:relative;z-index:3}
.em-dk>.d1{z-index:2;transform:translate(9%,-11%) scale(.94)}
.em-dk>.d2{z-index:1;transform:translate(18%,-22%) scale(.88)}
.em-dk>.d1 img{filter:brightness(.94)}.em-dk>.d2 img{filter:brightness(.88)}
.em-dkl{list-style:none;margin:clamp(16px,2vw,24px) 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#2459C4}
.em-dkl button{all:unset;cursor:pointer;border-radius:4px}.em-dkl button[aria-pressed="false"]{color:#6B7A99}.em-dkl button:hover{color:#2459C4}.em-dkl button:focus-visible{outline:2px solid #2459C4;outline-offset:3px}
.em-dk>.em-sc{transition:transform .5s cubic-bezier(.2,.8,.2,1)}.em-dk>.em-sc img{transition:filter .5s}.em-dk>.em-sc:not(.d0){cursor:pointer}
.cv.em .em-chain{margin-top:28px}.cv.em .em-chain li .mono{background:#EEF3FF;color:#2459C4}
.em-old{display:grid;gap:clamp(28px,3.4vw,44px);margin:clamp(28px,3.4vw,44px) 0 0}
.em-og{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:clamp(18px,2.4vw,32px);align-items:center}
.em-ost{display:flex;justify-content:center;align-items:center;gap:clamp(14px,2.4vw,32px);padding:clamp(22px,3.4vw,48px);border-radius:22px}
.em-ost figure{margin:0;flex:1 1 0;min-width:0}.em-ost img{display:block;width:100%;height:auto;filter:drop-shadow(0 24px 34px rgba(0,0,0,.35))}
.em-om{background:radial-gradient(90% 80% at 50% 0%,#3A3A40,#1D1D21)}
.em-oe{background:radial-gradient(90% 80% at 50% 0%,#1F5CC4,#0B3A8A)}.em-oe figure{max-width:300px}
.em-onote ol{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:0;counter-reset:o}
.em-onote li{counter-increment:o;position:relative;padding:12px 0 12px 34px;border-top:1px solid var(--ln);font-size:15.5px;line-height:1.45}
.em-onote li:last-child{border-bottom:1px solid var(--ln)}
.em-onote li::before{content:counter(o,decimal-leading-zero);position:absolute;left:0;top:13px;font:600 11px ui-monospace,Menlo,monospace;color:#C0392B}
@media(max-width:900px){.em-og{grid-template-columns:1fr}}
.cv.em.pm2 .em-before{grid-template-columns:1fr;gap:14px}.cv.em.pm2 .em-before .em-lbl{margin-top:8px}
`;document.head.appendChild(st);
})();
