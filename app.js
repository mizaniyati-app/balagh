/* بلاغ — الواجهات · A.M.H · Nasaq Deve */
{
const A = window.API, G = window.gsap, CFG = window.BALAGH_CONFIG || {};
const {L, t: T_, locale: LOC, langBtn} = window.I18N;
const H = 36e5, D = 864e5, SLA = {1:72, 2:24, 3:4};
const PR = {1:'عادية', 2:'مهمة', 3:'عاجلة'}, ST = ['جديد','قيد العمل','معلّق','مكتمل'];
const PLAN = {trial:'تجربة مجانية', monthly:'شهري', yearly:'سنوي'};
const IC = {
  dev:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  net:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
  prn:'<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><rect x="6" y="14" width="12" height="7"/>',
  app:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  pwr:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', ac:'<path d="M12 2v20M4.9 6l14.2 12M4.9 18 19.1 6"/>',
  oth:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  team:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', check:'<path d="M20 6 9 17l-5-5"/>',
  qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M21 14v7h-7"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  cam:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  crown:'<path d="m2 18 2-11 5 5 3-7 3 7 5-5 2 11z"/>', building:'<path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>', shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
};
const CAT = [['dev','أجهزة'],['net','شبكة'],['prn','طابعات'],['app','برامج'],['pwr','كهرباء'],['ac','تكييف'],['oth','أخرى']];
const CN = Object.fromEntries(CAT);
const COL = ['#ff6a00','#0b7a44','#8a6d00','#cf222e','#0e7490','#3f4048'];
const svg = (k, c) => `<svg class="i" viewBox="0 0 24 24"${c ? ` style="${c}"` : ''}>${IC[k] || IC.oth}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = i => document.getElementById(i);
const root = $('root');
const dur = ms => { ms = Math.abs(ms); const m = Math.round(ms/6e4); if (m < 60) return m + L(' د',' min'); const h = Math.round(ms/H); if (h < 48) return h + L(' س',' h'); return Math.round(ms/D) + L(' يوم',' d'); };
const ago = t => Date.now() - t < 6e4 ? L('الحين','just now') : L('قبل ' + dur(Date.now() - t), dur(Date.now() - t) + ' ago');
const sod = () => { const d = new Date(); d.setHours(0,0,0,0); return +d; };
const daysLeft = c => Math.ceil((c.paid_until - Date.now()) / D);
const coOk = c => c && c.active && c.paid_until > Date.now();
const base = () => location.origin + location.pathname;
const logo = (c) => `<a class="logo" href="#"${c ? ` style="${c}"` : ''}><i>${svg('wrench')}</i>بلاغ</a>`;
const credit = `<div class="credit" dir="ltr"><div>Designed &amp; developed by <b>A.M.H</b> · <b>Nasaq Deve</b></div><div class="sm">© ${new Date().getFullYear()} All rights reserved</div></div>`;
const LOGO = 'بلاغ';
/* ===== بلّاغ — شخصية الدعم الفني الحيّة (SVG مرسوم بالكود، بدون أي صور خارجية) ===== */
const mascot = (st = 'calm', cls = '') => `<svg class="blg-m st-${st} ${cls}" viewBox="0 0 220 232" aria-hidden="true" focusable="false">
<defs><linearGradient id="bgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2d35"/><stop offset="1" stop-color="#121317"/></linearGradient>
<linearGradient id="cgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBF2"/><stop offset="1" stop-color="#F5E3C2"/></linearGradient>
<linearGradient id="ogr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2a"/><stop offset="1" stop-color="#f25c00"/></linearGradient></defs>
<ellipse cx="110" cy="222" rx="54" ry="6" fill="rgba(0,0,0,.3)"/>
<rect x="89" y="194" width="11" height="17" rx="5" fill="url(#ogr)"/><rect x="120" y="194" width="11" height="17" rx="5" fill="url(#ogr)"/>
<rect x="81" y="207" width="25" height="11" rx="5.5" fill="url(#ogr)"/><rect x="114" y="207" width="25" height="11" rx="5.5" fill="url(#ogr)"/>
<g class="armL"><path d="M62 118 q-24 8 -27 30" stroke="#17181c" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M62 118 q-24 8 -27 30" stroke="#FFF3DC" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="34" cy="151" r="8" fill="url(#ogr)"/>
<g transform="translate(16 128) rotate(-24)"><rect x="0" y="12" width="9" height="19" rx="4.5" fill="url(#ogr)"/><rect x="3.4" y="0" width="2.4" height="13" fill="#cfd0d6"/></g></g>
<g class="armR"><path d="M158 118 q24 8 27 30" stroke="#17181c" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M158 118 q24 8 27 30" stroke="#FFF3DC" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="186" cy="151" r="8" fill="url(#ogr)"/>
<svg x="172" y="112" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff7a1a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg></g>
<rect x="58" y="56" width="104" height="142" rx="27" fill="url(#cgr)" stroke="#17181c" stroke-width="3.5"/>
<line x1="145" y1="72" x2="145" y2="184" stroke="rgba(23,24,28,.22)" stroke-width="2" stroke-dasharray="3 6"/>
<path d="M68 178 h15 M68 189 h9" stroke="#f25c00" stroke-width="2.5" opacity=".85" stroke-linecap="round"/><circle cx="87" cy="178" r="2.6" fill="#f25c00" opacity=".95"/>
<rect x="74" y="150" width="54" height="34" rx="9" fill="#0a0b0d" stroke="rgba(255,122,26,.55)"/>
<path class="scr-line" d="M81 167 h9 l4-7 6 13 4-6 h16" stroke="#ff7a1a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="93" y="44" width="34" height="20" rx="9" fill="url(#ogr)"/><circle cx="110" cy="51" r="3.6" fill="#17181c"/>
<path d="M66 84 a44 37 0 0 1 88 0" stroke="url(#ogr)" stroke-width="9" fill="none"/>
<rect x="49" y="77" width="15" height="31" rx="7.5" fill="url(#ogr)"/><rect x="156" y="77" width="15" height="31" rx="7.5" fill="url(#ogr)"/>
<path d="M159 105 q1 23 -17 26" stroke="#17181c" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="138" cy="132" r="5.5" fill="url(#ogr)"/>
<circle cx="72" cy="126" r="6" fill="#ff8a3d" opacity=".75"/><circle cx="148" cy="126" r="6" fill="#ff8a3d" opacity=".75"/>
<g class="f-calm">
<g class="eye"><ellipse cx="89" cy="104" rx="10.5" ry="12.5" fill="#fff" stroke="#17181c" stroke-width="2.5"/><circle cx="89" cy="105" r="5.2" fill="#17181c"/><circle cx="87.2" cy="102.6" r="1.8" fill="#fff"/></g>
<g class="eye"><ellipse cx="131" cy="104" rx="10.5" ry="12.5" fill="#fff" stroke="#17181c" stroke-width="2.5"/><circle cx="131" cy="105" r="5.2" fill="#17181c"/><circle cx="129.2" cy="102.6" r="1.8" fill="#fff"/></g>
<path d="M97 134 q13 9 26 0" stroke="#17181c" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<g class="f-happy">
<path d="M78 107 q11 -12 22 0" stroke="#17181c" stroke-width="5.5" fill="none" stroke-linecap="round"/>
<path d="M120 107 q11 -12 22 0" stroke="#17181c" stroke-width="5.5" fill="none" stroke-linecap="round"/>
<path d="M94 129 q16 16 32 0 q-4 13 -16 13 q-12 0 -16 -13z" fill="#17181c"/><path d="M101 139 q9 6 18 0 q-3 6 -9 6 q-6 0 -9 -6z" fill="#ff7a1a"/></g>
<g class="f-worried">
<path d="M79 89 q10 -6 20 -1 M121 88 q10 -5 20 1" stroke="#17181c" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<g class="eye"><ellipse cx="89" cy="106" rx="9.5" ry="10.5" fill="#fff" stroke="#17181c" stroke-width="2.5"/><circle cx="89" cy="103" r="4.6" fill="#17181c"/><circle cx="87.4" cy="100.8" r="1.6" fill="#fff"/></g>
<g class="eye"><ellipse cx="131" cy="106" rx="9.5" ry="10.5" fill="#fff" stroke="#17181c" stroke-width="2.5"/><circle cx="131" cy="103" r="4.6" fill="#17181c"/><circle cx="129.4" cy="100.8" r="1.6" fill="#fff"/></g>
<path d="M94 141 q6.5 -6 13 0 q6.5 6 13 0 q6.5 -6 13 0" stroke="#17181c" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
<path class="sweat" d="M178 62 c5 8 8 12 8 17 a8 8 0 1 1 -16 0 c0-5 3-9 8-17z" fill="#8fd0ff"/>
<g class="spark" fill="#ffb066"><path d="M34 40 l3.2 8.8 8.8 3.2 -8.8 3.2 -3.2 8.8 -3.2 -8.8 -8.8 -3.2 8.8 -3.2z"/><path d="M186 30 l2.4 6.6 6.6 2.4 -6.6 2.4 -2.4 6.6 -2.4 -6.6 -6.6 -2.4 6.6 -2.4z"/><path d="M196 96 l2 5.4 5.4 2 -5.4 2 -2 5.4 -2 -5.4 -5.4 -2 5.4 -2z"/></g>
</svg>`;


let ME = null, TK = [], MEM = [], unsub = null, tab = 'home', flt = 'open', q = '', fresh = new Set(), detId = null, bell = false;

/* ---------- أدوات ---------- */
function anim(sel){ if (!G) return; G.from(sel || '#root .an', {y:18, opacity:0, duration:.45, stagger:.05, ease:'power2.out', clearProps:'transform,opacity'}); }
function show(html, a = true){ root.innerHTML = html; root.scrollTo(0,0); if (a) anim(); }
function toast(t){ const e = $('toast'); e.textContent = t;
  if (G) { G.killTweensOf(e); G.fromTo(e, {opacity:0, y:16}, {opacity:1, y:0, duration:.3}); G.to(e, {opacity:0, y:10, delay:2.2, duration:.3}); }
  else { e.style.opacity = 1; setTimeout(() => e.style.opacity = 0, 2400); } }
function openSheet(html){ if (G) G.killTweensOf(['#pn', '#sheet .bd']); $('pn').innerHTML = '<div class="grab"></div>' + html; const s = $('sheet'); s.classList.add('open'); s.removeAttribute('aria-hidden');
  if (G) { G.fromTo(s.querySelector('.bd'), {opacity:0}, {opacity:1, duration:.25}); G.fromTo('#pn', {yPercent:100}, {yPercent:0, duration:.45, ease:'power3.out'}); } }
function closeSheet(){ const s = $('sheet'); detId = null; if (!s.classList.contains('open')) return; s.setAttribute('aria-hidden', 'true');
  if (G) { G.to(s.querySelector('.bd'), {opacity:0, duration:.2}); G.to('#pn', {yPercent:100, duration:.3, ease:'power2.in', onComplete:() => s.classList.remove('open')}); }
  else s.classList.remove('open'); }
function busy(btn, on, txt){ if (!btn) return; if (on) { btn.dataset.t = btn.innerHTML; btn.disabled = true; btn.innerHTML = txt || 'لحظة…'; } else { btn.disabled = false; if (btn.dataset.t) btn.innerHTML = btn.dataset.t; } }
function showErr(id, e){ const el = $(id); if (el) { el.hidden = false; el.textContent = e.message || String(e); } }
function copy(t){ try { navigator.clipboard.writeText(t).then(() => toast('انسخ'), () => toast('انسخه يدوي')); } catch(e) { toast('انسخه يدوي'); } }
function qrSvg(text){ if (!window.qrcode) return ''; const qr = qrcode(0, 'M'); qr.addData(text); qr.make(); return qr.createSvgTag({cellSize:6, margin:2, scalable:true}); }
let actx = null;
function beep(){ try { const c = actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (c.state === 'suspended') c.resume(); const o = c.createOscillator(), g = c.createGain();
  o.frequency.value = 880; o.connect(g); g.connect(c.destination); g.gain.setValueAtTime(.12, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .35); o.start(); o.stop(c.currentTime + .36); } catch(e) {} }
function notify(t){ try { if (window.Notification && Notification.permission === 'granted' && document.hidden) new Notification('بلاغ', {body:t, icon:'icon.svg'}); } catch(e) {} }
async function shrink(file, max, q){ let img; try { img = await createImageBitmap(file); } catch(e) { return null; }
  const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = Math.round(img.width*s); c.height = Math.round(img.height*s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c; }
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

/* ---------- وضع العرض ---------- */
function demoBar(){ const on = A.mode === 'demo'; $('demoBar').hidden = !on; document.body.classList.toggle('demo-on', on); $('demoExit').hidden = !A.canLive; }
/* الخروج من العرض للحساب الحقيقي مع إبقاء نفس الصفحة */
function leaveDemo(){ try { sessionStorage.removeItem('balagh-mode'); } catch(e) {} location.reload(); }
$('demoHome').onclick = () => go('demo');
$('demoExit').onclick = () => { try { sessionStorage.removeItem('balagh-mode'); } catch(e) {} location.hash = ''; location.reload(); };

/* ================= الصفحة التعريفية ================= */
function landing(){
  $('demoBar').hidden = true; document.body.classList.remove('demo-on');
  const p = CFG.price || '99';
  show(`<div class="lp-top"><div class="wrap">
    <div class="lp-nav an">${logo('color:#fff')}<div style="display:flex;gap:6px;align-items:center">${langBtn()}<a class="lnk" href="#login">دخول</a></div></div>
    <div class="hero">
      <div class="an"><h1>طلبات الصيانة في شركتك.. من الواتساب والورق إلى لوحة وحدة</h1>
        <p>الموظف يمسح الباركود ويرفع بلاغه بصورة، الفني يستلمه على جواله، وأنت تشوف كل شي ومين متأخر.</p>
        <div class="cta"><a class="btn wh" href="#signup">سجّل شركتك مجاناً</a><a class="btn ol" href="#demo">جرّب العرض</a><button class="btn ol" data-install>${svg('phone','width:19px;height:19px')}ثبّت التطبيق</button></div>
        <small>١٤ يوم مجاناً، بدون بطاقة، وتشتغل من الجوال بدون تحميل</small></div>
      <div class="an"><div class="hero-scene">
      <svg class="circ" viewBox="0 0 400 320" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#ff7a1a" stroke-width="2"><path d="M-4 46 H110 V104 H196"/><path d="M404 30 H300 V86 H238"/><path d="M-4 268 H86 V214 H150"/><path d="M404 282 H316 V228 H252"/><path d="M60 -4 V70 H128"/><path d="M348 324 V252 H286"/></g><g fill="#ff7a1a"><circle cx="196" cy="104" r="4.5"/><circle cx="238" cy="86" r="4.5"/><circle cx="150" cy="214" r="4.5"/><circle cx="252" cy="228" r="4.5"/><circle cx="128" cy="70" r="4.5"/><circle cx="286" cy="252" r="4.5"/></g></svg>
      <div class="bubble">${L('أهلاً! أنا بلّاغ، أستلم بلاغاتك وأتابعها لين تنحل','Hi! I’m Balagh — I receive your requests and follow them until they’re solved')}</div>
      ${mascot('happy','m-hero')}
      <div class="fchip c1">${svg('wrench')}<span>بلاغ جديد</span></div>
      <div class="fchip c2">${svg('clock')}<span>قيد العمل</span></div>
      <div class="fchip c3">${svg('check')}<span>مكتمل</span></div>
      <div class="fchip c4">${svg('shield')}<span>ضمن المهلة</span></div>
    </div></div>
    </div></div></div>
  <section class="lp-sec"><div class="wrap">
    <h2 class="an">كيف يشتغل؟</h2><p class="an">أربع خطوات، وتبدأ اليوم.</p>
    <div class="steps4">${[['building','سجّل شركتك','دقيقة وحدة: اسم الشركة واسمك.'],['qr','الصق الباركود','اطبع الملصق وحطه في المكاتب.'],['cam','الموظف يبلّغ','يمسح، يكتب، يصوّر، ويرسل بدون تطبيق.'],['team','الفني ينجز','يجيه البلاغ لحظياً ويحدّث حالته.']]
      .map((s,i) => `<div class="st4 an"><em class="n">${i+1}</em><div class="ic">${svg(s[0])}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('')}</div>
  </div></section>
  <section class="lp-sec" style="padding-top:50px"><div class="wrap">
    <h2 class="an">كل اللي يحتاجه مدير الدعم</h2><p class="an">بدون أنظمة معقدة ولا تدريب.</p>
    <div class="feat">${[['clock','مهلة لكل بلاغ','العاجل ٤ ساعات، والمهم يوم، والعادي ٣ أيام، والمتأخر يطلع لك بالأحمر.'],['bell','تنبيه لحظي','أول ما ينرفع بلاغ يوصل للمدير والفنيين.'],['cam','صورة المشكلة','الموظف يصوّر العطل، والفني يعرف وش يجيب معه.'],['user','دخول للفني','كل فني يشوف مهامه ويستلم البلاغات المتاحة.'],['chart','تقارير جاهزة','حسب النوع والفني والأيام، ونسبة الالتزام بالمهلة.'],['shield','بياناتك لك','كل شركة بحسابها المستقل، ولا أحد يشوف بلاغاتها.']]
      .map(f => `<div class="an"><div class="ic">${svg(f[0])}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('')}</div>
  </div></section>
  <section class="lp-sec" style="padding-top:50px"><div class="wrap">
    <h2 class="an">على الجوال والكمبيوتر</h2><p class="an">نفس الحساب ونفس البيانات، من أي جهاز.</p>
    <div class="phone-stage an"><div class="phone" aria-hidden="true"><div class="scr">
        <div class="ph">شركة الأفق التجارية<b>مساء الخير</b>عندك ٥ بلاغات مفتوحة</div>
        <div class="pc"><div class="mini-ring"><span>78%</span></div><div class="mk"><div><b>5</b>مفتوحة</div><div><b style="color:#cf222e">2</b>متأخرة</div><div><b>4</b>انحلت اليوم</div><div><b>3 س</b>المتوسط</div></div></div>
        <div class="mt"><b>الإنترنت مقطوع في المحاسبة</b>عاجلة · بدون فني<i style="--w:85%;--c:#cf222e"></i></div>
        <div class="mt o"><b>الطابعة تطلع الورق فاضي</b>مهمة · م. سارة<i style="--w:60%;--c:#d9a400"></i></div>
        <div class="mt g"><b>المكيف يقطّر ماء</b>مكتمل · م. ريم<i style="--w:100%;--c:#0b7a44"></i></div>
      </div></div></div>
    <div class="feat">${[['phone','آيفون','من Safari: مشاركة ← إضافة إلى الشاشة الرئيسية.'],['phone','أندرويد','من Chrome: القائمة ← تثبيت التطبيق.'],['dev','ويندوز','من Edge أو Chrome: زر التثبيت في شريط العنوان، ويفتح كبرنامج.']]
      .map(f => `<div class="an"><div class="ic">${svg(f[0])}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('')}</div>
  </div></section>
  <section class="lp-sec" style="padding-top:50px"><div class="wrap">
    <div class="price an" id="price"><div><div style="opacity:.85">اشتراك الشركة</div><div class="amt n">${esc(p)}<small> ر.س / شهرياً</small></div>
      ${CFG.priceYear ? `<div style="opacity:.85;margin-top:6px">${L('أو ' + esc(CFG.priceYear) + ' ر.س سنوياً', 'or ' + esc(CFG.priceYear) + ' SAR / year')}</div>` : ''}
      <a class="btn wh" href="#signup" style="margin-top:18px">ابدأ التجربة المجانية</a></div>
      <ul>${['عدد بلاغات مفتوح','فنيين بدون حد','باركود وملصق جاهز للطباعة','صور وتنبيهات لحظية','تقارير شهرية'].map(x => `<li>${svg('check')}${x}</li>`).join('')}</ul></div>
    ${CFG.whatsapp ? `<p class="an" style="text-align:center;margin-top:18px">عندك سؤال؟ <a href="https://wa.me/${esc(CFG.whatsapp)}">كلمنا واتساب</a></p>` : ''}
  </div></section>${credit}`);
}

/* ================= العرض التجريبي ================= */
async function demoPick(){
  if (A.mode !== 'demo') { try { sessionStorage.setItem('balagh-mode','demo'); } catch(e) {} location.reload(); return; }
  show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<div class="mtop an">${mascot('happy','m-sm')}</div><h1 class="an">جرّب بلاغ من كل الجهات</h1><p class="an">اختر الدور، والبيانات كلها تجريبية</p></div>
    <div class="demo-grid">
      ${[['u-a','building','مدير الشركة','لوحة البلاغات والمهلة والفريق والتقارير والباركود'],['u-k','team','فني','يستلم البلاغات ويحدّث حالتها من جواله'],['emp','cam','موظف يبلّغ','الصفحة اللي تفتح بعد مسح الباركود'],['u-owner','crown','صاحب المنصة','الشركات المشتركة والاشتراكات']]
        .map(r => `<button class="an" data-demo="${r[0]}"><div class="ic">${svg(r[1])}</div><b>${r[2]}</b><span>${r[3]}</span></button>`).join('')}
    </div>
    <div class="wrap" style="max-width:640px;text-align:center;margin-top:18px"><button class="btn gh an" id="dReset">رجّع البيانات التجريبية لأولها</button></div>${credit}</div>`);
  root.querySelectorAll('[data-demo]').forEach(b => b.onclick = async () => { const r = b.dataset.demo;
    if (r === 'emp') return go('r-demo01'); ME = null; TK = []; await A.demoAs(r); go(r === 'u-owner' ? 'owner' : 'app'); });
  $('dReset').onclick = () => { A.reset(); toast('رجعت البيانات'); };
}

/* ================= الدخول ================= */
function login(mode){
  if (A.mode === 'demo') { if (A.canLive) return leaveDemo(); toast('التسجيل يفتح قريب، وهذا العرض التجريبي'); return go('demo'); }
  if (A.user()) return go('app');
  let m = mode;
  const draw = () => {
    show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<h1 class="an">${m === 'up' ? 'سجّل حسابك' : 'هلا بك من جديد'}</h1><p class="an">${m === 'up' ? 'للمدير اللي يسجّل شركته، وللفني اللي معه كود انضمام' : 'ادخل لحسابك في بلاغ'}</p></div>
      <form class="card an" id="af">
        <div class="seg2"><button type="button" data-m="in" class="${m === 'in' ? 'on' : ''}">دخول</button><button type="button" data-m="up" class="${m === 'up' ? 'on' : ''}">حساب جديد</button></div>
        <label class="lb" for="ae">الإيميل</label><input class="inp" id="ae" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" required dir="ltr">
        <label class="lb" for="ap">كلمة المرور</label><input class="inp" id="ap" type="password" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" autocomplete="${m === 'up' ? 'new-password' : 'current-password'}" minlength="6" required dir="ltr">
        <div class="err" id="aerr" hidden></div>
        <button class="btn blk" style="margin-top:18px" id="ab">${m === 'up' ? 'إنشاء الحساب' : 'دخول'}</button>
        ${m === 'in' ? '<button type="button" class="btn gh blk" style="margin-top:8px" id="fg">نسيت كلمة المرور؟</button>' : ''}
        <p class="sm mut" style="text-align:center;margin:14px 0 0">تبغى تشوفه قبل؟ <a href="#demo">جرّب العرض</a></p>
      </form>${credit}</div>`);
    root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = b.dataset.m; draw(); });
    if ($('fg')) $('fg').onclick = async () => { const el = $('ae'), b = $('fg'); if (!el.value.trim() || !el.checkValidity()) { el.focus(); return showErr('aerr', new Error('اكتب إيميلك فوق أول')); }
      busy(b, 1); $('aerr').hidden = true;
      try { await A.forgot(el.value.trim()); show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<h1>تفقّد إيميلك</h1><p>إذا الإيميل مسجّل عندنا، بيوصلك رابط تختار منه كلمة مرور جديدة.</p></div>${credit}</div>`); }
      catch(err) { busy(b, 0); showErr('aerr', err); } };
    $('af').onsubmit = async e => { e.preventDefault(); const b = $('ab'); busy(b, 1); $('aerr').hidden = true;
      try {
        if (m === 'up') { const s = await A.signUp($('ae').value.trim(), $('ap').value);
          if (!s) { show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<h1>تفقّد إيميلك</h1><p>رسلنا لك رابط تأكيد، افتحه وبيرجعك هنا تكمل التسجيل.</p></div>${credit}</div>`); return; } }
        else await A.signIn($('ae').value.trim(), $('ap').value);
        let next = ''; try { next = sessionStorage.getItem('balagh-next') || ''; sessionStorage.removeItem('balagh-next'); } catch(e) {}
        go(next || 'app');
      } catch(err) { busy(b, 0); showErr('aerr', err); } };
  };
  draw();
}

/* ================= كلمة مرور جديدة ================= */
function newPass(){
  if (!A.user()) return go('login');
  show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<h1 class="an">كلمة مرور جديدة</h1><p class="an">اكتبها وبتدخل على طول</p></div>
    <form class="card an" id="nf"><label class="lb" for="np">كلمة المرور الجديدة</label><input class="inp" id="np" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" minlength="6" required dir="ltr">
      <div class="err" id="nerr" hidden></div><button class="btn blk" style="margin-top:18px" id="nb">حفظ</button></form>${credit}</div>`);
  $('nf').onsubmit = async e => { e.preventDefault(); const b = $('nb'); busy(b, 1);
    try { await A.setPassword($('np').value); toast('تغيّرت كلمة المرور'); go('app'); } catch(err) { busy(b, 0); showErr('nerr', err); } };
}

/* ================= إعداد الحساب ================= */
async function setup(){
  if (!A.user()) return go('login');
  const me = await A.me(); if (me) return go('app');
  let k = 'new';
  const draw = () => {
    show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<h1 class="an">خطوة أخيرة</h1><p class="an">وش تبغى تسوي؟</p></div>
      <form class="card an" id="sf">
        <button type="button" class="opt ${k === 'new' ? 'on' : ''}" data-k="new"><div class="ic">${svg('building')}</div><div><b>أسجّل شركة جديدة</b><span>وأكون مديرها، وتبدأ التجربة المجانية</span></div></button>
        <button type="button" class="opt ${k === 'join' ? 'on' : ''}" data-k="join"><div class="ic">${svg('team')}</div><div><b>أنضم كفني</b><span>معي كود انضمام من المدير</span></div></button>
        ${k === 'new' ? `<label class="lb" for="sc">اسم الشركة</label><input class="inp" id="sc" required minlength="2" maxlength="80" placeholder="مثال: شركة الأفق التجارية">`
          : `<label class="lb" for="si">كود الانضمام</label><input class="inp" id="si" required maxlength="6" dir="ltr" autocapitalize="characters" autocorrect="off" spellcheck="false" autocomplete="off" style="text-transform:uppercase;letter-spacing:.2em;text-align:center">`}
        <label class="lb" for="sn">اسمك</label><input class="inp" id="sn" required minlength="2" maxlength="60" placeholder="${k === 'new' ? 'اسمك الكامل' : 'مثال: م. خالد'}">
        <div class="err" id="serr" hidden></div>
        <button class="btn blk" style="margin-top:18px" id="sb">${k === 'new' ? 'سجّل الشركة' : 'انضم'}</button>
        <button type="button" class="btn gh blk" style="margin-top:8px" id="so">تسجيل خروج</button>
      </form>${credit}</div>`);
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { k = b.dataset.k; draw(); });
    $('so').onclick = async () => { await A.signOut(); go(''); };
    $('sf').onsubmit = async e => { e.preventDefault(); const b = $('sb'); busy(b, 1);
      try { if (k === 'new') await A.createCompany($('sc').value.trim(), $('sn').value.trim()); else await A.joinCompany($('si').value.trim(), $('sn').value.trim());
        toast(k === 'new' ? 'هلا بك في بلاغ' : 'انضميت للفريق'); go('app'); }
      catch(err) { busy(b, 0); showErr('serr', err); } };
  };
  draw();
}

/* ================= التطبيق ================= */
const due = x => x.created_at + SLA[x.priority]*H;
const late = x => (x.status === 3 ? x.done_at : Date.now()) > due(x);
const isAdmin = () => ME && ME.role === 'admin';
const mine = () => isAdmin() ? TK : TK.filter(x => x.tech_id === ME.id || (!x.tech_id && x.status < 3));
function slaHtml(x){ const tot = SLA[x.priority]*H, end = x.status === 3 ? x.done_at : Date.now(), used = end - x.created_at, pc = Math.min(100, used/tot*100), l = used > tot;
  const cls = l ? 'l' : pc > 70 ? 'w' : '';
  const txt = x.status === 3 ? (l ? L('انتهى متأخر ','Finished late by ') + dur(used - tot) : L('انتهى خلال ','Finished in ') + dur(used)) : (l ? L('متأخر ','Late by ') + dur(used - tot) : dur(tot - used) && L('باقي ' + dur(tot - used), dur(tot - used) + ' left'));
  return `<div class="sla ${cls}"><div class="bar"><i style="width:${x.status === 3 ? 100 : pc}%"></i></div><span class="n">${txt}</span></div>`; }
const card = x => `<button class="tk an${fresh.has(x.id) ? ' fresh' : ''}" data-open="${esc(x.id)}"><div class="top"><div class="ic">${svg(x.category)}</div><div><h3>${esc(x.title)}</h3><div class="m">#${x.no} · ${esc(x.location) || L('بدون موقع','No location')} · ${ago(x.created_at)}</div></div>${x.photo ? `<img class="ph" src="${esc(x.photo)}" alt="">` : ''}</div>
  <div class="tg"><span class="pill s${x.status}">${ST[x.status]}</span>${x.priority > 1 ? `<span class="pill p${x.priority}">${PR[x.priority]}</span>` : ''}<span class="pill">${esc(x.tech_name) || 'بدون فني'}</span></div>${slaHtml(x)}</button>`;
const empty = t => `<div class="empty an">${svg('check')}<div>${t}</div></div>`;

const ADM = ['team','rep','qr','set'];
async function app(t){
  if (!A.user() && A.mode === 'demo' && !A.canLive) return go('');   /* أيقونة التطبيق قبل تفعيل التسجيل */
  if (!A.user()) { try { sessionStorage.setItem('balagh-next', 'app'); } catch(e) {} return go('login'); }
  if (!ME || !root.querySelector('.amain')) { ME = await A.me(); }
  if (!ME) return go('setup');
  tab = t || 'home';
  if (!isAdmin() && ADM.includes(tab)) tab = 'me';
  const c = ME.company;
  if (!coOk(c)) return show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<h1>${esc(c.name)}</h1></div><div class="card lock an"><div class="ic" style="margin:auto;background:var(--hib);color:var(--hi)">${svg('clock')}</div>
    <h2>${c.active ? 'انتهت فترة الاشتراك' : 'الحساب موقوف'}</h2><p class="mut">${isAdmin() ? 'جدّد الاشتراك عشان ترجع البلاغات تشتغل. بلاغاتك محفوظة.' : 'تواصل مع مدير شركتك.'}</p>
    ${CFG.whatsapp && isAdmin() ? `<a class="btn blk" href="https://wa.me/${esc(CFG.whatsapp)}">تواصل للتجديد</a><p class="sm mut">واتساب: <span dir="ltr">+${esc(CFG.whatsapp)}</span></p>` : ''}
    <button class="btn gh blk" style="margin-top:8px" id="lo">تسجيل خروج</button></div>${credit}</div>`), $('lo').onclick = logout;
  if (!root.querySelector('.amain')) {
    root.innerHTML = `<div class="ah"><div class="hb"><div><small>${isAdmin() ? 'المدير' : 'فني'}</small><b class="cn" id="cn"></b></div><div style="display:flex;gap:6px">${langBtn('hb2')}<button class="hbtn" id="bellB" aria-label="التنبيهات">${svg('bell','width:19px;height:19px')}<span class="dot" id="dot" hidden></span></button></div></div>
      <div class="hello" id="hello"></div><div class="helloSub" id="helloSub"></div></div>
      <main class="amain" id="am"></main>
      <nav class="bn"><div class="in">
        <button data-tab="home">${svg('home')}الرئيسية</button><button data-tab="list">${svg('list')}البلاغات</button>
        <button class="fab" id="fab" aria-label="بلاغ جديد">${svg('plus')}</button>
        ${isAdmin() ? `<button data-tab="team">${svg('team')}الفريق</button><button data-tab="rep">${svg('chart')}التقارير</button><button class="wide" data-tab="qr">${svg('qr')}الباركود</button><button class="wide" data-tab="set">${svg('building')}الإعدادات</button>` : `<button data-tab="me">${svg('user')}حسابي</button><span></span>`}
      </div></nav>`;
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go(b.dataset.tab === 'home' ? 'app' : 'app-' + b.dataset.tab));
    $('fab').onclick = newTicketSheet;
    $('bellB').onclick = enableBell;
    if (unsub) unsub(); unsub = A.subscribe(onLive);
    await load();
  }
  root.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  render(true);
}
async function load(){ try { [TK, MEM] = await Promise.all([A.tickets(), A.members()]); } catch(e) { toast(e.message); } }
let liveT = 0, waiting = false;
function onLive(ev){
  if (ev.type === 'new') { toast(L('بلاغ جديد #','New request #') + ev.no); beep(); notify(L('بلاغ جديد: ','New request: ') + ev.title); $('dot') && ($('dot').hidden = false); }
  clearTimeout(liveT);
  liveT = setTimeout(async () => { if (!root.querySelector('.amain')) return; const old = new Set(TK.map(x => x.id));
    if (ev.type === 'company' || ev.type === 'member') ME = await A.me() || ME;
    await load(); TK.forEach(x => { if (!old.has(x.id)) fresh.add(x.id); }); render(); if (detId) detail(detId, true, true); }, 300);
}
function enableBell(){ $('dot').hidden = true;
  try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission().then(p => toast(p === 'granted' ? 'التنبيهات شغالة' : 'ما تفعّلت التنبيهات')); else toast(bell ? 'التنبيهات شغالة' : 'بيجيك صوت وتنبيه مع كل بلاغ جديد'); } catch(e) { toast('بيجيك تنبيه داخل التطبيق'); }
  bell = true; beep(); }
function head(){
  const c = ME.company, h = new Date().getHours(), g = h < 12 ? L('صباح الخير','Good morning') : L('مساء الخير','Good evening'), it = isAdmin() ? TK : TK.filter(x => x.tech_id === ME.id);
  const open = it.filter(x => x.status < 3), lt = open.filter(late);
  $('cn').textContent = c.name; $('hello').textContent = g + L('، ',', ') + (ME.name.startsWith('م.') ? ME.name.split(' ').slice(0,2).join(' ') : ME.name.split(' ')[0]);
  $('helloSub').textContent = open.length ? L(`${isAdmin() ? 'عندك' : 'مسند لك'} ${open.length} بلاغ مفتوح${lt.length ? `، منها ${lt.length} متأخر` : ''}`, `${open.length} open request${open.length > 1 ? 's' : ''}${isAdmin() ? '' : ' assigned to you'}${lt.length ? `, ${lt.length} late` : ''}`) : (isAdmin() ? L('كل البلاغات مخلّصة، عافية عليكم','All requests are done, great work') : L('ما عليك شي الحين','Nothing on your plate right now'));
  const H2 = {list:['البلاغات',''], team:['الفنيين',L(MEM.filter(x => x.role === 'tech').length + ' في الفريق', MEM.filter(x => x.role === 'tech').length + ' on the team')], rep:['التقارير','أداء ومهلة'], qr:['باركود البلاغات','رابط الموظفين'], set:['الإعدادات','الشركة والاشتراك'], me:['حسابي','']}[tab];
  if (H2) { $('hello').textContent = H2[0]; if (H2[1]) $('helloSub').textContent = H2[1]; }
}
function render(a){
  if (!ME) return; head(); const m = $('am'); if (!m) return;
  /* لا تمسح اللي يكتبه المستخدم: أجّل التحديث لين يطلع من الخانة */
  if (!a && isField(document.activeElement) && m.contains(document.activeElement)) { waiting = true; if (tab === 'list' && $('q')) $('q').oninput(); return; }
  waiting = false;
  const c = ME.company, dl = daysLeft(c);
  const trial = isAdmin() && (c.plan === 'trial' || dl <= 5) ? `<div class="trial an"><span>${c.plan === 'trial' ? L('تجربة مجانية','Free trial') : L('الاشتراك','Plan')}: ${L('باقي ' + dl + ' يوم', dl + ' days left')}</span>${CFG.whatsapp ? `<a href="https://wa.me/${esc(CFG.whatsapp)}" style="color:inherit">اشترك</a>` : ''}</div>` : '';
  m.innerHTML = ({home, list, team, rep, qr:qrTab, set:setTab, me:meTab})[tab](trial);
  bindTab();
  if (a) { anim('#am .an'); if (G && tab === 'rep') { G.from('#am .gb', {height:0, duration:.8, stagger:.06, ease:'power3.out'}); G.from('#am .gw', {width:0, duration:.8, stagger:.04, ease:'power3.out'}); }
    if (G && tab !== 'rep') G.from('#am .sla .bar i', {width:0, duration:.9, ease:'power2.out', stagger:.02}); }
  if (tab === 'home') ring(a);
}
function ring(a){ const it = isAdmin() ? TK : TK.filter(x => x.tech_id === ME.id), ok = it.filter(x => !late(x)).length, pc = it.length ? Math.round(ok/it.length*100) : 100, off = 314.16*(1 - pc/100);
  if (G && a) { const v = {p:0}; G.fromTo('#ringFg', {strokeDashoffset:314.16}, {strokeDashoffset:off, duration:1.2, ease:'power3.out'}); G.to(v, {p:pc, duration:1.2, ease:'power3.out', onUpdate:() => { const e = $('ringV'); if (e) e.textContent = Math.round(v.p) + '%'; }}); }
  else { $('ringFg').style.strokeDashoffset = off; $('ringV').textContent = pc + '%'; } }

function home(trial){
  const it = isAdmin() ? TK : TK.filter(x => x.tech_id === ME.id), open = it.filter(x => x.status < 3), dn = it.filter(x => x.status === 3);
  const free = isAdmin() ? [] : TK.filter(x => !x.tech_id && x.status < 3);
  const at = (isAdmin() ? open : open).slice().sort((a,b) => late(b) - late(a) || b.priority - a.priority || due(a) - due(b)).slice(0, 4);
  const ltN = open.filter(late).length, dtN = dn.filter(x => x.done_at >= sod()).length;
  const mst = ltN ? 'worried' : dtN ? 'happy' : 'calm';
  const mline = ltN ? L('عندنا بلاغات متأخرة، خلّنا نلحق عليها','We have late requests — let’s catch up') : dtN ? L('شغل نظيف! فيه بلاغات انحلت اليوم','Clean work! Requests were solved today') : L('كل شي تحت السيطرة، وأنا أتابع لك البلاغات','Everything is under control — I’m watching your requests');
  const kpi = (ic, c, v, t, f) => `<button class="kp1 an" style="--k:var(--c-${c})"${f ? ` data-f="${f}"` : ''}><i>${svg(ic)}</i><b class="n">${v}</b><span>${t}</span></button>`;
  const sec = (ic, c, t, m, at) => `<button class="sc1 an" style="--k:var(--c-${c})" ${at}><i>${svg(ic)}</i><b>${t}</b><span>${m}</span></button>`;
  const nT = MEM.filter(x => x.role === 'tech').length;
  return trial + `<div class="card dash an d2"><div class="ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" id="ringFg" cx="60" cy="60" r="50" stroke-dasharray="314.16" stroke-dashoffset="314.16"/></svg><div><b class="n" id="ringV">0%</b><span>ضمن المهلة</span></div></div><div class="d2m">${mascot(mst,'m-md')}<span>${mline}</span></div></div>
    <div class="kps">${kpi('list','blu', open.length, 'مفتوحة', 'open')}${kpi('clock','red', ltN, 'متأخرة', isAdmin() ? 'late' : 'open')}${kpi('check','grn', dtN, 'انحلت اليوم', 's3')}${kpi('chart','vio', dn.length ? dur(dn.reduce((s,x) => s + x.done_at - x.created_at, 0)/dn.length) : '—', 'متوسط الإنجاز')}</div>
    <div class="h2 an"><span>الأقسام</span></div>
    <div class="scs${isAdmin() ? '' : ' four'}">${isAdmin() ? sec('list','blu','البلاغات', L(TK.length + ' بلاغ', TK.length + ' requests'),'data-f="all"') + sec('team','vio','الفنيين', L(nT + ' فني', nT + ' technicians'),'data-go="app-team"') + sec('chart','grn','التقارير','أداء ومهلة','data-go="app-rep"') + sec('qr','org','الباركود','رابط الموظفين','data-go="app-qr"') + sec('building','aqu','الإعدادات','الشركة والاشتراك','data-go="app-set"') + sec('plus','mag','بلاغ جديد','ارفعه بنفسك','data-new')
      : sec('list','blu','مهامي', L(open.length + ' مفتوحة', open.length + ' open'),'data-f="open"') + sec('bell','org','متاحة', L(free.length + ' بدون فني', free.length + ' unassigned'),'data-f="free"') + sec('check','grn','أنجزتها', L(dn.length + ' بلاغ', dn.length + ' requests'),'data-f="s3"') + sec('user','vio','حسابي','التنبيهات والخروج','data-go="app-me"')}</div>
    ${free.length ? `<div class="h2 an"><span>متاحة للاستلام</span><button data-f="free">عرض الكل</button></div><div class="grid2">${free.slice(0,3).map(card).join('')}</div>` : ''}
    <div class="h2 an"><span>${isAdmin() ? 'يحتاج انتباهك' : 'مهامي'}</span><button data-f="open">عرض الكل</button></div>
    ${at.length ? `<div class="grid2">${at.map(card).join('')}</div>` : empty(isAdmin() ? 'ما فيه شي يحتاج انتباهك' : 'ما عليك مهام مفتوحة')}${credit}`;
}
function list(trial){
  const F = isAdmin() ? [['open','المفتوحة',x => x.status < 3],['late','المتأخرة',x => x.status < 3 && late(x)],['s0','جديد',x => x.status === 0],['s1','قيد العمل',x => x.status === 1],['s2','معلّق',x => x.status === 2],['s3','مكتمل',x => x.status === 3],['all','الكل',() => 1]]
    : [['open','مهامي',x => x.tech_id === ME.id && x.status < 3],['free','متاحة',x => !x.tech_id && x.status < 3],['s3','أنجزتها',x => x.tech_id === ME.id && x.status === 3]];
  if (!F.some(f => f[0] === flt)) flt = 'open';
  const f = F.find(a => a[0] === flt)[2];
  const r = TK.filter(f).filter(x => !q || [x.no, x.title, x.location, x.requester, x.tech_name, CN[x.category]].map(T_).join(' ').toLowerCase().includes(q.toLowerCase()))
    .sort((a,b) => (a.status === 3) - (b.status === 3) || late(b) - late(a) || b.priority - a.priority || b.created_at - a.created_at);
  return trial + `<div class="seg an">${F.map(([k,n,fn]) => `<button data-f="${k}" class="${k === flt ? 'on' : ''}">${n}<em class="n">${TK.filter(fn).length}</em></button>`).join('')}</div>
    <label class="search an">${svg('list')}<input id="q" type="search" value="${esc(q)}" placeholder="ابحث برقم البلاغ أو الموقع أو الفني" aria-label="بحث"></label>
    <div id="lst" class="grid2">${r.length ? r.map(card).join('') : empty('ما فيه بلاغات هنا')}</div>${credit}`;
}
function team(trial){
  const c = ME.company, techs = MEM.filter(m => m.role === 'tech'), mx = Math.max(1, ...techs.map(t => TK.filter(x => x.tech_id === t.user_id && x.status < 3).length));
  return trial + `
    ${techs.length ? techs.map((t,i) => { const o = TK.filter(x => x.tech_id === t.user_id && x.status < 3).length, d = TK.filter(x => x.tech_id === t.user_id && x.status === 3).length;
      return `<div class="card an"><div class="tm"><div class="av" style="background:${COL[i % COL.length]}">${esc(t.name.replace(/^م\.\s*/,'').slice(0,1))}</div><div><div class="nm">${esc(t.name)}</div><div class="m">${L('أنجز ' + d + ' بلاغ', d + ' completed')}</div></div><div class="ld"><b class="n">${o}</b><span>مفتوحة</span></div><button class="rmv" data-rm="${esc(t.user_id)}" aria-label="${L('إزالة','Remove')} ${esc(t.name)}">✕</button></div><div class="load"><i style="width:${o/mx*100}%"></i></div></div>`; }).join('')
      : `<div class="card an mut" style="text-align:center">ما انضم أحد للحين. أرسل كود الانضمام لفنييك.</div>`}
    <div class="card an"><b>كود انضمام الفنيين</b><p class="sm mut" style="margin:2px 0 10px">الفني يسوي حساب في بلاغ ويدخل هذا الكود.</p><div class="code n" id="inv">${esc(c.invite)}</div>
      <div class="row"><button class="btn gh" data-copy="${esc(L('انضم لفريق ' + c.name + ' في بلاغ\n' + base() + '#signup\nكود الانضمام: ', 'Join ' + c.name + ' on Balagh\n' + base() + '#signup\nJoin code: ') + c.invite)}">نسخ الدعوة</button><button class="btn gh" id="ninv">كود جديد</button></div></div>${credit}`;
}
function qrTab(trial){
  const c = ME.company, url = base() + '#r-' + c.code;
  return trial + `
    <div class="card an"><div class="qr"><div class="box">${qrSvg(url)}</div><div><b>الموظفين يمسحونه ويرفعون بلاغاتهم</b><p class="sm mut" style="margin:4px 0 8px">بدون تطبيق ولا حساب.</p><div class="link">${esc(url)}</div></div></div>
      <div class="row"><button class="btn" data-go="poster-${esc(c.code)}">${svg('qr','width:19px;height:19px')}ملصق للطباعة</button><button class="btn gh" data-copy="${esc(url)}">نسخ الرابط</button></div></div>${credit}`;
}
function setTab(trial){
  const c = ME.company;
  return trial + `
    <div class="card an"><label class="lb" for="cnm" style="margin-top:0">اسم الشركة</label><div class="addrow"><input class="inp" id="cnm" value="${esc(c.name)}" maxlength="80"><button class="btn" id="cnb">حفظ</button></div>
      <div class="info"><div><span>الباقة</span><b>${PLAN[c.plan]}</b></div><div><span>ينتهي بعد</span><b class="n">${daysLeft(c)} ${L('يوم','days')}</b></div></div>
      <button class="btn gh blk" style="margin-top:12px" data-install>${svg('phone','width:19px;height:19px')}ثبّت التطبيق على جهازك</button><button class="btn gh blk" style="margin-top:8px" id="lo">${svg('out','width:19px;height:19px')}تسجيل خروج</button></div>${credit}`;
}
let repDays = 0;
function rep(){
  const from = repDays ? sod() - (repDays - 1)*D : 0, it = TK.filter(x => x.created_at >= from), dn = it.filter(x => x.status === 3), s = sod();
  const pct = a => a.length ? Math.round(a.filter(x => !late(x)).length/a.length*100) : 0, avg = a => a.length ? a.reduce((t,x) => t + x.done_at - x.created_at, 0)/a.length : 0;
  const lt = it.filter(x => x.status < 3 && late(x)).length, tone = p => p >= 80 ? 'var(--c-grn)' : p >= 50 ? 'var(--c-yel)' : 'var(--c-red)';
  const none = '<div class="sm mut">ما فيه بيانات</div>', head = (ic, c, t) => `<div class="rh"><i style="--k:${c}">${svg(ic)}</i><b>${t}</b></div>`;
  const kpi = (ic, c, v, t) => `<div class="kp1 an" style="--k:${c}"><i>${svg(ic)}</i><b class="n">${v}</b><span>${t}</span></div>`;
  const days = [...Array(7)].map((_,n) => { const a = s - (6-n)*D, z = a + D; return {l:new Date(a).toLocaleDateString(LOC, {weekday:'short'}), v:TK.filter(x => x.created_at >= a && x.created_at < z).length, d:TK.filter(x => x.status === 3 && x.done_at >= a && x.done_at < z).length}; }), m = Math.max(1, ...days.map(d => Math.max(d.v, d.d)));
  const col = (v, c, t) => `<u title="${v} ${t}"><b class="n">${v || ''}</b><i class="gb" style="height:${v/m*82}%;background:${c}"></i></u>`;
  const SC = ['var(--c-blu)','var(--c-org)','var(--c-vio)','var(--c-grn)'], sc = ST.map((n,x) => [n, it.filter(t => t.status === x).length, SC[x]]);
  const CC = {dev:'blu', net:'org', prn:'aqu', app:'yel', pwr:'mag', ac:'grn', oth:'vio'};
  const cats = CAT.map(([c,n]) => [c, n, it.filter(x => x.category === c).length]).filter(r => r[2]).sort((a,b) => b[2] - a[2]), cm = Math.max(1, ...cats.map(r => r[2]));
  const P = pct(it), R = 2*Math.PI*30;
  const tech = MEM.filter(x => x.role === 'tech').map((t,n) => { const a = it.filter(x => x.tech_id === t.user_id), f = a.filter(x => x.status === 3); return {t, c:COL[n % COL.length], n:f.length, open:a.length - f.length, p:pct(f), v:avg(f)}; }).sort((a,b) => b.n - a.n || b.p - a.p || a.v - b.v);
  return `<div class="seg an">${[[7,'٧ أيام'],[30,'٣٠ يوم'],[0,'الكل']].map(([v,t]) => `<button data-rp="${v}" class="${v === repDays ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="kps">${kpi('list','var(--c-blu)', it.length, 'كل البلاغات')}${kpi('check','var(--c-grn)', dn.length, 'مكتملة')}${kpi('clock','var(--c-red)', lt, 'متأخرة الحين')}${kpi('chart','var(--c-vio)', dn.length ? dur(avg(dn)) : '—', 'متوسط الإنجاز')}</div>
    <div class="card an sla2"><svg viewBox="0 0 76 76" class="ring2"><circle cx="38" cy="38" r="30" stroke="var(--sf3)"/><circle cx="38" cy="38" r="30" stroke="${tone(P)}" stroke-linecap="round" stroke-dasharray="${R*P/100} ${R}" transform="rotate(-90 38 38)" opacity="${P ? 1 : 0}"/><text x="38" y="43" text-anchor="middle" class="n">${it.length ? P + '%' : '—'}</text></svg>
      <div class="pl"><b>ضمن المهلة</b>${[3,2,1].map(p => { const a = it.filter(x => x.priority === p), v = pct(a); return `<div class="pr"><span>${PR[p]}</span><div class="bar"><i class="gw" style="width:${v}%;background:${tone(v)}"></i></div><b class="n">${a.length ? v + '%' : '—'}</b></div>`; }).join('')}</div></div>
    <div class="rg"><div class="card an">${head('chart','var(--c-blu)','آخر ٧ أيام')}<div class="lg"><span><i style="background:var(--c-blu)"></i>وصلت</span><span><i style="background:var(--c-grn)"></i>انحلت</span></div><div class="days2">${days.map(d => `<div><p>${col(d.v,'var(--c-blu)','وصلت')}${col(d.d,'var(--c-grn)','انحلت')}</p><span>${d.l}</span></div>`).join('')}</div></div>
    <div class="card an">${head('list','var(--c-org)','حالة البلاغات')}${it.length ? `<div class="stk">${sc.filter(r => r[1]).map(r => `<i class="gs" title="${r[0]} ${r[1]}" style="flex:${r[1]};background:${r[2]}"></i>`).join('')}</div><div class="lg2">${sc.map(r => `<div><i style="background:${r[2]}"></i><span>${r[0]}</span><b class="n">${r[1]}</b></div>`).join('')}</div>` : none}</div>
    <div class="card an">${head('dev','var(--c-aqu)','حسب النوع')}${cats.map(([c,n,v]) => `<div class="cr" style="--k:var(--c-${CC[c]})"><i>${svg(c)}</i><span>${n}</span><div class="bar"><i class="gw" style="width:${v/cm*100}%"></i></div><b class="n">${v}</b></div>`).join('') || none}</div>
    <div class="card an">${head('team','var(--c-vio)','أداء الفنيين')}${tech.map((r,n) => `<div class="te"><div class="av" style="background:${r.c}">${esc(r.t.name.replace(/^م\.\s*/,'').slice(0,1))}${n === 0 && r.n ? '<em>★</em>' : ''}</div><div><div class="nm">${esc(r.t.name)}</div><div class="m">${L('أنجز','Done')} <b class="n">${r.n}</b> · ${L('مفتوحة','Open')} <b class="n">${r.open}</b>${r.n ? ` · ${L('المتوسط','Avg.')} <b class="n">${dur(r.v)}</b>` : ''}</div></div>${r.n ? `<div class="tp" style="--k:${tone(r.p)}"><b class="n">${r.p}%</b><span>ضمن المهلة</span></div>` : ''}</div>`).join('') || none}</div></div>${credit}`;
}
function meTab(){
  return `<div class="card an"><div class="tm"><div class="av" style="background:var(--ac)">${esc(ME.name.replace(/^م\.\s*/,'').slice(0,1))}</div><div><div class="nm">${esc(ME.name)}</div><div class="m">${L('فني في','Technician at')} ${esc(ME.company.name)}</div></div></div>
    <div class="info"><div><span>أنجزت</span><b class="n">${TK.filter(x => x.tech_id === ME.id && x.status === 3).length} ${L('بلاغ','requests')}</b></div><div><span>مفتوحة عندي</span><b class="n">${TK.filter(x => x.tech_id === ME.id && x.status < 3).length}</b></div></div>
    <button class="btn gh blk" style="margin-top:12px" data-install>${svg('phone','width:19px;height:19px')}ثبّت التطبيق على جهازك</button><button class="btn gh blk" style="margin-top:8px" id="bell2">${svg('bell','width:19px;height:19px')}فعّل التنبيهات</button>
    <button class="btn gh blk" style="margin-top:8px" id="lo">${svg('out','width:19px;height:19px')}تسجيل خروج</button></div>${credit}`;
}
async function logout(){ if (unsub) unsub(); unsub = null; ME = null; TK = []; await A.signOut(); go(A.mode === 'demo' ? 'demo' : ''); }
function bindTab(){
  const m = $('am');
  m.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { fresh.delete(b.dataset.open); detail(b.dataset.open); });
  m.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { flt = b.dataset.f; if (tab !== 'list') go('app-list'); else render(true); });
  m.querySelectorAll('[data-new]').forEach(b => b.onclick = newTicketSheet);
  m.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { repDays = +b.dataset.rp; render(true); });
  m.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
  m.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  m.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'متأكد؟'; b.style.color = 'var(--hi)'; return; }
    try { await A.removeMember(b.dataset.rm); await load(); render(); toast('انشال من الفريق'); } catch(e) { toast(e.message); } });
  const qi = $('q'); if (qi) qi.oninput = () => { q = qi.value.trim(); const l = $('lst'); const tmp = list(''); const d = document.createElement('div'); d.innerHTML = tmp; l.innerHTML = d.querySelector('#lst').innerHTML; l.querySelectorAll('[data-open]').forEach(b => b.onclick = () => detail(b.dataset.open)); };
  if ($('ninv')) $('ninv').onclick = async () => { try { ME.company.invite = await A.newInvite(); render(); toast('تغيّر الكود، القديم ما عاد يشتغل'); } catch(e) { toast(e.message); } };
  if ($('cnb')) $('cnb').onclick = async () => { const v = $('cnm').value.trim(); if (v.length < 2) return; try { await A.renameCompany(v); ME.company.name = v; head(); toast('انحفظ'); } catch(e) { toast(e.message); } };
  if ($('lo')) $('lo').onclick = logout;
  if ($('bell2')) $('bell2').onclick = enableBell;
}

/* ---------- تفاصيل البلاغ ---------- */
async function history_(x){ const tl = $('tl'); if (!tl) return;
  try { const ev = await A.events(x.id); if (detId === x.id && $('tl')) $('tl').innerHTML = ev.slice().reverse().map(l => `<div>${esc(l.text)}${l.by_name ? ` <span class="mut sm">· ${esc(l.by_name)}</span>` : ''}<small>${ago(l.created_at)}</small></div>`).join('') || '<div class="mut">ما فيه سجل</div>'; }
  catch(e) { if (detId === x.id && $('tl')) $('tl').innerHTML = `<div class="mut">${esc(e.message)}</div>`; } }
async function detail(id, keep, live){
  const x = TK.find(t => t.id === id); if (!x) { closeSheet(); return; } detId = id;
  if (live && $('note') && document.activeElement === $('note')) return history_(x);
  const draft = keep && $('note') ? $('note').value : '';
  const adm = isAdmin(), mineT = x.tech_id === ME.id, can = adm || mineT;
  const html = `<div style="display:flex;gap:12px;align-items:center"><div class="ic">${svg(x.category)}</div><div><h2>${esc(x.title)}</h2><div class="sm mut">#${x.no} · ${T_(CN[x.category])} · ${T_(PR[x.priority])}</div></div></div>
    ${slaHtml(x)}
    ${x.photo ? `<img class="photo" src="${esc(x.photo)}" alt="صورة المشكلة">` : ''}
    <div class="steps${can ? '' : ' ro'}">${ST.map((s,i) => `<button data-st="${i}" class="${i === x.status ? 'cur' : i < x.status ? 'done' : ''}"${can ? '' : ' disabled'}><i></i>${s}</button>`).join('')}</div>
    ${!x.tech_id && !adm && x.status < 3 ? `<button class="btn blk" id="take" style="margin-top:10px">${svg('check','width:19px;height:19px')}استلم البلاغ</button>` : ''}
    <div class="info">
      <div><span>الفني</span>${adm ? `<select id="dt" aria-label="الفني"><option value="">بدون فني</option>${MEM.filter(m => m.role === 'tech' || m.user_id === ME.id).map(m => `<option value="${esc(m.user_id)}" ${m.user_id === x.tech_id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select>` : `<b>${esc(x.tech_name) || '—'}</b>`}</div>
      <div><span>الموقع</span><b>${esc(x.location) || '—'}</b></div>
      <div><span>مقدّم البلاغ</span><b>${esc(x.requester) || '—'}</b></div>
      <div><span>الجوال</span><b dir="ltr">${x.phone ? `<a href="tel:${esc(x.phone)}">${esc(x.phone)}</a>` : '—'}</b></div>
      <div><span>انفتح</span><b>${ago(x.created_at)}</b></div>
      <div><span>الموعد النهائي</span><b class="n">${new Date(due(x)).toLocaleString(LOC, {weekday:'short', hour:'numeric', minute:'2-digit'})}</b></div>
    </div>
    ${x.details ? `<p style="margin:12px 0 0;font-size:15px">${esc(x.details)}</p>` : ''}
    <span class="lb">السجل</span><div class="tl" id="tl"><div class="mut">…</div></div>
    ${can ? `<div class="addrow"><input class="inp" id="note" placeholder="أضف ملاحظة" aria-label="ملاحظة" maxlength="500"><button class="btn" id="nb">إضافة</button></div>` : ''}
    <div class="acts"><button class="btn gh" data-x>إغلاق</button>${adm ? `<button class="btn dn" id="del">حذف</button>` : ''}</div>`;
  if (keep && $('sheet').classList.contains('open')) $('pn').innerHTML = '<div class="grab"></div>' + html; else openSheet(html);
  const pn = $('pn');
  if (draft && $('note')) $('note').value = draft;
  pn.querySelector('[data-x]').onclick = closeSheet;
  const upd = async (patch, log, msg) => { try { const r = await A.updateTicket(x, patch, log); Object.assign(x, r); TK = TK.map(t => t.id === x.id ? x : t); render(); detail(x.id, true); if (msg) toast(msg);
      if (G) G.from('#pn .steps .cur', {scale:.85, duration:.35, ease:'back.out(3)'}); } catch(e) { toast(e.message); await load(); render(); detail(x.id, true); } };
  if (can) pn.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { const s = +b.dataset.st; if (s === x.status) return;
    const p = {status:s}; if (s > 0 && !x.tech_id) p.tech_id = ME.id;
    upd(p, s === 3 ? 'تم الإنجاز' : s === 2 ? 'معلّق' : s === 1 ? 'بدأ العمل' : 'رجع جديد', s === 3 ? L('تم إنجاز البلاغ #','Request completed #') + x.no : ''); });
  if ($('take')) $('take').onclick = () => upd({tech_id:ME.id, status:Math.max(1, x.status)}, 'استلمه ' + ME.name, 'البلاغ صار عندك');
  if ($('dt')) $('dt').onchange = e => { const id = e.target.value || null, n = (MEM.find(m => m.user_id === id) || {}).name; upd({tech_id:id}, n ? 'تم الإسناد إلى ' + n : 'انشال الإسناد'); };
  if ($('nb')) $('nb').onclick = async () => { const v = $('note').value.trim(); if (!v) return; try { await A.addEvent(x, v); if ($('note')) $('note').value = ''; detail(x.id, true); } catch(e) { toast(e.message); } };
  if ($('del')) $('del').onclick = async e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'متأكد؟ اضغط مرة ثانية'; return; }
    try { await A.deleteTicket(x); TK = TK.filter(t => t.id !== x.id); closeSheet(); render(true); toast('انحذف البلاغ'); } catch(err) { toast(err.message); } };
  history_(x);
}

/* ---------- نموذج البلاغ (للموظف والمدير) ---------- */
function formHtml(pre){
  return `<label class="lb" for="fT">وش المشكلة؟</label><input class="inp" id="fT" required minlength="3" maxlength="140" placeholder="مثال: الطابعة ما تطبع">
    <span class="lb">النوع</span><div class="chips" id="fC">${CAT.map(([k,n],i) => `<button type="button" data-c="${k}" class="${i === 0 ? 'on' : ''}">${svg(k)}${n}</button>`).join('')}</div>
    <span class="lb">الأولوية</span><div class="pri" id="fP"><button type="button" data-p="1" class="on">عادية<small>خلال ٣ أيام</small></button><button type="button" data-p="2">مهمة<small>خلال يوم</small></button><button type="button" data-p="3">عاجلة<small>خلال ٤ ساعات</small></button></div>
    <label class="lb" for="fL">الموقع</label><input class="inp" id="fL" maxlength="80" placeholder="مثال: الاستقبال، الدور الثاني">
    <div class="two"><div><label class="lb" for="fR">اسمك</label><input class="inp" id="fR" maxlength="60" value="${esc(pre || '')}"></div><div><label class="lb" for="fN">جوالك (اختياري)</label><input class="inp" id="fN" type="tel" inputmode="tel" maxlength="20" dir="ltr"></div></div>
    <label class="lb" for="fD">تفاصيل (اختياري)</label><textarea class="inp" id="fD" rows="2" maxlength="1000"></textarea>
    <span class="lb">صورة (اختياري)</span><label class="up" id="fUp">${svg('cam')}<span id="fUt">صوّر المشكلة أو اختر صورة</span><input type="file" id="fF" accept="image/*"></label>
    <div class="err" id="ferr" hidden></div>`;
}
function bindForm(scope){
  let cat = 'dev', pri = 1, blob = null, data = '';
  scope.querySelectorAll('#fC [data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; scope.querySelectorAll('#fC button').forEach(x => x.classList.toggle('on', x === b)); });
  scope.querySelectorAll('#fP [data-p]').forEach(b => b.onclick = () => { pri = +b.dataset.p; scope.querySelectorAll('#fP button').forEach(x => x.classList.toggle('on', x === b)); });
  $('fF').onchange = async e => { const f = e.target.files[0]; if (!f) return; $('fUt').textContent = 'لحظة…';
    const c = await shrink(f, 1280); if (!c) { $('fUt').textContent = 'ما قدرت أقرأ الصورة'; return; }
    blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .8)); const s = await shrink(f, 420); data = s.toDataURL('image/jpeg', .7);
    $('fUt').textContent = 'تمت إضافة الصورة'; let im = $('fUp').querySelector('img'); if (!im) { im = document.createElement('img'); $('fUp').prepend(im); } im.src = data; };
  return () => ({title:$('fT').value.trim(), category:cat, priority:pri, location:$('fL').value.trim(), requester:$('fR').value.trim(), phone:$('fN').value.trim(), details:$('fD').value.trim(), photoBlob:blob, photoData:data});
}
function newTicketSheet(){
  openSheet(`<form id="nf"><h2>بلاغ جديد</h2>${formHtml(ME.name)}<div class="acts"><button class="btn" id="nfb">إرسال البلاغ</button><button class="btn gh" type="button" data-x>إلغاء</button></div></form>`);
  const get = bindForm($('pn')); $('pn').querySelector('[data-x]').onclick = closeSheet;
  $('nf').onsubmit = async e => { e.preventDefault(); const b = $('nfb'); busy(b, 1);
    try { const no = await A.submitTicket(ME.company.code, get()); closeSheet(); toast(L('وصل البلاغ #','Request received #') + no); await load(); render(); }
    catch(err) { busy(b, 0); showErr('ferr', err); } };
  setTimeout(() => $('fT') && $('fT').focus(), 400);
}

/* ================= صفحة الموظف ================= */
const myKey = cd => 'balagh-mine-' + cd;
const myList = cd => { try { return JSON.parse(localStorage.getItem(myKey(cd))) || []; } catch(e) { return []; } };
async function request(cd){
  show('<div class="spin"></div>', false);
  let c; try { c = await A.publicCompany(cd); } catch(e) { c = null; }
  if (!c || !c.ok) return show(`<div class="pub-top">${langBtn('corner')}<div class="wrap">${logo('color:#fff')}</div></div><div class="pub"><div class="card lock an"><div class="ic" style="margin:auto">${svg('qr')}</div><h2>${c ? 'الخدمة متوقفة مؤقتاً' : 'الرابط غير صحيح'}</h2><p class="mut">${c ? 'تواصل مع الدعم الفني في ' + esc(c.name) + ' مباشرة.' : 'تأكد من الباركود أو الرابط اللي وصلك.'}</p></div></div>`);
  const mine = myList(cd);
  show(`<div class="pub-top">${langBtn('corner')}<div class="wrap"><small>الدعم الفني</small><h1 class="an">${esc(c.name)}</h1></div></div>
    <div class="pub"><form class="card an" id="rf"><h2 style="margin:0;font-size:20px">ارفع بلاغك</h2><p class="sm mut" style="margin:2px 0 0">يوصل للفريق الحين، وتقدر تتابعه برقمه.</p>
      ${formHtml(mine[0] ? mine[0].who : '')}<button class="btn blk" style="margin-top:18px" id="rb">إرسال البلاغ</button></form>
      ${mine.length ? `<div class="card an mine"><b>بلاغاتك السابقة</b>${mine.slice(0,5).map(m => `<a href="#t-${esc(cd)}-${m.no}"><span>${esc(m.title)}</span><span class="mut n">#${m.no}</span></a>`).join('')}</div>` : ''}
      <div class="credit">${logo('font-size:16px')}<br>يعمل بمنصة بلاغ</div></div>`);
  const get = bindForm(root);
  $('rf').onsubmit = async e => { e.preventDefault(); const b = $('rb'); busy(b, 1, 'يرسل…'); const f = get();
    try { const no = await A.submitTicket(cd, f);
      try { localStorage.setItem(myKey(cd), JSON.stringify([{no, title:f.title, who:f.requester}, ...mine].slice(0, 20))); } catch(e) {}
      show(`<div class="pub-top">${langBtn('corner')}<div class="wrap"><small>الدعم الفني</small><h1>${esc(c.name)}</h1></div></div><div class="pub"><div class="card an" style="text-align:center;padding:26px 18px">
        <div class="done-ic" id="dic">${svg('check')}</div><h2 style="margin:0">وصل بلاغك</h2><p class="mut" style="margin:4px 0 14px">رقم البلاغ</p><div class="tno n">#${no}</div>
        <p class="mut sm" style="margin:16px 0">احفظ الرقم، وتقدر تتابع حالته من الزر تحت.</p>
        <a class="btn blk" href="#t-${esc(cd)}-${no}">تابع البلاغ</a><a class="btn gh blk" style="margin-top:8px" href="#r-${esc(cd)}" id="again">رفع بلاغ ثاني</a></div></div>`);
      if (G) G.from('#dic', {scale:0, rotation:-90, duration:.6, ease:'back.out(2.2)'});
    } catch(err) { busy(b, 0); showErr('ferr', err); } };
}
async function track(cd, no){
  show('<div class="spin"></div>', false);
  let t; try { t = await A.track(cd, no); } catch(e) { t = null; }
  if (!t) return show(`<div class="pub-top">${langBtn('corner')}<div class="wrap">${logo('color:#fff')}</div></div><div class="pub"><div class="card lock an"><h2>ما لقينا البلاغ</h2><p class="mut">تأكد من الرقم.</p><a class="btn" href="#r-${esc(cd)}">رفع بلاغ</a></div></div>`);
  const msg = ['وصل بلاغك وبيستلمه فني قريب','الفني شغال على بلاغك','البلاغ معلّق مؤقتاً، غالباً بانتظار قطعة','انحلت المشكلة'][t.status];
  show(`<div class="pub-top">${langBtn('corner')}<div class="wrap"><small>${esc(t.company)}</small><h1 class="an">${L('بلاغ','Request')} <span class="n">#${esc(no)}</span></h1></div></div>
    <div class="pub"><div class="card an"><h2 style="margin:0;font-size:19px">${esc(t.title)}</h2><p class="sm mut" style="margin:2px 0 0">${L('انفتح','Opened')} ${ago(t.created_at)}</p>
      <div class="steps ro">${ST.map((s,i) => `<button disabled class="${i === t.status ? 'cur' : i < t.status ? 'done' : ''}"><i></i>${s}</button>`).join('')}</div>
      <p style="margin:12px 0 0;font-weight:600">${msg}</p>
      <div class="info"><div><span>الفني</span><b>${esc(t.tech_name) || 'بانتظار الإسناد'}</b></div><div><span>${t.status === 3 ? 'انحل خلال' : 'له'}</span><b>${t.status === 3 ? dur(t.done_at - t.created_at) : dur(Date.now() - t.created_at)}</b></div></div>
      <button class="btn gh blk" style="margin-top:14px" id="rf2">تحديث</button><a class="btn gh blk" style="margin-top:8px" href="#r-${esc(cd)}">رفع بلاغ ثاني</a></div>
      <div class="credit">${logo('font-size:16px')}</div></div>`);
  $('rf2').onclick = () => route();
}

/* ================= ملصق الباركود ================= */
async function poster(cd){
  let name = ''; try { const c = await A.publicCompany(cd); name = c ? c.name : ''; } catch(e) {}
  const url = base() + '#r-' + cd;
  show(`<div class="poster an"><div class="pt"><h1>عندك مشكلة تقنية؟</h1><p>امسح الباركود وارفع بلاغك خلال دقيقة</p></div>
    <div class="pq">${qrSvg(url)}</div>
    <div class="pb"><b>${esc(name)}</b><span>بدون تطبيق · صوّر المشكلة · تابع بلاغك برقمه</span></div>
    <div class="pf">${logo('font-size:16px')}</div></div>
    <div class="wrap noprint" style="max-width:560px;display:flex;gap:8px;padding-bottom:30px"><button class="btn" id="pp" style="flex:1">طباعة</button><button class="btn gh" style="flex:1" id="pb">رجوع</button></div>
    <p class="sm mut noprint" id="pnote" style="text-align:center" hidden>الطباعة ما تشتغل داخل المعاينة. افتح الرابط في المتصفح واطبع من هناك.</p>`);
  $('pp').onclick = () => { try { window.print(); } catch(e) {} setTimeout(() => $('pnote').hidden = false, 600); };
  $('pb').onclick = () => go('app-qr');
}

/* ================= لوحة صاحب المنصة ================= */
async function owner(){
  if (!A.user()) { try { sessionStorage.setItem('balagh-next', 'owner'); } catch(e) {} return go(A.mode === 'demo' ? 'demo' : 'login'); }
  show('<div class="spin"></div>', false);
  if (!await A.isOwner()) {
    return show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<h1>لوحة صاحب المنصة</h1><p>هذي اللوحة لمالك منصة بلاغ</p></div><div class="card an" style="text-align:center">
      <p>إذا أنت صاحب المنصة وأول مرة تدخل، اضغط الزر. بعدها تنقفل ولا أحد غيرك يقدر.</p><button class="btn blk" id="cl">أنا صاحب المنصة</button><div class="err" id="cerr" hidden></div>
      <button class="btn gh blk" style="margin-top:8px" id="lo">تسجيل خروج</button></div>${credit}</div>`),
      $('lo').onclick = logout, $('cl').onclick = async () => { try { if (await A.claimOwner()) owner(); else showErr('cerr', new Error('المنصة لها مالك من قبل')); } catch(e) { showErr('cerr', e); } };
  }
  let cs = []; try { cs = await A.ownerCompanies(); } catch(e) { toast(e.message); }
  const now = Date.now(), act = cs.filter(coOk), paid = act.filter(c => c.plan !== 'trial'), exp = cs.filter(c => !coOk(c));
  const mrr = paid.reduce((s,c) => s + (c.plan === 'yearly' ? (+CFG.priceYear || 0)/12 : (+CFG.price || 0)), 0);
  show(`<div class="ah" style="padding-bottom:70px"><div class="hb"><div><small>صاحب المنصة</small><b class="cn">${logo('color:#fff;font-size:19px')}</b></div><div style="display:flex;gap:6px">${langBtn('hb2')}<button class="hbtn" id="lo">${svg('out','width:18px;height:18px')}خروج</button></div></div>
      <div class="hello">لوحة الاشتراكات</div><div class="helloSub">${L('دخل شهري تقريبي:','Approx. monthly revenue:')} <b class="n">${Math.round(mrr).toLocaleString(LOC)}</b> ${L('ر.س','SAR')}</div></div>
    <main class="amain">
      <div class="kp4 an"><div><b class="n">${cs.length}</b><span>كل الشركات</span></div><div><b class="n">${paid.length}</b><span>مدفوعة</span></div><div><b class="n">${act.filter(c => c.plan === 'trial').length}</b><span>بالتجربة</span></div><div><b class="n" style="color:var(--hi)">${exp.length}</b><span>منتهية</span></div></div>
      <div class="h2 an"><span>الشركات</span></div>
      ${cs.length ? cs.map(c => { const dl = Math.ceil((c.paid_until - now)/D), ok = coOk(c);
        return `<div class="card an oc"><div><h3>${esc(c.name)}</h3><div class="m">${L(`${c.members} عضو · ${c.tickets} بلاغ (${c.open_tickets} مفتوح) · سجّلت ${ago(c.created_at)}`, `${c.members} members · ${c.tickets} requests (${c.open_tickets} open) · joined ${ago(c.created_at)}`)}</div></div>
          <div style="text-align:end"><span class="pill ${!c.active ? 'red' : !ok ? 'red' : c.plan === 'trial' ? 'org' : 'grn'}">${!c.active ? 'موقوف' : !ok ? 'منتهي' : PLAN[c.plan]}</span><div class="sm mut n" style="margin-top:4px">${ok ? L('باقي ' + dl + ' يوم', dl + ' days left') : L('من ' + Math.abs(dl) + ' يوم', Math.abs(dl) + ' days ago')}</div></div>
          <div class="row"><button class="btn gh" data-o="${esc(c.id)}" data-a="m">+ شهر</button><button class="btn gh" data-o="${esc(c.id)}" data-a="y">+ سنة</button><button class="btn ${c.active ? 'dn' : ''}" data-o="${esc(c.id)}" data-a="${c.active ? 'off' : 'on'}">${c.active ? 'إيقاف' : 'تفعيل'}</button></div></div>`; }).join('')
        : `<div class="card an mut" style="text-align:center">ما سجّلت أي شركة للحين. أرسل رابط الصفحة التعريفية للعملاء.</div>`}
      <div class="card an"><b>رابط المنصة للعملاء</b><div class="link" style="margin-top:8px">${esc(base())}</div><div class="row"><button class="btn gh" data-copy="${esc(base())}">نسخ</button></div></div>${credit}
    </main>`);
  $('lo').onclick = logout;
  root.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
  root.querySelectorAll('[data-o]').forEach(b => b.onclick = async () => { const a = b.dataset.a;
    const p = a === 'm' ? {days:30, plan:'monthly', active:true} : a === 'y' ? {days:365, plan:'yearly', active:true} : {active:a === 'on'};
    busy(b, 1, '…'); try { await A.ownerUpdate(b.dataset.o, p); toast(a === 'm' ? 'تمدد شهر' : a === 'y' ? 'تمدد سنة' : a === 'on' ? 'تفعّلت' : 'توقفت'); owner(); } catch(e) { busy(b, 0); toast(e.message); } });
}

/* ================= التوجيه ================= */
const TABS = /^app(?:-(list|team|rep|qr|set|me))?$/;
async function route(){
  closeSheet(); demoBar();
  let h = location.hash.slice(1), m; try { h = decodeURIComponent(h); } catch(e) { h = ''; }
  if (!h.startsWith('app') && unsub) { unsub(); unsub = null; }
  try {
    if (!h || h === 'home') return await landing();
    if (h === 'price') { landing(); const el = $('price'); if (el) { if (G) G.set(el, {clearProps:'all'}); const c = () => el.scrollIntoView({block:'center'}); c(); setTimeout(c, 700); } return; }
    if (h === 'demo') return await demoPick();
    if (h === 'login') return await login('in');
    if (h === 'signup') return await login('up');
    if (h === 'setup') return await setup();
    if (h === 'newpass') return newPass();
    if (h === 'owner') return await owner();
    if ((m = h.match(TABS))) return await app(m[1] || 'home');
    /* باركود شركة حقيقية انفتح والمتصفح باقي على وضع العرض */
    if (A.mode === 'demo' && A.canLive && /^[rt]-(?!demo)/i.test(h)) return leaveDemo();
    if ((m = h.match(/^r-([a-z0-9]+)$/i))) return await request(m[1].toLowerCase());
    if ((m = h.match(/^t-([a-z0-9]+)-(\d+)$/i))) return await track(m[1].toLowerCase(), m[2]);
    if ((m = h.match(/^poster-([a-z0-9]+)$/i))) return await poster(m[1].toLowerCase());
    landing();
  } catch(e) { show(`<div class="wrap"><div class="card" style="margin-top:40px"><h2>صار خطأ</h2><p class="mut">${esc(e.message)}</p><a class="btn" href="#">الرئيسية</a></div></div>`); }
}
/* رابط لنفس الصفحة المفتوحة: المتصفح ما يعيد فتحها لحاله */
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href').slice(1) === location.hash.slice(1)) { e.preventDefault(); route(); } });
document.addEventListener('click', e => { if (e.target.classList && e.target.classList.contains('bd')) closeSheet(); });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.test(h) && root.querySelector('.amain')) { const t = (h.split('-')[1]) || 'home'; tab = t; if (!isAdmin() && ADM.includes(t)) tab = 'me';
  root.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab)); closeSheet(); root.scrollTo(0,0); render(true); } else { if (!TABS.test(h)) root.innerHTML = ''; route(); } });
setInterval(() => { if (root.querySelector('.amain') && !$('sheet').classList.contains('open')) render(); }, 60000);
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});

/* لوحة مفاتيح الجوال */
const vv = window.visualViewport;
function vvSet(){ if (!vv) return; document.documentElement.style.setProperty('--vvh', vv.height + 'px'); document.documentElement.style.setProperty('--vvt', vv.offsetTop + 'px'); }
if (vv) { vv.addEventListener('resize', vvSet); vv.addEventListener('scroll', vvSet); vvSet(); }
const isField = el => el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !/^(file|checkbox|radio|button|submit)$/.test(el.type);
document.addEventListener('focusin', e => { if (!isField(e.target)) return; document.body.classList.add('kb');
  setTimeout(() => { vvSet(); try { e.target.scrollIntoView({block:'center', behavior:'smooth'}); } catch(_) {} }, 320); });
document.addEventListener('focusout', () => { if (waiting) setTimeout(() => { if (waiting && !isField(document.activeElement)) render(); }, 400); });
document.addEventListener('focusout', () => setTimeout(() => { if (!isField(document.activeElement)) { document.body.classList.remove('kb'); vvSet(); } }, 120));

/* التثبيت كتطبيق (ويندوز / أندرويد / آيفون) */
let instEv = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instEv = e; });
addEventListener('appinstalled', () => toast(L('انثبّت التطبيق','App installed')));
document.addEventListener('click', async e => { const b = e.target.closest && e.target.closest('[data-install]'); if (!b) return;
  if (instEv) { instEv.prompt(); try { await instEv.userChoice; } catch(_) {} instEv = null; return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), win = /windows/i.test(navigator.userAgent);
  openSheet(`<h2>${L('ثبّت بلاغ كتطبيق','Install Balagh as an app')}</h2>
    <div class="opt" style="margin-top:14px"><div class="ic">${svg('phone')}</div><div><b>${L('آيفون وآيباد','iPhone & iPad')}</b><span>${L('افتح الرابط في Safari ← زر المشاركة ← «إضافة إلى الشاشة الرئيسية».','Open the link in Safari → Share → “Add to Home Screen”.')}</span></div></div>
    <div class="opt"><div class="ic">${svg('dev')}</div><div><b>${L('ويندوز','Windows')}</b><span>${L('افتح الرابط في Edge أو Chrome ← اضغط أيقونة التثبيت في شريط العنوان (أو القائمة ⋯ ← التطبيقات ← تثبيت). يفتح كبرنامج في نافذة لحاله ويطلع في قائمة ابدأ.','Open the link in Edge or Chrome → click the install icon in the address bar (or ⋯ menu → Apps → Install). It opens in its own window and appears in the Start menu.')}</span></div></div>
    <div class="opt"><div class="ic">${svg('phone')}</div><div><b>${L('أندرويد','Android')}</b><span>${L('افتح الرابط في Chrome ← القائمة ⋮ ← «تثبيت التطبيق».','Open the link in Chrome → ⋮ menu → “Install app”.')}</span></div></div>
    <div class="acts"><button class="btn gh" data-x>${L('تمام','Got it')}</button></div>`);
  $('pn').querySelector('[data-x]').onclick = closeSheet;
  const o = $('pn').querySelectorAll('.opt'); o[ios ? 0 : win ? 1 : 2].classList.add('on'); });

/* شاشة البداية والحقوق */
function splash(){ let seen = false; try { seen = sessionStorage.getItem('balagh-splash'); sessionStorage.setItem('balagh-splash', 1); } catch(e) {}
  if (seen || /^#(r|t|poster)-/.test(location.hash)) return;
  const d = document.createElement('div'); d.id = 'splash';
  d.innerHTML = `<div><div class="sl">${mascot('happy')}</div><h1>${L('بلاغ','Balagh')}</h1><p>${L('كل طلب صيانة.. تحت عينك','Every maintenance request, in sight')}</p></div><div class="sc"><b dir="ltr">© ${new Date().getFullYear()} A.M.H · Nasaq Deve</b></div>`;
  document.body.appendChild(d);
  if (G) { G.timeline().from('#splash .sl', {scale:.4, rotation:-20, opacity:0, duration:.6, ease:'back.out(2)'}).from('#splash h1,#splash p,#splash .sc', {y:16, opacity:0, duration:.4, stagger:.1}, '-=.2')
    .to('#splash', {opacity:0, duration:.45, delay:.9, onComplete:() => d.remove()}); }
  else setTimeout(() => d.remove(), 1600); }
splash();

(async () => { try { await A.init(); } catch(e) {}
  /* رجوع من رابط تأكيد الإيميل */
  if (A.back) { history.replaceState(null, '', location.pathname + location.search + (A.user() ? (A.back === 'reset' ? '#newpass' : '#setup') : '#login')); }
  /* فتحة جديدة من الأيقونة: صفحة التسويق، مو تجربة قديمة. والتحديث داخل التجربة يبقى مكانه */
  if (A.mode === 'demo' && !A.canLive) { let on = ''; try { on = sessionStorage.getItem('balagh-open'); sessionStorage.setItem('balagh-open', '1'); } catch(e) {} if (!on && location.hash === '#app') history.replaceState(null, '', location.pathname + location.search); }
  await route(); if (A.back && !A.user()) toast(A.back === 'error' ? 'رابط التأكيد منتهي أو مستخدم من قبل' : 'تأكد إيميلك، سجّل دخول'); })();
}
