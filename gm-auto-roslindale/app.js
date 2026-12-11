
(function(){
const cars = window.GM_INVENTORY || [];
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const mi = n => n.toLocaleString('en-US') + ' mi';
const grid = document.getElementById('grid'), filtersEl = document.getElementById('filters'), sortEl = document.getElementById('sort');
let filter = 'All';
const labels = {All:'All',SUV:'SUVs',Sedan:'Sedans',Truck:'Trucks',Minivan:'Minivans',Hatchback:'Hatchbacks'};
const counts = cars.reduce((a,c)=>(a[c.body]=(a[c.body]||0)+1,a),{});
const order = ['All','SUV','Sedan','Truck','Minivan','Hatchback'].filter(k=>k==='All'||counts[k]);
filtersEl.innerHTML = order.map(k=>'<button type="button" role="tab" data-f="'+k+'" class="'+(k==='All'?'on':'')+'">'+labels[k]+'<em>'+(k==='All'?cars.length:counts[k])+'</em></button>').join('');
filtersEl.addEventListener('click', e=>{const b=e.target.closest('button'); if(!b) return; filter=b.dataset.f; filtersEl.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); render();});
sortEl.addEventListener('change', render);
document.getElementById('factCount').textContent = window.GM_TOTAL_LISTED || cars.length;
document.getElementById('invNote').innerHTML = 'Showing '+cars.length+' photographed vehicles of '+(window.GM_TOTAL_LISTED||cars.length)+' currently listed. Prices and availability as listed on gmautoma.com.';
function sorted(list){const s=sortEl.value;return list.slice().sort((a,b)=>s==='price-asc'?a.price-b.price:s==='price-desc'?b.price-a.price:s==='year-desc'?(b.year-a.year||a.price-b.price):a.miles-b.miles);}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function render(){
  const list = sorted(cars.filter(c=>filter==='All'||c.body===filter));
  grid.innerHTML = list.map(c=>'<button type="button" class="card" data-id="'+c.id+'"><div class="card-media"><img src="'+c.photo+'" alt="'+esc(c.title)+' at GM Auto Sales &amp; Services" loading="lazy" width="640" height="480"></div><div class="card-body"><span class="card-title">'+esc(c.year+' '+c.make+' '+c.model)+'</span><span class="card-trim">'+esc(c.trim||c.sub)+' · '+esc(c.drive)+'</span><div class="card-meta"><span class="card-price">'+fmt(c.price)+'</span><span class="card-miles">'+mi(c.miles)+'</span></div></div></button>').join('');
}
render();
grid.addEventListener('click', e=>{const b=e.target.closest('.card'); if(b) openCar(b.dataset.id);});
// modal
const modal=document.getElementById('modal'); let current=null, term=60, lastFocus=null;
const $=id=>document.getElementById(id);
function openCar(id){
  const c=cars.find(x=>x.id===id); if(!c) return; current=c; lastFocus=document.activeElement;
  $('mImg').src=c.photo; $('mImg').alt=c.title+' at GM Auto Sales & Services';
  $('mSub').textContent=c.sub; $('mTitle').textContent=c.title; $('mPrice').textContent=fmt(c.price); $('mMiles').textContent=mi(c.miles);
  const specs=[['Engine',c.engine],['Drivetrain',c.drive],['Transmission',c.trans],['Fuel economy',c.mpg?c.mpg+' mpg':''],['Exterior',c.ext],['Interior',c.int]].filter(s=>s[1]);
  $('mSpecs').innerHTML=specs.map(s=>'<div><dt>'+s[0]+'</dt><dd>'+esc(s[1])+'</dd></div>').join('');
  $('cDown').value=Math.round(c.price*0.1/500)*500;
  if(c.link){$('mLink').href=c.link;$('mLink').hidden=false}else{$('mLink').hidden=true}
  calc(); modal.hidden=false; document.body.style.overflow='hidden'; modal.querySelector('.close').focus();
}
function closeModal(){modal.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
modal.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal();});
function payment(P,apr,n){if(P<=0)return 0;const r=apr/100/12;return r===0?P/n:P*r/(1-Math.pow(1+r,-n));}
function calc(){if(!current)return;const down=Math.max(0,+$('cDown').value||0),apr=Math.max(0,+$('cApr').value||0);$('cOut').textContent=fmt(payment(current.price-down,apr,term));}
$('cDown').addEventListener('input',calc);$('cApr').addEventListener('input',calc);
$('cTerms').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;term=+b.dataset.term;$('cTerms').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));calc();});
// form
const sel=$('vehicleSelect');
cars.slice().sort((a,b)=>a.make.localeCompare(b.make)||a.year-b.year).forEach(c=>{const o=document.createElement('option');o.value=c.title+' — '+fmt(c.price);o.textContent=c.title+' · '+fmt(c.price);o.dataset.id=c.id;sel.appendChild(o);});
$('mBook').addEventListener('click',()=>{const o=[...sel.options].find(x=>x.dataset.id===current.id);if(o)sel.value=o.value;closeModal();document.getElementById('test-drive').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('fName').focus({preventScroll:true}),700);});
const d=new Date();const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');$('fDate').min=iso(d);
const form=$('tdForm');
function check(){
  let ok=true;const set=(el,bad)=>{el.closest('.field').classList.toggle('invalid',bad);if(bad)ok=false;};
  set($('fName'),$('fName').value.trim().length<2);
  set($('fPhone'),$('fPhone').value.replace(/\D/g,'').replace(/^1/,'').length!==10);
  set($('fEmail'),!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('fEmail').value.trim()));
  const dv=$('fDate').value;let badDate=!dv;if(dv){const dt=new Date(dv+'T12:00:00');badDate=dt.getDay()===0||dv<iso(d);}set($('fDate'),badDate);
  set($('fTime'),!$('fTime').value);
  return ok;
}
form.addEventListener('input',e=>{const f=e.target.closest('.field');if(f&&f.classList.contains('invalid'))check();});
form.addEventListener('submit',async e=>{
  e.preventDefault(); if(!check()){const f=form.querySelector('.invalid input,.invalid select');if(f)f.focus();return;}
  if(form.company.value){return;}
  const btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Sending…';
  try{await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});}catch(err){}
  form.hidden=true;$('thanks').hidden=false;btn.disabled=false;btn.textContent='Request test drive';
});
$('again').addEventListener('click',()=>{form.reset();$('thanks').hidden=true;form.hidden=false;});
// hours highlight
const rows=document.querySelectorAll('.hours tr');const idx=(d.getDay()+6)%7;if(rows[idx])rows[idx].classList.add('today');
// nav + reveal
const nav=$('nav');addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>10),{passive:true});
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{threshold:.12}):null;
document.querySelectorAll('.section-head,.service-photo,.service-copy,.booking-copy,.visit-grid').forEach(el=>{if(io){el.classList.add('reveal');io.observe(el);}});
})();
