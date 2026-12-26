/* بلاغ — اللغتين: عربي / English */
(function(){
let lang = 'ar';
try { lang = localStorage.getItem('balagh-lang') || ''; } catch(e) {}
if (!lang) lang = /^ar/i.test(navigator.language || 'ar') ? 'ar' : 'en';
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';

const EN = {
  // عام
  'بلاغ':'Balagh','دخول':'Sign in','خروج':'Sign out','تسجيل خروج':'Sign out','حفظ':'Save','إضافة':'Add','إغلاق':'Close','إلغاء':'Cancel','حذف':'Delete','نسخ':'Copy','رجوع':'Back','طباعة':'Print','تحديث':'Refresh','بحث':'Search','عرض الكل':'See all','لحظة…':'One moment…','يرسل…':'Sending…','…':'…',
  'يعمل بمنصة بلاغ':'Powered by Balagh','وضع العرض: كل البيانات تجريبية':'Demo mode: all data is sample data','تبديل الدور':'Switch role',
  'انسخ':'Copied','انسخه يدوي':'Copy it manually','صار خطأ':'Something went wrong','الرئيسية':'Home',
  // الحالات والأولويات والأنواع
  'جديد':'New','قيد العمل':'In progress','معلّق':'On hold','مكتمل':'Done','عادية':'Normal','مهمة':'Important','عاجلة':'Urgent',
  'أجهزة':'Devices','شبكة':'Network','طابعات':'Printers','برامج':'Software','كهرباء':'Electrical','تكييف':'A/C','أخرى':'Other',
  'تجربة مجانية':'Free trial','شهري':'Monthly','سنوي':'Yearly',
  // الصفحة التعريفية
  'طلبات الصيانة في شركتك.. من الواتساب والورق إلى لوحة وحدة':'Your company’s maintenance requests, from WhatsApp and paper to one board',
  'الموظف يمسح الباركود ويرفع بلاغه بصورة، الفني يستلمه على جواله، وأنت تشوف كل شي ومين متأخر.':'Staff scan a QR code and report with a photo, technicians get it on their phone, and you see everything, including what’s late.',
  'سجّل شركتك مجاناً':'Register your company free','جرّب العرض':'Try the demo','١٤ يوم مجاناً، بدون بطاقة، وتشتغل من الجوال بدون تحميل':'14 days free, no card, runs on any phone with no download',
  'كيف يشتغل؟':'How it works','أربع خطوات، وتبدأ اليوم.':'Four steps, and you start today.',
  'سجّل شركتك':'Register your company','دقيقة وحدة: اسم الشركة واسمك.':'One minute: company name and your name.',
  'الصق الباركود':'Post the QR code','اطبع الملصق وحطه في المكاتب.':'Print the poster and put it up in the offices.',
  'الموظف يبلّغ':'Staff report','يمسح، يكتب، يصوّر، ويرسل بدون تطبيق.':'Scan, type, snap a photo and send, no app needed.',
  'الفني ينجز':'Technician fixes it','يجيه البلاغ لحظياً ويحدّث حالته.':'Gets the request instantly and updates its status.',
  'كل اللي يحتاجه مدير الدعم':'Everything a support manager needs','بدون أنظمة معقدة ولا تدريب.':'No complex systems, no training.',
  'مهلة لكل بلاغ':'A deadline for every request','العاجل ٤ ساعات، والمهم يوم، والعادي ٣ أيام، والمتأخر يطلع لك بالأحمر.':'Urgent 4 hours, important 1 day, normal 3 days, and anything late shows in red.',
  'تنبيه لحظي':'Instant alerts','أول ما ينرفع بلاغ يوصل للمدير والفنيين.':'The moment a request is filed, the manager and technicians know.',
  'صورة المشكلة':'Photo of the problem','الموظف يصوّر العطل، والفني يعرف وش يجيب معه.':'Staff photograph the fault so the technician knows what to bring.',
  'دخول للفني':'Technician login','كل فني يشوف مهامه ويستلم البلاغات المتاحة.':'Each technician sees their tasks and picks up open requests.',
  'تقارير جاهزة':'Ready reports','حسب النوع والفني والأيام، ونسبة الالتزام بالمهلة.':'By type, technician and day, plus on-time rate.',
  'بياناتك لك':'Your data is yours','كل شركة بحسابها المستقل، ولا أحد يشوف بلاغاتها.':'Every company has its own account, and nobody else sees its requests.',
  'اشتراك الشركة':'Company plan','ر.س / شهرياً':'SAR / month','ابدأ التجربة المجانية':'Start the free trial',
  'عدد بلاغات مفتوح':'Unlimited requests','فنيين بدون حد':'Unlimited technicians','باركود وملصق جاهز للطباعة':'QR code and printable poster','صور وتنبيهات لحظية':'Photos and instant alerts','تقارير شهرية':'Monthly reports',
  'عندك سؤال؟':'Have a question?','كلمنا واتساب':'Message us on WhatsApp',
  // عينة الجوال
  'شركة الأفق التجارية':'Al-Ofuq Trading Co.','مساء الخير':'Good evening','صباح الخير':'Good morning','عندك ٥ بلاغات مفتوحة':'You have 5 open requests','مفتوحة':'Open','متأخرة':'Late','انحلت اليوم':'Solved today','المتوسط':'Average',
  'الإنترنت مقطوع في المحاسبة':'Internet down in Accounts','عاجلة · بدون فني':'Urgent · unassigned','الطابعة تطلع الورق فاضي':'Printer outputs blank pages','مهمة · م. سارة':'Important · Eng. Sara','المكيف يقطّر ماء':'A/C is leaking water','مكتمل · م. ريم':'Done · Eng. Reem',
  // العرض
  'جرّب بلاغ من كل الجهات':'Try Balagh from every side','اختر الدور، والبيانات كلها تجريبية':'Pick a role. All data is sample data',
  'مدير الشركة':'Company manager','لوحة البلاغات والمهلة والفريق والتقارير والباركود':'Requests board, deadlines, team, reports and QR code',
  'فني':'Technician','يستلم البلاغات ويحدّث حالتها من جواله':'Picks up requests and updates them from the phone',
  'موظف يبلّغ':'Staff member reporting','الصفحة اللي تفتح بعد مسح الباركود':'The page that opens after scanning the QR code',
  'صاحب المنصة':'Platform owner','الشركات المشتركة والاشتراكات':'Subscribed companies and plans','رجّع البيانات التجريبية لأولها':'Reset the sample data','رجعت البيانات':'Sample data reset',
  // الدخول والإعداد
  'سجّل حسابك':'Create your account','هلا بك من جديد':'Welcome back','للمدير اللي يسجّل شركته، وللفني اللي معه كود انضمام':'For managers registering a company, and technicians with a join code','ادخل لحسابك في بلاغ':'Sign in to your Balagh account',
  'حساب جديد':'New account','الإيميل':'Email','كلمة المرور':'Password','إنشاء الحساب':'Create account','تبغى تشوفه قبل؟':'Want to see it first?',
  'الأقسام':'Sections','الباركود':'QR code','الإعدادات':'Settings','أداء ومهلة':'Output & deadlines','رابط الموظفين':'Staff link','ارفعه بنفسك':'File it yourself','التنبيهات والخروج':'Alerts & sign out','٧ أيام':'7 days','٣٠ يوم':'30 days','متأخرة الحين':'Late now','متوسط الإنجاز':'Avg. time','وصلت':'Received','انحلت':'Solved','حالة البلاغات':'Request status','أداء الفنيين':'Technicians','التسجيل يفتح قريب، وهذا العرض التجريبي':'Sign-up opens soon. Here is the demo','نسيت كلمة المرور؟':'Forgot your password?','اكتب إيميلك فوق أول':'Type your email above first','إذا الإيميل مسجّل عندنا، بيوصلك رابط تختار منه كلمة مرور جديدة.':'If this email is registered, you’ll get a link to choose a new password.','كلمة مرور جديدة':'New password','اكتبها وبتدخل على طول':'Type it and you’re in','كلمة المرور الجديدة':'New password','تغيّرت كلمة المرور':'Password changed','اختر كلمة مرور غير القديمة':'Choose a password different from the old one','الرابط انتهى، اطلب رابط جديد':'This link has expired. Ask for a new one','رسائل كثيرة الحين، جرّب بعد ساعة':'Too many emails right now. Try again in an hour','ما فيه اتصال، تأكد من النت':'No connection. Check your internet','التسجيل يفتح قريب، رسائل التأكيد ما تفعّلت للحين':'Sign-up opens soon. Confirmation emails aren’t on yet','انتظر دقيقة وجرّب مرة ثانية':'Wait a minute and try again','هذا الإيميل مو إيميل صاحب المنصة':'This isn’t the platform owner’s email',
  'تفقّد إيميلك':'Check your email','رسلنا لك رابط تأكيد، افتحه وبيرجعك هنا تكمل التسجيل.':'We sent you a confirmation link. Open it and it brings you back here to finish.',
  'خطوة أخيرة':'One last step','وش تبغى تسوي؟':'What would you like to do?','أسجّل شركة جديدة':'Register a new company','وأكون مديرها، وتبدأ التجربة المجانية':'I’ll be its manager, and the free trial starts',
  'أنضم كفني':'Join as a technician','معي كود انضمام من المدير':'I have a join code from my manager','اسم الشركة':'Company name','مثال: شركة الأفق التجارية':'e.g. Al-Ofuq Trading Co.',
  'كود الانضمام':'Join code','اسمك':'Your name','اسمك الكامل':'Your full name','مثال: م. خالد':'e.g. Eng. Khalid','سجّل الشركة':'Register company','انضم':'Join',
  'هلا بك في بلاغ':'Welcome to Balagh','انضميت للفريق':'You joined the team',
  // التطبيق
  'المدير':'Manager','التنبيهات':'Alerts','البلاغات':'Requests','الفريق':'Team','التقارير':'Reports','حسابي':'My account','بلاغ جديد':'New request',
  'ضمن المهلة':'On time','متوسط الإنجاز':'Avg. resolution','يحتاج انتباهك':'Needs attention','مهامي':'My tasks','متاحة للاستلام':'Open to pick up',
  'ما فيه شي يحتاج انتباهك':'Nothing needs your attention','ما عليك مهام مفتوحة':'You have no open tasks','ما فيه بلاغات هنا':'No requests here',
  'المفتوحة':'Open','المتأخرة':'Late','الكل':'All','متاحة':'Available','أنجزتها':'Completed',
  'ابحث برقم البلاغ أو الموقع أو الفني':'Search by number, location or technician',
  'كل البلاغات مخلّصة، عافية عليكم':'All requests are done, great work','ما عليك شي الحين':'Nothing on your plate right now',
  'باركود البلاغات':'Request QR code','الموظفين يمسحونه ويرفعون بلاغاتهم':'Staff scan it to file their requests','بدون تطبيق ولا حساب.':'No app, no account.','ملصق للطباعة':'Printable poster','نسخ الرابط':'Copy link',
  'الفنيين':'Technicians','ما انضم أحد للحين. أرسل كود الانضمام لفنييك.':'Nobody has joined yet. Send the join code to your technicians.',
  'كود انضمام الفنيين':'Technician join code','الفني يسوي حساب في بلاغ ويدخل هذا الكود.':'Technicians create a Balagh account and enter this code.','نسخ الدعوة':'Copy invite','كود جديد':'New code',
  'الشركة والاشتراك':'Company & plan','الباقة':'Plan','ينتهي بعد':'Ends in','اشترك':'Subscribe',
  'كل البلاغات':'All requests','مكتملة':'Done','آخر ٧ أيام':'Last 7 days','حسب النوع':'By type','إنجاز الفنيين':'Technician output','متوسط وقت الإنجاز':'Avg. resolution time','ما فيه بيانات':'No data yet',
  'أنجزت':'Completed','مفتوحة عندي':'Open on me','فعّل التنبيهات':'Turn on alerts',
  'انتهت فترة الاشتراك':'Your plan has ended','الحساب موقوف':'Account suspended','جدّد الاشتراك عشان ترجع البلاغات تشتغل. بلاغاتك محفوظة.':'Renew your plan to reactivate requests. Your data is kept safe.','تواصل مع مدير شركتك.':'Contact your company manager.','تواصل للتجديد':'Contact us to renew',
  'التنبيهات شغالة':'Alerts are on','ما تفعّلت التنبيهات':'Alerts were not enabled','بيجيك صوت وتنبيه مع كل بلاغ جديد':'You’ll get a sound and alert with every new request','بيجيك تنبيه داخل التطبيق':'You’ll get in-app alerts',
  'انشال من الفريق':'Removed from the team','متأكد؟':'Sure?','متأكد؟ اضغط مرة ثانية':'Sure? Tap again','تغيّر الكود، القديم ما عاد يشتغل':'Code changed. The old one no longer works','انحفظ':'Saved','انحذف البلاغ':'Request deleted','البلاغ صار عندك':'The request is yours now',
  // التفاصيل
  'استلم البلاغ':'Pick up request','الفني':'Technician','بدون فني':'Unassigned','الموقع':'Location','مقدّم البلاغ':'Reported by','الجوال':'Phone','انفتح':'Opened','الموعد النهائي':'Deadline','السجل':'Log','أضف ملاحظة':'Add a note','ملاحظة':'Note','ما فيه سجل':'No log yet','صورة المشكلة':'Photo of the problem',
  // النموذج
  'وش المشكلة؟':'What’s the problem?','مثال: الطابعة ما تطبع':'e.g. Printer won’t print','النوع':'Type','الأولوية':'Priority','خلال ٣ أيام':'Within 3 days','خلال يوم':'Within 1 day','خلال ٤ ساعات':'Within 4 hours',
  'مثال: الاستقبال، الدور الثاني':'e.g. Reception, 2nd floor','جوالك (اختياري)':'Your phone (optional)','تفاصيل (اختياري)':'Details (optional)','صورة (اختياري)':'Photo (optional)',
  'صوّر المشكلة أو اختر صورة':'Take or choose a photo','تمت إضافة الصورة':'Photo added','ما قدرت أقرأ الصورة':'Couldn’t read the photo','إرسال البلاغ':'Send request',
  // الموظف والتتبع
  'الدعم الفني':'IT Support','ارفع بلاغك':'File a request','يوصل للفريق الحين، وتقدر تتابعه برقمه.':'It reaches the team now, and you can track it by number.','بلاغاتك السابقة':'Your previous requests',
  'الخدمة متوقفة مؤقتاً':'Service temporarily unavailable','الرابط غير صحيح':'Invalid link','تأكد من الباركود أو الرابط اللي وصلك.':'Check the QR code or link you received.',
  'وصل بلاغك':'Request received','رقم البلاغ':'Request number','احفظ الرقم، وتقدر تتابع حالته من الزر تحت.':'Keep the number. You can track its status with the button below.','تابع البلاغ':'Track request','رفع بلاغ ثاني':'File another request',
  'ما لقينا البلاغ':'Request not found','تأكد من الرقم.':'Check the number.','رفع بلاغ':'File a request',
  'وصل بلاغك وبيستلمه فني قريب':'Received. A technician will pick it up soon','الفني شغال على بلاغك':'A technician is working on it','البلاغ معلّق مؤقتاً، غالباً بانتظار قطعة':'On hold, most likely waiting for a part','انحلت المشكلة':'Solved',
  'بانتظار الإسناد':'Awaiting assignment','له':'Open for','انحل خلال':'Solved in',
  // الملصق
  'عندك مشكلة تقنية؟':'Got a tech problem?','امسح الباركود وارفع بلاغك خلال دقيقة':'Scan the code and file your request in a minute','بدون تطبيق · صوّر المشكلة · تابع بلاغك برقمه':'No app · snap the problem · track by number',
  'الطباعة ما تشتغل داخل المعاينة. افتح الرابط في المتصفح واطبع من هناك.':'Printing doesn’t work in the preview. Open the link in your browser and print from there.',
  // المالك
  'لوحة صاحب المنصة':'Platform owner panel','هذي اللوحة لمالك منصة بلاغ':'This panel is for the owner of Balagh','إذا أنت صاحب المنصة وأول مرة تدخل، اضغط الزر. بعدها تنقفل ولا أحد غيرك يقدر.':'If you own the platform and this is your first visit, tap the button. After that it locks and nobody else can.',
  'أنا صاحب المنصة':'I own this platform','المنصة لها مالك من قبل':'This platform already has an owner',
  'لوحة الاشتراكات':'Subscriptions','كل الشركات':'All companies','مدفوعة':'Paid','بالتجربة':'On trial','منتهية':'Expired','الشركات':'Companies','موقوف':'Suspended','منتهي':'Expired',
  '+ شهر':'+ Month','+ سنة':'+ Year','إيقاف':'Suspend','تفعيل':'Activate','تمدد شهر':'Extended 1 month','تمدد سنة':'Extended 1 year','تفعّلت':'Activated','توقفت':'Suspended',
  'ما سجّلت أي شركة للحين. أرسل رابط الصفحة التعريفية للعملاء.':'No company has signed up yet. Send the landing page link to customers.','رابط المنصة للعملاء':'Platform link for customers',
  // رسائل الخادم
  'سجّل دخول أول':'Please sign in first','حسابك مرتبط بجهة من قبل':'Your account already belongs to a company','كود الانضمام غير صحيح':'Invalid join code','الخدمة متوقفة لهذه الجهة':'Service is suspended for this company',
  'بلاغات كثيرة خلال وقت قصير، حاول بعد شوي':'Too many requests in a short time. Try again shortly','للمدير فقط':'Managers only','ما تقدر تحذف نفسك':'You can’t remove yourself','لصاحب المنصة فقط':'Platform owner only',
  'الإيميل أو كلمة المرور غلط':'Wrong email or password','الإيميل مسجّل من قبل، سجّل دخول':'Email already registered. Sign in instead','أكّد إيميلك أول من الرسالة اللي وصلتك':'Confirm your email first using the message we sent','كلمة المرور لازم ٦ خانات على الأقل':'Password must be at least 6 characters','صيغة الإيميل غلط':'Invalid email format',
  '3 س':'3 h','ثبّت التطبيق':'Install app','ثبّت التطبيق على جهازك':'Install the app on this device',
  'على الجوال والكمبيوتر':'On phone and computer','نفس الحساب ونفس البيانات، من أي جهاز.':'Same account, same data, on any device.','آيفون':'iPhone','أندرويد':'Android','ويندوز':'Windows',
  'من Safari: مشاركة ← إضافة إلى الشاشة الرئيسية.':'In Safari: Share → Add to Home Screen.','من Chrome: القائمة ← تثبيت التطبيق.':'In Chrome: menu → Install app.','من Edge أو Chrome: زر التثبيت في شريط العنوان، ويفتح كبرنامج.':'In Edge or Chrome: the install button in the address bar opens it as a program.',
  // بلّاغ — شخصية الدعم الفني (v3)
  'بلّاغ':'Balagh','أهلاً! أنا بلّاغ، أستلم بلاغاتك وأتابعها لين تنحل':'Hi! I’m Balagh — I receive your requests and follow them until they’re solved',
  'عندنا بلاغات متأخرة، خلّنا نلحق عليها':'We have late requests — let’s catch up','شغل نظيف! فيه بلاغات انحلت اليوم':'Clean work! Requests were solved today','كل شي تحت السيطرة، وأنا أتابع لك البلاغات':'Everything is under control — I’m watching your requests',
  'رابط التأكيد منتهي أو مستخدم من قبل':'This confirmation link has expired or was already used','تأكد إيميلك، سجّل دخول':'Email confirmed. Please sign in','البلاغ عند فني ثاني':'Another technician has this request','الفني مو من شركتك':'That technician is not in your company',
  // سجل البلاغ (يتخزن بالعربي)
  'انفتح البلاغ':'Request opened','بدأ العمل':'Work started','تم الإنجاز':'Completed','معلّق: بانتظار قطعة غيار':'On hold: waiting for a spare part','رجع جديد':'Back to new','انشال الإسناد':'Unassigned'
};
const RX = [
  [/^تم الإسناد إلى (.+)$/, m => 'Assigned to ' + m[1]],
  [/^استلمه (.+)$/, m => 'Picked up by ' + m[1]]
];
function t(s){ if (lang !== 'en' || s == null) return s; const k = String(s).trim(); if (EN[k]) return String(s).replace(k, EN[k]);
  for (const [r, f] of RX) { const m = k.match(r); if (m) return f(m); } return s; }
const L = (ar, en) => lang === 'en' ? en : ar;
const AR_RE = /[\u0600-\u06FF]/;
function tr(root){
  if (lang !== 'en' || !root) return;
  if (root.nodeType === 3) { fix(root); return; }
  if (root.nodeType !== 1 || /^(STYLE|SCRIPT)$/.test(root.tagName) || root.closest('[data-raw]')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => (n.parentNode && /^(STYLE|SCRIPT)$/.test(n.parentNode.nodeName)) || (n.parentElement && n.parentElement.closest('[data-raw]')) ? 2 : 1});
  let n; while ((n = w.nextNode())) fix(n);
  const els = root.querySelectorAll ? [root, ...root.querySelectorAll('[placeholder],[aria-label],[title],[alt]')] : [];
  els.forEach(e => { if (!e.getAttribute) return; for (const a of ['placeholder','aria-label','title','alt']) { const v = e.getAttribute(a); if (v && AR_RE.test(v)) { const x = t(v); if (x !== v) e.setAttribute(a, x); } } });
}
function fix(n){ const v = n.nodeValue; if (!v || !AR_RE.test(v)) return; if (n.parentElement && n.parentElement.closest('[data-raw]')) return; const x = t(v); if (x !== v) n.nodeValue = x; }
if (lang === 'en') {
  const mo = new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(tr); } });
  const start = () => { tr(document.body); mo.observe(document.body, {childList:true, subtree:true, characterData:true}); };
  if (document.body) start(); else addEventListener('DOMContentLoaded', start);
}
function setLang(l){ try { localStorage.setItem('balagh-lang', l); } catch(e) {} location.reload(); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lang]'); if (b) setLang(lang === 'en' ? 'ar' : 'en'); });
window.I18N = {lang, t, L, locale: lang === 'en' ? 'en-US' : 'ar-SA-u-ca-gregory-nu-latn', langBtn: (cls) => `<button class="lng ${cls || ''}" data-lang aria-label="${lang === 'en' ? 'العربية' : 'English'}">${lang === 'en' ? 'ع' : 'EN'}</button>`};
})();
