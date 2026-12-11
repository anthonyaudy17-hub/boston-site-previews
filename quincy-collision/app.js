
(()=>{const btns=[...document.querySelectorAll('.shade')],layer=document.getElementById('tintLayer'),num=document.getElementById('vltNum'),lab=document.getElementById('vltLabel'),qb=document.getElementById('quoteShade'),sel=document.getElementById('shade');let cur='35';
const map={'50':'50% Light','35':'35% MA legal','20':'20% Dark (waiver)','5':'5% Limo (waiver)'};
function set(b){btns.forEach(x=>x.setAttribute('aria-pressed',x===b));cur=b.dataset.vlt;layer.style.opacity=b.dataset.op;num.textContent=cur+'%';lab.textContent=b.dataset.label;qb.textContent='Quote this shade — '+cur+'%';}
btns.forEach(b=>b.addEventListener('click',()=>set(b)));
qb.addEventListener('click',()=>{sel.value=map[cur];const t=document.querySelector('#svcChips input[value="Window tint"]');if(t)t.checked=true;setTimeout(()=>document.getElementById('year').focus({preventScroll:true}),600);});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const f=document.querySelector('form.q');
function chk(el){let m='';const v=el.value.trim();if(el.required&&!v)m='Required';else if(el.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))m='Enter a valid email';else if(el.type==='tel'&&v&&v.replace(/\D/g,'').length<10)m='Enter a 10-digit phone';else if(el.pattern&&v&&!new RegExp('^'+el.pattern+'$').test(v))m='Enter a 4-digit year';el.classList.toggle('invalid',!!m);const e=el.parentElement.querySelector('.err');if(e)e.textContent=m;return !m}
f.querySelectorAll('input[required]').forEach(el=>el.addEventListener('blur',()=>chk(el)));
f.addEventListener('submit',async ev=>{ev.preventDefault();let ok=true;f.querySelectorAll('input[required]').forEach(el=>{if(!chk(el))ok=false});const any=f.querySelectorAll('input[name=services]:checked').length;document.getElementById('svcErr').textContent=any?'':'Pick at least one service';if(!any)ok=false;if(!ok){const b=f.querySelector('.invalid');if(b)b.focus();return}
try{f.classList.add('sent')}catch(e){alert('Could not send — please call (617) 472-7050.')}});
})();
