(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('#nav');const mbar=$('#mbar');new IntersectionObserver(([e])=>{const s=!e.isIntersecting;mbar.classList.toggle('show',s);mbar.setAttribute('aria-hidden',!s);$$('a',mbar).forEach(a=>a.tabIndex=s?0:-1)},{threshold:0,rootMargin:'0px 0px -35% 0px'}).observe($('#hero'));const onScroll=()=>nav.classList.toggle('solid',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();new IntersectionObserver(([e])=>nav.classList.toggle('solid',!e.isIntersecting||scrollY>40),{rootMargin:'-80px 0px 0px 0px'}).observe(document.querySelector('.hero'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(el.closest('.hero')?i*0.12:0)+'s';io.observe(el)});
// estimator
const SYS={conventional:{name:'Conventional Architectural Shingle',lo:6.2,hi:9.0,life:'25–30 years',time:'Most homes',img:'assets/mat-asphalt.jpg?v=1',alt:'Architectural asphalt shingle roof'},
metal:{name:'Standing-Seam Metal',lo:13,hi:19,life:'40–70 years',time:'Snow & wind',img:'assets/mat-metal.jpg?v=1',alt:'Standing-seam metal roof'},
slate:{name:'Natural Slate',lo:24,hi:36,life:'Generations',time:'Historic homes',img:'assets/mat-slate.jpg?v=1',alt:'Natural slate roof'},
copper:{name:'Copper',lo:30,hi:45,life:'Generations',time:'Architectural',img:'assets/after.jpg?v=1',alt:'Slate roof with copper dormers'}};
const PITCH={low:1.0,std:1.18,steep:1.42};const PW={low:1,std:1,steep:1.15};
let st={sys:'conventional',size:2400,p:'std'};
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
const lb=$('#lb');const CAT={conventional:'Conventional',metal:'Metal',slate:'Slate & Copper'};
$$('#bento .tile').forEach(t=>t.addEventListener('click',()=>{$('#lbImg').src=$('img',t).src;$('#lbImg').alt=$('img',t).alt;$('#lbTitle').textContent=t.dataset.title;$('#lbDesc').innerHTML='<p></p>';$('#lbDesc p').textContent=t.dataset.desc;$('#lbCta').textContent='Get a free estimate';$('#lbCat').textContent=CAT[t.dataset.cat];lb.hidden=false;document.body.style.overflow='hidden'}));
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
const first=n.value.trim().split(' ')[0];const time=$('[data-group=time] .on');
$('#doneMsg').textContent=mode==='urgent'?'Thanks, '+first+'. We got your request. If water is coming in right now, call 781-963-ROOF (7663).':'Thanks, '+first+'. J.L. Goode Roofing will get back to you'+(time?' — '+time.textContent.toLowerCase()+' works best':'')+' to talk through your roof.';
$('#done').hidden=false});
$$('.form input').forEach(i=>i.addEventListener('input',()=>i.classList.remove('bad')));
// services modal
const SVC={metal:{cat:'Modern roofing built for harsh New England weather',title:'Metal Roofing',img:'assets/mat-metal.jpg?v=1',html:'<p>Metal roofing continues to grow in popularity throughout Massachusetts because of its durability, clean appearance and ability to withstand challenging seasonal weather.</p><h4>Is metal roofing good for Massachusetts weather?</h4><p>Metal roofing systems can perform extremely well in New England because they are designed to handle snow, rain, wind and seasonal temperature swings.</p><h4>Why do property owners choose metal?</h4><p>Durability, long-term performance and a modern architectural look. Best for modern homes, commercial properties and low-maintenance roofs.</p>'},
conventional:{cat:'Dependable roofing for homes, condos & commercial',title:'Conventional Roofing',img:'assets/mat-asphalt.jpg?v=1',html:'<p>Conventional roofing systems for residential and commercial properties throughout Braintree and Greater Boston, using dependable materials designed for long-term protection.</p><h4>When should a roof be replaced instead of repaired?</h4><p>When a roof shows widespread wear, repeated leaks, storm damage or structural deterioration.</p><h4>What works best for traditional Massachusetts homes?</h4><p>Conventional asphalt roofing remains a practical, dependable option for many homes, condos, apartments and commercial buildings.</p>'},
slate:{cat:'Historic character. Long-term protection.',title:'Slate Roofing',img:'assets/mat-slate.jpg?v=1',html:'<p>Slate remains one of the longest-lasting roofing systems available for Massachusetts homes — natural, durable and full of timeless New England character.</p><h4>How long does slate last?</h4><p>Properly installed slate roofing systems can last for generations when maintained correctly.</p><h4>Who is it for?</h4><p>Historic homes, luxury homes and anyone planning for the long term.</p>'},
copper:{cat:'Architectural copper & custom sheet metal',title:'Copper Roofing',img:'assets/after.jpg?v=1',html:'<p>Copper roofing requires experienced craftsmanship and precise sheet metal work — custom copper roofing details, flashing, trim and architectural systems throughout Greater Boston.</p><h4>Is copper worth the investment?</h4><p>Copper is chosen for premium homes and architectural projects for its durability, distinctive appearance and long lifespan.</p><h4>Where it shines</h4><p>Dormers, bay windows, flashing and architectural details. It develops natural character over time.</p>'}};
const openSvc=k=>{const s=SVC[k];if(!s)return;$('#lbImg').src=s.img;$('#lbImg').alt=s.title;$('#lbCat').textContent=s.cat;$('#lbTitle').textContent=s.title;$('#lbDesc').innerHTML=s.html;$('#lbCta').textContent='Get a '+s.title.toLowerCase()+' estimate';$('#lbCta').dataset.sys=k;lb.hidden=false;document.body.style.overflow='hidden'};
$$('[data-svc]').forEach(b=>b.addEventListener('click',()=>openSvc(b.dataset.svc)));
$$('[data-open]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openSvc(a.dataset.open)}));
$('#lbCta').addEventListener('click',()=>{const k=$('#lbCta').dataset.sys;if(k){$('#fSystem').value=k;delete $('#lbCta').dataset.sys}});
$$('#bento .tile').forEach(t=>t.addEventListener('click',()=>{delete $('#lbCta').dataset.sys}));
})();
