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
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', tv:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>', phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>', shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
};
const CAT = [['dev','أجهزة'],['net','شبكة'],['prn','طابعات'],['app','برامج'],['pwr','كهرباء'],['ac','تكييف'],['oth','أخرى']];
const CN = Object.fromEntries(CAT);
const COL = ['#2f6fb0','#0b7a44','#8a6d00','#cf222e','#0e7490','#3f4048'];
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
<defs><linearGradient id="bgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4a86"/><stop offset="1" stop-color="#15233f"/></linearGradient>
<linearGradient id="cgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e6f5"/></linearGradient>
<linearGradient id="ogr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ff0ff"/><stop offset="1" stop-color="#1597c9"/></linearGradient></defs>
<ellipse cx="110" cy="222" rx="54" ry="6" fill="rgba(0,0,0,.3)"/>
<rect x="89" y="194" width="11" height="17" rx="5" fill="url(#ogr)"/><rect x="120" y="194" width="11" height="17" rx="5" fill="url(#ogr)"/>
<rect x="81" y="207" width="25" height="11" rx="5.5" fill="url(#ogr)"/><rect x="114" y="207" width="25" height="11" rx="5.5" fill="url(#ogr)"/>
<g class="armL"><path d="M62 118 q-24 8 -27 30" stroke="#0c1830" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M62 118 q-24 8 -27 30" stroke="#eaf2fb" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="34" cy="151" r="8" fill="url(#ogr)"/>
<g transform="translate(16 128) rotate(-24)"><rect x="0" y="12" width="9" height="19" rx="4.5" fill="url(#ogr)"/><rect x="3.4" y="0" width="2.4" height="13" fill="#cfd0d6"/></g></g>
<g class="armR"><path d="M158 118 q24 8 27 30" stroke="#0c1830" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M158 118 q24 8 27 30" stroke="#eaf2fb" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="186" cy="151" r="8" fill="url(#ogr)"/>
<svg x="172" y="112" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#48e0ff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg></g>
<rect x="58" y="56" width="104" height="142" rx="27" fill="url(#cgr)" stroke="#0c1830" stroke-width="3.5"/>
<line x1="145" y1="72" x2="145" y2="184" stroke="rgba(12,24,48,.22)" stroke-width="2" stroke-dasharray="3 6"/>
<path d="M68 178 h15 M68 189 h9" stroke="#1597c9" stroke-width="2.5" opacity=".85" stroke-linecap="round"/><circle cx="87" cy="178" r="2.6" fill="#1597c9" opacity=".95"/>
<rect x="74" y="150" width="54" height="34" rx="9" fill="#060d1c" stroke="rgba(72,224,255,.55)"/>
<path class="scr-line" d="M81 167 h9 l4-7 6 13 4-6 h16" stroke="#48e0ff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="93" y="44" width="34" height="20" rx="9" fill="url(#ogr)"/><circle cx="110" cy="51" r="3.6" fill="#0c1830"/>
<path d="M66 84 a44 37 0 0 1 88 0" stroke="url(#ogr)" stroke-width="9" fill="none"/>
<rect x="49" y="77" width="15" height="31" rx="7.5" fill="url(#ogr)"/><rect x="156" y="77" width="15" height="31" rx="7.5" fill="url(#ogr)"/>
<path d="M159 105 q1 23 -17 26" stroke="#0c1830" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="138" cy="132" r="5.5" fill="url(#ogr)"/>
<circle cx="72" cy="126" r="6" fill="#7fd8f5" opacity=".75"/><circle cx="148" cy="126" r="6" fill="#7fd8f5" opacity=".75"/>
<g class="f-calm">
<g class="eye"><ellipse cx="89" cy="104" rx="10.5" ry="12.5" fill="#fff" stroke="#0c1830" stroke-width="2.5"/><circle cx="89" cy="105" r="5.2" fill="#0c1830"/><circle cx="87.2" cy="102.6" r="1.8" fill="#fff"/></g>
<g class="eye"><ellipse cx="131" cy="104" rx="10.5" ry="12.5" fill="#fff" stroke="#0c1830" stroke-width="2.5"/><circle cx="131" cy="105" r="5.2" fill="#0c1830"/><circle cx="129.2" cy="102.6" r="1.8" fill="#fff"/></g>
<path d="M97 134 q13 9 26 0" stroke="#0c1830" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<g class="f-happy">
<path d="M78 107 q11 -12 22 0" stroke="#0c1830" stroke-width="5.5" fill="none" stroke-linecap="round"/>
<path d="M120 107 q11 -12 22 0" stroke="#0c1830" stroke-width="5.5" fill="none" stroke-linecap="round"/>
<path d="M94 129 q16 16 32 0 q-4 13 -16 13 q-12 0 -16 -13z" fill="#0c1830"/><path d="M101 139 q9 6 18 0 q-3 6 -9 6 q-6 0 -9 -6z" fill="#48e0ff"/></g>
<g class="f-worried">
<path d="M79 89 q10 -6 20 -1 M121 88 q10 -5 20 1" stroke="#0c1830" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<g class="eye"><ellipse cx="89" cy="106" rx="9.5" ry="10.5" fill="#fff" stroke="#0c1830" stroke-width="2.5"/><circle cx="89" cy="103" r="4.6" fill="#0c1830"/><circle cx="87.4" cy="100.8" r="1.6" fill="#fff"/></g>
<g class="eye"><ellipse cx="131" cy="106" rx="9.5" ry="10.5" fill="#fff" stroke="#0c1830" stroke-width="2.5"/><circle cx="131" cy="103" r="4.6" fill="#0c1830"/><circle cx="129.4" cy="100.8" r="1.6" fill="#fff"/></g>
<path d="M94 141 q6.5 -6 13 0 q6.5 6 13 0 q6.5 -6 13 0" stroke="#0c1830" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
<path class="sweat" d="M178 62 c5 8 8 12 8 17 a8 8 0 1 1 -16 0 c0-5 3-9 8-17z" fill="#8fd0ff"/>
<g class="spark" fill="#b8f6ff"><path d="M34 40 l3.2 8.8 8.8 3.2 -8.8 3.2 -3.2 8.8 -3.2 -8.8 -8.8 -3.2 8.8 -3.2z"/><path d="M186 30 l2.4 6.6 6.6 2.4 -6.6 2.4 -2.4 6.6 -2.4 -6.6 -6.6 -2.4 6.6 -2.4z"/><path d="M196 96 l2 5.4 5.4 2 -5.4 2 -2 5.4 -2 -5.4 -5.4 -2 5.4 -2z"/></g>
</svg>`;


let ME = null, TK = [], MEM = [], unsub = null, tab = 'home', flt = 'open', q = '', fresh = new Set(), detId = null, bell = false;

/* ---------- أدوات ---------- */
function anim(sel){ if (!G) return; G.from(sel || '#root .an', {y:18, opacity:0, duration:.45, stagger:.05, ease:'power2.out', clearProps:'transform,opacity'}); }
/* يتعرف على الجهاز لحاله (آيفون / أندرويد / ويندوز) ويقيس الشاشة الفعلية، والتصميم كله يتقاس عليها */
const OS = (() => { const u = navigator.userAgent, mt = navigator.maxTouchPoints || 0; return /iphone|ipod/i.test(u) ? 'ios' : /ipad/i.test(u) || (/macintosh/i.test(u) && mt > 1) ? 'ios' : /android/i.test(u) ? 'android' : /windows/i.test(u) ? 'windows' : /macintosh/i.test(u) ? 'mac' : 'other'; })();
function size(){ if (document.body.classList.contains('kb')) return; const d = document.documentElement, w = innerWidth, h = root.clientHeight || innerHeight, ah = root.querySelector('.ah');
  d.dataset.os = OS; d.dataset.form = w >= 1100 ? 'pc' : Math.min(w, innerHeight) >= 600 ? 'tab' : 'ph'; d.dataset.tall = h >= 700 ? 1 : 0; d.dataset.low = h < 580 && w < 1100 ? 1 : 0; d.dataset.mid = h < 720 && w < 1100 ? 1 : 0;
  d.style.setProperty('--rh', h + 'px'); d.style.setProperty('--hh', (ah ? ah.offsetHeight : 0) + 'px'); d.style.setProperty('--s', Math.min(1, Math.max(0, (h - 480)/260)).toFixed(3)); }
addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 250));
const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(root);
function show(html, a = true){ root.innerHTML = html; root.classList.toggle('one', !!root.querySelector(':scope>.pub,:scope>.auth')); size(); root.scrollTo(0,0); ambient(); if (a) anim(); }
function toast(t){ const e = $('toast'); e.textContent = t;
  if (G) { G.killTweensOf(e); G.fromTo(e, {opacity:0, y:16}, {opacity:1, y:0, duration:.3}); G.to(e, {opacity:0, y:10, delay:2.2, duration:.3}); }
  else { e.style.opacity = 1; setTimeout(() => e.style.opacity = 0, 2400); } }
/* شعار الشركة يتولّد من الحروف الأولى لاسمها، ولونه ثابت لكل اسم */
const cini = n => { const w = String(n || '').trim().split(/\s+/).filter(Boolean), g = /^(شركة|مؤسسة|مكتب|مدارس|مدرسة|عيادات|عيادة|مجموعة|مستشفى|مركز|the)$/i, r = w.length > 1 && g.test(w[0]) ? w.slice(1) : w; return r.slice(0, 2).map(x => (x.replace(/^(ال(?=..)|Al-)/i,'') || x).charAt(0).toUpperCase()).join('\u200c'); };
const clogo = n => { let h = 0; for (const c of String(n)) h = (h*31 + c.charCodeAt(0)) % 9973; const [a, b] = [['#7ff0ff','#12a5d6'],['#9fb8ff','#4a63e8'],['#c9b6ff','#7a4fe0'],['#8df5c6','#12a56a'],['#ffc9a0','#e8662a'],['#ffb3d6','#d13f86']][h % 6], id = 'cl' + h, s = cini(n);
  return `<svg class="clg" viewBox="0 0 64 64" role="img" aria-label="${esc(n)}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M32 3 57 17.5v29L32 61 7 46.5v-29z" fill="url(#${id})"/><path d="M32 8.5 52.2 20.2v23.6L32 55.5 11.8 43.8V20.2z" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/><path d="M32 3 57 17.5 7 46.5v-29z" fill="#fff" opacity=".16"/><text x="32" y="${s.length > 1 ? 41 : 43}" text-anchor="middle" font-size="${s.length > 1 ? 25 : 31}" font-weight="700" fill="#061222">${esc(s)}</text></svg>`; };
const cname = (n, sm) => `<div class="hid">${clogo(n)}<div><small>${sm}</small><h1 class="cn">${esc(n)}</h1></div></div>`;
const orb0 = (ic, h, s, k) => `<div class="orb vo" style="--k:var(--c-${k || 'aqu'})"><svg viewBox="0 0 320 320" aria-hidden="true"><circle class="o0" cx="160" cy="160" r="122"/><circle class="o2" cx="160" cy="160" r="84"/></svg><div class="ob0">${svg(ic)}<h2>${h}</h2>${s ? `<em>${s}</em>` : ''}</div><s></s></div>`;
/* رأس ثابت لكل نافذة: زر الإغلاق دايم قدامك، والسحب لتحت يقفل */
const shHd = () => `<div class="shd"><div class="grab"></div><button type="button" data-x aria-label="${L('إغلاق','Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div>`;
function openSheet(html){ if (G) G.killTweensOf(['#pn', '#sheet .bd']); $('pn').innerHTML = shHd() + html; const s = $('sheet'); s.classList.add('open'); $('pn').scrollTop = 0; s.removeAttribute('aria-hidden');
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
        <div class="cta"><a class="btn wh" href="#signup">سجّل شركتك مجاناً</a><a class="btn ol" href="#price">الاشتراك والأسعار</a><a class="btn ol" href="#demo">جرّب العرض</a><button class="btn ol" data-install>${svg('phone','width:19px;height:19px')}ثبّت التطبيق</button></div>
        <small>١٤ يوم مجاناً، بدون بطاقة، وتشتغل من الجوال بدون تحميل</small></div>
      <div class="an"><div class="hero-scene">
      <canvas class="rbg" aria-hidden="true"></canvas>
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
        <div class="mkp">${rdx([{k:'blu',v:5,t:L('مفتوحة','Open')},{k:'red',v:2,t:L('متأخرة','Late')},{k:'grn',v:4,t:L('انحلت','Solved')}], 'f3')}<div class="pn">${arc(82)}</div><div class="pn">${[[1,'red'],[.7,'yel'],[.45,'blu'],[.2,'blu']].map(r => `<div style="margin:9px 0">${bar(r[0], r[1], 20)}</div>`).join('')}</div><div class="pn eq">${[10,6,4,5,3,7].map((n,i) => `<div style="--k:var(--c-${['blu','grn','org','aqu','yel','mag'][i]})"><p>${[...Array(10)].map((_,q) => `<i class="${q < n ? 'on' : ''}"></i>`).join('')}</p></div>`).join('')}</div></div>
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
  show(`<div class="auth dem"><div class="auth-top">${langBtn('corner')}${logo()}<canvas class="rbg" aria-hidden="true"></canvas><h1 class="an">${L('اختر محطتك','Choose your station')}</h1></div>
    <div class="demo-grid">
      ${[['u-a','blu',L('المدير','Manager'),L('غرفة التحكم','Control room'),arc(82)],['u-k','grn',L('الفني','Technician'),L('مهامه ورادارها','Tasks and radar'),`<div class="dv">${['red','yel','blu','blu'].map((k,i) => bar([1,.75,.45,.2][i], k, 10)).join('')}</div>`],['emp','yel',L('الموظف','Employee'),L('يمسح ويبلّغ','Scan and report'),`<div class="dv sc">${qrSvg('balagh')}<s></s></div>`],['u-owner','vio',L('صاحب المنصة','Platform owner'),L('الشركات والاشتراكات','Companies and plans'),`<div class="dv eq">${[9,5,7,3,8].map((n,i) => `<div style="--k:var(--c-${['vio','blu','aqu','mag','yel'][i]})"><p>${[...Array(10)].map((_,q) => `<i class="${q < n ? 'on' : ''}"></i>`).join('')}</p></div>`).join('')}</div>`]]
        .map(r => `<button class="an" data-demo="${r[0]}" style="--k:var(--c-${r[1]})">${r[4]}<b>${r[2]}</b><span>${r[3]}</span></button>`).join('')}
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
    show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<canvas class="rbg" aria-hidden="true"></canvas><h1 class="an">${m === 'up' ? 'سجّل حسابك' : 'هلا بك من جديد'}</h1><p class="an">${m === 'up' ? 'للمدير اللي يسجّل شركته، وللفني اللي معه كود انضمام' : 'ادخل لحسابك في بلاغ'}</p></div>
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
      try { await A.forgot(el.value.trim()); show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}</div><div class="pub vd">${orb0('bell', 'تفقّد إيميلك')}<p class="ot">إذا الإيميل مسجّل عندنا، بيوصلك رابط تختار منه كلمة مرور جديدة.</p></div>${credit}</div>`); }
      catch(err) { busy(b, 0); showErr('aerr', err); } };
    $('af').onsubmit = async e => { e.preventDefault(); const b = $('ab'); busy(b, 1); $('aerr').hidden = true;
      try {
        if (m === 'up') { const s = await A.signUp($('ae').value.trim(), $('ap').value);
          if (!s) { show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}</div><div class="pub vd">${orb0('bell', 'تفقّد إيميلك')}<p class="ot">رسلنا لك رابط تأكيد، افتحه وبيرجعك هنا تكمل التسجيل.</p></div>${credit}</div>`); return; } }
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
  show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<canvas class="rbg" aria-hidden="true"></canvas><h1 class="an">كلمة مرور جديدة</h1><p class="an">اكتبها وبتدخل على طول</p></div>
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
    show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}<canvas class="rbg" aria-hidden="true"></canvas><h1 class="an">خطوة أخيرة</h1><p class="an">وش تبغى تسوي؟</p></div>
      <form class="card an" id="sf">
        <div class="pk2"><button type="button" class="${k === 'new' ? 'on' : ''}" data-k="new">${svg('building')}<b>${L('شركة جديدة','New company')}</b><span>${L('وأكون مديرها','I’ll manage it')}</span></button>
        <button type="button" class="${k === 'join' ? 'on' : ''}" data-k="join">${svg('team')}<b>${L('أنضم كفني','Join as technician')}</b><span>${L('معي كود','I have a code')}</span></button></div>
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
const tLeft = x => { const o = due(x) - (x.status === 3 ? x.done_at : Date.now()); return x.status === 3 ? L('خلال ','In ') + dur(x.done_at - x.created_at) : (o < 0 ? '−' : '') + dur(o); };
const kq = x => x.status === 3 ? (late(x) ? 'yel' : 'grn') : kc(x);
const slaHtml = x => `<div class="sl0" style="--k:var(--c-${kq(x)})">${bar(x.status === 3 ? 1 : used(x), kq(x), 28)}</div>`;
const card = x => `<button class="tk rq an${fresh.has(x.id) ? ' fresh' : ''}" data-open="${esc(x.id)}" style="--k:var(--c-${kq(x)})"><span class="q1"><i></i><b>${esc(x.title)}</b>${x.photo ? `<img class="ph" src="${esc(x.photo)}" alt="">` : ''}<em class="n">${x.status === 3 ? tLeft(x) : late(x) ? leftT(x) : dur(due(x) - Date.now())}</em></span>${bar(x.status === 3 ? 1 : used(x), kq(x), 28)}<span class="q2"><span>${ST[x.status]}</span>${x.priority === 3 ? `<span class="hot3">${PR[3]}</span>` : ''}<span>${esc(x.tech_name) || `<u>${L('بدون فني','Unassigned')}</u>`}</span><span>${esc(x.location)}</span><span class="n">#${x.no}</span></span></button>`;
const empty = t => `<div class="empty an" style="grid-column:1/-1">${orb0('check', t, '', 'grn')}</div>`;

const ADM = ['team','rep','qr','set'];
async function app(t){
  if (!A.user() && A.mode === 'demo' && !A.canLive) return go('');   /* أيقونة التطبيق قبل تفعيل التسجيل */
  if (!A.user()) { try { sessionStorage.setItem('balagh-next', 'app'); } catch(e) {} return go('login'); }
  if (!ME || !root.querySelector('.amain')) { ME = await A.me(); }
  if (!ME) return go('setup');
  tab = t || 'home';
  if (!isAdmin() && ADM.includes(tab)) tab = 'me';
  const c = ME.company;
  if (!coOk(c)) return show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}</div><div class="pub vd">${orb0('clock', c.active ? 'انتهت فترة الاشتراك' : 'الحساب موقوف', esc(c.name), 'red')}<p class="ot" style="font-size:15px;font-weight:400">${isAdmin() ? 'جدّد الاشتراك عشان ترجع البلاغات تشتغل. بلاغاتك محفوظة.' : 'تواصل مع مدير شركتك.'}</p>
    ${CFG.whatsapp && isAdmin() ? `<a class="btn blk" href="https://wa.me/${esc(CFG.whatsapp)}">تواصل للتجديد</a><p class="sm mut">واتساب: <span dir="ltr">+${esc(CFG.whatsapp)}</span></p>` : ''}
    <button class="btn gh blk" style="margin-top:8px" id="lo">تسجيل خروج</button></div>${credit}</div>`), $('lo').onclick = logout;
  if (!root.querySelector('.amain')) {
    hs = 0; root.classList.remove('one'); root.innerHTML = `<div class="ah"><div class="hb"><div class="hid"><span id="clg0"></span><div><small>${isAdmin() ? 'المدير' : 'فني'}</small><b class="cn" id="cn"></b></div></div><div style="display:flex;gap:6px">${langBtn('hb2')}<button class="hbtn" id="bellB" aria-label="التنبيهات">${svg('bell','width:19px;height:19px')}<span class="dot" id="dot" hidden></span></button></div></div>
      <div class="hello" id="hello"></div><div class="helloSub" id="helloSub"></div></div>
      <main class="amain" id="am"></main>
      <nav class="bn"><div class="in">
        <button data-tab="home">${svg('home')}الرئيسية</button><button data-tab="list">${svg('list')}البلاغات</button>
        <button class="fab" id="fab" aria-label="بلاغ جديد">${svg('plus')}</button>
        ${isAdmin() ? `<button data-tab="team">${svg('team')}الفريق</button><button data-tab="rep">${svg('chart')}التقارير</button><button class="wide" data-tab="qr">${svg('qr')}الباركود</button><button class="wide" data-go="tv">${svg('tv')}شاشة العرض</button><button class="wide" data-tab="set">${svg('building')}الإعدادات</button>` : `<button data-tab="me">${svg('user')}حسابي</button><span></span>`}
      </div></nav>`;
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go(b.dataset.tab === 'home' ? 'app' : 'app-' + b.dataset.tab));
    root.querySelectorAll('nav [data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
    $('fab').onclick = newTicketSheet;
    $('bellB').onclick = enableBell;
    if (unsub) unsub(); unsub = A.subscribe(onLive);
    await load();
  }
  root.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  if (RO) RO.observe(root.querySelector('.ah')); render(true); size();
}
let upAt = 0; const upTxt = () => L('آخر تحديث ','Last updated ') + new Date(upAt || Date.now()).toLocaleTimeString(LOC, {hour:'numeric', minute:'2-digit', second:'2-digit'});
async function load(){ try { [TK, MEM] = await Promise.all([A.tickets(), A.members()]); upAt = Date.now(); } catch(e) { toast(e.message); } }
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
const cnt = n => n === 1 ? 'بلاغ واحد' : n === 2 ? 'بلاغين' : n < 11 ? n + ' بلاغات' : n + ' بلاغ';
function head(){
  const c = ME.company, h = new Date().getHours(), g = h < 12 ? L('صباح الخير','Good morning') : L('مساء الخير','Good evening'), it = isAdmin() ? TK : TK.filter(x => x.tech_id === ME.id);
  const open = it.filter(x => x.status < 3), lt = open.filter(late);
  $('cn').textContent = c.name; $('clg0').innerHTML = clogo(c.name); $('hello').textContent = g + L('، ',', ') + (ME.name.startsWith('م.') ? ME.name.split(' ').slice(0,2).join(' ') : ME.name.split(' ')[0]);
  $('helloSub').textContent = open.length ? L(`${isAdmin() ? 'عندك' : 'مسند لك'} ${open.length} بلاغ مفتوح${lt.length ? `، منها ${lt.length} متأخر` : ''}`, `${open.length} open request${open.length > 1 ? 's' : ''}${isAdmin() ? '' : ' assigned to you'}${lt.length ? `, ${lt.length} late` : ''}`) : (isAdmin() ? L('كل البلاغات مخلّصة، عافية عليكم','All requests are done, great work') : L('ما عليك شي الحين','Nothing on your plate right now'));
  const H2 = {list:['البلاغات',''], team:['الفنيين',L(MEM.filter(x => x.role === 'tech').length + ' في الفريق', MEM.filter(x => x.role === 'tech').length + ' on the team')], rep:['التقارير','أداء ومهلة'], qr:['باركود البلاغات','رابط الموظفين'], set:['الإعدادات','الشركة والاشتراك'], me:['حسابي','']}[tab];
  $('cn').previousElementSibling.textContent = H2 ? T_(H2[0]) : (isAdmin() ? L('غرفة التحكم','Control room') : ME.name);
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
  root.classList.toggle('hom', tab === 'home'); bindDeck(); bindTab();
  if (a) { anim('#am .an'); if (G && tab === 'rep') { G.from('#am .gb', {scaleY:0, transformOrigin:'50% 100%', duration:.7, stagger:.02, ease:'power3.out'}); G.from('#am .gw', {width:0, duration:.8, stagger:.04, ease:'power3.out'}); }
    if (G && tab !== 'rep') G.from('#am .sla .bar i', {width:0, duration:.9, ease:'power2.out', stagger:.02}); }
  document.body.classList.add('ctlr'); if (tab === 'home') { roomLive(); if (a) countUp(); } else if (a && G) { G.from('#am .arc line.on,#am .lb0 .on,#am .eq i.on', {opacity:0, duration:.2, stagger:{amount:.7}}); }
}
/* ---------- مسار المهلة: كل بلاغ يمشي من لحظة وصوله لين خط المهلة، واللي يتعدّاه يدخل المنطقة الحمراء ---------- */
const DLX = 68;
const used = x => ((x.status === 3 ? x.done_at : Date.now()) - x.created_at)/(SLA[x.priority]*H);
const posX = x => { const u = used(x); return u <= 1 ? Math.max(2, u*DLX - 1) : Math.min(97, DLX + 5 + Math.min(1, (u - 1)/1.5)*(92 - DLX)); };
const leftT = x => late(x) ? L('متأخر ','Late ') + dur(due(x) - Date.now()) : L('باقي ' + dur(due(x) - Date.now()), dur(due(x) - Date.now()) + ' left');
const hot = a => a.slice().sort((a,b) => used(b) - used(a));
const kc = x => late(x) ? 'red' : used(x) > .7 ? 'yel' : 'blu';
const ini = n => esc(n.replace(/^(?:م\.|Eng\.)\s*/,'').slice(0,1));
const css1 = v => getComputedStyle($('room') || document.documentElement).getPropertyValue(v).trim();
/* ================= غرفة التحكم ================= */
/* الرادار: الحافة = بلاغ توّه وصل، الحلقة الحمراء = نهاية المهلة، وكل زاوية لفني */
let RD = null;
function radar(cv, items, techs, lock){
  if (RD) cancelAnimationFrame(RD.f); const c = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion:reduce)').matches, S = {lock, f:0, pts:[], t0:performance.now(), k:'', col:{}};
  const sec = techs.length || 1, hash = s => { let h = 7; for (const ch of String(s)) h = (h*31 + ch.charCodeAt(0)) % 997; return h/997; };
  S.set = it => { const g = techs.map(() => []); it.forEach(x => { let i = techs.findIndex(t => t.id === (x.tech_id || '')); g[i < 0 ? 0 : i].push(x); }); S.pts = g.flatMap((a, i) => a.map((x, j) => ({x, a:(i + (j + 1)/(a.length + 1))/sec*Math.PI*2 - Math.PI/2}))); };
  S.set(items);
  const probe = document.createElement('i'); probe.style.display = 'none'; (cv.closest('.room') || document.body).append(probe);
  const rgb = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
  const al = (s, a) => { const m = s.match(/[\d.]+/g); return s.startsWith('color(') ? s.replace(/\)$/, ` / ${a})`) : `rgba(${m[0]},${m[1]},${m[2]},${a})`; };
  const draw = now => { if (!cv.isConnected) { probe.remove(); return; } S.f = requestAnimationFrame(draw); if (now - (S.l || 0) < 33) return; S.l = now;
    const mode = getComputedStyle(probe.parentNode).colorScheme + document.documentElement.dataset.theme; if (S.k !== mode) { S.k = mode; S.col = {a:rgb('--a2'), ink:rgb('--ink'), mut:rgb('--mut'), red:rgb('--c-red'), blu:rgb('--c-blu'), yel:rgb('--c-yel'), sf:rgb('--sf')}; }
    const C = S.col, w = cv.clientWidth, h = cv.clientHeight, dp = Math.min(2, devicePixelRatio || 1); if (w < 120 || h < 120) return; if (cv.width !== Math.round(w*dp) || cv.height !== Math.round(h*dp)) { cv.width = Math.round(w*dp); cv.height = Math.round(h*dp); }
    c.setTransform(dp,0,0,dp,0,0); c.clearRect(0,0,w,h); const cx = w/2, cy = h/2, fs = Math.max(11, Math.min(w,h)*.034), rr = Math.min(w,h)/2 - fs*1.9, sw = still ? -.6 : ((now - S.t0)/5200 % 1)*Math.PI*2, dl = rr*.42;
    const ring = (r, a, lw, col) => { c.beginPath(); c.arc(cx,cy,r,0,7); c.strokeStyle = al(col || C.a, a); c.lineWidth = lw; c.stroke(); };
    let g = c.createRadialGradient(cx,cy,0,cx,cy,rr); g.addColorStop(0, al(C.a,.16)); g.addColorStop(1, al(C.a,.03)); c.fillStyle = g; c.beginPath(); c.arc(cx,cy,rr,0,7); c.fill();
    [.61,.8].forEach(k => ring(rr*k,.16,1)); ring(rr,.55,1.5);
    for (let i = 0; i < 120; i++) { const a = i/120*Math.PI*2, l = i % 10 ? 4 : 9; c.beginPath(); c.moveTo(cx + Math.cos(a)*(rr + 3), cy + Math.sin(a)*(rr + 3)); c.lineTo(cx + Math.cos(a)*(rr + 3 + l), cy + Math.sin(a)*(rr + 3 + l)); c.strokeStyle = al(C.a, i % 10 ? .28 : .7); c.lineWidth = 1; c.stroke(); }
    techs.forEach((_, i) => { const a = i/sec*Math.PI*2 - Math.PI/2; c.beginPath(); c.moveTo(cx + Math.cos(a)*dl, cy + Math.sin(a)*dl); c.lineTo(cx + Math.cos(a)*rr, cy + Math.sin(a)*rr); c.strokeStyle = al(C.a,.16); c.stroke(); });
    if (c.createConicGradient) { g = c.createConicGradient(sw - 1.25, cx, cy); g.addColorStop(0, al(C.a,0)); g.addColorStop(1.25/(Math.PI*2), al(C.a,.42)); g.addColorStop(1.26/(Math.PI*2), al(C.a,0)); c.fillStyle = g; c.beginPath(); c.arc(cx,cy,rr,0,7); c.arc(cx,cy,rr*.2,0,7,true); c.fill(); }
    c.beginPath(); c.moveTo(cx + Math.cos(sw)*rr*.2, cy + Math.sin(sw)*rr*.2); c.lineTo(cx + Math.cos(sw)*rr, cy + Math.sin(sw)*rr); c.strokeStyle = al(C.a,.95); c.lineWidth = 2; c.stroke();
    c.beginPath(); c.arc(cx,cy,dl,0,7); c.fillStyle = al(C.red,.1); c.fill(); ring(dl, .85, 2, C.red); c.beginPath(); c.arc(cx,cy,rr*.2,0,7); c.fillStyle = C.sf; c.fill(); ring(rr*.2,.4,1);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = C.ink; c.font = `600 ${rr*.23}px "IBM Plex Sans Arabic",sans-serif`; if (!S.mute) c.fillText(S.pts.length, cx, cy + rr*.015);
    techs.forEach((t, i) => { const a = (i + .5)/sec*Math.PI*2 - Math.PI/2, R = rr*.9, x = cx + Math.cos(a)*R, y = cy + Math.sin(a)*R; c.font = `600 ${fs}px "IBM Plex Sans Arabic",sans-serif`; c.fillStyle = al(C.ink,.72); c.fillText(t.n, x, y); });
    S.pts.forEach(p => { const u = used(p.x), r = u <= 1 ? dl + (1 - Math.max(0,u))*(rr*.8 - dl) + 5 : dl - 7 - Math.min(1,(u - 1)/2)*(dl - rr*.2 - 16), x = cx + Math.cos(p.a)*r, y = cy + Math.sin(p.a)*r, col = C[kc(p.x)], on = p.x.id === S.lock, d = still ? 1 : ((sw - p.a) % (Math.PI*2) + Math.PI*2) % (Math.PI*2), hit = Math.max(0, 1 - d/2.6), b = Math.max(4.5, rr*.03); p.px = x; p.py = y;
      if (hit && !still) { c.beginPath(); c.arc(x,y,b + (1 - hit)*b*4,0,7); c.strokeStyle = al(col, hit*.7); c.lineWidth = 1.5; c.stroke(); }
      c.save(); c.shadowColor = col; c.shadowBlur = 10 + hit*18; c.beginPath(); c.arc(x,y,b*(1 + hit*.25),0,7); c.fillStyle = col; c.fill(); c.restore(); c.beginPath(); c.arc(x,y,b*.38,0,7); c.fillStyle = '#fff'; c.fill();
      if (on) { const q = b*2.7 + (still ? 0 : Math.sin(now/260)*2); c.strokeStyle = C.ink; c.lineWidth = 2; for (let k = 0; k < 4; k++) { const sx = k & 1 ? 1 : -1, sy = k & 2 ? 1 : -1; c.beginPath(); c.moveTo(x + sx*q, y + sy*q*.45); c.lineTo(x + sx*q, y + sy*q); c.lineTo(x + sx*q*.45, y + sy*q); c.stroke(); } } }); };
  S.f = requestAnimationFrame(draw); S.near = e => { const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; return S.pts.map(p => [Math.hypot(p.px - x, p.py - y), p.x]).sort((a,b) => a[0] - b[0])[0]; };
  RD = S; return S; }
const rTechs = () => { const f = TK.some(x => x.status < 3 && !x.tech_id); return [...(f ? [{id:'', n:L('بدون فني','Unassigned')}] : []), ...MEM.filter(m => m.role === 'tech').slice(0, 9).map(m => ({id:m.user_id, n:m.name.replace(/^(?:م\.|Eng\.)\s*/,'')}))]; };
const facts = () => { const open = TK.filter(x => x.status < 3), it = span(...per('m', 0)).it; return {open, lt:open.filter(late), free:open.filter(x => !x.tech_id), today:TK.filter(x => x.status === 3 && x.done_at >= sod()), pc:it.length ? pctOf(it) : 100, it}; };
const pn = (c, ttl, body, at) => `<section class="pn ${c}"${at || ''}>${ttl ? `<h3>${ttl}</h3>` : ''}${body}</section>`;
const arc = (p, tx, k) => { const n = 36, on = Math.round(Math.max(0, Math.min(100, p))/100*n), s = tx === undefined ? p + '%' : String(tx); return `<svg class="arc" style="--k:var(--c-${k || 'grn'})" viewBox="0 0 120 120" aria-hidden="true">${[...Array(n)].map((_,i) => { const a = (135 + i/(n - 1)*270)*Math.PI/180, C = Math.cos(a), q = Math.sin(a); return `<line x1="${60 + 41*C}" y1="${60 + 41*q}" x2="${60 + 53*C}" y2="${60 + 53*q}" class="${i < on ? 'on' : ''}"/>`; }).join('')}<text x="60" y="${s.length > 5 ? 65 : 68}" text-anchor="middle" style="font-size:${s.length > 5 ? 16 : s.length > 4 ? 20 : 25}px">${esc(s)}</text></svg>`; };
const bar = (p, k, n) => `<span class="lb0" style="--k:var(--c-${k})">${[...Array(n || 18)].map((_,i) => `<i${i < Math.round(Math.min(1, p)*(n || 18)) ? ' class="on"' : ''}></i>`).join('')}</span>`;
const tn = p => p >= 80 ? 'grn' : p >= 50 ? 'yel' : 'red';
const rdx = (a, c) => `<div class="rds ${c || ''}">${a.map(r => `<${r.f ? 'button data-f="' + r.f + '"' : 'div'} class="rd0${r.on ? ' on' : ''}${r.v === 0 ? ' z' : ''}" style="--k:var(--c-${r.k})"><b class="n">${r.v}</b>${r.d || ''}<span>${r.t}</span></${r.f ? 'button' : 'div'}>`).join('')}</div>`;
/* رادار زينة لصفحات الدخول والتعريف، ببلاغات مخترعة */
const fakeQ = () => [[.25,1,'a'],[.6,2,'a'],[1.4,3,'b'],[.4,1,'b'],[.85,2,'c'],[.15,1,'c'],[.7,3,'d'],[1.9,2,'d']].map((r,i) => ({id:'f' + i, status:1, priority:r[1], tech_id:r[2], created_at:Date.now() - r[0]*SLA[r[1]]*H}));
const ambient = () => { const c = document.querySelector('canvas.rbg'); if (c) { const q = fakeQ(), S = radar(c, q, ['a','b','c','d'].map(id => ({id, n:''})), 'f2'); S.mute = 1; let i = 0; const iv = setInterval(() => { if (!c.isConnected) return clearInterval(iv); S.lock = q[i++ % q.length].id; }, 1800); } };
const leds = () => { const o = TK.filter(x => x.status < 3), ts = MEM.filter(m => m.role === 'tech').slice(0, 6), it = span(...per('m', 0)); return ts.map(m => { const a = hot(o.filter(x => x.tech_id === m.user_id)), n = it.dn.filter(x => x.tech_id === m.user_id).length; return {m, a, n}; }).sort((a,b) => b.n - a.n).map(t => `<div class="ld1"><b>${esc(t.m.name)}</b><span>${[...Array(8)].map((_,i) => `<i${t.a[i] ? ` class="on" style="--k:var(--c-${kc(t.a[i])})"` : ''}></i>`).join('')}</span><em class="n">${t.n}</em></div>`).join(''); };
const types = it => { const CC = {dev:'blu', net:'org', prn:'aqu', app:'yel', pwr:'mag', ac:'grn', oth:'vio'}, r = CAT.map(([c,n]) => [c, n, it.filter(x => x.category === c).length]).sort((a,b) => b[2] - a[2]).slice(0, 6), mx = Math.max(1, r[0][2]); return `<div class="eq">${r.map(a => { const on = Math.round(a[2]/mx*10); return `<div style="--k:var(--c-${CC[a[0]]})"><b class="n">${a[2]}</b><p>${[...Array(10)].map((_,i) => `<i class="${i < on ? 'on' : ''}"></i>`).join('')}</p><span>${a[1]}</span></div>`; }).join('')}</div>`; };
const heat = () => { const g = [...Array(7)].map(() => Array(12).fill(0)); TK.forEach(x => { const d = new Date(x.created_at); g[d.getDay()][Math.floor(d.getHours()/2)]++; }); const mx = Math.max(1, ...g.flat()), s = new Date(2026, 1, 1); return `<div class="ht">${g.map((r,i) => `<span>${new Date(+s + i*D).toLocaleDateString(LOC, {weekday:'short'}).replace(/^ال/,'')}</span>${r.map((v,h) => `<i title="${v}" style="--v:${(v/mx).toFixed(2)}"></i>`).join('')}`).join('')}<span></span>${[0,2,4,6,8,10,12,14,16,18,20,22].map(h => `<small>${h % 6 ? '' : h}</small>`).join('')}</div>`; };
const tgt = x => x ? `<button class="tg0" data-open="${esc(x.id)}" style="--k:var(--c-${kc(x)})"><i></i><b>${esc(x.title)}</b><span>${x.tech_name ? esc(x.tech_name) : L('بدون فني','Unassigned')}</span><em class="n">${leftT(x)}</em></button>` : `<div class="tg0" style="--k:var(--c-grn)"><i></i><b>${L('كل شي مخلّص','All clear')}</b></div>`;
const reads = f => `<div class="rds">${[['open','blu',f.open.length,L('مفتوحة','Open')],['late','red',f.lt.length,L('متأخرة','Late')],['open','yel',f.free.length,L('بدون فني','Unassigned')],['s3','grn',f.today.length,L('انحلت اليوم','Solved today')]].map(r => `<button data-f="${r[0]}" class="${r[2] ? '' : 'z'}" style="--k:var(--c-${r[1]})"><b class="n" data-up="${r[2]}">${r[2]}</b><span>${r[3]}</span></button>`).join('')}</div>`;
const rNums = m => { const n = span(...per(m, repO)), c = (v, x) => `<div><b class="n">${v}</b><span>${x}</span></div>`; return `<div class="rnn">${c(n.it.length, L('وصلت','Received'))}${c(n.dn.length, L('انحلت','Solved'))}${c(n.it.length ? pctOf(n.it) + '%' : '—', L('بوقتها','On time'))}${c(n.dn.length ? dur(avgOf(n.dn)) : '—', L('المتوسط','Average'))}</div>`; };
let hs = 0;
const deck = a => `<div class="dtb" role="tablist">${a.map((x,i) => `<button role="tab" data-sl="${i}" class="${i === hs ? 'on' : ''}">${x[0]}</button>`).join('')}</div><div class="deck" id="deck">${a.map(x => `<div class="sld ${x[2] || ''}">${x[1]}</div>`).join('')}</div>`;
function bindDeck(){ const d = $('deck'); if (!d) return; const T = [...document.querySelectorAll('.dtb button')], S = [...d.children], pos = i => S[i].offsetLeft - S[0].offsetLeft, on = i => { hs = i; T.forEach((t,j) => { t.classList.toggle('on', i === j); t.setAttribute('aria-selected', i === j); }); };
  if (hs >= S.length) hs = 0; on(hs); d.scrollLeft = pos(hs);
  T.forEach((t,i) => t.onclick = () => { on(i); d.scrollTo({left:pos(i), behavior:'smooth'}); });
  let tm = 0; d.addEventListener('scroll', () => { clearTimeout(tm); tm = setTimeout(() => { if (!d.isConnected || !d.clientWidth) return; on(Math.min(S.length - 1, Math.round(Math.abs(d.scrollLeft)/d.clientWidth))); }, 90); }, {passive:true}); }
const room = tvm => { const f = facts(); return `<div class="room${tvm ? ' rtv' : ''}" id="room">${reads(f)}
  ${(P => tvm ? P.join('') : deck([[L('الرادار','Radar'), P[0], 'x1'],[L('الفنيين','Team'), P[1] + P[2], 'x2'],[L('الأنواع','Types'), P[3] + P[4], 'x3'],[L('التقارير','Reports'), P[5], 'x4'],[L('المزيد','More'), hmMore(), 'x5']]))([
  pn('p-rad', '', `<canvas id="rad" role="img" aria-label="${L('رادار البلاغات المفتوحة','Radar of open requests')}"></canvas><div id="tgt"></div>`),
  pn('p-arc', L('ضمن المهلة','On time'), arc(f.pc)),
  pn('p-led', L('الفنيين','Technicians'), leds()),
  pn('p-eq', L('الأنواع','Types'), types(f.it)),
  pn('p-ht', L('أوقات الذروة','Peak hours'), heat()),
  tvm ? pn('p-rep', '', '<div id="rpt"></div>') : pn('p-rep', '', `${repNav()}${rNums(repM)}${chart2(repM, repO)}`)])}</div>`; };
let hmT = 0, hmI = 0;
const meQ = () => TK.filter(x => x.status < 3 && (x.tech_id === ME.id || !x.tech_id));
function roomLive(tvm){ const cv = $('rad'); if (!cv) return; const adm = tvm || isAdmin(), q = hot(adm ? TK.filter(x => x.status < 3) : meQ()); radar(cv, q, adm ? rTechs() : [{id:ME.id, n:L('مهامي','Mine')}, {id:'', n:L('متاحة','Available')}], q[0] && q[0].id);
  const bind = () => { const b = $('tgt').querySelector('[data-open]'); if (b && !tvm) b.onclick = () => detail(b.dataset.open); };
  cv.onclick = e => { const n = RD.near(e); if (!n || n[0] > 44) return; if (tvm) { const i = hot(TK.filter(x => x.status < 3)).slice(0, 12).findIndex(x => x.id === n[1].id); if (i >= 0) tvJump(0, i); } else detail(n[1].id); };
  clearInterval(hmT); if (tvm) return; const step = () => { if (!$('tgt') || !$('room')) return clearInterval(hmT); const x = q[hmI % Math.max(1, q.length)]; $('tgt').innerHTML = tgt(x); if (RD && x) RD.lock = x.id; bind(); hmI++; }; hmI = 0; step(); hmT = setInterval(step, 4000); }
const countUp = () => { if (!G) return; document.querySelectorAll('#room [data-up]').forEach(e => { const v = {n:0}, z = +e.dataset.up; G.to(v, {n:z, duration:1, ease:'power2.out', onUpdate:() => { e.textContent = Math.round(v.n); }}); }); G.from('#room .pn', {opacity:0, y:14, duration:.5, stagger:.06, clearProps:'opacity,transform'}); G.from('#room .arc line.on', {opacity:0, duration:.2, stagger:.02}); G.from('#room .eq i.on', {opacity:0, duration:.2, stagger:.012}); };

const hmMore = () => { const k = (ic, n, at) => `<button ${at}>${svg(ic)}<span>${n}</span></button>`; return `<div class="qk4">${k('tv', L('شاشة العرض','TV display'), 'data-go="tv"')}${k('qr', L('الباركود','QR code'), 'data-go="app-qr"')}${k('building', L('الإعدادات','Settings'), 'data-go="app-set"')}${k('phone', L('ثبّت التطبيق','Install app'), 'data-install')}</div>${credit}`; };
function home(trial){
  if (isAdmin()) return trial + room();
  const it = TK.filter(x => x.tech_id === ME.id), open = it.filter(x => x.status < 3), free = TK.filter(x => !x.tech_id && x.status < 3), mo = it.filter(x => x.created_at >= per('m', 0)[0]), dn = it.filter(x => x.status === 3), sec = (n, a) => `<h4 class="sh4">${n}</h4><div class="grid2 g1">${a.map(card).join('')}</div>`, mine = (open.length ? sec(L('مهامي','My tasks'), hot(open)) : '') + (free.length ? sec(L('متاحة للاستلام','Up for grabs'), hot(free).slice(0, 6)) : '');
  const wk = [...Array(7)].map((_,i) => { const a = sod() - (6 - i)*D; return [new Date(a).toLocaleDateString(LOC, {weekday:'short'}).replace(/^ال/,''), dn.filter(x => x.done_at >= a && x.done_at < a + D).length]; }), mx = Math.max(4, ...wk.map(w => w[1]));
  return trial + `<div class="room rtk" id="room">${rdx([{f:'open', k:'blu', v:open.length, t:L('مهامي','Mine')},{f:'open', k:'red', v:open.filter(late).length, t:L('متأخرة','Late')},{f:'free', k:'yel', v:free.length, t:L('متاحة','Available')},{f:'s3', k:'grn', v:dn.filter(x => x.done_at >= per('m', 0)[0]).length, t:L('حليتها هالشهر','This month')}])}
    ${deck([[L('الرادار','Radar'), pn('p-rad', '', `<canvas id="rad" role="img" aria-label="${L('رادار مهامك','Radar of your tasks')}"></canvas><div id="tgt"></div>`), 'x1'],
    [L('المهام','Tasks'), pn('p-tsk', '', mine || empty(L('ما عليك شي الحين','Nothing on your plate right now'))), 'x4'],
    [L('أدائي','My stats'), pn('p-arc', L('ضمن المهلة','On time'), arc(mo.length ? pctOf(mo) : 100, undefined, tn(mo.length ? pctOf(mo) : 100))) + pn('p-led', L('حليت هالأسبوع','Solved this week'), `<div class="eq wk7">${wk.map(w => `<div style="--k:var(--c-grn)"><b class="n">${w[1] || ''}</b><p>${[...Array(6)].map((_,i) => `<i class="${i < Math.round(w[1]/mx*6) ? 'on' : ''}"></i>`).join('')}</p><span>${w[0].slice(0, 3)}</span></div>`).join('')}</div>`) + `<div class="onlyph">${credit}</div>`, 'x2']])}</div>`;
}
let listN = 60;
function list(trial){
  const F = isAdmin() ? [['open','المفتوحة',x => x.status < 3],['late','المتأخرة',x => x.status < 3 && late(x)],['s0','جديد',x => x.status === 0],['s1','قيد العمل',x => x.status === 1],['s2','معلّق',x => x.status === 2],['s3','مكتمل',x => x.status === 3],['all','الكل',() => 1]]
    : [['open','مهامي',x => x.tech_id === ME.id && x.status < 3],['free','متاحة',x => !x.tech_id && x.status < 3],['s3','أنجزتها',x => x.tech_id === ME.id && x.status === 3]];
  if (!F.some(f => f[0] === flt)) flt = 'open';
  const f = F.find(a => a[0] === flt)[2];
  const r = TK.filter(f).filter(x => !q || [x.no, x.title, x.location, x.requester, x.tech_name, CN[x.category]].map(T_).join(' ').toLowerCase().includes(q.toLowerCase()))
    .sort((a,b) => (a.status === 3) - (b.status === 3) || late(b) - late(a) || b.priority - a.priority || b.created_at - a.created_at);
  const FK = {open:'blu', late:'red', s0:'aqu', s1:'org', s2:'vio', s3:'grn', all:'mag', free:'yel'};
  return trial + rdx(F.map(([k,n,fn]) => ({f:k, k:FK[k], v:TK.filter(fn).length, t:T_(n), on:k === flt})), 'f' + F.length) + `
    <label class="search an">${svg('list')}<input id="q" type="search" value="${esc(q)}" placeholder="ابحث برقم البلاغ أو الموقع أو الفني" aria-label="بحث"></label>
    <div id="lst" class="grid2">${r.length ? r.slice(0, listN).map(card).join('') : empty('ما فيه بلاغات هنا')}</div>${r.length > listN ? `<button class="btn gh blk" id="more" style="margin-top:12px">${L('عرض المزيد','Show more')}</button>` : ''}${credit}`;
}
function team(trial){
  const c = ME.company, techs = MEM.filter(m => m.role === 'tech'), ms = per('m', 0)[0];
  return trial + `<div class="tgr">${techs.length ? techs.map(t => { const a = TK.filter(x => x.tech_id === t.user_id), op = hot(a.filter(x => x.status < 3)), dn = a.filter(x => x.status === 3), m = a.filter(x => x.created_at >= ms), p = m.length ? pctOf(m) : 100;
      return pn('tc', '', `<button class="rmv" data-rm="${esc(t.user_id)}" aria-label="${L('إزالة','Remove')} ${esc(t.name)}">✕</button><div class="tc1">${arc(p, undefined, tn(p))}<div><b>${esc(t.name)}</b><span class="ldx">${[...Array(8)].map((_,i) => `<i${op[i] ? ` class="on" style="--k:var(--c-${kc(op[i])})"` : ''}></i>`).join('')}</span><p><em class="n">${op.length}</em>${L('مفتوحة','open')}<em class="n g">${dn.filter(x => x.done_at >= ms).length}</em>${L('هالشهر','this month')}</p></div></div>`); }).join('')
      : pn('', '', `<p class="mut" style="text-align:center">${L('ما انضم أحد للحين. أرسل الكود لفنييك.','Nobody joined yet. Send them the code.')}</p>`)}</div>
    ${pn('inv', L('كود انضمام الفنيين','Technician join code'), `<div class="cells n" dir="ltr">${esc(c.invite).split('').map(ch => `<i>${ch}</i>`).join('')}</div><span id="inv" hidden>${esc(c.invite)}</span><div class="row"><button class="btn" data-copy="${esc(L('انضم لفريق ' + c.name + ' في بلاغ\n' + base() + '#signup\nكود الانضمام: ', 'Join ' + c.name + ' on Balagh\n' + base() + '#signup\nJoin code: ') + c.invite)}">نسخ الدعوة</button><button class="btn gh" id="ninv">كود جديد</button></div>`)}${credit}`;
}
const scan = u => `<div class="scan"><div class="box">${qrSvg(u)}</div><s></s></div>`;
function qrTab(trial){
  const c = ME.company, url = base() + '#r-' + c.code;
  return trial + pn('qp', '', `${scan(url)}<h2>${L('يمسح، يبلّغ، ينحل','Scan, report, solved')}</h2><div class="link">${esc(url)}</div><div class="row"><button class="btn" data-go="poster-${esc(c.code)}">${svg('qr')}ملصق للطباعة</button><button class="btn gh" data-copy="${esc(url)}">نسخ الرابط</button></div>`) + credit;
}
const rowB = (ic, n, at) => `<button class="rb0" ${at}>${svg(ic)}<span>${n}</span><svg class="i flip" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>`;
function setTab(trial){
  const c = ME.company, dl = daysLeft(c), mx = c.plan === 'yearly' ? 365 : c.plan === 'trial' ? 14 : 30;
  return trial + `<div class="st2">${pn('sub', L('الاشتراك','Subscription'), `${arc(dl/mx*100, dl, dl > 7 ? 'grn' : dl > 2 ? 'yel' : 'red')}<p><b>${T_(PLAN[c.plan])}</b>${L('يوم باقي','days left')}</p>`)}
    <div>${pn('', L('اسم الشركة','Company name'), `<div class="addrow" style="margin:0"><input class="inp" id="cnm" aria-label="اسم الشركة" value="${esc(c.name)}" maxlength="80"><button class="btn" id="cnb">حفظ</button></div>`)}
    ${pn('rws', '', rowB('phone', L('ثبّت التطبيق على جهازك','Install the app'), 'data-install') + rowB('tv', L('شاشة العرض','TV display'), 'data-go="tv"') + rowB('out', L('تسجيل خروج','Sign out'), 'id="lo"'))}</div></div>${credit}`;
}
/* ---------- التقارير: يومي / شهري / سنوي ---------- */
let repM = 'd', repO = 0;
const per = (m, o) => { const n = new Date(); let a, z;
  if (m === 'd') { a = new Date(n.getFullYear(), n.getMonth(), n.getDate() + o); z = new Date(n.getFullYear(), n.getMonth(), n.getDate() + o + 1); }
  else if (m === 'm') { a = new Date(n.getFullYear(), n.getMonth() + o, 1); z = new Date(n.getFullYear(), n.getMonth() + o + 1, 1); }
  else { a = new Date(n.getFullYear() + o, 0, 1); z = new Date(n.getFullYear() + o + 1, 0, 1); }
  return [+a, +z]; };
const perName = (m, o) => { const d = new Date(per(m, o)[0]);
  if (m === 'y') return String(d.getFullYear());
  if (m === 'm') return d.toLocaleDateString(LOC, {month:'long', year:'numeric'});
  return (o === 0 ? L('اليوم، ','Today, ') : o === -1 ? L('أمس، ','Yesterday, ') : '') + d.toLocaleDateString(LOC, {weekday:'long', day:'numeric', month:'long'}); };
const pctOf = a => a.length ? Math.round(a.filter(x => !late(x)).length/a.length*100) : 0, avgOf = a => a.length ? a.reduce((s,x) => s + x.done_at - x.created_at, 0)/a.length : 0;
const span = (a, z) => ({it:TK.filter(x => x.created_at >= a && x.created_at < z), dn:TK.filter(x => x.status === 3 && x.done_at >= a && x.done_at < z)});
const buckets = (m, o) => { const [a, z] = per(m, o), d = new Date(a), e = [], y = d.getFullYear(), mo = d.getMonth(), dd = d.getDate();
  if (m === 'd') for (let i = 0; i < 8; i++) { const s = new Date(y, mo, dd, i*3); e.push([+s, +new Date(y, mo, dd, i*3 + 3), s.toLocaleTimeString(LOC, {hour:'numeric'}), 1]); }
  else if (m === 'm') for (let s = new Date(a), i = 1; +s < z; i++, s = new Date(y, mo, i)) e.push([+s, +new Date(y, mo, i + 1), s.toLocaleDateString(LOC, {day:'numeric', month:'long'}), i === 1 || i % 5 === 0 ? i : '']);
  else for (let i = 0; i < 12; i++) { const s = new Date(y, i, 1); e.push([+s, +new Date(y, i + 1, 1), s.toLocaleDateString(LOC, {month:'long'}), i + 1]); }
  return e.map(b => ({t:b[2], l:m === 'd' ? b[2] : b[3], s:split(span(b[0], b[1]).it)})); };
/* معنى الألوان ثابت في كل البرنامج: أخضر بوقتها، أصفر انحلت متأخرة، أزرق مفتوحة، أحمر متأخرة */
const KEY = [['grn','check',L('انحلت بوقتها','Solved on time')],['yel','clock',L('انحلت متأخرة','Solved late')],['blu','list',L('مفتوحة ضمن المهلة','Open, on time')],['red','bell',L('متأخرة الحين','Overdue now')]];
const split = a => { const r = [0,0,0,0]; a.forEach(x => r[x.status === 3 ? (late(x) ? 1 : 0) : (late(x) ? 3 : 2)]++); return r; };
const chart2 = (m, o) => { const bs = buckets(m, o), sum = a => a.reduce((s,v) => s + v, 0), mx = Math.max(1, ...bs.map(b => sum(b.s))), tot = KEY.map((_,i) => sum(bs.map(b => b.s[i])));
  return `<div class="lg k4">${KEY.map((k,i) => `<span class="${tot[i] ? '' : 'z'}"><i style="background:var(--c-${k[0]})"></i>${k[2]}<b class="n">${tot[i]}</b></span>`).join('')}</div>
    <div class="days2 x${m}">${bs.map(b => { const n = sum(b.s), tx = `${b.t}: ${L('وصل','Received')} ${n}` + KEY.map((k,i) => b.s[i] ? ` · ${k[2]} ${b.s[i]}` : '').join(''); return `<div data-tip="${esc(tx)}" title="${esc(tx)}"><p><u>${m !== 'm' ? `<b class="n">${n || ''}</b>` : ''}<span class="sb gb" style="height:${n/mx*(m === 'm' ? 96 : 84)}%">${[3,2,1,0].map(i => b.s[i] ? `<i style="flex:${b.s[i]};background:var(--c-${KEY[i][0]})"></i>` : '').join('')}</span></u></p><span>${b.l}</span></div>`; }).join('')}</div><div class="tip2" aria-live="polite">${L('اضغط على أي عمود وتطلع أرقامه','Tap a column for its numbers')}</div>`; };
const repNav = () => `<div class="seg3 an" role="tablist">${[['d',L('يومي','Daily')],['m',L('شهري','Monthly')],['y',L('سنوي','Yearly')]].map(([v,n]) => `<button role="tab" aria-selected="${v === repM}" data-rm2="${v}" class="${v === repM ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="pnav an"><button data-ro="-1" aria-label="${L('الفترة السابقة','Previous period')}"><svg class="i flip" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b>${perName(repM, repO)}</b><button data-ro="1" ${repO >= 0 ? 'disabled' : ''} aria-label="${L('الفترة التالية','Next period')}"><svg class="i flip" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
const repNums = () => { const [a, z] = per(repM, repO), [pa, pz] = per(repM, repO - 1), n = span(a, z), p = span(pa, repO === 0 ? Math.min(pz, pa + Date.now() - a) : pz);
  const full = (p.it.length || p.dn.length) && Math.min(...TK.map(x => x.created_at)) <= pa + D*2;
  const dl = (v, w, good, u) => { if (!full) return ''; const x = v - w; return `<em class="n ${!x || !good ? 'nu' : x*good > 0 ? 'up' : 'dw'}" dir="ltr">${x ? (x > 0 ? '+' : '−') + Math.abs(x) + (u || '') : '='}</em>`; };
  const c = (ic, k, v, t, d) => `<div class="rn"><b class="n">${v}</b>${d}<span>${t}</span></div>`;
  return `<div class="rns">${c('list','blu', n.it.length, L('وصلت','Received'), dl(n.it.length, p.it.length, 0))}${c('check','grn', n.dn.length, L('انحلت','Solved'), dl(n.dn.length, p.dn.length, 1))}${c('shield','yel', n.it.length ? pctOf(n.it) + '%' : '—', L('ضمن المهلة','On time'), n.it.length && p.it.length ? dl(pctOf(n.it), pctOf(p.it), 1, '%') : '')}${c('chart','vio', n.dn.length ? dur(avgOf(n.dn)) : '—', L('متوسط الإنجاز','Avg. resolution'), '')}</div>
    ${full ? `<div class="cmp">${L('المقارنة مع ','Compared with ')}${repO === 0 ? {d:L('أمس لنفس الساعة','yesterday at the same time'), m:L('الشهر الماضي لنفس اليوم','last month to the same day'), y:L('السنة الماضية لنفس التاريخ','last year to the same date')}[repM] : perName(repM, repO - 1)}</div>` : ''}`; };
const homeRep = () => `<div class="h2 an"><span>${L('تقاريرك','Your reports')}</span><button data-go="app-rep">${L('التقرير الكامل','Full report')}</button></div>${repNav()}<div class="card an rcard">${repNums()}${chart2(repM, repO)}<div class="upd">${upTxt()}</div></div>`;
function rep(){
  const [from, to] = per(repM, repO), n = span(from, to), it = n.it, [pa, pz] = per(repM, repO - 1), p = span(pa, repO === 0 ? Math.min(pz, pa + Date.now() - from) : pz);
  const full = (p.it.length || p.dn.length) && Math.min(...TK.map(x => x.created_at)) <= pa + D*2, dl = (v, w, g, u) => { if (!full) return ''; const x = v - w; return `<em class="dl n ${!x || !g ? '' : x*g > 0 ? 'up1' : 'dw1'}" dir="ltr">${x ? (x > 0 ? '+' : '−') + Math.abs(x) + (u || '') : '='}</em>`; };
  const P = pctOf(it), sc = ST.map((s,x) => [s, it.filter(q => q.status === x).length, ['aqu','org','vio','grn'][x]]);
  const tc = MEM.filter(x => x.role === 'tech').map(m => { const a = it.filter(x => x.tech_id === m.user_id), f = n.dn.filter(x => x.tech_id === m.user_id); return {m, n:f.length, p:a.length ? pctOf(a) : 100, v:avgOf(f)}; }).sort((a,b) => b.n - a.n), tx = Math.max(1, ...tc.map(x => x.n));
  return `<div class="rtop">${repNav()}</div>${rdx([{k:'blu', v:it.length, t:L('وصلت','Received'), d:dl(it.length, p.it.length, 0)},{k:'grn', v:n.dn.length, t:L('انحلت','Solved'), d:dl(n.dn.length, p.dn.length, 1)},{k:tn(P), v:it.length ? P + '%' : '—', t:L('بوقتها','On time'), d:it.length && p.it.length ? dl(P, pctOf(p.it), 1, '%') : ''},{k:'vio', v:n.dn.length ? dur(avgOf(n.dn)) : '—', t:L('المتوسط','Average')}], 'rpd')}
    <div class="room rpg">${pn('g-ch', {d:L('حركة اليوم','Today by hour'), m:L('حركة الشهر','Month by day'), y:L('حركة السنة','Year by month')}[repM], chart2(repM, repO))}
    ${pn('g-pr', L('الالتزام حسب الأولوية','On time by priority'), `<div class="a3">${[3,2,1].map(q => { const a = it.filter(x => x.priority === q), v = pctOf(a); return `<div>${arc(a.length ? v : 0, a.length ? v + '%' : '—', tn(v))}<span>${T_(PR[q])}</span></div>`; }).join('')}</div>`)}
    ${pn('g-st', L('الحالة','Status'), sc.map(r => `<div class="sr"><span>${T_(r[0])}</span>${bar(it.length ? r[1]/it.length : 0, r[2], 20)}<b class="n">${r[1]}</b></div>`).join(''))}
    ${pn('g-ty', L('الأنواع','Types'), types(it))}
    ${pn('g-te', L('الفنيين','Technicians'), tc.map(r => `<div class="sr te1"><span>${esc(r.m.name)}</span>${bar(r.n/tx, 'blu', 20)}<b class="n">${r.n}</b><em class="n" style="color:var(--c-${tn(r.p)})">${r.p}%</em></div>`).join('') || `<p class="mut">${L('ما فيه فنيين','No technicians')}</p>`)}</div><div class="upd">${upTxt()}</div>${credit}`;
}
function meTab(){
  const a = TK.filter(x => x.tech_id === ME.id), dn = a.filter(x => x.status === 3), m = a.filter(x => x.created_at >= per('m', 0)[0]), p = m.length ? pctOf(m) : 100;
  return `<div class="st2">${pn('sub', ME.name, `${arc(p, undefined, tn(p))}<p><b>${L('ضمن المهلة','On time')}</b>${L('هالشهر','this month')}</p>`)}<div>${rdx([{k:'blu', v:a.length - dn.length, t:L('مفتوحة','Open')},{k:'grn', v:dn.length, t:L('أنجزتها','Solved')},{k:'vio', v:dn.length ? dur(avgOf(dn)) : '—', t:L('المتوسط','Average')}], 'f3')}
    ${pn('rws', '', rowB('phone', L('ثبّت التطبيق على جهازك','Install the app'), 'data-install') + rowB('bell', L('فعّل التنبيهات','Turn on alerts'), 'id="bell2"') + rowB('out', L('تسجيل خروج','Sign out'), 'id="lo"'))}</div></div>${credit}`;
}
async function logout(){ if (unsub) unsub(); unsub = null; ME = null; TK = []; await A.signOut(); go(A.mode === 'demo' ? 'demo' : ''); }
function redrawRep(){ render(); if (G) G.from('#am .gb', {scaleY:0, transformOrigin:'50% 100%', duration:.5, ease:'power3.out'}); }
function bindTab(){
  const m = $('am');
  m.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { fresh.delete(b.dataset.open); detail(b.dataset.open); });
  m.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { listN = 60; flt = b.dataset.f; if (tab !== 'list') go('app-list'); else render(true); });
  m.querySelectorAll('[data-new]').forEach(b => b.onclick = newTicketSheet);
  m.querySelectorAll('[data-rm2]').forEach(b => b.onclick = () => { repM = b.dataset.rm2; repO = 0; redrawRep(); });
  m.querySelectorAll('[data-ro]').forEach(b => b.onclick = () => { repO = Math.min(0, repO + +b.dataset.ro); redrawRep(); });
  m.querySelectorAll('[data-tip]').forEach(b => b.onclick = () => { b.parentNode.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); b.closest('.card').querySelector('.tip2').textContent = b.dataset.tip; });
  if ($('more')) $('more').onclick = () => { listN += 60; render(); };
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
let logO = false;
async function detail(id, keep, live){
  const x = TK.find(t => t.id === id); if (!x) { closeSheet(); return; } if (!keep) logO = false; detId = id;
  if (live && $('note') && document.activeElement === $('note')) return history_(x);
  const draft = keep && $('note') ? $('note').value : '';
  const adm = isAdmin(), mineT = x.tech_id === ME.id, can = adm || mineT;
  /* مهمة الفني: وقت كبير وزر واحد كبير للخطوة الجاية */
  const tk = !adm && x.status < 3 && !x.tech_id, own = !adm && mineT, act = tk ? [L('استلمه','Take it'), 'take'] : own ? [[L('ابدأ','Start'), 1],[L('خلّصته','Done'), 3],[L('كمّل','Resume'), 1],null][x.status] : null, sec = own ? {1:[L('ينتظر قطعة','Waiting for a part'), 2], 2:[L('خلّصته','Done'), 3], 3:[L('رجّعه مفتوح','Reopen'), 1]}[x.status] : null;
  const html = `<div class="msG${adm ? ' ad' : ''}"><div class="msL"><div class="ms0" style="--k:var(--c-${kq(x)})"><div class="mst"><div class="msc">${svg(x.category)}<span>#${x.no}</span>${x.priority > 1 ? `<span class="hot3">${T_(PR[x.priority])}</span>` : ''}</div><h2>${esc(x.title)}</h2></div>
      <div class="msa">${arc(x.status === 3 ? 100 : used(x)*100, tLeft(x).replace('−',''), kq(x))}<em>${x.status === 3 ? L('انحل','Solved') : late(x) ? L('متأخر','Late') : L('باقي','Left')}</em></div></div>
    ${adm ? `<div class="steps${can ? '' : ' ro'}">${ST.map((s,i) => `<button data-st="${i}" class="${i === x.status ? 'cur' : i < x.status ? 'done' : ''}"${can ? '' : ' disabled'}><i>${svg(['list','wrench','clock','check'][i])}</i>${s}</button>`).join('')}</div>` : ''}
    </div><div class="msR">${x.photo ? `<img class="photo" src="${esc(x.photo)}" alt="صورة المشكلة">` : ''}
    <div class="fx"><label>${svg('user')}${adm ? `<select id="dt" aria-label="الفني"><option value="">بدون فني</option>${MEM.filter(m => m.role === 'tech' || m.user_id === ME.id).map(m => `<option value="${esc(m.user_id)}" ${m.user_id === x.tech_id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select>` : `<b>${esc(x.tech_name) || 'بدون فني'}</b>`}</label>
      ${x.location ? `<div>${svg('building')}<b>${esc(x.location)}</b></div>` : ''}<div>${svg('clock')}<b class="n">${new Date(due(x)).toLocaleString(LOC, {weekday:'short', hour:'numeric', minute:'2-digit'})}</b></div>
      ${x.requester ? `<div>${svg('bell')}<b>${esc(x.requester)} · ${ago(x.created_at)}</b></div>` : ''}${x.phone ? `<a href="tel:${esc(x.phone)}">${svg('phone')}<b dir="ltr">${esc(x.phone)}</b></a>` : ''}</div>
    ${x.details ? `<p class="msd">${esc(x.details)}</p>` : ''}
    <details class="lg0" id="lg0"${logO || document.documentElement.dataset.form === 'pc' ? ' open' : ''}><summary>${svg('list')}${can ? L('السجل والملاحظات','History & notes') : L('السجل','History')}</summary><div class="tl" id="tl"><div class="mut">…</div></div>
    ${can ? `<div class="addrow"><input class="inp" id="note" placeholder="أضف ملاحظة" aria-label="ملاحظة" maxlength="500"><button class="btn" id="nb">إضافة</button></div>` : ''}
    ${adm ? `<div class="acts"><button class="btn dn" id="del">حذف</button></div>` : ''}</details></div>
    ${act || sec ? `<div class="msF">${act ? `<button class="lau msb" id="${act[1] === 'take' ? 'take' : 'mact'}"${act[1] === 'take' ? '' : ` data-st="${act[1]}"`} style="${act[1] === 3 ? '--a1:#8df5c6;--a2:#2fe39a;--a3:#12a56a' : ''}"><i></i><i></i><span>${act[0]}</span></button>` : ''}${sec ? `<button class="ms2" data-st="${sec[1]}">${sec[0]}</button>` : ''}</div>` : ''}</div>`;
  if (keep && $('sheet').classList.contains('open')) $('pn').innerHTML = shHd() + html; else openSheet(html);
  const pn = $('pn');
  if (draft && $('note')) $('note').value = draft;
  { const lg = $('lg0'); lg.addEventListener('toggle', () => { logO = lg.open; if (lg.open && document.documentElement.dataset.form !== 'pc') lg.scrollIntoView({block:'start', behavior:'smooth'}); }); }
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
  openSheet(`<form id="nf" novalidate aria-label="بلاغ جديد">${wizHtml(ME.name)}</form>`);
  const get = bindForm($('pn')), ready = wizard();
  $('nf').onsubmit = async e => { e.preventDefault(); if (!ready()) return; const b = $('rb'); b.classList.add('go'); busy(b, 1, '…');
    try { const no = await A.submitTicket(ME.company.code, get()); closeSheet(); toast(L('وصل البلاغ #','Request received #') + no); await load(); render(); }
    catch(err) { busy(b, 0); showErr('ferr', err); } };
  
}

/* ================= صفحة الموظف ================= */
/* ثلاث خطوات: القرص للنوع، وصف بضغطة، ثم الأهمية والإطلاق */
const HINT = {dev:[L('ما يشتغل','Won’t turn on'),L('بطيء','Very slow'),L('الشاشة سودا','Black screen'),L('يفصل لحاله','Shuts down')], net:[L('النت مقطوع','No internet'),L('النت بطيء','Slow internet'),L('الواي فاي ما يشبك','Wi-Fi won’t connect')], prn:[L('ما تطبع','Won’t print'),L('الورق يعلق','Paper jam'),L('الحبر خلص','Out of toner')], app:[L('البرنامج ما يفتح','App won’t open'),L('كلمة المرور انقفلت','Password locked'),L('أحتاج برنامج','Need an app installed')], pwr:[L('ما فيه كهرباء','No power'),L('اللمبة محترقة','Light is out'),L('الفيش خربان','Broken socket')], ac:[L('ما يبرّد','Not cooling'),L('يقطّر ماء','Leaking water'),L('صوته عالي','Too noisy')], oth:[L('باب معلّق','Stuck door'),L('تسريب ماء','Water leak'),L('شي ثاني','Something else')]};
function wizHtml(who){
  const n = CAT.length;
  return `<div class="wz" id="wz" data-s="1"><div class="wzp"><i></i><i></i><i></i></div>
    <section class="s1"><div class="dial" id="fC"><svg viewBox="0 0 320 320" aria-hidden="true">${[...Array(72)].map((_,i) => { const a = i*5*Math.PI/180, l = i % 6 ? 6 : 12; return `<line x1="${160 + 152*Math.cos(a)}" y1="${160 + 152*Math.sin(a)}" x2="${160 + (152 - l)*Math.cos(a)}" y2="${160 + (152 - l)*Math.sin(a)}"/>`; }).join('')}<circle cx="160" cy="160" r="60"/><circle cx="160" cy="160" r="112"/></svg><u id="ndl"></u>
      <h2>${L('وش<br>المشكلة؟','What’s<br>wrong?')}</h2>${CAT.map(([k,l],i) => { const a = (i/n*360 - 90)*Math.PI/180; return `<button type="button" data-c="${k}" data-i="${i}" style="left:${50 + 35*Math.cos(a)}%;top:${50 + 35*Math.sin(a)}%">${svg(k)}<b>${T_(l)}</b></button>`; }).join('')}</div></section>
    <section class="s2"><div class="wzi" id="wzi"></div><div class="hn" id="hn"></div><input class="inp big" id="fT" maxlength="140" autocomplete="off" enterkeyhint="next" aria-label="${L('وصف المشكلة','Describe the problem')}" placeholder="${L('أو اكتبها بكلامك','Or say it your way')}">
      <div class="lc"><input class="inp" id="fL" maxlength="80" enterkeyhint="next" aria-label="${L('الموقع','Location')}" placeholder="${L('وين؟ مثال: الاستقبال','Where? e.g. Reception')}"><label class="up cmr" id="fUp" aria-label="${L('أضف صورة','Add a photo')}">${svg('cam')}<span id="fUt" hidden></span><input type="file" id="fF" accept="image/*"></label></div>
      <button type="button" class="btn blk" id="w2">${L('التالي','Next')}</button></section>
    <section class="s3"><div class="ur" id="fP">${[[3,'red',L('٤ س','4 h'),100],[2,'yel',L('يوم','1 day'),60],[1,'blu',L('٣ أيام','3 days'),25]].map(p => `<button type="button" data-p="${p[0]}" class="${p[0] === 1 ? 'on' : ''}" style="--k:var(--c-${p[1]})">${arc(p[3], p[2], p[1])}<b>${T_(PR[p[0]])}</b></button>`).join('')}</div>
      <div class="two"><input class="inp" id="fR" maxlength="60" value="${esc(who || '')}" aria-label="${L('اسمك','Your name')}" placeholder="${L('اسمك','Your name')}"><input class="inp" id="fN" type="tel" inputmode="tel" maxlength="20" aria-label="${L('جوالك','Mobile')}" placeholder="${L('جوالك (اختياري)','Mobile (optional)')}"></div><textarea id="fD" hidden></textarea>
      <div class="err" id="ferr" hidden></div><button class="lau" id="rb"><i></i><i></i><span>${L('أرسل','Send')}</span></button></section>
    <button type="button" class="bk" id="wb">${L('رجوع','Back')}</button></div>`; }
function wizard(){
  const w = $('wz'), step = n => { w.dataset.s = n; if (G) G.from(w.querySelector('.s' + n), {opacity:0, y:16, duration:.35, ease:'power2.out', clearProps:'all'}); }, chk = () => { if ($('fT').value.trim().length < 3) { $('fT').focus(); if (G) G.fromTo('#fT', {x:-7}, {x:0, duration:.4, ease:'elastic.out(1,.3)'}); return false; } return true; };
  w.querySelectorAll('#fC [data-c]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.c; $('ndl').style.cssText = `opacity:1;transform:rotate(${b.dataset.i/CAT.length*360}deg)`;
    $('wzi').innerHTML = `${svg(k)}<b>${T_(CN[k])}</b>`; $('hn').innerHTML = HINT[k].map(h => `<button type="button">${h}</button>`).join(''); $('hn').querySelectorAll('button').forEach(h => h.onclick = () => { $('fT').value = T_(CN[k]) + ': ' + h.textContent; $('hn').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === h)); });
    setTimeout(() => { if (w.isConnected) step(2); }, 520); }));
  $('w2').onclick = () => { if (chk()) step(3); }; $('wb').onclick = () => step(Math.max(1, w.dataset.s - 1));
  return () => { if (w.dataset.s === '3') { if (chk()) return true; step(2); return false; } if (w.dataset.s === '2' && chk()) step(3); return false; }; }
const myKey = cd => 'balagh-mine-' + cd;
const myList = cd => { try { return JSON.parse(localStorage.getItem(myKey(cd))) || []; } catch(e) { return []; } };
async function request(cd){
  show('<div class="spin"></div>', false);
  let c; try { c = await A.publicCompany(cd); } catch(e) { c = null; }
  if (!c || !c.ok) return show(`<div class="pub-top"><div class="wrap">${logo('color:#fff')}${langBtn()}</div></div><div class="pub vd"><div class="orb vo"><svg viewBox="0 0 320 320" aria-hidden="true"><circle class="o0" cx="160" cy="160" r="122"/><circle class="o2" cx="160" cy="160" r="84"/></svg><div class="ob0">${svg('qr')}<h2>${c ? 'الخدمة متوقفة مؤقتاً' : 'الرابط غير صحيح'}</h2></div><s></s></div><p class="ot">${c ? 'تواصل مع الدعم الفني في ' + esc(c.name) + ' مباشرة.' : 'تأكد من الباركود أو الرابط اللي وصلك.'}</p></div>`);
  const mine = myList(cd);
  show(`<div class="pub-top"><div class="wrap">${cname(c.name, 'الدعم الفني')}${langBtn()}</div></div>
    <div class="pub"><form id="rf" novalidate>${wizHtml(mine[0] ? mine[0].who : '')}</form>
      ${mine.length ? `<div class="mn1">${mine.slice(0,3).map(m => `<a href="#t-${esc(cd)}-${m.no}"><i></i><span>${esc(m.title)}</span><em class="n">#${m.no}</em></a>`).join('')}</div>` : ''}</div>`);
  const get = bindForm(root), ready = wizard();
  $('rf').onsubmit = async e => { e.preventDefault(); if (!ready()) return; const b = $('rb'); b.classList.add('go'); busy(b, 1, '…'); const f = get();
    try { const no = await A.submitTicket(cd, f);
      try { localStorage.setItem(myKey(cd), JSON.stringify([{no, title:f.title, who:f.requester}, ...mine].slice(0, 20))); } catch(e) {}
      show(`<div class="pub-top"><div class="wrap">${cname(c.name, 'الدعم الفني')}${langBtn()}</div></div><div class="pub ok1"><canvas id="myr" aria-hidden="true"></canvas><h2>${L('بلاغك صار على الرادار','You’re on the radar')}</h2><div class="tno n">#${no}</div>
        <a class="btn blk" href="#t-${esc(cd)}-${no}">تابع البلاغ</a><a class="btn gh blk" href="#r-${esc(cd)}">رفع بلاغ ثاني</a></div>`);
      { const S = radar($('myr'), [{id:'me', status:0, priority:f.priority, tech_id:'', created_at:Date.now() - .3*SLA[f.priority]*H}], [{id:'', n:''}], 'me'); S.mute = 1; }
      if (G) G.from('.ok1>*', {opacity:0, y:18, duration:.5, stagger:.09, ease:'power2.out'});
    } catch(err) { b.classList.remove('go'); busy(b, 0); showErr('ferr', err); } };
}
async function track(cd, no){
  show('<div class="spin"></div>', false);
  let t; try { t = await A.track(cd, no); } catch(e) { t = null; }
  if (!t) return show(`<div class="pub-top"><div class="wrap">${logo('color:#fff')}${langBtn()}</div></div><div class="pub vd"><div class="orb vo"><svg viewBox="0 0 320 320" aria-hidden="true"><circle class="o0" cx="160" cy="160" r="122"/><circle class="o2" cx="160" cy="160" r="84"/></svg><div class="ob0">${svg('list')}<h2>ما لقينا البلاغ</h2><em>تأكد من الرقم.</em></div><s></s></div><a class="btn blk" href="#r-${esc(cd)}">رفع بلاغ</a></div>`);
  drawTrack(cd, no, t); let sig = [t.status, t.tech_name].join('|'); const at = location.hash;
  const iv = setInterval(async () => { if (!$('orb') || location.hash !== at) return clearInterval(iv); if (document.hidden) return; let n; try { n = await A.track(cd, no); } catch(e) { return; } if (!n || !$('orb') || location.hash !== at) return; const s = [n.status, n.tech_name].join('|'); if (s !== sig) { sig = s; beep(); drawTrack(cd, no, n); } else if ($('orT')) $('orT').textContent = orbT(n); }, 8000);
}
/* رحلة البلاغ: مدار فيه أربع محطات، والبلاغ يلف لين يوصل */
const orbT = t => t.status === 3 ? L('خلال ','in ') + dur(t.done_at - t.created_at) : dur(Date.now() - t.created_at);
function drawTrack(cd, no, t){
  const st = t.status === 3 ? 3 : t.status ? 2 : t.tech_name ? 1 : 0, k = t.status === 3 ? 'grn' : t.status === 2 ? 'yel' : 'blu', C = 2*Math.PI*122, deg = [0, 90, 180, 270][st], fill = t.status === 3 ? 1 : deg/360;
  const N = [['qr',L('وصل','Received')],['user',t.tech_name ? esc(t.tech_name) : L('ينتظر فني','Awaiting technician')],[t.status === 2 ? 'clock' : 'wrench',t.status === 2 ? L('معلّق','On hold') : L('إصلاح','Repair')],['check',L('انحل','Solved')]];
  const say = [L('وصلنا بلاغك','We’ve got it'),L('صار عند الفني','With a technician'),t.status === 2 ? L('ننتظر قطعة','Waiting for a part') : L('شغالين عليه','Working on it'),L('انحلت المشكلة','All fixed')][st];
  show(`<div class="pub-top"><div class="wrap">${cname(t.company, L('رحلة بلاغك','Your request’s journey'))}${langBtn()}</div></div>
    <div class="pub trv" style="--k:var(--c-${k})"><div class="orb${t.status === 3 ? ' fin' : t.status === 2 ? ' hold' : ''}" id="orb" style="--g:${deg}deg"><svg viewBox="0 0 320 320" aria-hidden="true"><circle class="o0" cx="160" cy="160" r="122"/><circle class="o2" cx="160" cy="160" r="84"/><circle class="o1" cx="160" cy="160" r="122" stroke-dasharray="${C}" stroke-dashoffset="${C*(1 - fill)}" transform="rotate(-90 160 160)"/></svg>
      ${N.map((n,i) => { const a = (i*90 - 90)*Math.PI/180; return `<div class="nd ${i < st || t.status === 3 ? 'ps' : i === st ? 'nw1' : ''}" style="left:${50 + 38.1*Math.cos(a)}%;top:${50 + 38.1*Math.sin(a)}%"><i>${svg(n[0])}</i><b>${n[1]}</b></div>`; }).join('')}
      <div class="ob0"><span class="n">#${esc(no)}</span><h2>${say}</h2><em class="n" id="orT">${orbT(t)}</em></div>${t.status === 3 ? '' : '<s></s>'}</div>
      <p class="ot">${esc(t.title)}</p>${t.status === 3 ? '' : `<p class="lv0"><i></i>${L('تتحدث لحالها، خلّها مفتوحة','Updates by itself, keep it open')}</p>`}
      <a class="btn ${t.status === 3 ? '' : 'gh '}blk" href="#r-${esc(cd)}">رفع بلاغ ثاني</a></div>`, false);
  if (G) { G.from('.orb .o1', {strokeDashoffset:C, duration:1.4, ease:'power2.inOut'}); G.from('.orb .nd', {scale:0, opacity:0, duration:.5, stagger:.14, ease:'back.out(2)'}); G.from('.ob0>*', {opacity:0, y:12, duration:.5, stagger:.1, delay:.5}); }
}

/* ================= ملصق الباركود ================= */
async function poster(cd){
  let name = ''; try { const c = await A.publicCompany(cd); name = c ? c.name : ''; } catch(e) {}
  const url = base() + '#r-' + cd;
  show(`<div class="poster an"><div class="pt"><h1>عندك مشكلة تقنية؟</h1><p>امسح الباركود وارفع بلاغك خلال دقيقة</p></div>
    <div class="pq">${qrSvg(url)}</div>
    <div class="pb">${name ? clogo(name) : ''}<b>${esc(name)}</b><span>بدون تطبيق · صوّر المشكلة · تابع بلاغك برقمه</span></div>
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
    return show(`<div class="auth"><div class="auth-top">${langBtn('corner')}${logo()}</div><div class="pub vd">${orb0('crown', 'لوحة صاحب المنصة', '', 'vio')}<p class="ot" style="font-size:15px;font-weight:400">إذا أنت صاحب المنصة وأول مرة تدخل، اضغط الزر. بعدها تنقفل ولا أحد غيرك يقدر.</p><button class="btn blk" id="cl">أنا صاحب المنصة</button><div class="err" id="cerr" hidden></div>
      <button class="btn gh blk" style="margin-top:8px" id="lo">تسجيل خروج</button></div>${credit}</div>`),
      $('lo').onclick = logout, $('cl').onclick = async () => { try { if (await A.claimOwner()) owner(); else showErr('cerr', new Error('المنصة لها مالك من قبل')); } catch(e) { showErr('cerr', e); } };
  }
  let cs = []; try { cs = await A.ownerCompanies(); } catch(e) { toast(e.message); }
  const now = Date.now(), act = cs.filter(coOk), paid = act.filter(c => c.plan !== 'trial'), exp = cs.filter(c => !coOk(c));
  const mrr = paid.reduce((s,c) => s + (c.plan === 'yearly' ? (+CFG.priceYear || 0)/12 : (+CFG.price || 0)), 0);
  document.body.classList.add('ctlr');
  show(`<div class="ah"><div class="hb"><div><small>صاحب المنصة</small><b class="cn">${logo('color:#fff;font-size:17px')}</b></div><div style="display:flex;gap:6px">${langBtn('hb2')}<button class="hbtn" id="lo" aria-label="${L('خروج','Sign out')}">${svg('out')}</button></div></div></div>
    <main class="amain">
      ${rdx([{k:'blu', v:cs.length, t:L('الشركات','Companies')},{k:'grn', v:paid.length, t:L('مدفوعة','Paid')},{k:'yel', v:act.filter(c => c.plan === 'trial').length, t:L('بالتجربة','On trial')},{k:'red', v:exp.length, t:L('منتهية','Expired')}])}
      ${pn('mrr', '', `<div><span>${L('الدخل الشهري التقريبي','Approx. monthly revenue')}</span><b class="n">${Math.round(mrr).toLocaleString(LOC)}<small>${L('ر.س','SAR')}</small></b></div>${arc(cs.length ? Math.round(paid.length/cs.length*100) : 0, undefined, 'vio')}`)}
      ${cs.length ? cs.map(c => { const dl = Math.ceil((c.paid_until - now)/D), ok = coOk(c);
        const k = !ok ? 'red' : c.plan === 'trial' ? 'yel' : 'grn', mxd = c.plan === 'yearly' ? 365 : c.plan === 'trial' ? 14 : 30;
        return `<div class="card an oc1" style="--k:var(--c-${k})"><div class="q1">${clogo(c.name)}<b>${esc(c.name)}</b><em class="n">${ok ? L(dl + ' يوم', dl + ' d') : L('منتهي','Expired')}</em></div>${bar(ok ? dl/mxd : 0, k, 28)}<div class="q2"><span>${T_(!c.active ? 'موقوف' : !ok ? 'منتهي' : PLAN[c.plan])}</span><span>${L(c.tickets + ' بلاغ', c.tickets + ' requests')}</span><span>${L(c.members + ' عضو', c.members + ' members')}</span></div>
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

/* ================= شاشة العرض (تلفزيون المكتب) ================= */
let tvT = [], tvPage = 0, tvLock = null, tvSc = 0, tvS = 0, tvPz = false, tvLast = '', tvPr = '', tvStep = () => {}, tvJump = () => {};
const TVMS = 6000;
function tvStop(){ clearTimeout(tvS); tvT.forEach(clearInterval); tvT = []; document.body.classList.remove('tv-on'); if (tvLock) { try { tvLock.release(); } catch(e) {} tvLock = null; } if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
/* أسهم الكيبورد وريموت التلفزيون: يمين ويسار للتنقل، والمسافة إيقاف */
document.addEventListener('keydown', e => { if (!$('tvB') || e.ctrlKey || e.metaKey || e.altKey) return; const rtl = document.documentElement.dir === 'rtl';
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); tvStep((e.key === 'ArrowLeft') === rtl ? 1 : -1); }
  else if (e.key === ' ' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); tvPz = !tvPz; tvDraw(); } });
async function tv(){
  if (!A.user()) { try { sessionStorage.setItem('balagh-next', 'tv'); } catch(e) {} return go(A.mode === 'demo' && !A.canLive ? 'demo' : 'login'); }
  ME = await A.me(); if (!ME) return go('setup');
  if (!coOk(ME.company)) return go('app');
  await load(); tvPage = 0; tvSc = 0; tvPz = false; tvLast = '';
  document.body.classList.add('tv-on');
  show(`<div class="tv" id="tv"><header><div class="tl">${logo()}<b class="cn">${clogo(ME.company.name)}${esc(ME.company.name)}</b></div><div class="tc"><b class="n" id="tvC"></b><span id="tvD"></span></div><div class="tb">${I18N.darkBtn()}${I18N.flagBtn()}<button id="tvF">${svg('tv')}<span>ملء الشاشة</span></button><button id="tvX" aria-label="إغلاق">✕</button></div></header><div class="tvb0"><nav id="tvM"></nav><footer id="tvS"></footer></div><div id="tvB"></div><div class="tn" id="tvN" hidden></div></div>`, false);
  const lock = async () => { try { if (navigator.wakeLock && document.visibilityState === 'visible') tvLock = await navigator.wakeLock.request('screen'); } catch(e) {} };
  $('tvF').onclick = () => { const el = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); lock(); };
  $('tvX').onclick = () => go('app');
  const clock = () => { if (!$('tvC')) return; const d = new Date(); $('tvC').textContent = d.toLocaleTimeString(LOC, {hour:'numeric', minute:'2-digit'}); $('tvD').textContent = d.toLocaleDateString(LOC, {weekday:'long', day:'numeric', month:'long'}); };
  const reload = async () => { if (!$('tvB')) return; await load(); tvLast = ''; if ($('tvB')) tvDraw(); };
  clock(); tvDraw(); lock();
  tvT.push(setInterval(clock, 5000), setInterval(reload, 60000));
  let w = 0;
  if (unsub) unsub(); unsub = A.subscribe(ev => { if (!$('tvB')) return;
    if (ev.type === 'new') { beep(); const n = $('tvN'); n.innerHTML = `${mascot('happy','m-md')}<div><b>${L('بلاغ جديد','New request')} <span class="n">#${ev.no}</span></b><span>${esc(ev.title)}</span></div>`; n.hidden = false; clearTimeout(w); w = setTimeout(() => { n.hidden = true; }, 7000); tvPage = 0; tvSc = 0; }
    reload(); });
}
function tvDraw(){
  if (!$('tvB')) return;
  const q = hot(TK.filter(x => x.status < 3)).slice(0, 12), S = [L('مباشر','Live'), L('اليوم','Today'), L('الشهر','Month'), L('السنة','Year')], pg = s => s ? 1 : Math.max(1, q.length), ms = s => s ? TVMS*1.8 : TVMS;
  tvSc = (tvSc + S.length) % S.length; tvPage = Math.min(tvPage, pg(tvSc) - 1);
  tvStep = d => { if (d > 0 && tvPage < pg(tvSc) - 1) tvPage++; else if (d < 0 && tvPage > 0) tvPage--; else { tvSc = (tvSc + d + S.length) % S.length; tvPage = d < 0 ? pg(tvSc) - 1 : 0; } tvDraw(); };
  tvJump = (s, p) => { tvSc = s; tvPage = p || 0; tvDraw(); };
  clearTimeout(tvS); if (!tvPz) tvS = setTimeout(() => { if ($('tvB')) tvStep(1); }, ms(tvSc));
  const foc = document.activeElement && document.activeElement.id, T = ms(tvSc)*pg(tvSc), dn = tvPage*ms(tvSc);
  $('tvM').innerHTML = S.map((n,i) => `<button data-s="${i}" class="${i === tvSc ? 'on' : ''}"><span>${n}</span><i><u style="${i < tvSc ? 'width:100%' : i > tvSc ? 'width:0' : tvPz ? `width:${dn/T*100}%` : `animation:tpb ${T}ms ${-dn}ms linear both`}"></u></i></button>`).join('');
  $('tvM').querySelectorAll('button').forEach(b => b.onclick = () => tvJump(+b.dataset.s));
  if (!tvLast || !$('room')) { $('tvB').innerHTML = room(1); $('tvB').querySelectorAll('.rds button').forEach(b => { b.tabIndex = -1; }); roomLive(1); if (!tvLast) countUp(); tvLast = 'r'; tvPr = ''; }
  const m = tvSc ? 'dmy'[tvSc - 1] : 'm'; repO = 0;
  if (tvPr !== m) { tvPr = m; $('rpt').innerHTML = `<h3>${perName(m, 0)}</h3>${rNums(m)}${chart2(m, 0)}`; if (G) G.from('#rpt .gb', {scaleY:0, transformOrigin:'50% 100%', duration:.7, stagger:.015, ease:'power3.out'}); }
  $('room').classList.toggle('foc', !!tvSc);
  const cur = q[tvSc ? 0 : tvPage]; $('tgt').innerHTML = tgt(cur); if (RD) RD.lock = cur && cur.id;
  const ar = d => `<svg class="i flip" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  $('tvS').innerHTML = `<small>${upTxt()}</small><div class="tvn" role="group"><button id="tvP" aria-label="${L('السابق','Previous')}">${ar('M15 5l-7 7 7 7')}</button><button id="tvZ" aria-label="${tvPz ? L('تشغيل','Play') : L('إيقاف','Pause')}"><svg class="i" viewBox="0 0 24 24"><path d="${tvPz ? 'M8 5l11 7-11 7z' : 'M9 5v14M15 5v14'}"/></svg></button><button id="tvE" aria-label="${L('التالي','Next')}">${ar('M9 5l7 7-7 7')}</button></div>`;
  $('tvP').onclick = () => tvStep(-1); $('tvE').onclick = () => tvStep(1); $('tvZ').onclick = () => { tvPz = !tvPz; tvDraw(); };
  if (/^tv[PZE]$/.test(foc || '')) $(foc).focus();
}

/* ================= التوجيه ================= */
const TABS = /^app(?:-(list|team|rep|qr|set|me))?$/;
async function route(){ document.body.classList.remove('ctlr');
  closeSheet(); demoBar(); tvStop();
  let h = location.hash.slice(1), m; try { h = decodeURIComponent(h); } catch(e) { h = ''; }
  if (!h.startsWith('app') && unsub) { unsub(); unsub = null; }
  try {
    if (!h || h === 'home') return await landing();
    if (h === 'tv') return await tv();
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
document.addEventListener('click', e => { if ((e.target.classList && e.target.classList.contains('bd')) || (e.target.closest && e.target.closest('#pn [data-x]'))) closeSheet(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('sheet') && $('sheet').classList.contains('open')) closeSheet(); });
{ let y0 = null, dy = 0; const pn = $('pn');
  pn.addEventListener('touchstart', e => { y0 = e.target.closest('.shd') ? e.touches[0].clientY : null; dy = 0; }, {passive:true});
  pn.addEventListener('touchmove', e => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (G) G.set(pn, {y:dy}); }, {passive:true});
  const end = () => { if (y0 === null) return; y0 = null; if (dy > 90) closeSheet(); if (G) G.to(pn, {y:0, duration:.3, delay:dy > 90 ? .3 : 0, ease:'power3.out'}); };
  pn.addEventListener('touchend', end); pn.addEventListener('touchcancel', end); }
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
document.addEventListener('focusout', () => setTimeout(() => { if (!isField(document.activeElement)) { document.body.classList.remove('kb'); vvSet(); size(); } }, 120));

/* التثبيت كتطبيق (ويندوز / أندرويد / آيفون) */
let instEv = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instEv = e; });
addEventListener('appinstalled', () => toast(L('انثبّت التطبيق','App installed')));
document.addEventListener('click', async e => { const b = e.target.closest && e.target.closest('[data-install]'); if (!b) return;
  if (instEv) { instEv.prompt(); try { await instEv.userChoice; } catch(_) {} instEv = null; return; }
  const ios = OS === 'ios', win = OS === 'windows';
  openSheet(`<h2>${L('ثبّت بلاغ كتطبيق','Install Balagh as an app')}</h2>
    <div class="opt" style="margin-top:14px"><div class="ic">${svg('phone')}</div><div><b>${L('آيفون وآيباد','iPhone & iPad')}</b><span>${L('افتح الرابط في Safari ← زر المشاركة ← «إضافة إلى الشاشة الرئيسية».','Open the link in Safari → Share → “Add to Home Screen”.')}</span></div></div>
    <div class="opt"><div class="ic">${svg('dev')}</div><div><b>${L('ويندوز','Windows')}</b><span>${L('افتح الرابط في Edge أو Chrome ← اضغط أيقونة التثبيت في شريط العنوان (أو القائمة ⋯ ← التطبيقات ← تثبيت). يفتح كبرنامج في نافذة لحاله ويطلع في قائمة ابدأ.','Open the link in Edge or Chrome → click the install icon in the address bar (or ⋯ menu → Apps → Install). It opens in its own window and appears in the Start menu.')}</span></div></div>
    <div class="opt"><div class="ic">${svg('phone')}</div><div><b>${L('أندرويد','Android')}</b><span>${L('افتح الرابط في Chrome ← القائمة ⋮ ← «تثبيت التطبيق».','Open the link in Chrome → ⋮ menu → “Install app”.')}</span></div></div>
    <div class="acts"><button class="btn gh" data-x>${L('تمام','Got it')}</button></div>`);
 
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
  if (A.mode === 'demo' || !A.user()) { let on = ''; try { on = sessionStorage.getItem('balagh-open'); sessionStorage.setItem('balagh-open', '1'); } catch(e) {} if (!on && !A.back && /^#(app|tv)/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); }
  await route(); if (A.back && !A.user()) toast(A.back === 'error' ? 'رابط التأكيد منتهي أو مستخدم من قبل' : 'تأكد إيميلك، سجّل دخول'); })();
}
