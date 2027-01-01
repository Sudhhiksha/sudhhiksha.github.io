/* ===== New Transaction case study: canvas layout, same structure as PMS, Launchpad, AUM share cards and Partner recap ===== */
(function(){
if(typeof CASES==='undefined'||typeof punchyHTML!=='function'||!CASES.transaction)return;
const C=CASES.transaction;
Object.assign(C,{
  cvKick:'Funnel analysis, flow and interaction design',
  cvDim:'Partner app · mobile · shipped',
  why:'Partners start a transaction to put a client’s money to work. In July, about 7% of those transactions stalled before payment. The partner had done everything right: picked a client, chosen the funds, built the order. Then, at the very last step, the app said the client could not transact. The question was not how to word that error better, but why partners were reaching it at all.',
  principles:[['Client before cart','The client comes first, so every option shown after is one they can use.'],['Ready clients first','The list is sorted by who can invest fastest, with a status on every name.'],['Every block has a next step','A client who can’t invest yet comes with a way forward.'],['No empty screens','A partner with no clients is shown how to add one.'],['One flow, every door','Client page, fund page or home: the same flow picks up.']],
  statuses:[['Activated','act','Every option: mutual funds, insurance, NPS and fixed deposits','Build the order'],['Signed Up','sig','Insurance, NPS and fixed deposits','Initiate client activation'],['Under Process','und','Insurance, NPS and fixed deposits','Wait: activation is in progress'],['KYC Pending','kyc','Insurance, NPS and fixed deposits','Wait: KYC is being verified'],['Rejected','rej','Insurance, NPS and fixed deposits','Restart client activation']],
  shipped:['A client-first New Transaction flow, with Recents and a readiness-sorted list','Investment options that change with each of five client statuses','Clear next steps for blocked clients, prospects and empty searches','Error and offline states with Try again','The same flow from the client page, scheme info and top funds']
});
const ID='transaction';
const LAYERS=[['tx-why','Why'],['tx-problem','Problem'],['tx-data','The data'],['tx-flow','The flow'],['tx-bet','Principles'],['tx-status','Status rules'],['tx-moves','Key decisions'],['tx-edges','Edge cases'],['tx-role','My role'],['tx-results','Impact']];
const ICO=['<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-4 12.5-4 14 0"/>','<path d="M4 6h16M4 12h11M4 18h6"/>','<path d="M5 12h12M13 6l6 6-6 6"/>','<path d="M12 5v14M5 12h14"/>','<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'];
const fr=(id,n,label,h,sub,body,band='')=>`<section class="cv-fr" id="${id}"><span class="cv-fl mono">Frame ${n} · ${label}</span>${band}<h2 class="cv-h">${h}</h2>${sub?`<p class="cv-sub">${sub}</p>`:''}${body}</section>`;
const ph=(s,a)=>`<figure class="cv-ph"><img src="${s}" alt="${a}" loading="lazy"></figure>`;
const pl=(s,a)=>`<figure class="lp-pl"><img src="${s}" alt="${a}" loading="lazy" decoding="async"></figure>`;
const fl=(f,p,j)=>`<img class="cv-flt ${p}" style="--j:${j}" src="img/tx/s/${f}.webp" alt="" loading="lazy">`;
const FLT=[[['row-active','tl'],['cart','br']],[],[['prospect','tr']],[],[]];
const bcard=(p,i)=>`<div class="cv-bc"><span class="cv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[i]}</svg><em class="mono">${String(i+1).padStart(2,'0')}</em></span><b>${p[0]}</b><p>${p[1]}</p></div>`;
function html(rt,k,nx){const c=C;let n=0;const N=()=>String(++n).padStart(2,'0');const P=c.principles;
  return `<div class="cv tx" style="--gold:#2B55B8">
  <aside class="cv-layers" aria-label="Case study sections"><div class="cv-lh"><span class="on">Layers</span><span>Assets</span></div><p class="cv-pg mono">Page · New Transaction</p><ul>${LAYERS.map(([id,t])=>`<li><a href="#${id}" data-cv="${id}"><i>#</i>${t}</a></li>`).join('')}</ul></aside>
  <div class="cv-main">
  ${fr('tx-why',N(),'Why','An order built for a client who couldn’t pay','',`<p class="cv-p">${c.why}</p>`)}

  ${fr('tx-problem',N(),'Problem',c.heads.problem[1],'Three gaps between starting a transaction and finishing it.',`<div class="cv-grid g3">${c.before.map(([i,h,p])=>`<div class="cv-card"><span class="mono">${i}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`)}

  ${fr('tx-data',N(),'The data','Where the funnel leaked','CleverTap showed where partners dropped. Clarity replays showed why.',`<div class="au-insight tx-insight"><b class="cv-num">${c.insight[0]}</b><p>${c.insight[1]}</p></div><div class="tx-fun" aria-hidden="true">${['Pick a client','Choose funds','Build the order','Checkout'].map((s,i)=>`<div class="${i===3?'x':''}"><span class="mono">${String(i+1).padStart(2,'0')}</span><b>${s}</b>${i===3?'<em class="mono">KYC error · exit</em>':''}</div>`).join('')}</div><p class="cv-note">The error was correct. It just arrived three steps too late.</p>`)}

  ${fr('tx-flow',N(),'The flow',c.flow.h,c.flow.sub,`<ol class="au-steps tx-steps">${c.flow.steps.map((s,i)=>`<li><span class="mono">Step ${i+1}</span><b>${s}</b></li>`).join('')}</ol><p class="cv-note">${c.flow.note}</p>`)}

  ${fr('tx-bet',N(),'Principles','The bet: settle eligibility first','Five rules shaped every screen.',`<div class="cv-bento"><div class="cv-bcol">${bcard(P[0],0)}${bcard(P[1],1)}</div><div class="cv-bmid tx-mid"><figure class="tx-card"><img src="img/tx/flow-still.webp" alt="Investment options for an activated client" loading="lazy"></figure><img class="cv-bfl a tx-a" src="img/tx/s/row-signed.webp" alt="" loading="lazy"><img class="cv-bfl b tx-b" src="img/tx/s/msg-rejected.webp" alt="" loading="lazy"></div><div class="cv-bcol r">${bcard(P[2],2)}${bcard(P[3],3)}${bcard(P[4],4)}</div></div><p class="tx-pull">The fix wasn’t a better error. It was a flow with no error to reach.</p>`)}

  ${fr('tx-status',N(),'Status rules','Five statuses, five paths','What a partner sees after picking a client depends on where that client is in activation.',`<div class="cv-table tx-tab" role="table"><div class="cv-tr th" role="row"><span role="columnheader">Client status</span><span role="columnheader">Available now</span><span role="columnheader">Next step</span></div>${c.statuses.map(([s,k,a,x])=>`<div class="cv-tr" role="row"><span role="cell"><i class="tx-tag ${k}">${s}</i></span><span role="cell">${a}</span><span role="cell"><b>${x}</b></span></div>`).join('')}</div>`)}

  ${fr('tx-moves',N(),'Key decisions',c.heads.moves[1],'',c.moves.map((m,i)=>`<div class="cv-move ${i%2?'alt':''}"><div class="cv-mt"><span class="mono">${m.n}</span><h3>${m.h}</h3><p>${m.p}</p><div class="cv-chips">${m.chips.map(x=>`<span>${x}</span>`).join('')}</div></div><div class="cv-mv lp-mv ${m.frame==='phone'?'au-phmv':''}">${m.frame==='plain'?pl(m.img,m.alt):ph(m.still||m.img,m.alt)}${(FLT[i]||[]).map(([f,p],j)=>fl(f,p,j)).join('')}</div></div>`).join(''))}

  ${fr('tx-edges',N(),'Edge cases',c.heads.edges[1],'Each one used to end in an error or an empty screen.',`<ol class="au-role tx-edge">${c.edges.map((o,i)=>`<li><span class="mono">${String(i+1).padStart(2,'0')}</span>${o}</li>`).join('')}</ol>`)}

  ${fr('tx-role',N(),'My role',c.heads.role[0],c.heads.role[1],`<ol class="au-role">${c.owned.map((o,i)=>`<li><span class="mono">${String(i+1).padStart(2,'0')}</span>${o}</li>`).join('')}</ol>`)}

  ${fr('tx-results',N(),'Impact',c.heads.outcome[0],c.heads.outcome[1],`<h3 class="cv-h3">What shipped</h3><ul class="cv-ship">${c.shipped.map(x=>`<li>${x}</li>`).join('')}</ul><div class="cv-stats">${c.impact.map(([v,t])=>`<div><b>${v}</b><span class="mono">${t}</span></div>`).join('')}</div><ul class="cv-list">${c.qual.map(x=>`<li>${x}</li>`).join('')}</ul><blockquote class="cv-line">${c.line}</blockquote><p class="cv-fine mono">${c.note}</p>`)}
  <a class="cv-next" href="#route-${nx.id}" data-cursor="next"><span class="mono">Up next · ${nx.code}</span><b>${nx.title} →</b></a>
  </div></div>`}
function init(){const root=document.querySelector('.sheet .cv.tx');if(!root||root.dataset.init)return;root.dataset.init=1;const sc=root.closest('.sheet');
  const links=[...root.querySelectorAll('.cv-layers a')];
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.cv);if(t)sc.scrollTo({top:t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-70,behavior:'smooth'})}));
  const fs=LAYERS.map(([id])=>root.querySelector('#'+id)).filter(Boolean);
  const spy=()=>{if(!root.isConnected){sc.removeEventListener('scroll',spy);return}let cur=fs[0];const y=sc.getBoundingClientRect().top+140;fs.forEach(f=>{if(f.getBoundingClientRect().top<=y)cur=f});links.forEach(a=>a.parentElement.classList.toggle('sel',a.dataset.cv===cur.id))};
  sc.addEventListener('scroll',spy,{passive:true});spy();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:sc,threshold:.12});
  root.querySelectorAll('.cv-fr').forEach(f=>io.observe(f))}
const _p=punchyHTML;
punchyHTML=function(rt,k,nx){if(rt.id===ID){requestAnimationFrame(()=>requestAnimationFrame(init));return html(rt,k,nx)}return _p(rt,k,nx)};
const st=document.createElement('style');st.id='tx-css';st.textContent=`
.cv.tx .cv-ic{background:radial-gradient(circle at 35% 30%,#7FA2EE,#2B55B8 62%,#0E2257 120%);box-shadow:0 10px 24px -10px rgba(43,85,184,.7),inset 0 -3px 6px rgba(0,0,0,.14)}
.cv.tx .cv-bc:hover{border-color:#2B55B8}
.cv.tx .tx-mid{background:radial-gradient(70% 60% at 30% 20%,#5C84DA,transparent 60%),linear-gradient(160deg,#2B55B8,#163A8E);place-items:center;padding:36px 0}
.tx-card{margin:0;width:56%;max-width:220px;filter:drop-shadow(0 30px 40px rgba(8,24,70,.55))}.tx-card img{display:block;width:100%;height:auto;border-radius:18px}
.cv.tx .cv-bfl.tx-a{width:58%;left:-4%;top:10%;right:auto;border-radius:10px;box-shadow:0 18px 34px -14px rgba(8,24,70,.6)}
.cv.tx .cv-bfl.tx-b{width:62%;right:-4%;left:auto;top:auto;bottom:8%;border-radius:12px;box-shadow:0 18px 34px -14px rgba(8,24,70,.6)}
.tx-pull{margin:26px 0 0;font-family:"League Gothic",Anton,Impact,sans-serif;font-size:clamp(30px,3.4vw,46px);line-height:1;text-transform:uppercase;color:#2B55B8}
.tx-insight{background:linear-gradient(120deg,#E6EEFB,#EEF2FB)}.tx-insight .cv-num{color:#2B55B8}
.tx-fun{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:26px 0 4px}
.tx-fun>div{position:relative;padding:16px 14px;border-radius:12px;background:#F3F6FC;border:1px solid #DCE5F7;min-height:86px;display:flex;flex-direction:column;gap:6px}
.tx-fun>div:nth-child(1){opacity:1}.tx-fun>div:nth-child(2){opacity:.92}.tx-fun>div:nth-child(3){opacity:.84}
.tx-fun>div .mono{font-size:11px;color:#2B55B8}.tx-fun>div b{font-size:15px}
.tx-fun>div.x{background:#FDF0EE;border-color:#F1C4BC}.tx-fun>div.x em{font-style:normal;font-size:11px;color:#C2412D}
.tx-fun>div:not(:last-child)::after{content:"→";position:absolute;right:-10px;top:50%;transform:translate(50%,-50%);color:#9AAAD0;font-size:14px}
.cv.tx .tx-steps .mono,.cv.tx .au-role .mono{color:#2B55B8}
.cv.tx .tx-steps li:not(:last-child)::after{color:#2B55B8}
.tx-tab .cv-tr{grid-template-columns:1fr 1.6fr 1.3fr}
.tx-tag{font-style:normal;font-size:12px;font-weight:600;padding:3px 9px;border-radius:6px;white-space:nowrap}
.tx-tag.act{background:#E3F5E7;color:#23803E}.tx-tag.sig{background:#EEF0F4;color:#4C5568}.tx-tag.und{background:#FDF0DC;color:#B26B0B}.tx-tag.kyc{background:#FDEBD5;color:#B5620C}.tx-tag.rej{background:#FCE6E4;color:#C2412D}
.cv.tx .lp-mv .cv-flt.tl{width:56%;left:-4%;top:14%}.cv.tx .lp-mv .cv-flt.br{width:52%;right:-2%;bottom:12%}
.cv.tx .lp-mv .cv-flt.tr{width:52%;right:2%;top:30%}
.cv.tx .au-phmv{display:flex;gap:16px;justify-content:center}.cv.tx .au-phmv .cv-ph{max-width:250px}
.cv.tx .tx-edge{grid-template-columns:repeat(3,1fr)}
@media(max-width:760px){.tx-fun{grid-template-columns:1fr 1fr}.tx-fun>div:nth-child(2)::after{display:none}.tx-tab .cv-tr{grid-template-columns:1fr}.cv.tx .tx-edge{grid-template-columns:1fr}}
`;document.head.appendChild(st);
})();
