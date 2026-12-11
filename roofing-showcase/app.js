(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => "$" + Math.round(n).toLocaleString("en-US");
  const num = n => Math.round(n).toLocaleString("en-US");

  /* nav + mobile bar */
  const nav = $(".nav"), mbar = $(".mbar");
  const onScroll = () => { const y = scrollY; nav.classList.toggle("is-solid", y > 40); mbar.classList.toggle("is-on", y > innerHeight * .6); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

  /* hero video safety */
  const v = $(".hero__video"); if (v) { v.muted = true; const p = v.play && v.play(); if (p && p.catch) p.catch(() => {}); }

  /* count-up stats */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || ""; const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400), ease = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * ease) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$("[data-count]").forEach(el => cio.observe(el));

  /* estimator */
  const MATS = {
    asphalt: { name: "Architectural Asphalt", tag: "GAF Timberline HDZ", img: "assets/mat-asphalt.jpg", alt: "Architectural asphalt shingle roof seen from above", lo: 6.5, hi: 9, life: "30–40 yrs", wind: "130 mph", days: [2, 3] },
    metal:   { name: "Standing-Seam Metal", tag: "24-Gauge Matte Charcoal", img: "assets/mat-metal.jpg", alt: "Dark standing-seam metal roof seen from above", lo: 12, hi: 16, life: "50–70 yrs", wind: "140+ mph", days: [4, 6] },
    slate:   { name: "Natural Vermont Slate", tag: "Hand-Split Quarried Slate", img: "assets/mat-slate.jpg", alt: "Natural slate roof with chimney", lo: 22, hi: 32, life: "80–100+ yrs", wind: "110+ mph", days: [8, 12] },
    copper:  { name: "Copper Accents & Bays", tag: "16 oz Revere Copper", img: "assets/mat-copper.jpg", alt: "Patinated copper roof with dormers", lo: 30, hi: 45, life: "100+ yrs", wind: "120+ mph", days: [5, 8] }
  };
  const PITCH = { low: { f: 1.12, d: 0, label: "Low pitch" }, standard: { f: 1.3, d: 0, label: "Standard pitch" }, steep: { f: 1.55, d: 1, label: "Steep pitch" } };
  const st = { mat: "asphalt", sqft: 2200, pitch: "standard" };
  const sq = $("#sqft"), img = $("#matImg");
  const setFill = () => sq.style.setProperty("--fill", ((sq.value - sq.min) / (sq.max - sq.min) * 100) + "%");
  let first = true;
  const calc = () => {
    const m = MATS[st.mat], p = PITCH[st.pitch];
    const area = st.sqft * p.f, adj = st.pitch === "steep" ? 1.12 : 1;
    st.lo = Math.round(area * m.lo * adj / 100) * 100; st.hi = Math.round(area * m.hi * adj / 100) * 100;
    $("#lo").textContent = fmt(st.lo); $("#hi").textContent = fmt(st.hi);
    $("#areaOut").textContent = "≈ " + num(area) + " sq ft of roof surface · " + p.label.toLowerCase();
    $("#life").textContent = m.life; $("#wind").textContent = m.wind;
    const d0 = m.days[0] + p.d + (st.sqft > 3200 ? 1 : 0), d1 = m.days[1] + p.d + (st.sqft > 3200 ? 2 : 0);
    $("#time").textContent = d0 + "–" + d1 + " days";
    $("#sqftOut").textContent = num(st.sqft) + " sq ft";
    if (!first) ["#lo", "#hi", "#life", "#wind", "#time"].forEach(s => { const el = $(s); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); });
    first = false;
  };
  const swapImg = () => {
    const m = MATS[st.mat]; if (img.getAttribute("src") === m.img) return;
    img.classList.add("is-swapping");
    const pre = new Image(); pre.src = m.img;
    const go = () => setTimeout(() => { img.src = m.img; img.alt = m.alt; $("#matTag").textContent = m.tag; requestAnimationFrame(() => img.classList.remove("is-swapping")); }, 220);
    pre.decode ? pre.decode().then(go, go) : (pre.onload = go);
  };
  $$(".mat").forEach(b => b.addEventListener("click", () => {
    $$(".mat").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-checked", x === b); });
    st.mat = b.dataset.mat; swapImg(); calc();
  }));
  $$(".seg__btn").forEach(b => b.addEventListener("click", () => {
    $$(".seg__btn").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-checked", x === b); });
    st.pitch = b.dataset.pitch; calc();
  }));
  sq.addEventListener("input", () => { st.sqft = +sq.value; setFill(); calc(); });
  setFill(); calc();
  Object.values(MATS).forEach(m => { const i = new Image(); i.src = m.img; });

  /* booking prefill */
  const summary = $("#summary"), sumText = $("#summaryText"), fMat = $("#fMat");
  $("#lockIn").addEventListener("click", () => {
    const m = MATS[st.mat];
    setMode("quote");
    fMat.value = m.name;
    sumText.textContent = m.name + " · " + num(st.sqft) + " sq ft footprint · " + PITCH[st.pitch].label + " · " + fmt(st.lo) + " – " + fmt(st.hi);
    summary.hidden = false;
    setTimeout(() => $("#bookForm [name=name]").focus({ preventScroll: true }), 700);
  });

  /* before / after */
  const cmp = $("#compare"), rng = $(".compare__range");
  const setPos = p => { p = Math.max(0, Math.min(100, p)); cmp.style.setProperty("--pos", p + "%"); rng.value = p; };
  const fromX = x => { const r = cmp.getBoundingClientRect(); setPos((x - r.left) / r.width * 100); };
  let drag = false;
  cmp.addEventListener("pointerdown", e => { drag = true; cmp.classList.add("is-drag"); fromX(e.clientX); try { cmp.setPointerCapture(e.pointerId); } catch (_) {} });
  cmp.addEventListener("pointermove", e => { if (drag) fromX(e.clientX); });
  const end = () => { drag = false; cmp.classList.remove("is-drag"); };
  cmp.addEventListener("pointerup", end); cmp.addEventListener("pointercancel", end); cmp.addEventListener("lostpointercapture", end);
  cmp.addEventListener("touchmove", e => { if (drag && e.cancelable) e.preventDefault(); }, { passive: false });
  rng.addEventListener("input", () => setPos(+rng.value));
  /* teaser sweep once visible */
  const tio = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; tio.disconnect(); let t0 = performance.now();
    const a = t => { if (drag) return; const k = (t - t0) / 1800; if (k >= 1) return setPos(50); setPos(50 + Math.sin(k * Math.PI * 2) * 22); requestAnimationFrame(a); }; requestAnimationFrame(a); }, { threshold: .5 });
  tio.observe(cmp);

  /* portfolio filters + lightbox */
  const grid = $("#grid");
  grid.classList.add("is-all");
  $$(".pill").forEach(b => b.addEventListener("click", () => {
    $$(".pill").forEach(x => x.classList.toggle("is-active", x === b));
    const f = b.dataset.filter; grid.classList.toggle("is-all", f === "all");
    $$(".proj").forEach(p => { const show = f === "all" || p.dataset.cat === f; p.classList.toggle("is-hidden", !show); if (show) { p.classList.add("is-in"); p.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.2,.7,.1,1)" }); } });
  }));
  const lb = $("#lb");
  $$(".proj").forEach(p => p.querySelector(".proj__btn").addEventListener("click", () => {
    $("#lbImg").src = p.dataset.img; $("#lbImg").alt = p.dataset.title + " in " + p.dataset.town;
    $("#lbTown").textContent = p.dataset.town + ", MA"; $("#lbTitle").innerHTML = p.dataset.title; $("#lbMeta").textContent = p.dataset.meta; $("#lbDesc").innerHTML = p.dataset.desc;
    lb.showModal ? lb.showModal() : lb.setAttribute("open", "");
  }));
  const closeLb = () => lb.close ? lb.close() : lb.removeAttribute("open");
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbCta").addEventListener("click", closeLb);
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });

  /* booking form */
  const days = $("#days"); const now = new Date(); let added = 0;
  for (let i = 1; added < 5 && i < 12; i++) { const d = new Date(now); d.setDate(now.getDate() + i); if (d.getDay() === 0) continue;
    const b = document.createElement("button"); b.type = "button"; b.className = "chip" + (added === 0 ? " is-active" : "");
    const wd = d.toLocaleDateString("en-US", { weekday: "short" }), md = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    b.dataset.v = wd + ", " + md; b.innerHTML = wd + "<small>" + md + "</small>"; days.appendChild(b); added++; }
  const chipGroup = g => g.addEventListener("click", e => { const c = e.target.closest(".chip"); if (!c) return; $$(".chip", g).forEach(x => x.classList.toggle("is-active", x === c)); });
  [days, $("#slots"), $("#emgType")].forEach(chipGroup);
  let mode = "quote";
  function setMode(m) { mode = m; $$(".toggle__btn").forEach(b => { const on = b.dataset.mode === m; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on); });
    $("#whenBlock").hidden = m === "emergency"; $("#emgBlock").hidden = m !== "emergency";
    $("#submitBtn").innerHTML = m === "emergency" ? "Send Emergency Request <span class=\"arrow\">→</span>" : "Request Free Inspection <span class=\"arrow\">→</span>"; }
  $$(".toggle__btn").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
  $$("[data-emergency]").forEach(a => a.addEventListener("click", () => setMode("emergency")));
  const form = $("#bookForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const F = form.elements, name = F["name"].value.trim(), phone = F["phone"].value.replace(/\D/g, ""), town = F["town"].value.trim();
    const bad = { name: !name, phone: phone.length < 10, town: !town };
    Object.entries(bad).forEach(([k, v]) => F[k].closest(".in").classList.toggle("is-err", v));
    if (bad.name || bad.phone || bad.town) { $("#formErr").hidden = false; return; }
    $("#formErr").hidden = true;
    const first = name.split(" ")[0];
    if (mode === "emergency") {
      $("#doneTitle").textContent = "Help is on the way, " + first + ".";
      $("#doneText").textContent = "Our on-call foreman will call " + F["phone"].value + " within 10 minutes about the " + $("#emgType .is-active").dataset.v.toLowerCase() + " in " + town + ". If water is near lights or outlets, switch off that circuit.";
    } else {
      $("#doneTitle").textContent = "You're on the schedule, " + first + ".";
      $("#doneText").textContent = $("#days .is-active").dataset.v + " · " + $("#slots .is-active").dataset.v + " in " + town + " for a " + fMat.value + " inspection. We'll text " + F["phone"].value + " to confirm.";
    }
    $("#doneRef").textContent = "Ref CRS-" + Math.floor(10000 + Math.random() * 89999) + " · Demo confirmation";
    $("#done").hidden = false;
  });
  $("#again").addEventListener("click", () => { form.reset(); summary.hidden = true; $("#done").hidden = true; setMode("quote"); });

  /* credits */
  const CREDITS = [{"t":"Rubber roof shingle 02","c":"Wikideas1","l":"cc0","u":"https://commons.wikimedia.org/w/index.php?curid=143615045"},{"t":"Standing seam metal roof 3","c":"Wikideas1","l":"cc0","u":"https://commons.wikimedia.org/w/index.php?curid=133391168"},{"t":"Sirrako slate roof","c":"Etan J. Tal","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=164866777"},{"t":"Copper roof Lysekil Hotel, detail","c":"","l":"cc0","u":"https://www.rawpixel.com/image/6077379/copper-roof-lysekil-hotel-detail"},{"t":"House at 47 Sargent St., Newton, Massachusetts","c":"Thomas Kelley from Boston, MA","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=3976238"},{"t":"Dean Architects - fmr Railway Branch YMCA - Depew, New York - 20210219","c":"Andre Carrotflower","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=104313981"},{"t":"Henry I. Harriman House, Newton, Massachusetts","c":"Thomas Kelley from Boston, MA","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=3976209"},{"t":"Standing seam metal roof aerial","c":"Wikideas1","l":"cc0","u":"https://commons.wikimedia.org/w/index.php?curid=137674686"},{"t":"King House, Newton MA","c":"John Phelan","l":"by","u":"https://commons.wikimedia.org/w/index.php?curid=16026496"},{"t":"Kistler House, Newton, Massachusetts","c":"Thomas Kelley from Boston, MA","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=3976168"},{"t":"Gutter pipes of copper (6038268904)","c":"Jens Rost","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=127443139"},{"t":"Worker and roof seamer machine","c":"Rider di","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=64775512"},{"t":"Ice dam slate roof","c":"Dmcroof","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=8808497"},{"t":"Slate Roof (6062242121)","c":"Tim Green from Bradford","l":"by","u":"https://commons.wikimedia.org/w/index.php?curid=52189876"},{"t":"Asphalt shingles damage","c":"Samuel Bolton","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=93520444"},{"t":"Shingle Roof 1 2017-04-21","c":"FASTILY","l":"by-sa","u":"https://commons.wikimedia.org/w/index.php?curid=58215303"},{"t":"Addison, VT Home (aerial drone footage)","c":"Herrick Spencer","l":"by","u":"https://commons.wikimedia.org/wiki/File:Addison,_VT_Home_(aerial_drone_footage).webm"}];
  const LIC = { "cc0": "CC0", "by": "CC BY", "by-sa": "CC BY-SA", "pdm": "Public domain" };
  $("#credits").innerHTML = CREDITS.map(c => '<li>“' + c.t.replace(/</g, "&lt;") + '”' + (c.c ? " — " + c.c.replace(/</g, "&lt;") : "") + ' · <a href="' + c.u + '" target="_blank" rel="noopener">' + (LIC[c.l] || c.l) + " · source</a></li>").join("");
})();
