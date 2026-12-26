/* بلاغ — طبقة البيانات: وضع العرض (محلي) والوضع الحقيقي (Supabase) */
(function(){
const C = window.BALAGH_CONFIG || {};
const H = 36e5, D = 864e5;
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'x' + Math.random().toString(36).slice(2) + Date.now());
const code = (n, up) => { let s = ''; while (s.length < n) s += Math.random().toString(36).slice(2); s = s.slice(0, n); return up ? s.toUpperCase() : s; };
const ms = x => x ? +new Date(x) : 0;
const AR = {
  'Invalid login credentials': 'الإيميل أو كلمة المرور غلط',
  'User already registered': 'الإيميل مسجّل من قبل، سجّل دخول',
  'Password should be different from the old password': 'اختر كلمة مرور غير القديمة',
  'New password should be different from the old password.': 'اختر كلمة مرور غير القديمة',
  'Auth session missing!': 'الرابط انتهى، اطلب رابط جديد',
  'email rate limit exceeded': 'رسائل كثيرة الحين، جرّب بعد ساعة',
  'Failed to fetch': 'ما فيه اتصال، تأكد من النت',
  'Load failed': 'ما فيه اتصال، تأكد من النت',
  'Email not confirmed': 'أكّد إيميلك أول من الرسالة اللي وصلتك',
  'Password should be at least 6 characters': 'كلمة المرور لازم ٦ خانات على الأقل',
  'Unable to validate email address: invalid format': 'صيغة الإيميل غلط'
};
const err = e => { const m = (e && (e.message || e.error_description)) || String(e);
  if ((e && e.code === 'email_address_not_authorized') || /not authorized/i.test(m)) return new Error('التسجيل يفتح قريب، رسائل التأكيد ما تفعّلت للحين');
  if (/security purposes/i.test(m)) return new Error('انتظر دقيقة وجرّب مرة ثانية');
  return new Error(AR[m] || m); };

/* ================= وضع العرض ================= */
function Demo(){
  const I = window.I18N || {lang:'ar'}, EN = I.lang === 'en';
  const K = 'balagh-demo-v2-' + I.lang;
  const W = (a, e) => EN ? e : a;
  let d, subs = [];
  function seed(){
    const now = Date.now();
    const users = [
      {id:'u-owner', email:'owner@demo', name:W('A.M.H','A.M.H')},
      {id:'u-a', email:'admin@demo', name:W('عبدالله الشهري','Abdullah Al-Shehri')},
      {id:'u-k', email:'k@demo', name:W('م. خالد','Eng. Khalid')}, {id:'u-s', email:'s@demo', name:W('م. سارة','Eng. Sara')},
      {id:'u-f', email:'f@demo', name:W('م. فهد','Eng. Fahad')}, {id:'u-r', email:'r@demo', name:W('م. ريم','Eng. Reem')},
      {id:'u-b', email:'b@demo', name:W('نوف القحطاني','Nouf Al-Qahtani')}
    ];
    const companies = [
      {id:'c1', name:W('شركة الأفق التجارية','Al-Ofuq Trading Co.'), code:'demo01', invite:'AFQ7K2', plan:'monthly', active:true, paid_until:now+21*D, next_no:1014, created_at:now-420*D},
      {id:'c2', name:W('عيادات النخبة','Elite Clinics'), code:'demo02', invite:'NKB4Q9', plan:'trial', active:true, paid_until:now+9*D, next_no:1003, created_at:now-5*D},
      {id:'c3', name:W('مدارس الريادة الأهلية','Riyada Private Schools'), code:'demo03', invite:'RYD2M5', plan:'yearly', active:true, paid_until:now+300*D, next_no:1006, created_at:now-65*D},
      {id:'c4', name:W('مكتب الإتقان العقاري','Itqan Real Estate'), code:'demo04', invite:'ETQ8L1', plan:'trial', active:true, paid_until:now-2*D, next_no:1001, created_at:now-16*D}
    ];
    const members = [
      {user_id:'u-a', company_id:'c1', name:W('عبدالله الشهري','Abdullah Al-Shehri'), role:'admin'},
      {user_id:'u-k', company_id:'c1', name:W('م. خالد','Eng. Khalid'), role:'tech'}, {user_id:'u-s', company_id:'c1', name:W('م. سارة','Eng. Sara'), role:'tech'},
      {user_id:'u-f', company_id:'c1', name:W('م. فهد','Eng. Fahad'), role:'tech'}, {user_id:'u-r', company_id:'c1', name:W('م. ريم','Eng. Reem'), role:'tech'},
      {user_id:'u-b', company_id:'c2', name:W('نوف القحطاني','Nouf Al-Qahtani'), role:'admin'}
    ];
    const tickets = [], events = [];
    const mk = (cid, no, title, location, category, priority, requester, status, tech, ageH, doneAfterH) => {
      const id = uid(), at = now - ageH*H;
      const tm = members.find(m => m.user_id === tech);
      tickets.push({id, company_id:cid, no, title, location, category, priority, requester, phone:'', details:'', photo:'', status,
        tech_id: tech || null, created_at: at, done_at: status === 3 ? at + doneAfterH*H : 0});
      const ev = (t, x, by) => events.push({id: uid(), ticket_id:id, company_id:cid, by_name: by || '', text:x, created_at:t});
      ev(at, W('انفتح البلاغ','Request opened'), requester);
      if (tm) ev(at + .2*H, W('تم الإسناد إلى ','Assigned to ') + tm.name, W('عبدالله الشهري','Abdullah Al-Shehri'));
      if (status === 1) ev(at + .4*H, W('بدأ العمل','Work started'), tm && tm.name);
      if (status === 2) ev(at + .5*H, W('معلّق: بانتظار قطعة غيار','On hold: waiting for a spare part'), tm && tm.name);
      if (status === 3) ev(at + doneAfterH*H, W('تم الإنجاز','Completed'), tm && tm.name);
    };
    mk('c1',1012,W('الإنترنت مقطوع في قسم المحاسبة','Internet down in Accounts'),W('الدور الأول','1st floor'),'net',3,W('أبو ناصر','Abu Nasser'),0,'',.6);
    mk('c1',1011,W('السيرفر يعطي تحذير حرارة','Server overheating warning'),W('غرفة السيرفرات','Server room'),'dev',3,W('الإدارة','Management'),1,'u-k',5.2);
    mk('c1',1010,W('الطابعة تطلع الورق فاضي','Printer outputs blank pages'),W('الاستقبال','Reception'),'prn',2,W('نورة','Noura'),1,'u-s',6);
    mk('c1',1009,W('تثبيت النظام المحاسبي لموظف جديد','Install accounting system for new hire'),W('غرفة 12','Room 12'),'app',1,W('الموارد البشرية','HR'),0,'',10);
    mk('c1',1008,W('شاشة العرض في قاعة الاجتماعات ما تشتغل','Meeting room display not working'),W('قاعة الاجتماعات','Meeting room'),'dev',2,W('سلطان','Sultan'),2,'u-f',30);
    mk('c1',1007,W('المكيف يقطّر ماء','A/C is leaking water'),W('مكتب المدير','Manager’s office'),'ac',2,W('السكرتارية','Front office'),3,'u-r',28,5);
    mk('c1',1006,W('فيش كهرباء محترق','Burnt power socket'),W('المستودع','Warehouse'),'pwr',3,W('عبدالله','Abdullah'),3,'u-f',50,2.5);
    mk('c1',1005,W('بطء في جهاز الكاشير','Slow cashier PC'),W('الفرع ٢','Branch 2'),'dev',1,W('منيرة','Munira'),3,'u-k',70,20);
    mk('c1',1004,W('نقطة الواي فاي ضعيفة','Weak Wi-Fi access point'),W('الدور الثاني','2nd floor'),'net',1,W('ماجد','Majed'),3,'u-s',96,30);
    mk('c1',1003,W('تعريف ماسح ضوئي','Scanner driver setup'),W('الأرشيف','Archive'),'prn',1,W('هيا','Haya'),3,'u-r',120,90);
    mk('c1',1002,W('كلمة مرور البريد انقفلت','Email password locked'),W('المبيعات','Sales'),'app',2,W('تركي','Turki'),3,'u-k',140,3);
    mk('c1',1001,W('تغيير بطارية UPS','Replace UPS battery'),W('غرفة السيرفرات','Server room'),'pwr',2,W('الإدارة','Management'),3,'u-f',160,40);
    mk('c1',1013,W('كيبورد ما يكتب','Keyboard not typing'),W('خدمة العملاء','Customer service'),'dev',1,W('لمى','Lama'),3,'u-r',.55,.3);
    mk('c1',1014,W('إيميل موظف جديد','New employee email'),W('الموارد البشرية','HR'),'app',2,W('بدر','Bader'),3,'u-s',.5,.35);
    /* سجل سنة وشوي عشان التقارير الشهرية والسنوية تبان، كله مخترع */
    const PST = [['dev',W('جهاز ما يشتغل','PC won’t start')],['prn',W('حبر الطابعة خلص','Printer out of toner')],['net',W('النت بطيء','Slow internet')],['app',W('تحديث برنامج','Software update')],['ac',W('المكيف ما يبرّد','A/C not cooling')],['pwr',W('لمبة محترقة','Burnt light')],['dev',W('الشاشة ترمش','Flickering monitor')],['net',W('نقطة شبكة مفصولة','Network port down')],['prn',W('الورق يعلق في الطابعة','Paper jam')],['oth',W('قفل باب معلّق','Stuck door lock')]];
    const PLC = [W('الاستقبال','Reception'),W('المحاسبة','Accounts'),W('المبيعات','Sales'),W('المستودع','Warehouse'),W('الدور الثاني','2nd floor'),W('الأرشيف','Archive')], TC = ['u-k','u-s','u-f','u-r'];
    let sd = 7; const rnd = () => (sd = (sd*16807) % 2147483647)/2147483647;
    for (let day = 8, no = 1000; day < 420 && no > 0; day++) { const k = rnd() < .34 ? 0 : rnd() < .55 ? 1 : 2;
      for (let j = 0; j < k; j++) { const c = PST[Math.floor(rnd()*PST.length)], pr = rnd() < .2 ? 3 : rnd() < .5 ? 2 : 1, sla = {1:72, 2:24, 3:4}[pr], at = new Date(now - day*D); at.setHours(8 + Math.floor(rnd()*8), Math.floor(rnd()*60), 0, 0);
        const t = {id:uid(), company_id:'c1', no:no--, title:c[1], location:PLC[Math.floor(rnd()*PLC.length)], category:c[0], priority:pr, requester:W('موظف','Staff'), phone:'', details:'', photo:'', status:3, tech_id:TC[Math.floor(rnd()*4)], created_at:+at, done_at:+at + Math.min(sla*(rnd() < .12 ? 1.3 : .1 + rnd()*.6), 120)*H}; tickets.push(t); } }
    mk('c2',1003,W('جهاز الأشعة ما يتصل بالشبكة','X-ray machine not on network'),W('غرفة الأشعة','X-ray room'),'net',3,W('د. منى','Dr. Mona'),0,'',1);
    mk('c2',1002,W('طابعة الوصفات معلّقة','Prescription printer stuck'),W('الصيدلية','Pharmacy'),'prn',2,W('أحمد','Ahmed'),3,'',20,2);
    mk('c3',1006,W('البروجكتر في فصل ٣/ب','Projector in class 3B'),W('الفصل ٣/ب','Class 3B'),'dev',1,W('أ. سعد','Mr. Saad'),0,'',3);
    return {users, companies, members, tickets, events, owners:['u-owner'], session:null};
  }
  const load = () => { try { d = JSON.parse(localStorage.getItem(K)); } catch(e) {} if (!d || !d.companies) d = seed(); };
  const save = () => { try { localStorage.setItem(K, JSON.stringify(d)); } catch(e) {} };
  load();
  /* تبديل اللغة داخل العرض يبقيك بنفس الدور والصفحة */
  try { const as = sessionStorage.getItem('balagh-as'); sessionStorage.removeItem('balagh-as'); if (as && d.users.some(u => u.id === as)) { d.session = as; save(); } } catch(e) {}
  addEventListener('storage', e => { if (e.key === K) { load(); subs.forEach(f => f({type:'remote'})); } });
  const emit = ev => { save(); subs.forEach(f => f(ev)); };
  const me = () => d.members.find(m => m.user_id === d.session);
  const co = () => { const m = me(); return m && d.companies.find(c => c.id === m.company_id); };
  const ok = c => c && c.active && c.paid_until > Date.now();
  const T = t => ({...t, tech_name: (d.members.find(m => m.user_id === t.tech_id) || {}).name || ''});
  const wait = (v, t) => new Promise(r => setTimeout(() => r(v), t || 120));
  const need = () => { if (!me()) throw new Error('سجّل دخول أول'); };

  return {
    mode:'demo',
    async init(){},
    user: () => d.session ? d.users.find(u => u.id === d.session) : null,
    async demoAs(id){ d.session = id; save(); },
    async signUp(email){ const u = {id: uid(), email, name:''}; d.users.push(u); d.session = u.id; save(); return true; },
    async signIn(email){ const u = d.users.find(x => x.email === email); if (!u) throw new Error('الإيميل أو كلمة المرور غلط'); d.session = u.id; save(); },
    async signOut(){ d.session = null; save(); },
    async me(){ const m = me(); if (!m) return null; return {id:m.user_id, name:m.name, role:m.role, company:{...co()}}; },
    async createCompany(name, userName){ const u = this.user(); if (!u) throw new Error('سجّل دخول أول'); if (me()) throw new Error('حسابك مرتبط بجهة من قبل');
      const c = {id:uid(), name, code:code(7), invite:code(6,1), plan:'trial', active:true, paid_until:Date.now()+14*D, next_no:1000, created_at:Date.now()};
      d.companies.push(c); d.members.push({user_id:u.id, company_id:c.id, name:userName, role:'admin'}); emit({type:'company'}); return c; },
    async joinCompany(inv, name){ const u = this.user(); if (!u) throw new Error('سجّل دخول أول'); if (me()) throw new Error('حسابك مرتبط بجهة من قبل');
      const c = d.companies.find(x => x.invite === inv.trim().toUpperCase()); if (!c) throw new Error('كود الانضمام غير صحيح');
      d.members.push({user_id:u.id, company_id:c.id, name, role:'tech'}); emit({type:'member'}); return c; },
    async tickets(){ need(); const c = co(); if (!ok(c)) return []; return wait(d.tickets.filter(t => t.company_id === c.id).map(T).sort((a,b) => b.created_at - a.created_at)); },
    async events(tid){ return wait(d.events.filter(e => e.ticket_id === tid).sort((a,b) => a.created_at - b.created_at), 60); },
    async updateTicket(t, patch, log){ need(); const x = d.tickets.find(i => i.id === t.id); Object.assign(x, patch);
      if ('status' in patch) x.done_at = patch.status === 3 ? Date.now() : 0;
      if (log) d.events.push({id:uid(), ticket_id:x.id, company_id:x.company_id, by_name:me().name, text:log, created_at:Date.now()});
      emit({type:'ticket', id:x.id}); return T(x); },
    async addEvent(t, text){ need(); d.events.push({id:uid(), ticket_id:t.id, company_id:t.company_id, by_name:me().name, text, created_at:Date.now()}); emit({type:'event', id:t.id}); },
    async deleteTicket(t){ need(); d.tickets = d.tickets.filter(i => i.id !== t.id); d.events = d.events.filter(e => e.ticket_id !== t.id); emit({type:'ticket'}); },
    async members(){ const c = co(); return wait(d.members.filter(m => m.company_id === c.id).map(m => ({user_id:m.user_id, name:m.name, role:m.role}))); },
    async removeMember(id){ const c = co(); d.members = d.members.filter(m => !(m.user_id === id && m.company_id === c.id)); d.tickets.forEach(t => { if (t.tech_id === id) t.tech_id = null; }); emit({type:'member'}); },
    async newInvite(){ const c = co(); c.invite = code(6,1); emit({type:'company'}); return c.invite; },
    async renameCompany(n){ co().name = n; emit({type:'company'}); },
    async publicCompany(cd){ const c = d.companies.find(x => x.code === cd); return wait(c ? {name:c.name, ok:ok(c)} : null); },
    async submitTicket(cd, f){ const c = d.companies.find(x => x.code === cd); if (!ok(c)) throw new Error('الخدمة متوقفة لهذه الجهة');
      const no = ++c.next_no, id = uid(), now = Date.now();
      d.tickets.push({id, company_id:c.id, no, title:f.title, location:f.location, category:f.category, priority:f.priority, requester:f.requester,
        phone:f.phone, details:f.details, photo:f.photoData || '', status:0, tech_id:null, created_at:now, done_at:0});
      d.events.push({id:uid(), ticket_id:id, company_id:c.id, by_name:f.requester, text:'انفتح البلاغ', created_at:now});
      emit({type:'new', no, title:f.title}); return wait(no, 400); },
    async track(cd, no){ const c = d.companies.find(x => x.code === cd); const t = c && d.tickets.find(x => x.company_id === c.id && x.no === +no);
      return wait(t ? {...T(t), company:c.name} : null); },
    async isOwner(){ return d.owners.includes(d.session); },
    async claimOwner(){ return d.owners.includes(d.session); },
    async ownerCompanies(){ return wait(d.companies.map(c => ({...c, tickets:d.tickets.filter(t => t.company_id === c.id).length,
      open_tickets:d.tickets.filter(t => t.company_id === c.id && t.status < 3).length, members:d.members.filter(m => m.company_id === c.id).length}))
      .sort((a,b) => b.created_at - a.created_at)); },
    async ownerUpdate(id, p){ const c = d.companies.find(x => x.id === id); if (p.active != null) c.active = p.active; if (p.plan) c.plan = p.plan;
      if (p.days) c.paid_until = Math.max(c.paid_until, Date.now()) + p.days*D; emit({type:'company'}); },
    async upload(file){ return file; },
    subscribe(f){ subs.push(f); return () => { subs = subs.filter(x => x !== f); }; },
    reset(){ d = seed(); save(); }
  };
}

/* ================= الوضع الحقيقي ================= */
function Live(){
  /* نقرأ رابط التأكيد قبل ما تمسحه المكتبة */
  const back = /[#&]error(_code|_description)?=/.test(location.hash) ? 'error' : /[#&]type=recovery/.test(location.hash) ? 'reset' : /[#&]access_token=/.test(location.hash) ? 'ok' : '';
  const home = location.origin + location.pathname.replace(/index\.html$/, '');
  const sb = window.supabase.createClient(C.url, C.key);
  let user = null, myCo = null, chan = null;
  const T = r => ({...r, created_at:ms(r.created_at), done_at:ms(r.done_at), tech_name:(r.tech && r.tech.name) || ''});
  const CO = c => c && ({...c, paid_until:ms(c.paid_until), created_at:ms(c.created_at)});
  const q = async p => { const {data, error} = await p; if (error) throw err(error); return data; };
  return {
    mode:'live', back,
    async init(){ const {data} = await sb.auth.getSession(); user = data.session ? data.session.user : null;
      sb.auth.onAuthStateChange((_e, s) => { user = s ? s.user : null; }); },
    user: () => user,
    async signUp(email, password){ const {data, error} = await sb.auth.signUp({email, password, options:{emailRedirectTo: home}});
      if (error) throw err(error);
      if (data.user && data.user.identities && !data.user.identities.length) throw new Error('الإيميل مسجّل من قبل، سجّل دخول');
      user = data.session ? data.session.user : null; return !!data.session; },
    async signIn(email, password){ const {data, error} = await sb.auth.signInWithPassword({email, password}); if (error) throw err(error); user = data.user; },
    async forgot(email){ const {error} = await sb.auth.resetPasswordForEmail(email, {redirectTo: home}); if (error) throw err(error); },
    async setPassword(password){ const {error} = await sb.auth.updateUser({password}); if (error) throw err(error); },
    async signOut(){ await sb.auth.signOut(); user = null; myCo = null; if (chan) { sb.removeChannel(chan); chan = null; } },
    async me(){ if (!user) return null;
      const m = await q(sb.from('members').select('name,role,company:companies(*)').eq('user_id', user.id).maybeSingle());
      if (!m) return null; myCo = CO(m.company); return {id:user.id, name:m.name, role:m.role, company:myCo}; },
    async createCompany(name, userName){ return CO(await q(sb.rpc('create_company', {p_name:name, p_user_name:userName}))); },
    async joinCompany(inv, name){ return CO(await q(sb.rpc('join_company', {p_invite:inv, p_name:name}))); },
    async tickets(){ const out = []; for (let i = 0; i < 10; i++) { const r = await q(sb.from('tickets').select('*,tech:members(name)').order('created_at', {ascending:false}).order('id').range(i*1000, i*1000 + 999)); out.push(...r); if (r.length < 1000) break; } return out.map(T); },
    async events(tid){ return (await q(sb.from('events').select('*').eq('ticket_id', tid).order('created_at'))).map(e => ({...e, created_at:ms(e.created_at)})); },
    async updateTicket(t, patch, log){ const r = await q(sb.from('tickets').update(patch).eq('id', t.id).select('*,tech:members(name)').single());
      if (log) await this.addEvent(t, log); return T(r); },
    async addEvent(t, text){ const m = await this.me(); await q(sb.from('events').insert({ticket_id:t.id, company_id:t.company_id, by_name:m && m.name, text})); },
    async deleteTicket(t){ await q(sb.from('tickets').delete().eq('id', t.id)); },
    async members(){ return q(sb.from('members').select('user_id,name,role').eq('company_id', myCo.id).order('created_at')); },
    async removeMember(id){ await q(sb.rpc('remove_member', {p_user:id})); },
    async newInvite(){ return q(sb.rpc('new_invite')); },
    async renameCompany(n){ await q(sb.rpc('rename_company', {p_name:n})); },
    async publicCompany(cd){ const r = await q(sb.rpc('public_company', {p_code:cd})); return r && r[0] ? r[0] : null; },
    async upload(file, cd){ const path = cd + '/' + uid() + '.jpg';
      await q(sb.storage.from('photos').upload(path, file, {contentType:'image/jpeg'}));
      return sb.storage.from('photos').getPublicUrl(path).data.publicUrl; },
    async submitTicket(cd, f){ let photo = '';
      if (f.photoBlob) { try { photo = await this.upload(f.photoBlob, cd); } catch(e) { photo = ''; } }
      return q(sb.rpc('submit_ticket', {p_code:cd, p_title:f.title, p_location:f.location, p_category:f.category, p_priority:f.priority,
        p_requester:f.requester, p_phone:f.phone, p_details:f.details, p_photo:photo})); },
    async track(cd, no){ const r = await q(sb.rpc('track_ticket', {p_code:cd, p_no:+no})); const t = r && r[0];
      return t ? {...t, no:+no, created_at:ms(t.created_at), done_at:ms(t.done_at)} : null; },
    async isOwner(){ if (!user) return false; const r = await q(sb.from('platform_admins').select('user_id').eq('user_id', user.id).maybeSingle()); return !!r; },
    async claimOwner(){ return q(sb.rpc('claim_owner')); },
    async ownerCompanies(){ return (await q(sb.rpc('owner_companies'))).map(c => ({...c, paid_until:ms(c.paid_until), created_at:ms(c.created_at),
      tickets:+c.tickets, open_tickets:+c.open_tickets, members:+c.members})); },
    async ownerUpdate(id, p){ await q(sb.rpc('owner_update', {p_id:id, p_active:p.active == null ? null : p.active, p_plan:p.plan || null, p_days:p.days || null})); },
    subscribe(f){ if (chan) sb.removeChannel(chan);
      chan = sb.channel('balagh').on('postgres_changes', {event:'*', schema:'public', table:'tickets'}, p => {
        if (p.eventType === 'INSERT') f({type:'new', no:p.new.no, title:p.new.title}); else f({type:'ticket', id:(p.new || p.old || {}).id}); })
        .on('postgres_changes', {event:'INSERT', schema:'public', table:'events'}, p => f({type:'event', id:p.new.ticket_id})).subscribe();
      return () => { if (chan) sb.removeChannel(chan); chan = null; }; }
  };
}

let demoWanted = false;
try { demoWanted = sessionStorage.getItem('balagh-mode') === 'demo'; } catch(e) {}
const live = !!(C.url && C.key && window.supabase) && !demoWanted;
window.API = live ? Live() : Demo();
window.API.canLive = !!(C.url && C.key);
})();
