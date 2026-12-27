if(typeof AZ==='undefined'||typeof META==='undefined'||typeof TJ_MODS==='undefined'){
  document.getElementById('v').innerHTML='<div class="card" style="text-align:center;padding:24px"><b>ملفات البيانات ناقصة</b><p class="sub" style="margin-top:8px">تأكد من تحديث azkar.js و quran-data.js بجانب index.html</p></div>';
  throw new Error('Missing data files');
}
const E=String();
const IC={
home:`<svg class="ic" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 20Z"/><path d="M9.5 21.5V14h5v7.5"/></svg>`,
quran:`<svg class="ic" viewBox="0 0 24 24"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5A2.5 2.5 0 0 1 22 22Z"/></svg>`,
dhikr:`<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
tajweed:`<svg class="ic" viewBox="0 0 24 24"><path d="M12 3 2 8.5 12 14l10-5.5Z"/><path d="M6 11v5.5c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5V11"/></svg>`,
moon:`<svg class="ic" viewBox="0 0 24 24"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>`,
sun:`<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
mic:`<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3.5M8.5 21.5h7"/></svg>`,
eye:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
eyeOff:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M3 3l18 18"/><path d="M10.6 10.6a2.8 2.8 0 0 0 2.8 2.8"/><path d="M6.7 6.7C4.2 8.4 2 12 2 12s3.8 6.5 10 6.5c2.2 0 4.1-.7 5.7-1.7"/><path d="M14.3 5.8A10.7 10.7 0 0 1 22 12s-1.2 2.1-3.3 3.9"/></svg>`,
stepW:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>`,
stepA:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M11 6l-6 6 6 6"/><path d="M18 6l-6 6 6 6"/></svg>`,
back:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>`,
next:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>`,
up:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></svg>`,
down:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>`,
reset:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
copy:`<svg class="ic sm" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
edit:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
plus:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
trash:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>`,
vol:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
play:`<svg class="ic sm" viewBox="0 0 24 24"><polygon points="6,4 20,12 6,20"/></svg>`,
stop:`<svg class="ic sm" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
sliders:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`,
menu:`<svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
check:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>`,
x:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
pin:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>`,
paper:`<svg class="ic sm" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
bell:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>`,
bookmark:`<svg class="ic" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>`,
prayer:`<svg class="ic" viewBox="0 0 24 24"><path d="M4 20h16"/><path d="M6 20v-7a6 6 0 0 1 12 0v7"/><path d="M12 3v4"/></svg>`,
spark:`<svg class="ic" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>`,
shield:`<svg class="ic" viewBox="0 0 24 24"><path d="M12 3 4 6.5v5.5c0 5 3.4 8.8 8 10 4.6-1.2 8-5 8-10V6.5Z"/></svg>`,
alert:`<svg class="ic sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>`,
lantern:`<svg width="24" height="38" viewBox="0 0 36 56" fill="none"><line x1="18" y1="0" x2="18" y2="9" stroke="var(--gold)" stroke-width="1.6"/><circle cx="18" cy="11" r="2.2" stroke="var(--gold)" stroke-width="1.5"/><path d="M11 14h14l3.5 9-3.5 19H11L7.5 23 11 14Z" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.6"/><path d="M13 20h10v16H13z" fill="var(--gold)" fill-opacity=".26"/><path d="M10 42h16l-3 6H13l-3-6Z" stroke="var(--gold)" stroke-width="1.5"/></svg>`
};
const rosetteHTML=n=>`<span class="rosette"><svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="13.5" stroke="currentColor" stroke-width="1.3"/><path d="M18 2l2.6 3.6L25 4l.8 4.4L30 10l-1.5 4.2L32 18l-3.5 3.8L30 26l-4.2 1.6L25 32l-4.4-1.6L18 34l-2.6-3.6L11 32l-.8-4.4L6 26l1.5-4.2L4 18l3.5-3.8L6 10l4.2-1.6L11 4l4.4 1.6Z" stroke="currentColor" stroke-width="1"/></svg><span>${arNum(n)}</span></span>`;

const SEBHA_DEF=[
  ['سبحان الله',33],['الحمد لله',33],['الله أكبر',33],
  ['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',100],
  ['أستغفر الله العظيم وأتوب إليه',100],['سبحان الله وبحمده، سبحان الله العظيم',100],
  ['لا حول ولا قوة إلا بالله',33],['اللهم صلِّ وسلم على نبينا محمد',100]
];
const SHORT_DHIKRS=['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ','أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ','اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ','لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ','سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ'];

const OFFLINE_PAGES={};
Object.keys(OFFLINE_S).forEach(k=>{
  const sn=Number(k),s=OFFLINE_S[sn],pg=s.p;
  if(!OFFLINE_PAGES[pg])OFFLINE_PAGES[pg]={pg,j:s.j,hizb:pg===1?1:60,items:[]};
  s.a.forEach((txt,ai)=>OFFLINE_PAGES[pg].items.push({sn,sName:META[sn-1][0],ai,txt}));
});

let T='home',curMushafPg=1,qMode='recite',hideText=false,tarteelWordData=[],revealedMap={},playingKey=E;
let rec=null,wantRec=false,recPaused=false,committedTxt=E,curFinTxt=E,auA=null,auB=null,auTimer=null,azCat=null,sbIdx=null;
let tjModIdx=null,tjQuiz=null,mSearch=E,recSearch=E,lastReport=null,cityQuery=E,pgLoading=false,recStartGi=0;

let P={};try{P=JSON.parse(localStorage.getItem('sadaqa_v9')||'{}')}catch(e){}
if(!P.hifz)P.hifz={};if(!P.mPages)P.mPages={};if(!P.surahPg)P.surahPg={};if(!P.tf)P.tf={};
if(!P.customAz)P.customAz={};if(!P.customCats)P.customCats=[];if(!P.tjDone)P.tjDone={};
if(!P.customSb)P.customSb=[];if(!P.sbCnt)P.sbCnt={};
if(!P.loc)P.loc={type:'city',city:'Cairo',country:'Egypt',label:'القاهرة، مصر',method:5};
if(!P.notif)P.notif={on:false,morning:'06:00',evening:'16:30',interval:30,floatInApp:true,sendSys:true,sent:{},lastPing:0};
if(!P.set)P.set={font:'IBM Plex Sans Arabic',azSize:19,qSize:23,azBold:false,showReward:true,showTashkeel:true,autoHide:false,tapCard:false,countMode:'down',vibrate:true,paper:true,rc:0,rep:1,speed:1,gapless:true,listenReveal:true,autoJump:true};
if(P.set.paper===undefined)P.set.paper=true;if(P.set.gapless===undefined)P.set.gapless=true;
if(P.set.listenReveal===undefined)P.set.listenReveal=true;if(P.set.autoJump===undefined)P.set.autoJump=true;
const todayStr=()=>new Date().toISOString().slice(0,10);
if(P.azDate!==todayStr()){P.azDate=todayStr();P.azCnt={};P.wirdDone={};}
let CT=P.azCnt||{};
if(P.theme==='dark')document.body.classList.add('dark');

const sv=()=>{P.azDate=todayStr();P.azCnt=CT;try{localStorage.setItem('sadaqa_v9',JSON.stringify(P))}catch(e){}};
const applyPrefs=()=>{const s=P.set;document.documentElement.style.setProperty('--app-font',`'${s.font}',system-ui,sans-serif`);document.documentElement.style.setProperty('--az-size',s.azSize+'px');document.documentElement.style.setProperty('--az-weight',s.azBold?'700':'500');document.documentElement.style.setProperty('--q-size',s.qSize+'px');};
applyPrefs();

const $=s=>document.querySelector(s),arNum=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),p3=n=>String(n).padStart(3,'0');
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const stripTashkeel=t=>String(t).replace(/[\u064B-\u065F\u0670]/g,E);
const chips=(arr,cur,fn)=>`<div class="chips">${arr.map((x,i)=>`<button class="chip ${cur===i?'on':E}" onclick="${fn}(${i})">${esc(x)}</button>`).join(E)}</div>`;
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',3400)}
function toggleTheme(){P.theme=document.body.classList.toggle('dark')?'dark':'light';sv();render();}

// ═══ تنبيهات الأذكار والإشعارات الدورية العائمة ═══
function showInAppFloat(txt){
  if(!P.notif.floatInApp)return;
  let el=document.getElementById('floatAz');
  if(!el){el=document.createElement('div');el.id='floatAz';el.style.cssText='position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);width:calc(100% - 24px);max-width:680px;background:var(--card);border:1.5px solid var(--gold);border-radius:16px;padding:12px 14px;z-index:45;box-shadow:0 12px 32px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:space-between;gap:10px';document.body.appendChild(el);}
  el.style.display='flex';
  el.innerHTML=`<div style="flex:1"><div class="sub" style="color:var(--gold);font-weight:700">تذكير بالذكر</div><b style="font-size:15px">${esc(txt)}</b></div><div style="display:flex;gap:6px"><button class="btn g" style="padding:5px 10px" onclick="document.getElementById('floatAz').style.display='none'">سبّحت ✓</button><button class="btn" style="padding:5px 8px" onclick="document.getElementById('floatAz').style.display='none'">${IC.x}</button></div>`;
}
async function pushSysNotif(title,body,url,tag){
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  try{
    const reg=await navigator.serviceWorker?.ready;
    if(reg&&reg.showNotification){await reg.showNotification(title,{body,icon:'icon-512.png',badge:'icon-512.png',tag:tag||'sadaqa-dhikr',renotify:true,data:{url}});}
    else{const n=new Notification(title,{body,icon:'icon-512.png'});n.onclick=()=>{window.focus();if(url.includes('morning'))openAzCat('أذكار الصباح');else if(url.includes('evening'))openAzCat('أذكار المساء');else openAzCat('المسبحة الحرة');};}
  }catch(e){}
}
function sendAzNotif(type){
  const isMorn=type==='morning',title=isMorn?'موعد أذكار الصباح':'موعد أذكار المساء',body=isMorn?'اضغط هنا لفتح أذكار الصباح كاملة':'اضغط هنا لفتح أذكار المساء كاملة';
  if(P.notif.sendSys)pushSysNotif(title,body,'./index.html?az='+type,'az-'+type);
  showInAppFloat(body);
}
function triggerDhikrPing(){const d=SHORT_DHIKRS[Math.floor(Math.random()*SHORT_DHIKRS.length)];showInAppFloat(d);if(P.notif.sendSys)pushSysNotif('تذكير بذكر الله',d,'./index.html?az=morning','dhikr-ping');}
function checkNotifSchedule(){
  if(!P.notif.on)return;
  const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),td=todayStr();
  if(hm>=P.notif.morning&&hm<'12:00'&&P.notif.sent.m!==td){P.notif.sent.m=td;sv();sendAzNotif('morning');}
  if(hm>=P.notif.evening&&hm<'22:00'&&P.notif.sent.e!==td){P.notif.sent.e=td;sv();sendAzNotif('evening');}
  if(P.notif.interval>0){const el=(Date.now()-(P.notif.lastPing||0))/60000;if(el>=P.notif.interval){P.notif.lastPing=Date.now();sv();triggerDhikrPing();}}
}
setInterval(checkNotifSchedule,30000);

function openNotifModal(){
  const m=$('#modal');m.classList.add('open');
  const perm=('Notification' in window)?Notification.permission:'unsupported';
  const tog=(k,lbl)=>`<div class="s-item" style="margin-bottom:7px" onclick="P.notif['${k}']=!P.notif['${k}'];sv();openNotifModal()"><span>${lbl}</span><span class="pill" style="${P.notif[k]?E:'background:var(--card);color:var(--mu)'}">${P.notif[k]?'مفعّل':'معطّل'}</span></div>`;
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إعدادات إشعارات وتذكير الأذكار</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="az-reward" style="margin-bottom:10px">تظهر إشعارات أندرويد المنبثقة أعلى الشاشة أثناء استخدام الهاتف، وبضغطة واحدة تفتح أذكارك مباشرة. (أما الرسم المستمر فوق التطبيقات الأخرى فمتاح في التطبيقات الأصلية فقط لأسباب أمان أندرويد).</div>
    <div class="row" style="margin-bottom:10px"><span class="sub">إذن إشعارات النظام</span><span class="pill">${perm==='granted'?'مصرّح بها ✓':perm==='denied'?'مرفوضة من الإعدادات':'تحتاج تفعيل'}</span></div>
    <button class="btn g" style="width:100%;justify-content:center;margin-bottom:12px" onclick="enableNotifs()">${IC.bell} ${P.notif.on?'تحديث / السماح بالإشعارات':'تفعيل إشعارات الأذكار'}</button>
    ${tog('floatInApp','إظهار بطاقة ذكر عائمة داخل التطبيق')}
    ${tog('sendSys','إرسال إشعار منبثق على شاشة الهاتف')}
    <div class="row" style="margin-bottom:8px"><span class="sub">موعد أذكار الصباح</span><input type="time" class="inp" style="width:130px" value="${P.notif.morning}" onchange="P.notif.morning=this.value;sv()"></div>
    <div class="row" style="margin-bottom:10px"><span class="sub">موعد أذكار المساء</span><input type="time" class="inp" style="width:130px" value="${P.notif.evening}" onchange="P.notif.evening=this.value;sv()"></div>
    <div class="sub" style="margin-bottom:5px">التذكير الدوري بأذكار قصيرة</div>
    <div class="chips" style="margin-bottom:10px">${[[0,'إيقاف'],[15,'كل ١٥ د'],[30,'كل ٣٠ د'],[60,'كل ساعة'],[120,'كل ساعتين']].map(([v,l])=>`<button class="chip ${P.notif.interval===v?'on':E}" onclick="P.notif.interval=${v};P.notif.lastPing=Date.now();sv();openNotifModal()">${l}</button>`).join(E)}</div>
    <div class="row"><button class="btn" style="flex:1;justify-content:center" onclick="sendAzNotif('morning')">تجربة الصباح</button><button class="btn" style="flex:1;justify-content:center" onclick="sendAzNotif('evening')">تجربة المساء</button><button class="btn g" style="flex:1;justify-content:center" onclick="triggerDhikrPing()">ذكر عائم الآن</button></div>
  </div></div>`;
}
async function enableNotifs(){
  if(!('Notification' in window))return toast('الإشعارات غير مدعومة في هذا المتصفح');
  const r=await Notification.requestPermission();
  if(r==='granted'){P.notif.on=true;P.notif.lastPing=Date.now();sv();toast('تم تفعيل التنبيهات ✓');triggerDhikrPing();openNotifModal();}
  else toast('يرجى السماح بالإشعارات من إعدادات المتصفح/التطبيق');
}

// ═══ إدارة الأذكار والترتيب والمسبحة ═══
const getAzList=cat=>P.customAz[cat]||(AZ[cat]?AZ[cat]:[]);
const ensureEditableCat=cat=>{if(!P.customAz[cat])P.customAz[cat]=(AZ[cat]||[]).map(x=>[...x]);};
function moveAz(cat,idx,dir){
  ensureEditableCat(cat);const arr=P.customAz[cat],j=idx+dir;if(j<0||j>=arr.length)return;
  [arr[idx],arr[j]]=[arr[j],arr[idx]];
  const k1=cat+'_'+idx,k2=cat+'_'+j,v1=CT[k1]||0,v2=CT[k2]||0;
  if(v2)CT[k1]=v2;else delete CT[k1];if(v1)CT[k2]=v1;else delete CT[k2];sv();render();
}
function openAzEdit(cat,idx){
  const list=getAzList(cat),isNew=idx<0,cur=isNew?[E,E,1,E]:list[idx],m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>${isNew?'إضافة ذكر جديد':'تعديل الذكر'}</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="sub">عنوان الذكر</div><input id="azT" class="inp" style="margin:4px 0 10px" placeholder="مثال: دعاء الرزق" value="${esc(cur[0])}">
    <div class="sub">نص الذكر</div><textarea id="azB" class="inp" rows="4" style="margin:4px 0 10px;resize:vertical" placeholder="اكتب نص الذكر هنا…">${esc(cur[1])}</textarea>
    <div class="sub">عدد التكرار</div><input id="azC" type="number" min="1" class="inp" style="margin:4px 0 10px" value="${cur[2]||1}">
    <div class="sub">الفضل أو المصدر (اختياري)</div><input id="azR" class="inp" style="margin:4px 0 14px" placeholder="مثال: رواه مسلم" value="${esc(cur[3]||E)}">
    <div class="row"><button class="btn g" style="flex:1;justify-content:center" onclick="saveAzEdit('${esc(cat)}',${idx})">${IC.check} حفظ</button>${!isNew?`<button class="btn" style="color:var(--bad)" onclick="delAzItem('${esc(cat)}',${idx})">${IC.trash} حذف</button>`:E}</div>
  </div></div>`;
}
function saveAzEdit(cat,idx){
  const title=($('#azT').value||E).trim()||'ذكر',txt=($('#azB').value||E).trim(),cnt=Math.max(1,Number($('#azC').value)||1),rew=($('#azR').value||E).trim();
  if(!txt)return toast('يرجى كتابة نص الذكر');ensureEditableCat(cat);
  if(idx<0)P.customAz[cat].push([title,txt,cnt,rew]);else P.customAz[cat][idx]=[title,txt,cnt,rew];
  sv();closeModal();toast(idx<0?'تمت إضافة الذكر ✓':'تم حفظ التعديل ✓');render();
}
function delAzItem(cat,idx){ensureEditableCat(cat);P.customAz[cat].splice(idx,1);delete CT[cat+'_'+idx];sv();closeModal();toast('تم حذف الذكر');render();}
function resetAzToDefault(cat){delete P.customAz[cat];getAzList(cat).forEach((_,i)=>delete CT[cat+'_'+i]);sv();toast('تمت استعادة أذكار '+cat+' الأصلية');render();}
function openNewCatModal(){const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إضافة قسم أذكار خاص</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><input id="ncInp" class="inp" placeholder="اسم القسم (مثال: أذكاري الخاصة)"><button class="btn g" style="width:100%;justify-content:center;margin-top:10px" onclick="createCustomCat()">${IC.plus} إنشاء القسم</button></div>`;}
function createCustomCat(){const nm=($('#ncInp').value||E).replace(/['"\\]/g,E).trim();if(!nm)return;if(AZ[nm]||P.customCats.includes(nm))return toast('هذا القسم موجود بالفعل');P.customCats.push(nm);P.customAz[nm]=[];sv();closeModal();openAzCat(nm);toast('تم إنشاء القسم — أضف أذكارك الآن');}

const getSebhaList=()=>[...SEBHA_DEF,...P.customSb];
function openNewSebhaModal(){const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إضافة تسبيحة جديدة</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sub">نص الذكر أو التسبيح</div><input id="sbP" class="inp" style="margin:4px 0 10px" placeholder="مثال: أستغفر الله الذي لا إله إلا هو"><div class="sub">الهدف (٠ لمفتوح)</div><input id="sbT" type="number" min="0" class="inp" style="margin:4px 0 12px" value="33"><button class="btn g" style="width:100%;justify-content:center" onclick="addCustomSebha()">${IC.plus} إضافة</button></div>`;}
function addCustomSebha(){const ph=($('#sbP').value||E).trim(),tg=Math.max(0,Number($('#sbT').value)||0);if(!ph)return toast('يرجى كتابة نص التسبيح');P.customSb.push([ph,tg]);sv();closeModal();sbIdx=getSebhaList().length-1;toast('تمت الإضافة ✓');render();}

// ═══ محرك صفحات المصحف الكامل (١..٦٠٤) وحفظ حالة التسميع المؤقت ═══
const getMushafPage=pg=>P.mPages[pg]||OFFLINE_PAGES[pg]||null;
async function fetchMushafPage(pg){
  if(getMushafPage(pg))return getMushafPage(pg);
  pgLoading=true;if(!wantRec)render();
  try{
    const res=await fetch(`https://api.alquran.cloud/v1/page/${pg}/quran-uthmani`),d=await res.json();
    if(d.code!==200||!d.data||!d.data.ayahs)throw new Error();
    const items=d.data.ayahs.map(ay=>{
      const sn=ay.surah.number;let t=ay.text.trim();
      if(ay.numberInSurah===1&&sn!==1&&sn!==9){const pts=t.split(/\s+/);if(pts.length>4&&N(pts.slice(0,4).join(' '))==='بسم الله الرحمن الرحيم')t=pts.slice(4).join(' ');}
      return{sn,sName:META[sn-1][0],ai:ay.numberInSurah-1,txt:t};
    });
    const first=d.data.ayahs[0],obj={pg,j:first.juz||1,hizb:Math.ceil((first.hizbQuarter||1)/4),items};
    P.mPages[pg]=obj;sv();pgLoading=false;return obj;
  }catch(e){pgLoading=false;toast('هذه الصفحة تتطلب إنترنت في المرة الأولى ثم تُحفظ أوفلاين');return null;}
}
function buildPageWords(){
  const pObj=getMushafPage(curMushafPg);tarteelWordData=[];if(!pObj)return;
  let gi=0;pObj.items.forEach(it=>{it.txt.trim().split(/\s+/).forEach(tok=>{const forms=makeForms(tok);tarteelWordData.push({gi,sn:it.sn,ai:it.ai,tok,forms,isWord:Boolean(forms[0])});gi++;});});
}
function restorePausedForPage(pg){
  if(P.pausedRecite&&P.pausedRecite.pg===pg){
    revealedMap={...(P.pausedRecite.revealedMap||{})};
    lastReport=P.pausedRecite.lastReport||null;
    recPaused=Object.keys(revealedMap).length>0;
  }else{revealedMap={};lastReport=null;recPaused=false;}
}
function resetRecite(){
  revealedMap={};lastReport=null;recStartGi=0;recPaused=false;
  delete P.pausedRecite;sv();render();
}
async function openMushafPage(pg,goQ=true){
  pg=Math.max(1,Math.min(604,Number(pg)||1));closeModal();stopMic();stopA();
  if(!getMushafPage(pg)){const ok=await fetchMushafPage(pg);if(!ok){render();return;}}
  curMushafPg=pg;recStartGi=0;restorePausedForPage(pg);buildPageWords();
  if(goQ)T='quran';render();scrollTo(0,0);
}
async function openSurah(n,goQ=true){
  n=Number(n);closeModal();
  if(OFFLINE_S[n])return openMushafPage(OFFLINE_S[n].p,goQ);
  if(P.surahPg[n])return openMushafPage(P.surahPg[n],goQ);
  toast('جارٍ فتح سورة '+META[n-1][0]+'…');
  try{
    const r=await fetch(`https://api.alquran.cloud/v1/ayah/${n}:1/quran-uthmani`),d=await r.json();
    if(d.code===200&&d.data){P.surahPg[n]=d.data.page;sv();return openMushafPage(d.data.page,goQ);}
    throw new Error();
  }catch(e){toast('تأكد من الاتصال بالإنترنت لفتح هذه السورة');}
}
function flipPage(d){const np=curMushafPg+d;if(np>=1&&np<=604)openMushafPage(np,true);}
function saveKhatmahMark(){const pObj=getMushafPage(curMushafPg);if(!pObj||!pObj.items.length)return;P.khatmah={pg:curMushafPg,name:pObj.items[0].sName};sv();toast(`تم حفظ الختمة: صفحة ${arNum(curMushafPg)} (سورة ${pObj.items[0].sName})`);render();}
function resumeKhatmah(){if(P.khatmah)openMushafPage(P.khatmah.pg||1,true);}

// ═══ مواقيت الصلاة والتاريخ الهجري ═══
const locKey=()=>P.loc.type==='gps'?`${P.loc.lat.toFixed(2)}_${P.loc.lon.toFixed(2)}_${P.loc.method}`:`${P.loc.city}_${P.loc.country}_${P.loc.method}`;
let prayerData=(P.prayers&&P.prayers.date===todayStr()&&P.prayers.key===locKey())?P.prayers:null;
async function fetchPrayers(useGps){
  try{
    let url;
    if(useGps){
      if(!navigator.geolocation)return toast('تحديد الموقع غير مدعوم هنا');toast('جارٍ تحديد موقعك لحساب المواقيت…');
      const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{enableHighAccuracy:false,timeout:9000}));
      P.loc={type:'gps',lat:pos.coords.latitude,lon:pos.coords.longitude,label:'موقعي الحالي (GPS)',method:P.loc.method||5};sv();
      url=`https://api.aladhan.com/v1/timings/${Math.floor(Date.now()/1000)}?latitude=${P.loc.lat}&longitude=${P.loc.lon}&method=${P.loc.method}`;
    }else if(P.loc.type==='gps'){url=`https://api.aladhan.com/v1/timings/${Math.floor(Date.now()/1000)}?latitude=${P.loc.lat}&longitude=${P.loc.lon}&method=${P.loc.method}`;}
    else{url=`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(P.loc.city)}&country=${encodeURIComponent(P.loc.country)}&method=${P.loc.method}`;}
    const r=await fetch(url),j=await r.json();if(j.code!==200||!j.data)throw new Error();
    const tm=j.data.timings,clean=v=>String(v).replace(/\s*\(.*\)/,E).slice(0,5);
    prayerData={date:todayStr(),key:locKey(),label:P.loc.label,t:{Fajr:clean(tm.Fajr),Sunrise:clean(tm.Sunrise),Dhuhr:clean(tm.Dhuhr),Asr:clean(tm.Asr),Maghrib:clean(tm.Maghrib),Isha:clean(tm.Isha)}};
    P.prayers=prayerData;sv();if(useGps)toast('تم تحديث المواقيت حسب موقعك ✓');if(T==='home'&&typeof render==='function')render();
  }catch(e){if(useGps)toast('تعذّر الوصول للموقع — تأكد من تفعيل GPS أو اختر مدينتك');}
}
if(!prayerData)fetchPrayers(false);
function fmt12(hhmm){const [h,m]=String(hhmm).split(':').map(Number);return`${arNum((h%12)||12)}:${arNum(String(m).padStart(2,'0'))} ${h>=12?'م':'ص'}`;}
function nextPrayerInfo(){
  if(!prayerData)return null;
  const list=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']],now=new Date(),curM=now.getHours()*60+now.getMinutes();
  for(const [k,nm] of list){const [hh,mm]=prayerData.t[k].split(':').map(Number),m=hh*60+mm;if(m>curM){const diff=m-curM,dh=Math.floor(diff/60),dm=diff%60;return{k,nm,time:fmt12(prayerData.t[k]),left:(dh?`${arNum(dh)} س و `:'')+`${arNum(dm)} د`};}}
  return{k:'Fajr',nm:'الفجر',time:fmt12(prayerData.t.Fajr),left:'غداً'};
}
function openPrayerModal(){
  const m=$('#modal');m.classList.add('open');
  const methods=[[5,'الهيئة المصرية للمساحة'],[4,'أم القرى (مكة)'],[3,'رابطة العالم الإسلامي'],[8,'الخليج / الإمارات']];
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>موقع ومواقيت الصلاة</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <button class="btn g" style="width:100%;justify-content:center;padding:11px;margin-bottom:12px" onclick="closeModal();fetchPrayers(true)">${IC.pin} تحديد موقعي تلقائياً (GPS)</button>
    <div class="sub" style="margin-bottom:6px">أو اكتب اسم مدينتك بالإنجليزي (مثال: Cairo أو Zagazig)</div>
    <div class="row" style="margin-bottom:12px"><input id="cInp" class="inp" style="flex:1" placeholder="اسم المدينة بالإنجليزي…" value="${esc(cityQuery)}"><button class="btn" onclick="setCustomCity()">حفظ</button></div>
    <div class="sub" style="margin-bottom:6px">طريقة الحساب</div>
    <div class="chips" style="margin-bottom:10px">${methods.map(([id,nm])=>`<button class="chip ${P.loc.method===id?'on':E}" onclick="P.loc.method=${id};sv();prayerData=null;fetchPrayers(false);openPrayerModal()">${nm}</button>`).join(E)}</div>
    <div class="sub" style="margin-bottom:6px">مدن سريعة</div>
    <div class="grid">${CITIES.map(([lbl,c],i)=>`<div class="s-item" onclick="pickCity(${i})"><span>${esc(lbl)}</span>${P.loc.city===c&&P.loc.type==='city'?`<span class="pill">${IC.check}</span>`:E}</div>`).join(E)}</div>
  </div></div>`;
}
function pickCity(i){const [lbl,city,country,method]=CITIES[i];P.loc={type:'city',city,country,label:lbl,method};sv();prayerData=null;closeModal();fetchPrayers(false);toast('تم اختيار '+lbl);}
function setCustomCity(){const v=($('#cInp').value||E).trim();if(!v)return;P.loc={type:'city',city:v,country:E,label:v,method:P.loc.method||5};sv();prayerData=null;closeModal();fetchPrayers(false);toast('جارٍ جلب مواقيت '+v);}
function getHijriAndRamadan(){
  try{
    const now=new Date(),hFmt=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),gFmt=new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long',year:'numeric'}),pFmt=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'});
    let daysToRam=0;
    for(let d=0;d<360;d++){const dt=new Date(now.getTime()+d*86400000),pts=pFmt.formatToParts(dt),m=Number((pts.find(x=>x.type==='month')||{}).value||0),dy=Number((pts.find(x=>x.type==='day')||{}).value||0);if(m===9&&dy===1){daysToRam=d;break;}if(m===9&&d===0){daysToRam=0;break;}}
    let hj=hFmt.format(now);if(!hj.includes('هـ'))hj+=' هـ';
    return{hijri:hj,greg:gFmt.format(now),daysToRam};
  }catch(e){return{hijri:'١٧ رجب ١٤٤٨ هـ',greg:'٢٧ ديسمبر ٢٠٢٦',daysToRam:43};}
}
