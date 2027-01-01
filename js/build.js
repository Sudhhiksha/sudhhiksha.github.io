/* ===== Hero build-in: design "agents" fly in and assemble the hero, element by element ===== */
(function(){
var H=document.documentElement;if(!H.classList.contains('hb'))return;
var hero=document.querySelector('.d-hero');if(!hero){H.classList.remove('hb');return}
var SEL=['.f-sel','.k-script','.f-open','.k-tag','.k-now','.d-cta .d-btn','.f-mfacts>div','.f-left','.f-frame-l','.f-cur'];
var els=[];SEL.forEach(function(s){[].forEach.call(hero.querySelectorAll(s),function(e){els.push(e)})});
var DEF=[['Layout','#1C1CC8'],['Typeset','#E2412F'],['Palette','#F5A623'],['Copy','#16A36A'],['Motion','#8B5CF6'],['Assets','#0EA5E9']];
var KIND=function(e){if(e.matches('.k-script,.k-tag,.k-now,.f-frame-l'))return 'Text';if(e.matches('.f-sel'))return 'Frame';if(e.matches('.d-btn,.f-open'))return 'Button';if(e.matches('.f-mfacts>div'))return 'Stat';if(e.matches('.f-cur'))return 'Cursor';return 'Panel'};
var st=document.createElement('style');st.textContent='\
#hbSwarm{position:fixed;inset:0;pointer-events:none;z-index:9990}\
.hb-ag{position:absolute;left:0;top:0;display:flex;align-items:flex-start;gap:2px;transition:transform .26s cubic-bezier(.2,.8,.2,1),opacity .2s;will-change:transform}\
.hb-ag svg{width:16px;height:16px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}\
.hb-ag span{margin-top:12px;font:600 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.02em;color:#fff;background:var(--c);padding:4px 7px;border-radius:6px;box-shadow:0 4px 10px -4px rgba(0,0,0,.35);white-space:nowrap}\
.hb-box{position:fixed;left:0;top:0;border:1.5px solid var(--c);background:color-mix(in srgb,var(--c) 6%,transparent);pointer-events:none;z-index:9989;opacity:0;transition:opacity .2s}\
.hb-box.on{opacity:1}.hb-box.out{opacity:0;transition:opacity .2s}\
.hb-box em{position:absolute;left:-1.5px;top:-20px;font:600 10px/1 "JetBrains Mono",ui-monospace,monospace;color:#fff;background:var(--c);padding:4px 6px;font-style:normal;white-space:nowrap}\
.hb-box i{position:absolute;left:0;bottom:-1.5px;height:2px;width:0;background:var(--c);transition:width .2s linear}\
.hb-box.on i{width:100%}';
document.head.appendChild(st);
var sw=null,stop=0;function reveal(e){e.classList.add('hb-in')}
function off(){var s=document.getElementById('sheet');if(s&&s.classList.contains('open'))return true;var r=hero.getBoundingClientRect();return r.bottom<=0||r.top>=innerHeight}
function abort(){if(stop)return;stop=1;els.forEach(reveal);[].forEach.call(document.querySelectorAll('.hb-box'),function(b){b.remove()});if(sw)sw.remove()}
function run(){if(off()){stop=1;els.forEach(reveal);return}
sw=document.createElement('div');sw.id='hbSwarm';document.body.appendChild(sw);
var W=innerWidth,Hh=innerHeight;
var ag=DEF.map(function(d,i){var e=document.createElement('div');e.className='hb-ag';e.style.setProperty('--c',d[1]);
  e.innerHTML='<svg viewBox="0 0 16 16"><path d="M1 1l5.5 13 2-5.5L14 6.5z" fill="'+d[1]+'" stroke="#fff" stroke-width="1"/></svg><span>'+d[0]+'</span>';
  var side=i%4,x=side==0?-80:side==1?W+40:Math.random()*W,y=side==2?-40:side==3?Hh+40:Math.random()*Hh;
  e.style.transition='none';e.style.transform='translate('+x+'px,'+y+'px)';sw.appendChild(e);return {el:e,c:d[1]}});
function go(a,x,y){a.el.style.transition='';a.el.style.transform='translate('+x+'px,'+y+'px)'}
var done=0,T0=110;
els.forEach(function(e,i){
  setTimeout(function(){
    if(stop)return;if(off()){abort();return}
    var a=ag[i%ag.length],r=e.getBoundingClientRect();
    if(!r.width||!r.height||r.bottom<0||r.top>Hh){reveal(e);fin();return}
    go(a,r.left+Math.min(r.width*.6,r.width-20),r.top+Math.min(r.height*.55,r.height-6));
    setTimeout(function(){
      if(stop)return;
      var b=document.createElement('div');b.className='hb-box';b.style.setProperty('--c',a.c);
      b.style.transform='translate('+r.left+'px,'+r.top+'px)';b.style.width=r.width+'px';b.style.height=r.height+'px';
      b.innerHTML='<em>'+KIND(e)+' · '+Math.round(r.width)+'×'+Math.round(r.height)+'</em><i></i>';document.body.appendChild(b);
      requestAnimationFrame(function(){b.classList.add('on')});
      setTimeout(function(){reveal(e);if(window.__sfx)window.__sfx('place',i);b.classList.add('out');setTimeout(function(){b.remove()},220);fin()},210);
    },230);
  },120+i*T0);
});
function fin(){if(++done<els.length)return;
  setTimeout(function(){ag.forEach(function(a,i){setTimeout(function(){var r=a.el.getBoundingClientRect();var x=r.left<W/2?-160:W+60;go(a,x,r.top+(Math.random()-.5)*120);a.el.style.opacity=0},i*30)});
    setTimeout(function(){sw.remove()},600)},120)}
}
var w0=performance.now();(function wait(){var L=document.querySelector('.fs-load');if((!L||L.classList.contains('out'))||(!L.classList.contains('gate')&&performance.now()-(window.__gateEnd||w0)>5000)){setTimeout(run,L?60:0)}else setTimeout(wait,60)})();
(function safe(){if(document.querySelector('.fs-load.gate')){setTimeout(safe,400);return}setTimeout(function(){els.forEach(reveal);if(sw&&sw.isConnected)sw.remove();[].forEach.call(document.querySelectorAll('.hb-box'),function(b){b.remove()})},6000)})();
})();
