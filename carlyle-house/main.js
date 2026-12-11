(function(){
var plans={
 studio:{name:"Studio",rent:"$1,950",desc:"An open, efficient home for one, with the same included heat, air conditioning and dishwasher as our larger layouts.",img:"assets/living-2.jpg",alt:"Living room in a Carlyle House apartment",img2:"assets/kitchen.jpg",alt2:"Kitchen with stainless appliances",value:"Studio"},
 one:{name:"One Bedroom",rent:"$1,900",desc:"A separate bedroom and a living room with space to spread out, plus a private patio or balcony in most homes.",img:"assets/bedroom.jpg",alt:"Bedroom in a Carlyle House apartment",img2:"assets/balcony-view.jpg",alt2:"View from a private balcony",value:"One Bedroom"},
 two:{name:"Two Bedroom",rent:"$2,500",desc:"Two bedrooms for roommates, a home office or a growing household, with spacious closets throughout.",img:"assets/living.jpg",alt:"Living room in a two bedroom apartment",img2:"assets/kitchen-dining.jpg",alt2:"Kitchen and dining area",value:"Two Bedroom"}
};
var current="studio";
var tabs=document.querySelectorAll(".tab");
var el=function(id){return document.getElementById(id)};
Object.keys(plans).forEach(function(k){[plans[k].img,plans[k].img2].forEach(function(s){var i=new Image();i.src=s;});});
function show(k){
 if(!plans[k]||k===current&&el("plan-name").textContent===plans[k].name)return;
 current=k;var p=plans[k];
 tabs.forEach(function(t){var on=t.dataset.plan===k;t.classList.toggle("is-active",on);t.setAttribute("aria-selected",on?"true":"false");});
 var a=el("plan-img"),b=el("plan-img-2");a.classList.add("is-fading");b.classList.add("is-fading");
 setTimeout(function(){a.src=p.img;a.alt=p.alt;b.src=p.img2;b.alt=p.alt2;el("plan-name").textContent=p.name;el("plan-rent").textContent=p.rent;el("plan-desc").textContent=p.desc;a.classList.remove("is-fading");b.classList.remove("is-fading");},220);
}
tabs.forEach(function(t){t.addEventListener("click",function(){show(t.dataset.plan)});});
el("plan-tour").addEventListener("click",function(){
 var sel=el("f-plan");sel.value=plans[current].value;
 document.getElementById("tour").scrollIntoView({behavior:"smooth",block:"start"});
 sel.classList.remove("flash");void sel.offsetWidth;sel.classList.add("flash");
 setTimeout(function(){try{el("f-name").focus({preventScroll:true})}catch(e){}},700);
});
var move=el("f-move");var d=new Date();move.min=d.toISOString().slice(0,10);
var form=document.querySelector(".tour-form");var msg=form.querySelector(".form-msg");
function check(input){
 var f=input.closest(".field");var v=input.value.trim();var ok=v.length>0;
 if(input.type==="email")ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
 if(input.type==="tel")ok=v.replace(/\D/g,"").length>=10;
 f.classList.toggle("invalid",!ok);return ok;
}
form.querySelectorAll("input[required]").forEach(function(i){i.addEventListener("blur",function(){if(i.value)check(i)});i.addEventListener("input",function(){if(i.closest(".field").classList.contains("invalid"))check(i)});});
form.addEventListener("submit",function(e){
 e.preventDefault();var ok=true,first=null;
 form.querySelectorAll("input[required]").forEach(function(i){if(!check(i)){ok=false;first=first||i;}});
 if(!ok){msg.textContent="Please complete the highlighted fields.";first.focus();return;}
 msg.textContent="";var btn=form.querySelector("button[type=submit]");btn.disabled=true;btn.textContent="Sending…";
 var body=new URLSearchParams(new FormData(form)).toString();
 Promise.resolve().then(function(){
  form.hidden=true;document.querySelector(".tour-thanks").hidden=false;
 }).catch(function(){btn.disabled=false;btn.textContent="Request My Tour";msg.textContent="Something went wrong. Please call (781) 284-3885.";});
});
})();
(function(){
var svg=document.getElementById("facade");if(!svg)return;
var hero=document.getElementById("hero");
var hits=[].slice.call(svg.querySelectorAll(".hit"));
var railBtns=[].slice.call(document.querySelectorAll(".rail-btn"));
var band=document.getElementById("band"),glow=document.getElementById("band-glow"),maskPoly=document.getElementById("mask-poly");
var card=document.getElementById("floor-card");
var pts=hits.map(function(h){return h.getAttribute("points").trim().split(/[\s,]+/).map(Number);});
var res=[["Studio","from $1,950"],["1 Bedroom","from $1,900"],["2 Bedroom","from $2,500"],["Access","Elevator"]];
var F=[
 {num:"3",of:"of 3 residential levels",title:"Upper residential level",desc:"The top floor of homes, reached by elevator, with private patios or balconies on most apartments.",stats:res,ctx:"Homes on the upper residential level",btn:"Step inside"},
 {num:"2",of:"of 3 residential levels",title:"Middle residential level",desc:"The middle floor of homes, reached by elevator, with private patios or balconies on most apartments.",stats:res,ctx:"Homes on the middle residential level",btn:"Step inside"},
 {num:"1",of:"of 3 residential levels",title:"First residential level",desc:"The first floor of homes, just above the covered parking, with private patios or balconies on most apartments.",stats:res,ctx:"Homes on the first residential level",btn:"Step inside"},
 {num:"S",of:"street level",title:"Covered parking",desc:"Parking runs along the street side beneath the homes. Resident parking is free, with covered spaces available.",stats:[["Parking","Free"],["Covered spaces","Available"],["Snow removal","Professional"],["Maintenance","24-hour emergency"]],ctx:"",btn:"See the building"}
];
var cur=-1,shown=pts[0].slice(),raf=0;
function setPts(a){var s="";for(var i=0;i<a.length;i+=2){s+=a[i].toFixed(1)+","+a[i+1].toFixed(1)+" ";}band.setAttribute("points",s);glow.setAttribute("points",s);maskPoly.setAttribute("points",s);}
function tween(to){cancelAnimationFrame(raf);var from=shown.slice(),t0=performance.now(),d=420;
 (function step(t){var k=Math.min(1,(t-t0)/d);k=1-Math.pow(1-k,3);for(var i=0;i<to.length;i++)shown[i]=from[i]+(to[i]-from[i])*k;setPts(shown);if(k<1)raf=requestAnimationFrame(step);})(t0);}
function fill(f){
 document.getElementById("fc-num").textContent=f.num;document.getElementById("fc-of").textContent=f.of;
 document.getElementById("fc-title").textContent=f.title;document.getElementById("fc-desc").textContent=f.desc;
 document.getElementById("fc-stats").innerHTML=f.stats.map(function(s){return "<div><dt>"+s[0]+"</dt><dd>"+s[1]+"</dd></div>";}).join("");
 document.getElementById("fc-btn").firstChild.nodeValue=f.btn+" ";
}
["fc-num","fc-of","fc-title","fc-desc","fc-stats"].forEach(function(id){document.getElementById(id).classList.add("fc-swap");});
var swapT=0;
function select(i,instant){
 if(i===cur)return;cur=i;
 railBtns.forEach(function(b,j){b.classList.toggle("is-active",j===i);b.setAttribute("aria-selected",j===i?"true":"false");});
 if(instant){shown=pts[i].slice();setPts(shown);fill(F[i]);return;}
 tween(pts[i]);clearTimeout(swapT);card.classList.add("is-swapping");
 swapT=setTimeout(function(){fill(F[i]);card.classList.remove("is-swapping");},180);
}
function go(i){
 if(i===3){document.getElementById("building").scrollIntoView({behavior:"smooth"});return;}
 var c=document.getElementById("walk-context");c.textContent=F[i].ctx;c.classList.add("flash-text");setTimeout(function(){c.classList.remove("flash-text")},900);
 document.getElementById("walkthrough").scrollIntoView({behavior:"smooth"});
}
select(0,true);
hits.forEach(function(h,i){
 h.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")select(i);});
 h.addEventListener("click",function(){select(i);setTimeout(function(){go(i)},260);});
});
railBtns.forEach(function(b,i){
 b.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")select(i);});
 b.addEventListener("click",function(){select(i);});
});
var rail=document.querySelector(".rail");
rail.addEventListener("pointermove",function(e){if(e.pointerType==="mouse"&&!e.buttons)return;var el=document.elementFromPoint(e.clientX,e.clientY);var b=el&&el.closest&&el.closest(".rail-btn");if(b)select(+b.dataset.floor);});
document.getElementById("fc-btn").addEventListener("click",function(){go(cur);});
function fit(){svg.setAttribute("viewBox",window.innerWidth<=720?"500 30 900 1040":"0 30 1600 1040");}
fit();window.addEventListener("resize",fit);

/* walkthrough */
var R=[
 {n:"Living room",d:"Wall-to-wall carpet, air conditioning and heat included.",src:"assets/living.jpg",alt:"Living room in a Carlyle House apartment"},
 {n:"Kitchen",d:"Kitchens with a dishwasher and garbage disposal.",src:"assets/kitchen.jpg",alt:"Kitchen with stainless steel appliances"},
 {n:"Dining",d:"Room for a table just off the kitchen in this home.",src:"assets/kitchen-dining.jpg",alt:"Dining area beside the kitchen"},
 {n:"Bedroom",d:"Quiet bedrooms with wall-to-wall carpet.",src:"assets/bedroom.jpg",alt:"Bedroom in a Carlyle House apartment"},
 {n:"Closets",d:"Spacious closets throughout.",src:"assets/closet.jpg",alt:"Spacious closet with shelving"},
 {n:"Bathroom",d:"A bright, tiled bathroom.",src:"assets/bath.jpg",alt:"Bathroom with vanity and tiled floor"},
 {n:"Balcony",d:"Private patios or balconies in most homes.",src:"assets/balcony-view.jpg",alt:"View from a private balcony"}
];
var stage=document.getElementById("walk-stage"),imgs=stage.querySelectorAll(".walk-img"),front=0,ri=0;
var rooms=document.getElementById("rooms");
rooms.innerHTML=R.map(function(r,i){return '<button class="room-btn'+(i?'':' is-active')+'" role="tab" aria-selected="'+(i?'false':'true')+'" data-i="'+i+'">'+r.n+'</button>';}).join("");
var rbtns=[].slice.call(rooms.querySelectorAll(".room-btn"));
R.forEach(function(r){var im=new Image();im.src=r.src;});
var token=0,capT=0;
function room(i){
 i=(i+R.length)%R.length;if(i===ri)return;ri=i;var r=R[i];var my=++token;
 var back=imgs[1-front],cur=imgs[front];back.onload=null;back.src=r.src;back.alt=r.alt;back.removeAttribute("aria-hidden");
 stage.classList.add("is-changing");
 var swap=function(){if(my!==token)return;
  back.classList.add("is-on");cur.classList.remove("is-on");cur.setAttribute("aria-hidden","true");front=imgs[0]===back?0:1;
  clearTimeout(capT);capT=setTimeout(function(){if(my!==token)return;document.getElementById("room-name").textContent=r.n;document.getElementById("room-desc").textContent=r.d;stage.classList.remove("is-changing");},260);};
 if(back.complete&&back.naturalWidth)swap();else{back.onload=swap;back.onerror=swap;}
 document.getElementById("walk-count").textContent=(i+1)+" / "+R.length;
 rbtns.forEach(function(b,j){b.classList.toggle("is-active",j===i);b.setAttribute("aria-selected",j===i?"true":"false");});
 var ab=rbtns[i];if(rooms.scrollWidth>rooms.clientWidth)rooms.scrollTo({left:ab.offsetLeft-rooms.clientWidth/2+ab.clientWidth/2,behavior:"smooth"});
}
rbtns.forEach(function(b){b.addEventListener("click",function(){room(+b.dataset.i);});});
document.getElementById("walk-prev").addEventListener("click",function(){room(ri-1)});
document.getElementById("walk-next").addEventListener("click",function(){room(ri+1)});
stage.tabIndex=0;stage.addEventListener("keydown",function(e){if(e.key==="ArrowRight")room(ri+1);if(e.key==="ArrowLeft")room(ri-1);});
var sx=null;stage.addEventListener("pointerdown",function(e){sx=e.clientX;});
stage.addEventListener("pointerup",function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>45)room(ri+(dx<0?1:-1));});
})();