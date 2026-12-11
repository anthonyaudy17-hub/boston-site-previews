(function(){
const INV=window.INVENTORY||[];const $=s=>document.querySelector(s);
const fmt=n=>'$'+n.toLocaleString('en-US');const mi=n=>n.toLocaleString('en-US')+' mi';
const name=v=>v.year+' '+v.make+' '+v.model;
const bodies=['All',...['SUV','Sedan','Coupe','Convertible','Truck'].filter(b=>INV.some(v=>v.body===b))];
let state={body:'All',make:'',sort:'new'};
const chips=$('#chips');
bodies.forEach(b=>{const c=document.createElement('button');c.className='chip';c.type='button';c.textContent=b==='All'?'All vehicles':b==='SUV'?'SUVs':b+'s';c.dataset.body=b;c.setAttribute('aria-pressed',b==='All');c.onclick=()=>{state.body=b;c.scrollIntoView({behavior:'smooth',inline:'nearest',block:'nearest'});chips.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===c));render()};chips.appendChild(c)});
const mk=$('#f-make');[...new Set(INV.map(v=>v.make))].sort().forEach(m=>mk.add(new Option(m,m)));
mk.onchange=()=>{state.make=mk.value;render()};$('#f-sort').onchange=e=>{state.sort=e.target.value;render()};
const bv=$('#b-vehicle');INV.forEach(v=>bv.add(new Option(name(v)+' · '+fmt(v.price),v.id)));
function render(){let L=INV.filter(v=>(state.body==='All'||v.body===state.body)&&(!state.make||v.make===state.make));
 const S={new:(a,b)=>b.year-a.year||a.price-b.price,plh:(a,b)=>a.price-b.price,phl:(a,b)=>b.price-a.price,mlh:(a,b)=>a.miles-b.miles}[state.sort];L.sort(S);
 $('#count').textContent=L.length+(L.length===1?' vehicle':' vehicles');
 $('#grid').innerHTML=L.length?L.map(v=>'<button class="card" type="button" data-open="'+v.id+'"><div class="ph"><img loading="lazy" src="'+v.photos[0]+'" alt="'+name(v)+'"></div><div class="row"><h3>'+name(v)+'</h3><span class="pr">'+fmt(v.price)+'</span></div><p class="sub">'+v.trim+' · '+mi(v.miles)+'</p></button>').join(''):'<p class="sub">No vehicles match these filters.</p>';}
render();
let cur=null;let gi=0;const dr=$('#drawer'),sc=$('#scrim');
function open(id){const v=INV.find(x=>x.id===id);if(!v)return;cur=v;
 gi=0;showPhoto();$('#d-img').alt=name(v);
 $('#d-thumbs').innerHTML=v.photos.map((p,i)=>'<button type="button" aria-current="'+(i===0)+'" data-i="'+i+'"><img src="'+p+'" alt="Photo '+(i+1)+'" draggable="false"></button>').join('');$('#d-thumbs').scrollLeft=0;
 $('#d-prev').hidden=$('#d-next').hidden=v.photos.length<2;
 $('#d-meta').textContent=v.body+' · '+mi(v.miles);$('#d-title').textContent=name(v);$('#d-price').textContent=fmt(v.price);
 const sp=[['Trim',v.trim],['Drivetrain',v.drive],['Engine',v.engine],['Transmission',v.trans],['Exterior',v.color],['Interior',v.interior],['VIN',v.vin]].filter(x=>x[1]);
 $('#d-specs').innerHTML=sp.map(x=>'<div'+(x[0]==='VIN'?' style="grid-column:1/-1"':'')+'><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('');
 $('#c-down').max=Math.max(1000,Math.round(v.price*0.5/250)*250);calc();
 sc.hidden=false;dr.classList.add('open');dr.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(()=>$('#d-close').focus(),50);}
function close(){dr.classList.remove('open');dr.setAttribute('aria-hidden','true');sc.hidden=true;document.body.style.overflow='';}
function showPhoto(){if(!cur)return;const n=cur.photos.length;gi=(gi+n)%n;$('#d-img').src=cur.photos[gi];$('#d-count').textContent=(gi+1)+' / '+n;const bs=[...$('#d-thumbs').querySelectorAll('button')];bs.forEach((b,i)=>b.setAttribute('aria-current',i===gi));if(bs[gi])bs[gi].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});}
$('#d-prev').onclick=()=>{gi--;showPhoto()};$('#d-next').onclick=()=>{gi++;showPhoto()};
(function(){const img=$('#d-img');let sx=0,sy=0,on=false;img.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;on=true},{passive:true});img.addEventListener('touchend',e=>{if(!on)return;on=false;const t=e.changedTouches[0];const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2){gi+=dx<0?1:-1;showPhoto()}},{passive:true});let mx=0,md=false;img.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;md=true;mx=e.clientX});img.addEventListener('pointerup',e=>{if(!md)return;md=false;const dx=e.clientX-mx;if(Math.abs(dx)>40){gi+=dx<0?1:-1;showPhoto()}});})();
const chipsEl=$('#chips');function chipFade(){chipsEl.classList.toggle('at-end',chipsEl.scrollLeft+chipsEl.clientWidth>=chipsEl.scrollWidth-4)}chipsEl.addEventListener('scroll',chipFade,{passive:true});window.addEventListener('resize',chipFade);chipFade();
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){open(o.dataset.open);return}const t=e.target.closest('.thumbs button');if(t){gi=+t.dataset.i;showPhoto()}});
$('#d-close').onclick=close;sc.onclick=close;document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function calc(){if(!cur)return;const d=+$('#c-down').value,n=+$('#c-term').value,a=+$('#c-apr').value;const P=Math.max(0,cur.price-d),r=a/1200;const m=r?P*r/(1-Math.pow(1+r,-n)):P/n;
 $('#o-down').textContent=fmt(d);$('#o-term').textContent=n+' months';$('#o-apr').textContent=a+'%';$('#c-pay').textContent=fmt(Math.round(m));}
['#c-down','#c-term','#c-apr'].forEach(s=>$(s).addEventListener('input',calc));
$('#d-book').onclick=()=>{const id=cur.id;close();bv.value=id;const f=$('#book');f.scrollIntoView({behavior:'smooth',block:'start'});f.classList.add('flash');setTimeout(()=>f.classList.remove('flash'),1400);setTimeout(()=>$('#b-name').focus({preventScroll:true}),700);};
const t=new Date();t.setDate(t.getDate()+1);$('#b-date').min=t.toISOString().slice(0,10);
$('#book').addEventListener('submit',e=>{e.preventDefault();let ok=true;e.target.querySelectorAll('.field').forEach(f=>{const i=f.querySelector('input,select');let bad=i.required&&(!i.value.trim()||!i.checkValidity());if(i.id==='b-phone'&&i.value.replace(/\D/g,'').length<10)bad=true;f.classList.toggle('invalid',bad);if(bad)ok=false});
 const n=$('#form-note');if(ok){n.textContent='Thanks — in the live site, this request goes straight to the sales team.';n.classList.add('ok')}else{n.textContent='Please fix the highlighted fields.';n.classList.remove('ok')}});
})();