/* ===== AUM share cards case study: canvas layout, same structure as PMS and Launchpad ===== */
(function(){
if(typeof CASES==='undefined'||typeof punchyHTML!=='function'||!CASES['aum-share'])return;
const C=CASES['aum-share'];
Object.assign(C,{
  cvKick:'Idea to PR, end to end, by me',
  cvDim:'Screenshot · Pick a card · Share',
  why:'Partners were already marketing themselves. They screenshotted their AUM, cropped it by hand and posted it to WhatsApp Status or Instagram. The pride was real, but the posts carried no partner name, no ARN and no mandatory disclaimer. The question was not how to get partners to share, but how to make what they already shared look like it came from a business.',
  research:[['3','on-brand styles','Different card styles tried on real data, keeping the three that reflected the brand voice best.'],['2','ways in','Screenshot detection where the phone allows it, and a tap-to-share strip everywhere else.'],['1080×1920','story format','Sized for WhatsApp Status and Instagram Stories, where partners already post.']],
  needs:[['Partners','wanted to celebrate a milestone in seconds, without cropping or editing anything.'],['Their network','needed to see who was behind the number: name, logo, ARN and phone.'],['Compliance','needed the mutual fund disclaimer on every post, with no way to remove it.']],
  principles:[['Catch the moment','The share sheet appears right after a screenshot, when the pride is already there.'],['Proud, never inflated','Headlines claim only what is crossed. Amounts always round down.'],['Partner brand first','Logo, name, ARN and phone lead every card.'],['Compliant by default','The disclaimer and platform credit are baked in and cannot be removed.']],
  rules:[['₹1,06,40,000','Crossed ₹1 Cr','“My first crore” tag on the first crore'],['₹11.99 Cr','Crossed ₹11 Cr','Always round down, never up'],['₹2,45,62,00,000','Crossed ₹245 Cr','Long amounts switch to a smaller headline'],['₹96,400','Crossed ₹95,000','Under ₹1 lakh, step down in ₹5,000s'],['1 investor','“my first investor”','Single-investor copy, not “1 investors”']],
  line:'Partners were already proud of their milestones. Now every post shows it, with their name on it.',
  shipped:['Screenshot detection with a native share sheet','Three card templates in a swipeable carousel','A tap-to-share strip on the AUM card, for every phone','A one-time “what’s new” pop-up with a spotlight','CleverTap events for the share flow']
});
if(C.flow){C.flow.h='One screenshot. Three taps. Posted.';C.flow.steps=['Take a quick screenshot','Choose your custom layout','Share it anywhere']}
(C.moves||[]).forEach(m=>{if(/Tap here/i.test(m.extraAlt||''))delete m.extra});
const ID='aum-share';
const LAYERS=[['au-why','Why'],['au-problem','Observation'],['au-flow','Flow'],['au-bet','The bet'],['au-moves','Key decisions'],['au-limits','Every phone'],['au-role','One designer'],['au-results','Impact']];
const ICO=['<circle cx="12" cy="12" r="3"/><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/>','<path d="M4 17l5-5 4 3 7-7"/><path d="M14 8h6v6"/>','<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 10h5M8 14h8"/>','<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>','<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'];
const fr=(id,n,label,h,sub,body,band='')=>`<section class="cv-fr" id="${id}"><span class="cv-fl mono">Frame ${n} · ${label}</span>${band}<h2 class="cv-h">${h}</h2>${sub?`<p class="cv-sub">${sub}</p>`:''}${body}</section>`;
const band=(f,alt,cls='')=>`<figure class="cv-band lp-band ${cls}"><img src="${f}" alt="${alt}" loading="lazy" decoding="async"></figure>`;
const ph=(s,a)=>`<figure class="cv-ph"><img src="${s}" alt="${a}" loading="lazy"></figure>`;
const pl=(s,a)=>`<figure class="lp-pl"><img src="${s}" alt="${a}" loading="lazy" decoding="async"></figure>`;
const fl=(f,p,j)=>`<img class="cv-flt ${p}" style="--j:${j}" src="img/aum/s/${f}.webp" alt="" loading="lazy">`;
const FLT=[];
const bcard=(p,i)=>`<div class="cv-bc"><span class="cv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[i]}</svg><em class="mono">${String(i+1).padStart(2,'0')}</em></span><b>${p[0]}</b><p>${p[1]}</p></div>`;
const TAKE=t=>`<aside class="pm-take au-take"><span class="mono">The takeaway</span><p>${t}</p></aside>`;
const SH={
  before:[['Crop, post, repeat','Screenshot, crop by hand, post to Status or Instagram.'],['No name on it','No logo, no ARN, no mandatory disclaimer.'],['Not made to be shared','Exact figures and stray app UI went out as they were.']],
  moves:['Take a screenshot with the AUM card in view, and a share sheet slides up two seconds later.','Three on-brand styles in one carousel. The next card peeks in at 70%, so the choice sells itself.','Headlines claim only what’s crossed: ₹11.99 Cr reads “Crossed ₹11 Cr”.','A ready-made background with live data on top: instant, partner brand first, disclaimer locked in.','A one-time spotlight introduces it, and a tap-to-share strip covers phones that can’t detect screenshots.']
};
function html(rt,k,nx){const c=C;let n=0;const N=()=>String(++n).padStart(2,'0');const P=c.principles;const S=SH;
  return `<div class="cv au pm2" style="--gold:#2457D6">
  <aside class="cv-layers" aria-label="Case study sections"><div class="cv-lh"><span class="on">Layers</span><span>Assets</span></div><p class="cv-pg mono">Page · AUM share cards</p><ul>${LAYERS.map(([id,t])=>`<li><a href="#${id}" data-cv="${id}"><i>#</i>${t}</a></li>`).join('')}</ul></aside>
  <div class="cv-main">


  ${fr('au-why',N(),'Why','Partners were already posting. Nobody knew who they were.','Every milestone got screenshotted, cropped by hand and posted. The pride was real. But the posts looked unfinished, with no name, no ARN and no disclaimer, and the app did nothing to make that moment feel special.',`<div class="cv-grid g3 pm-lite">${[['Keep the delight','Sharing a milestone should feel like a celebration, done in seconds.'],['Make the partner look the part','Name, logo, ARN and phone on every card, so every post looks like it came from a real business.'],['Give partners a reason to love the app','A small moment of pride no other platform gives them, and a reason to stay.']].map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`+TAKE('The question wasn’t how to get partners to share, but how to take a moment they were already proud of and make it feel even better, and look professional wherever it travels.'))}

  ${fr('au-problem',N(),'The observation','A brag, not a business card','Every post was missing the things that make a proud moment look professional.',`<div class="au-obs"><div class="cv-grid pm-lite au-obs-l">${S.before.map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div><figure class="au-shot"><img src="img/aum/before.webp" alt="${c.beforeAlt}" loading="lazy" decoding="async"></figure></div>`)}

  ${fr('au-flow',N(),'Flow',c.flow.h,'No editing, no cropping, no app-hopping. And zero friction for anyone who just wanted a screenshot.',`<ol class="au-steps">${c.flow.steps.map((s,i)=>`<li><span class="mono">0${i+1}</span><b>${s}</b></li>`).join('')}</ol><p class="au-pull">Screenshot your AUM. Post it like a brand.</p>`,`<figure class="cv-band au-trio">${[['card-light','The light share card'],['card-dark','The Glass and glow share card'],['card-trend','The trend share card']].map(([f,a])=>`<img src="img/aum/s/${f}.webp" alt="${a}" loading="lazy" decoding="async">`).join('')}</figure>`)}

  ${fr('au-bet',N(),'The bet','Proud, on-brand and compliant by design','Four rules shaped every card.',`<div class="cv-bento"><div class="cv-bcol">${bcard(P[0],0)}${bcard(P[1],1)}</div><div class="cv-bmid au-mid"><figure class="au-card"><img src="img/aum/s/card-dark.webp" alt="The Glass and glow share card" loading="lazy"></figure></div><div class="cv-bcol r">${bcard(P[2],2)}${bcard(P[3],3)}</div></div>`)}

  

  ${fr('au-moves',N(),'Key decisions','Four calls that turned a screenshot into a moment worth sharing','',(()=>{const M=c.moves.map((m,o)=>[m,o]);M.unshift(M.pop());return M.filter(([m])=>!/never inflated/i.test(m.h||''))})().map(([m,o],i)=>`<div class="cv-move ${i%2?'alt':''}"><div class="cv-mt"><span class="mono">${String(m.n).replace(/^\d+/,String(i+1).padStart(2,'0'))}</span><h3>${m.h}</h3><p>${S.moves[o]||m.p}</p></div><div class="cv-mv lp-mv ${m.frame==='phone'?'au-phmv':''}">${m.frame==='plain'?pl(m.img,m.alt):ph(m.img,m.alt)}${m.extra?ph(m.extra,m.extraAlt):''}${(FLT[o]||[]).map(([f,p],j)=>fl(f,p,j)).join('')}</div></div>`).join(''))}

  ${fr('au-limits',N(),'Every phone','The catch, and the move that beat it','The idea rested on one small trick: the app noticing the moment a partner takes a screenshot. Not every phone shares that, so the design had to work either way.',`<div class="cv-grid g3 pm-lite">${[['iPhones: right on cue','An iPhone tells the app the instant a screenshot is taken, so the share sheet pops up while the pride is still fresh.'],['Older Androids: no signal','Android only shares that signal from version 14. On older phones, the app can’t see the screenshot happen.'],['A strip that reaches everyone','So the AUM card carries a tap-to-share strip on every phone: the same three cards, one tap away, no screenshot needed.']].map(([h,p],i)=>`<div class="cv-card"><span class="mono">0${i+1}</span><b>${h}</b><p>${p}</p></div>`).join('')}</div>`+TAKE('The screenshot is a shortcut, not the only way in. Every partner can share, whatever phone they carry.'))}



  ${fr('au-role',N(),'One designer','One designer. Zero handoffs.','I owned all of it, from the first idea and the design to the build, the PR and its CleverTap events. No handoffs.',`<ol class="lp-checks au-chain">${['Ideation','Design','Built in Claude','PR raised','CleverTap events'].map((x,i)=>`<li><span class="mono">${i+1}</span>${x}</li>`).join('')}</ol>`)}

  ${fr('au-results',N(),'Impact','A moment partners are proud to share','Partners now celebrate a milestone in seconds, with their own name on it, in an app that feels like it is on their side.',`<ul class="lp-shipd">${c.shipped.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pm-res">${c.impact.map(([v,t])=>`<div class="pm-row"><b>${v}</b><p>${t}</p></div>`).join('')}</div><blockquote class="cv-line">${c.line}</blockquote><p class="cv-fine mono">${c.note}</p>`).replace('<section class="cv-fr"','<section class="cv-fr pm-dark"')}

  <a class="cv-next" href="#route-${nx.id}" data-cursor="next"><span class="mono">Up next · ${nx.code}</span><b>${nx.title} →</b></a>
  </div></div>`}
function init(){const root=document.querySelector('.sheet .cv.au');if(!root||root.dataset.init)return;root.dataset.init=1;const sc=root.closest('.sheet');
  const links=[...root.querySelectorAll('.cv-layers a')];
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=root.querySelector('#'+a.dataset.cv);if(t)sc.scrollTo({top:t.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-70,behavior:'smooth'})}));
  const fs=LAYERS.map(([id])=>root.querySelector('#'+id)).filter(Boolean);
  const spy=()=>{if(!root.isConnected){sc.removeEventListener('scroll',spy);return}let cur=fs[0];const y=sc.getBoundingClientRect().top+140;fs.forEach(f=>{if(f.getBoundingClientRect().top<=y)cur=f});links.forEach(a=>a.parentElement.classList.toggle('sel',a.dataset.cv===cur.id))};
  sc.addEventListener('scroll',spy,{passive:true});spy();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:sc,threshold:.12});
  root.querySelectorAll('.cv-fr').forEach(f=>io.observe(f))}
const _p=punchyHTML;
punchyHTML=function(rt,k,nx){if(rt.id===ID){requestAnimationFrame(()=>requestAnimationFrame(init));return html(rt,k,nx)}return _p(rt,k,nx)};
const st=document.createElement('style');st.id='au-css';st.textContent=`
.cv.au .cv-ic{background:radial-gradient(circle at 35% 30%,#8FB0FF,#2457D6 60%,#2B3A8F 120%);box-shadow:0 10px 24px -10px rgba(36,87,214,.7),inset 0 -3px 6px rgba(0,0,0,.14)}
.cv.au .cv-bc:hover{border-color:#2457D6}
.cv.au .cv-bcol.r{grid-template-rows:repeat(2,1fr)}
.cv.au .au-mid{background:radial-gradient(90% 70% at 70% 15%,rgba(120,160,255,.5),transparent 60%),radial-gradient(90% 70% at 20% 90%,rgba(47,107,255,.6),transparent 60%),#0B0C14;place-items:center;padding:36px 0}
.au-card{margin:0;width:56%;max-width:230px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5))}.au-card img{display:block;width:100%;height:auto}
.cv.au .cv-bfl.au-a{width:84%;left:8%;top:6%;right:auto}.cv.au .cv-bfl.au-b{width:74%;left:13%;bottom:6%;top:auto;right:auto}
.au-insight{display:flex;gap:22px;align-items:center;margin:28px 0 0;padding:22px 24px;border-radius:16px;background:linear-gradient(120deg,#FBEFF1,#EEF2FF)}
.au-insight .cv-num{font-family:"League Gothic",Anton,Impact,sans-serif;font-weight:400;font-size:64px;line-height:.9;color:#2457D6;white-space:nowrap}
.au-insight p{margin:0;font-size:16px;line-height:1.55;color:#333;max-width:62ch}
.cv-band.lp-band.au-dark{background:#0B0C14}
.cv.au .cv-band.au-trio{display:flex;justify-content:center;align-items:center;gap:clamp(12px,3vw,40px);padding:clamp(28px,5vw,64px) clamp(16px,3vw,40px);border:0;border-radius:16px;background:radial-gradient(90% 70% at 80% 10%,rgba(143,176,255,.55),transparent 60%),linear-gradient(135deg,#3D74E8,#163A8E)}
.cv.au .cv-band.au-trio img{display:block;flex:0 1 26%;width:26%;max-width:220px;height:auto;margin:0;border:0;border-radius:0;box-shadow:none;transform:none!important;filter:drop-shadow(0 24px 34px rgba(10,25,70,.45))}
.cv.au .cv-band.au-trio img:nth-child(2){flex-basis:30%;width:30%;max-width:250px}
@media (max-width:600px){.cv.au .cv-band.au-trio{gap:8px;padding:22px 12px}}
.cv.au .cv-band.lp-band img{max-height:520px;width:auto;max-width:100%;margin:0 auto;box-shadow:none}
.au-steps{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.au-steps li{position:relative;border:1px solid var(--ln);border-radius:14px;padding:16px;background:#fff;display:flex;flex-direction:column;gap:8px}
.au-steps li:not(:last-child)::after{content:"→";position:absolute;right:-11px;top:50%;transform:translateY(-50%);width:20px;height:20px;display:grid;place-items:center;background:#fff;border:1px solid var(--ln);border-radius:50%;font-size:11px;color:#2457D6;z-index:1}
.au-steps .mono{font-size:11px;color:#2457D6}.au-steps b{font-size:15.5px;line-height:1.35;font-weight:600}
.au-tab .cv-tr{grid-template-columns:1.1fr 1.1fr 1.6fr}
.cv.au .au-steps{grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:760px){.cv.au .au-steps{grid-template-columns:1fr}}
.au-obs{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:20px;margin:28px 0 0;align-items:stretch}
.au-obs .au-obs-l{grid-template-columns:1fr;margin:0}
.au-shot{margin:0;border-radius:16px;background:#0B0C14;display:grid;place-items:center;padding:8px}
.au-shot img{display:block;width:100%;height:auto;max-width:100%;max-height:none;border-radius:10px}
.cv.au .au-obs .au-shot{align-self:start;padding:6px;width:100%;box-sizing:border-box}
.cv.au .au-obs .au-shot img{width:100%!important;height:auto!important;max-width:100%!important;max-height:none!important;object-fit:contain}
@media (max-width:760px){.au-obs{grid-template-columns:1fr}}
.au-pull{margin:26px 0 0;font-family:"League Gothic",Anton,Impact,sans-serif;font-size:clamp(30px,3.4vw,46px);line-height:1;text-transform:uppercase;color:#2457D6}
.au-role{list-style:none;margin:26px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;counter-reset:none}
.au-role li{display:flex;gap:12px;align-items:center;padding:14px 16px;border:1px solid var(--ln);border-radius:12px;background:#fff;font-size:15px}
.au-role .mono{font-size:11px;color:#2457D6;min-width:20px}
.cv.au .au-phmv{display:flex;gap:16px;justify-content:center}
.cv.au .au-phmv .cv-ph{max-width:230px}
.cv.au .lp-mv .cv-flt.bl{width:72%;left:2%;bottom:6%}.cv.au .lp-mv .cv-flt.tr{width:34%;right:4%;top:4%}
@media (max-width:900px){.au-steps{grid-template-columns:1fr 1fr}.au-steps li::after{display:none}.au-role{grid-template-columns:1fr 1fr}.au-insight{flex-direction:column;align-items:flex-start}}
@media (max-width:600px){.au-role,.au-steps{grid-template-columns:1fr}}
.cv.au.pm2 .pm-take{background:linear-gradient(135deg,#3D74E8,#163A8E);box-shadow:0 24px 50px -26px rgba(22,58,142,.7)}
.cv.au.pm2 .pm-dark .pm-row b{color:#9DBBFF}.cv.au.pm2 .pm-dark .au-ph{color:#A3B4D6;margin-top:14px}
.cv.au.pm2 .lp-shipd li{color:#D9E1F2}
.cv.au .au-chain{margin-top:28px}.cv.au .au-chain li .mono{background:#EEF3FF;color:#2457D6}
.au-pills{list-style:none;margin:32px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:10px}.au-pills li{font-size:15px;padding:10px 16px;border-radius:999px;background:#F7F5F0;border:1px solid var(--ln)}
.au-pills li:nth-child(n+5){background:#EEF3FF;border-color:#CCDAF7;color:#163A8E}
.lp-shipd{list-style:none;margin:28px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.lp-shipd li{font-size:13.5px;color:#D6E6DC;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 14px}
`;document.head.appendChild(st);
})();
