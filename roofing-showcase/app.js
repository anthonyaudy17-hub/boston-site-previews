(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('#nav');const mbar=$('#mbar');new IntersectionObserver(([e])=>{const s=!e.isIntersecting;mbar.classList.toggle('show',s);mbar.setAttribute('aria-hidden',!s);$$('a',mbar).forEach(a=>a.tabIndex=s?0:-1)},{threshold:0,rootMargin:'0px 0px -35% 0px'}).observe($('#hero'));const onScroll=()=>nav.classList.toggle('solid',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();new IntersectionObserver(([e])=>nav.classList.toggle('solid',!e.isIntersecting||scrollY>40),{rootMargin:'-80px 0px 0px 0px'}).observe(document.querySelector('.hero'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(el.closest('.hero')?i*0.12:0)+'s';io.observe(el)});
// estimator
const SYS={asphalt:{name:'Architectural Asphalt',lo:6.2,hi:9.0,life:'30+ years',time:'1–2 days',img:'assets/mat-asphalt.jpg?v=4',alt:'Architectural asphalt shingle roof'},
metal:{name:'Standing-Seam Metal',lo:13,hi:19,life:'50+ years',time:'3–5 days',img:'assets/mat-metal.jpg?v=4',alt:'Standing-seam metal roof'},
slate:{name:'Natural Slate',lo:24,hi:36,life:'100+ years',time:'1–3 weeks',img:'assets/mat-slate.jpg?v=4',alt:'Natural slate roof with copper dormers'},
flat:{name:'Flat / TPO & Copper',lo:10,hi:16,life:'30–70 years',time:'1–3 days',img:'assets/mat-flat.jpg?v=4',alt:'Modern home with flat roof'}};
const PITCH={low:1.0,std:1.18,steep:1.42};const PW={low:1,std:1,steep:1.15};
let st={sys:'asphalt',size:2400,p:'std'};
const fmt=n=>'$'+(Math.round(n/100)*100).toLocaleString('en-US');
const size=$('#size'),img=$('#estImg');
function calc(){const s=SYS[st.sys];const area=st.size*0.62*PITCH[st.p]*1.25+120;const lo=area*s.lo*PW[st.p],hi=area*s.hi*PW[st.p];
$('#estPrice').textContent=fmt(lo)+' – '+fmt(hi);$('#estLife').textContent=s.life;$('#estTime').textContent=s.time;$('#estArea').textContent=Math.round(area/10)*10>0?(Math.round(area/10)*10).toLocaleString('en-US')+' sq ft':'';
$('#sizeOut').textContent=st.size.toLocaleString('en-US')+' sq ft';size.style.setProperty('--fill',((st.size-1200)/3300*100)+'%');}
function setImg(){const s=SYS[st.sys];if(img.getAttribute('src')===s.img)return;img.classList.add('fade');const n=new Image();n.onload=()=>{img.src=s.img;img.alt=s.alt;img.classList.remove('fade')};n.src=s.img;}
$$('#sys button').forEach(b=>b.addEventListener('click',()=>{$$('#sys button').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-checked','false')});b.classList.add('on');b.setAttribute('aria-checked','true');st.sys=b.dataset.sys;calc();setImg()}));
size.addEventListener('input',()=>{st.size=+size.value;calc()});
$$('#pitch button').forEach(b=>b.addEventListener('click',()=>{$$('#pitch button').forEach(x=>x.classList.remove('on'));b.classList.add('on');st.p=b.dataset.p;calc()}));
Object.values(SYS).forEach(s=>{const i=new Image();i.src=s.img});
calc();
$('#estBook').addEventListener('click',()=>{setMode('estimate');$('#fSystem').value=st.sys;$('#fSize').value=st.size.toLocaleString('en-US')+' sq ft';
$('#fNotes').value='Estimator: '+SYS[st.sys].name+', '+$('#pitch .on').textContent.toLowerCase()+' pitch, ballpark '+$('#estPrice').textContent+'.';
$('#book').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('input[name=name]').focus({preventScroll:true}),700)});
// before/after
const ba=$('#ba'),h=$('.ba-handle',ba);let drag=false;
const setPos=x=>{const r=ba.getBoundingClientRect();let p=Math.min(100,Math.max(0,(x-r.left)/r.width*100));ba.style.setProperty('--pos',p+'%');h.setAttribute('aria-valuenow',Math.round(p))};
ba.addEventListener('pointerdown',e=>{drag=true;ba.setPointerCapture(e.pointerId);setPos(e.clientX)});
ba.addEventListener('pointermove',e=>{if(drag)setPos(e.clientX)});
['pointerup','pointercancel'].forEach(t=>ba.addEventListener(t,()=>drag=false));
ba.addEventListener('touchstart',e=>setPos(e.touches[0].clientX),{passive:true});
ba.addEventListener('touchmove',e=>setPos(e.touches[0].clientX),{passive:true});
h.addEventListener('keydown',e=>{const c=parseFloat(getComputedStyle(ba).getPropertyValue('--pos'))||50;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const v=Math.min(100,Math.max(0,c+(e.key==='ArrowLeft'?-5:5)));ba.style.setProperty('--pos',v+'%');h.setAttribute('aria-valuenow',v)}});
// gallery
$$('#filters button').forEach(b=>b.addEventListener('click',()=>{$$('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const f=b.dataset.f;$$('#bento .tile').forEach(t=>t.classList.toggle('hide',f!=='all'&&t.dataset.cat!==f))}));
const lb=$('#lb');const CAT={shingle:'Architectural Shingle',metal:'Standing Seam',slate:'Slate'};
$$('#bento .tile').forEach(t=>t.addEventListener('click',()=>{$('#lbImg').src=$('img',t).src;$('#lbImg').alt=$('img',t).alt;$('#lbTitle').textContent=t.dataset.title;$('#lbDesc').textContent=t.dataset.desc;$('#lbCat').textContent=CAT[t.dataset.cat];lb.hidden=false;document.body.style.overflow='hidden'}));
const closeLb=()=>{lb.hidden=true;document.body.style.overflow=''};
$('#lbX').addEventListener('click',closeLb);lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});$('#lbCta').addEventListener('click',closeLb);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)closeLb()});
// form
let mode='estimate';
function setMode(m){mode=m;$$('.ftabs button').forEach(b=>{const on=b.dataset.mode===m;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});$('#urgentNote').hidden=m!=='urgent';$('#dayBlock').hidden=m==='urgent';
$('#submitBtn').textContent=m==='urgent'?'Send Urgent Request':'Request My Free Estimate';$('#fNotes').placeholder=m==='urgent'?'Where is the water coming in? Ceiling, attic, around a skylight…':'Leaks, ice dams, missing shingles, skylights…'}
$$('.ftabs button').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
$$('[data-urgent]').forEach(a=>a.addEventListener('click',()=>setMode('urgent')));
$$('.chips').forEach(g=>$$('button',g).forEach(b=>b.addEventListener('click',()=>{$$('button',g).forEach(x=>x.classList.remove('on'));b.classList.add('on')})));
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target;const n=f.name,p=f.phone,a=f.addr;let ok=true;
[[n,n.value.trim().length>1],[p,p.value.replace(/\D/g,'').length>=10],[a,a.value.trim().length>4]].forEach(([el,v])=>{el.classList.toggle('bad',!v);if(!v)ok=false});
$('#err').hidden=ok;if(!ok)return;
const first=n.value.trim().split(' ')[0];const day=$('[data-group=day] .on'),time=$('[data-group=time] .on');
$('#doneMsg').textContent=mode==='urgent'?'Thanks, '+first+'. Our storm crew will call you within 15 minutes. If water is actively coming in, call (617) 555-0192 now.':'Thanks, '+first+'. A project lead will call you within one business hour'+(day?' to confirm '+day.textContent+(time?' '+time.textContent.toLowerCase():''):' to confirm your inspection')+'.';
$('#done').hidden=false});
$$('.form input').forEach(i=>i.addEventListener('input',()=>i.classList.remove('bad')));
})();