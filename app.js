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
reset:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
copy:`<svg class="ic sm" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
edit:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
plus:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
trash:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>`,
vol:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
stop:`<svg class="ic sm" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
sliders:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`,
menu:`<svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
check:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>`,
x:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
pin:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>`,
bookmark:`<svg class="ic" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>`,
prayer:`<svg class="ic" viewBox="0 0 24 24"><path d="M4 20h16"/><path d="M6 20v-7a6 6 0 0 1 12 0v7"/><path d="M12 3v4"/></svg>`,
spark:`<svg class="ic" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>`,
shield:`<svg class="ic" viewBox="0 0 24 24"><path d="M12 3 4 6.5v5.5c0 5 3.4 8.8 8 10 4.6-1.2 8-5 8-10V6.5Z"/></svg>`,
alert:`<svg class="ic sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>`,
lantern:`<svg width="24" height="38" viewBox="0 0 36 56" fill="none"><line x1="18" y1="0" x2="18" y2="9" stroke="var(--gold)" stroke-width="1.6"/><circle cx="18" cy="11" r="2.2" stroke="var(--gold)" stroke-width="1.5"/><path d="M11 14h14l3.5 9-3.5 19H11L7.5 23 11 14Z" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.6"/><path d="M13 20h10v16H13z" fill="var(--gold)" fill-opacity=".26"/><path d="M10 42h16l-3 6H13l-3-6Z" stroke="var(--gold)" stroke-width="1.5"/></svg>`
};
const rosetteHTML=n=>`<span class="rosette"><svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="13.5" stroke="currentColor" stroke-width="1.3"/><path d="M18 2l2.6 3.6L25 4l.8 4.4L30 10l-1.5 4.2L32 18l-3.5 3.8L30 26l-4.2 1.6L25 32l-4.4-1.6L18 34l-2.6-3.6L11 32l-.8-4.4L6 26l1.5-4.2L4 18l3.5-3.8L6 10l4.2-1.6L11 4l4.4 1.6Z" stroke="currentColor" stroke-width="1"/></svg><span>${arNum(n)}</span></span>`;

let T='home',cs=1,curPg=0,surahPages=[],hideText=false,tarteelWordData=[],revealedMap={},playingKey=E;
let rec=null,wantRec=false,committedTxt=E,curFinTxt=E,au=null,azCat=null;
let tjModIdx=null,tjQuiz=null,mSearch=E,mFilter='all',recSearch=E,lastReport=null;
let sbPhrase='سبحان الله',sbTarget=33,sbCount=0,touchX=0,cityQuery=E;

let P={};try{P=JSON.parse(localStorage.getItem('sadaqa_v7')||'{}')}catch(e){}
if(!P.hifz)P.hifz={};if(!P.cache)P.cache={};if(!P.tf)P.tf={};if(!P.pg)P.pg={};
if(!P.customAz)P.customAz={};if(!P.customCats)P.customCats=[];if(!P.tjDone)P.tjDone={};
if(!P.loc)P.loc={type:'city',city:'Cairo',country:'Egypt',label:'القاهرة، مصر',method:5};
if(!P.set)P.set={font:'IBM Plex Sans Arabic',azSize:19,qSize:23,azBold:false,showReward:true,showTashkeel:true,autoHide:false,tapCard:false,countMode:'down',vibrate:true,rc:0};
const todayStr=()=>new Date().toISOString().slice(0,10);
if(P.azDate!==todayStr()){P.azDate=todayStr();P.azCnt={};P.wirdDone={};}
let CT=P.azCnt||{};
if(P.theme==='dark')document.body.classList.add('dark');

const sv=()=>{P.azDate=todayStr();P.azCnt=CT;try{localStorage.setItem('sadaqa_v7',JSON.stringify(P))}catch(e){}};
const applyPrefs=()=>{const s=P.set;document.documentElement.style.setProperty('--app-font',`'${s.font}',system-ui,sans-serif`);document.documentElement.style.setProperty('--az-size',s.azSize+'px');document.documentElement.style.setProperty('--az-weight',s.azBold?'700':'500');document.documentElement.style.setProperty('--q-size',s.qSize+'px');};
applyPrefs();

const $=s=>document.querySelector(s),arNum=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),p3=n=>String(n).padStart(3,'0');
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const stripTashkeel=t=>String(t).replace(/[\u064B-\u065F\u0670]/g,E);
const chips=(arr,cur,fn)=>`<div class="chips">${arr.map((x,i)=>`<button class="chip ${cur===i?'on':E}" onclick="${fn}(${i})">${esc(x)}</button>`).join(E)}</div>`;
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',3400)}
function toggleTheme(){P.theme=document.body.classList.toggle('dark')?'dark':'light';sv();render();}

const getAzList=cat=>P.customAz[cat]||(AZ[cat]?AZ[cat]:[]);
const ensureEditableCat=cat=>{if(!P.customAz[cat])P.customAz[cat]=(AZ[cat]||[]).map(x=>[...x]);};

function openAzEdit(cat,idx){
  const list=getAzList(cat),isNew=idx<0,cur=isNew?[E,E,1,E]:list[idx];
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>${isNew?'إضافة ذكر جديد':'تعديل الذكر'}</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="sub">عنوان الذكر</div><input id="azT" class="inp" style="margin:4px 0 10px" placeholder="مثال: دعاء الرزق" value="${esc(cur[0])}">
    <div class="sub">نص الذكر</div><textarea id="azB" class="inp" rows="4" style="margin:4px 0 10px;resize:vertical" placeholder="اكتب نص الذكر هنا…">${esc(cur[1])}</textarea>
    <div class="sub">عدد التكرار</div><input id="azC" type="number" min="1" class="inp" style="margin:4px 0 10px" value="${cur[2]||1}">
    <div class="sub">الفضل أو المصدر (اختياري)</div><input id="azR" class="inp" style="margin:4px 0 14px" placeholder="مثال: رواه مسلم" value="${esc(cur[3]||E)}">
    <div class="row">
      <button class="btn g" style="flex:1;justify-content:center" onclick="saveAzEdit('${esc(cat)}',${idx})">${IC.check} حفظ</button>
      ${!isNew?`<button class="btn" style="color:var(--bad)" onclick="delAzItem('${esc(cat)}',${idx})">${IC.trash} حذف</button>`:E}
    </div>
  </div></div>`;
}
function saveAzEdit(cat,idx){
  const title=($('#azT').value||E).trim()||'ذكر',txt=($('#azB').value||E).trim(),cnt=Math.max(1,Number($('#azC').value)||1),rew=($('#azR').value||E).trim();
  if(!txt)return toast('يرجى كتابة نص الذكر');
  ensureEditableCat(cat);
  if(idx<0)P.customAz[cat].push([title,txt,cnt,rew]);
  else P.customAz[cat][idx]=[title,txt,cnt,rew];
  sv();closeModal();toast(idx<0?'تمت إضافة الذكر ✓':'تم حفظ التعديل ✓');render();
}
function delAzItem(cat,idx){ensureEditableCat(cat);P.customAz[cat].splice(idx,1);delete CT[cat+'_'+idx];sv();closeModal();toast('تم حذف الذكر');render();}
function resetAzToDefault(cat){delete P.customAz[cat];getAzList(cat).forEach((_,i)=>delete CT[cat+'_'+i]);sv();toast('تمت استعادة أذكار '+cat+' الأصلية');render();}
function openNewCatModal(){
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إضافة قسم أذكار خاص</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div>
  <input id="ncInp" class="inp" placeholder="اسم القسم (مثال: أذكاري الخاصة أو أدعية الامتحان)">
  <button class="btn g" style="width:100%;justify-content:center;margin-top:10px" onclick="createCustomCat()">${IC.plus} إنشاء القسم</button></div>`;
}
function createCustomCat(){
  const nm=($('#ncInp').value||E).replace(/['"\\]/g,E).trim();if(!nm)return;
  if(AZ[nm]||P.customCats.includes(nm))return toast('هذا القسم موجود بالفعل');
  P.customCats.push(nm);P.customAz[nm]=[];sv();closeModal();openAzCat(nm);toast('تم إنشاء القسم — أضف أذكارك الآن');
}

const locKey=()=>P.loc.type==='gps'?`${P.loc.lat.toFixed(2)}_${P.loc.lon.toFixed(2)}_${P.loc.method}`:`${P.loc.city}_${P.loc.country}_${P.loc.method}`;
let prayerData=(P.prayers&&P.prayers.date===todayStr()&&P.prayers.key===locKey())?P.prayers:null;
async function fetchPrayers(useGps){
  try{
    let url;
    if(useGps){
      if(!navigator.geolocation)return toast('تحديد الموقع غير مدعوم هنا');
      toast('جارٍ تحديد موقعك لحساب المواقيت…');
      const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{enableHighAccuracy:false,timeout:9000}));
      P.loc={type:'gps',lat:pos.coords.latitude,lon:pos.coords.longitude,label:'موقعي الحالي (GPS)',method:P.loc.method||5};sv();
      url=`https://api.aladhan.com/v1/timings/${Math.floor(Date.now()/1000)}?latitude=${P.loc.lat}&longitude=${P.loc.lon}&method=${P.loc.method}`;
    }else if(P.loc.type==='gps'){url=`https://api.aladhan.com/v1/timings/${Math.floor(Date.now()/1000)}?latitude=${P.loc.lat}&longitude=${P.loc.lon}&method=${P.loc.method}`;}
    else{url=`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(P.loc.city)}&country=${encodeURIComponent(P.loc.country)}&method=${P.loc.method}`;}
    const r=await fetch(url),j=await r.json();if(j.code!==200||!j.data)throw new Error();
    const tm=j.data.timings,clean=v=>String(v).replace(/\s*\(.*\)/,E).slice(0,5);
    prayerData={date:todayStr(),key:locKey(),label:P.loc.label,t:{Fajr:clean(tm.Fajr),Sunrise:clean(tm.Sunrise),Dhuhr:clean(tm.Dhuhr),Asr:clean(tm.Asr),Maghrib:clean(tm.Maghrib),Isha:clean(tm.Isha)}};
    P.prayers=prayerData;sv();if(useGps)toast('تم تحديث المواقيت حسب موقعك ✓');if(T==='home')render();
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
  }catch(e){return{hijri:'١٤ رجب ١٤٤٨ هـ',greg:'٢٤ ديسمبر ٢٠٢٦',daysToRam:46};}
}

function getSurah(n){
  if(OFFLINE_S[n])return{n,name:META[n-1][0],a:OFFLINE_S[n].a,pg:OFFLINE_S[n].a.map(()=>OFFLINE_S[n].p),j:OFFLINE_S[n].j};
  if(P.cache[n])return{n,name:META[n-1][0],a:P.cache[n],pg:P.pg[n]||P.cache[n].map((_,i)=>Math.floor(i/8)+1),j:1};
  return null;
}
const isCached=n=>Boolean(OFFLINE_S[n]||P.cache[n]);
async function fetchSurah(n,silent){
  if(getSurah(n))return getSurah(n);if(!silent)toast('جارٍ تحميل سورة '+META[n-1][0]+'…');
  try{
    const res=await fetch(`https://api.alquran.cloud/v1/surah/${n}/editions/quran-uthmani,ar.muyassar`),d=await res.json();
    if(d.code!==200||!d.data||d.data.length<2)throw new Error();
    const ayahs=[],pgs=[];
    d.data[0].ayahs.forEach((ay,i)=>{let t=ay.text.trim();if(i===0&&n!==1&&n!==9){const pts=t.split(/\s+/);if(pts.length>4&&N(pts.slice(0,4).join(' '))==='بسم الله الرحمن الرحيم')t=pts.slice(4).join(' ');}ayahs.push(t);pgs.push(ay.page||1);});
    P.cache[n]=ayahs;P.pg[n]=pgs;P.tf[n]=d.data[1].ayahs.map(x=>x.text.trim());sv();
    return{n,name:META[n-1][0],a:ayahs,pg:pgs,j:d.data[0].ayahs[0]?.juz||1};
  }catch(e){if(!silent)toast('تأكد من الاتصال بالإنترنت لتحميل السورة');return null;}
}
function buildSurahPages(){
  const sObj=getSurah(cs)||getSurah(1);surahPages=[];if(!sObj)return;
  let cur=[],chars=0,curMushafPg=sObj.pg[0];
  sObj.a.forEach((txt,ai)=>{const mp=sObj.pg[ai];if(cur.length&&((mp!==curMushafPg)||(chars+txt.length>620)||(cur.length>=10))){surahPages.push({mPage:curMushafPg,ayahs:cur});cur=[];chars=0;curMushafPg=mp;}cur.push(ai);chars+=txt.length;});
  if(cur.length)surahPages.push({mPage:curMushafPg,ayahs:cur});
  if(curPg>=surahPages.length)curPg=0;buildPageWords();
}
function buildPageWords(){
  const sObj=getSurah(cs)||getSurah(1);tarteelWordData=[];if(!sObj||!surahPages[curPg])return;
  let gi=0;surahPages[curPg].ayahs.forEach(ai=>{sObj.a[ai].trim().split(/\s+/).forEach(tok=>{const forms=makeForms(tok);tarteelWordData.push({gi,ai,tok,forms,isWord:Boolean(forms[0])});gi++;});});
}
async function openSurah(n,goQ=true){n=Number(n);closeModal();stopMic();if(!getSurah(n)){const ok=await fetchSurah(n);if(!ok)return;}cs=n;curPg=0;revealedMap={};lastReport=null;buildSurahPages();if(goQ)T='quran';render();scrollTo(0,0);}
function flipPage(delta){const np=curPg+delta;if(np<0||np>=surahPages.length)return;stopMic();curPg=np;revealedMap={};lastReport=null;buildPageWords();render();scrollTo(0,0);}

const cleanBase=t=>String(t).replace(/[\u064B-\u065F\u06D6-\u06ED\u0640\u06E5\u06E6]/g,E).replace(/ءا/g,'ا').replace(/[ٱأإآ]/g,'ا').replace(/[ؤئء]/g,'ء').replace(/ى/g,'ي').replace(/ة/g,'ه');
const N=t=>cleanBase(t).replace(/\u0670/g,E).replace(/[^\u0621-\u064A ]/g,E).trim();
function makeForms(tok){const f1=cleanBase(tok).replace(/\u0670/g,E).replace(/[^\u0621-\u064A]/g,E);if(!f1)return[E];const f2=cleanBase(tok).replace(/\u0670/g,'ا').replace(/[^\u0621-\u064A]/g,E),f3=f1.endsWith('ت')?f1.slice(0,-1)+'ه':f1,f4=f1.replace(/^يايها$/,'ياايها').replace(/^هؤلاء$/,'هاولاء');return[...new Set([f1,f2,f3,f4])];}
const ttsText=t=>String(t).replace(/[\u06D6-\u06ED]/g,E).replace(/ٱ/g,'ا').replace(/(رحم|إل|ه|ذ|لك)([\u064E-\u0652]*)\u0670/g,'$1$2').replace(/\u0670/g,'ا');
function lev(a,b){const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]?1:0));return d[a.length][b.length]}
const simStr=(a,b)=>a===b||(a.length>=3&&b.length>=3&&lev(a,b)<=1)||(a.length>=6&&b.length>=6&&lev(a,b)<=2),sim=(exp,sp)=>exp.forms.some(f=>simStr(f,sp));
function alignDetailed(e,s){
  const n=e.length,m=s.length,d=[...Array(n+1)].map(()=>Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)d[i][j]=sim(e[i],s[j])?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
  const ok=Array(n).fill(false),matchedJ=Array(n).fill(-1);let i=0,j=0;
  while(i<n&&j<m){
    if(sim(e[i],s[j])&&d[i][j]===d[i+1][j+1]+1){ok[i]=true;matchedJ[i]=j;i++;j++;}
    else if(i<n&&j+1<m&&sim(e[i],s[j]+s[j+1])){ok[i]=true;matchedJ[i]=j;i++;j+=2;}
    else if(i+1<n&&simStr(e[i].forms[0]+e[i+1].forms[0],s[j])){ok[i]=true;ok[i+1]=true;matchedJ[i]=j;matchedJ[i+1]=j;i+=2;j++;}
    else if(d[i+1][j]>=d[i][j+1])i++;else j++;
  }
  return{ok,matchedJ};
}
function setLiveStatus(msg){const lb=$('#liveBar');if(!lb)return;if(!msg){lb.style.display='none';return;}lb.style.display='flex';lb.innerHTML=`${IC.mic}<span>${esc(msg)}</span>`;}
function stopMic(){wantRec=false;if(rec){try{rec.stop()}catch(e){}rec=null;}document.querySelectorAll('.fab-mic.rec').forEach(b=>b.classList.remove('rec'));setLiveStatus(E);}
function buildMistakeReport(realWords,okArr,matchedJ,spoken){
  const lastOk=okArr.lastIndexOf(true);if(lastOk<0)return null;
  const span=lastOk+1,mistakes=[];let okCount=0;
  for(let k=0;k<span;k++){if(okArr[k]){okCount++;continue;}let prevJ=-1,nextJ=spoken.length;for(let p=k-1;p>=0;p--)if(matchedJ[p]>=0){prevJ=matchedJ[p];break;}for(let q=k+1;q<span;q++)if(matchedJ[q]>=0){nextJ=matchedJ[q];break;}mistakes.push({tok:realWords[k].tok,ai:realWords[k].ai,heard:spoken.slice(prevJ+1,nextJ).join(' ')||'سقطت أثناء التلاوة'});}
  return{pct:Math.round(okCount*100/span),total:span,ok:okCount,mistakes};
}
function savePageProgress(){P.hifz[cs]=P.hifz[cs]||{};if(!surahPages[curPg])return;surahPages[curPg].ayahs.forEach(ai=>{const ws=tarteelWordData.filter(w=>w.ai===ai&&w.isWord),okC=ws.filter(w=>revealedMap[w.gi]==='ok').length;if(ws.length&&okC>0)P.hifz[cs][ai]=Math.max(P.hifz[cs][ai]||0,Math.round(okC*100/ws.length));});sv();}
function startSpeechSession(btn,realWords,sessionInfo){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition,isMob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  curFinTxt=E;rec=new SR();rec.lang='ar-SA';rec.continuous=!isMob;rec.interimResults=true;rec.maxAlternatives=3;
  rec.onaudiostart=()=>setLiveStatus('الميكروفون مفتوح — ابدأ التلاوة بوضوح…');
  rec.onspeechstart=()=>setLiveStatus('جارٍ الاستماع وتصحيح التلاوة…');
  rec.onresult=e=>{
    let fin=E,intr=E,altFin=E;
    for(let i=0;i<e.results.length;i++){const res=e.results[i],tr=res[0].transcript;if(res.isFinal){fin+=' '+tr;for(let a=1;a<res.length;a++)altFin+=' '+res[a].transcript;}else intr+=' '+tr;}
    curFinTxt=fin.trim();const fullTxt=(committedTxt+' '+fin+' '+intr).trim();setLiveStatus(fullTxt||'جارٍ الاستماع…');
    const spoken=N(fullTxt).split(/\s+/).filter(Boolean);if(!spoken.length)return;
    const expSlice=realWords.slice(0,Math.min(realWords.length,spoken.length+8));
    let {ok,matchedJ}=alignDetailed(expSlice,spoken);
    if(altFin.trim()){const altSpoken=N((committedTxt+' '+altFin+' '+intr)).split(/\s+/).filter(Boolean),altRes=alignDetailed(expSlice,altSpoken);ok=ok.map((v,idx)=>v||altRes.ok[idx]);}
    const lastOk=ok.lastIndexOf(true);
    if(lastOk>=0){for(let k=0;k<=lastOk;k++){const w=expSlice[k],st=ok[k]?'ok':'err';revealedMap[w.gi]=st;const el=document.getElementById('mw_'+w.gi);if(el)el.className='mw '+st;}sessionInfo.last={expSlice,ok,matchedJ,spoken};}
  };
  rec.onerror=e=>{if(e.error==='no-speech'||e.error==='aborted')return;wantRec=false;const m={'not-allowed':'تم رفض إذن الميكروفون.','service-not-allowed':'التعرف الصوتي يتطلب Chrome على رابط HTTPS.','audio-capture':'تعذّر العثور على ميكروفون.','network':'التعرف الصوتي يحتاج اتصالاً بالإنترنت.'};toast(m[e.error]||'تعذّر التسجيل: '+e.error);};
  rec.onend=()=>{if(curFinTxt){committedTxt=(committedTxt+' '+curFinTxt).trim();curFinTxt=E;}rec=null;if(wantRec){setTimeout(()=>{if(wantRec)startSpeechSession(btn,realWords,sessionInfo);},110);return;}btn.classList.remove('rec');setLiveStatus(E);savePageProgress();if(sessionInfo.last){const {expSlice,ok,matchedJ,spoken}=sessionInfo.last;lastReport=buildMistakeReport(expSlice,ok,matchedJ,spoken);if(lastReport&&lastReport.mistakes.length)toast(`الدقة ${arNum(lastReport.pct)}% — اضغط "الأخطاء" للتفاصيل`);else if(lastReport)toast('ما شاء الله! تلاوة متقنة ١٠٠٪');}render();};
  try{rec.start();}catch(e){wantRec=false;rec=null;btn.classList.remove('rec');setLiveStatus(E);toast('تعذّر تشغيل الميكروفون هنا');}
}
async function toggleTarteelMic(btn){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)return toast('التعرف الصوتي غير مدعوم هنا — افتح الصفحة في Google Chrome');
  if(wantRec||rec){wantRec=false;if(rec)try{rec.stop()}catch(e){}return;}
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){try{const st=await navigator.mediaDevices.getUserMedia({audio:true});st.getTracks().forEach(t=>t.stop());}catch(err){return toast(location.protocol==='file:'?'الميكروفون محجوب على file:// — افتح عبر HTTPS':'يرجى السماح بإذن الميكروفون');}}
  if(!tarteelWordData.length)buildPageWords();
  let ss=tarteelWordData.findIndex(w=>w.isWord&&!revealedMap[w.gi]);if(ss<0){revealedMap={};ss=0;render();}
  const realWords=tarteelWordData.slice(ss).filter(w=>w.isWord);
  committedTxt=E;curFinTxt=E;lastReport=null;wantRec=true;const fab=document.querySelector('.fab-mic')||btn;fab.classList.add('rec');setLiveStatus('جارٍ تهيئة الميكروفون…');startSpeechSession(fab,realWords,{last:null});
}
function openReportModal(){if(!lastReport)return;const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>تقرير تصحيح التلاوة (الدقة ٪${arNum(lastReport.pct)})</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">${lastReport.mistakes.length===0?'<div class="card" style="text-align:center;color:var(--em)"><b>تلاوة صحيحة بالكامل بدون أي أخطاء</b></div>':lastReport.mistakes.map(ms=>`<div class="card" style="padding:12px"><div class="row"><div><span class="sub">الكلمة الصحيحة:</span> <b style="color:var(--em);font-size:18px">${esc(ms.tok)}</b> <span class="pill">آية ${arNum(ms.ai+1)}</span></div><button class="btn g" onclick="playAyah(${cs},${ms.ai},${P.set.rc},false)">${IC.vol} استماع</button></div><div class="sub" style="margin-top:6px">ما سُمع منك: <b style="color:var(--bad)">${esc(ms.heard)}</b></div></div>`).join(E)}</div></div>`;}
function revealNextWord(){if(!hideText){hideText=true;revealedMap={};render();return;}const next=tarteelWordData.find(w=>w.isWord&&!revealedMap[w.gi]);if(!next)return toast('تم كشف الصفحة كاملة');revealedMap[next.gi]='ok';const el=document.getElementById('mw_'+next.gi);if(el)el.className='mw ok';else render();}
function revealNextAyah(){if(!hideText){hideText=true;revealedMap={};render();return;}const next=tarteelWordData.find(w=>w.isWord&&!revealedMap[w.gi]);if(!next)return toast('تم كشف الصفحة كاملة');tarteelWordData.filter(w=>w.ai===next.ai&&w.isWord).forEach(w=>revealedMap[w.gi]='ok');render();}
function toggleHideMode(){hideText=!hideText;if(hideText){revealedMap={};lastReport=null;}render();}

function stopA(){if(au){au.onended=au.onerror=null;au.pause();au=null}speechSynthesis.cancel();if(playingKey){playingKey=E;render();}}
function playAyah(sn,ayIdx,recIdx=P.set.rc,chain=true){
  stopA();playingKey=`${sn}_${ayIdx}_${recIdx}`;render();
  au=new Audio(`https://everyayah.com/data/${REC[recIdx][1]}/${p3(sn)}${p3(ayIdx+1)}.mp3`);
  au.onended=()=>{if(chain&&ayIdx+1<META[sn-1][1])playAyah(sn,ayIdx+1,recIdx,true);else{playingKey=E;render();}};
  au.onerror=()=>{const sObj=getSurah(sn);playingKey=E;render();if(sObj&&sObj.a[ayIdx]){const sp=new SpeechSynthesisUtterance(ttsText(sObj.a[ayIdx]));sp.lang='ar-SA';sp.rate=.82;speechSynthesis.speak(sp);}else toast('تأكد من الاتصال بالإنترنت لتشغيل الصوت');};
  au.play().catch(()=>au.onerror());
}
function openReciterModal(){const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><b>اختر القارئ (${arNum(REC.length)} قارئاً)</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><input class="inp" placeholder="ابحث باسم القارئ…" value="${esc(recSearch)}" oninput="recSearch=this.value;renderRecList()"><div class="sheet-body" id="rList" style="margin-top:8px"></div></div>`;renderRecList();}
function renderRecList(){const q=N(recSearch),el=$('#rList');if(!el)return;el.innerHTML=REC.map((r,i)=>({name:r[0],i})).filter(x=>!q||N(x.name).includes(q)).map(x=>`<div class="s-item" style="margin-bottom:7px;${P.set.rc===x.i?'border-color:var(--em)':E}" onclick="pickReciter(${x.i})"><span>${esc(x.name)}</span>${P.set.rc===x.i?`<span class="pill">${IC.check}</span>`:E}</div>`).join(E);}
function pickReciter(i){P.set.rc=i;sv();closeModal();toast('تم اختيار '+REC[i][0]);if(playingKey){const [sn,ay]=playingKey.split('_').map(Number);playAyah(sn,ay,i,true);}else render();}

function updSet(k,v){P.set[k]=v;applyPrefs();sv();render();openSettings();}
function openSettings(){
  const s=P.set,m=$('#modal');m.classList.add('open');
  const fonts=[['IBM Plex Sans Arabic','حديث متناسق'],['Noto Naskh Arabic','نسخ عربي'],['Amiri','أميري قرآني'],['Cairo','كايرو']];
  const tog=(k,lbl)=>`<div class="s-item" style="margin-bottom:7px" onclick="updSet('${k}',!P.set['${k}'])"><span>${lbl}</span><span class="pill" style="${s[k]?E:'background:var(--card);color:var(--mu)'}">${s[k]?'مفعّل':'معطّل'}</span></div>`;
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إعدادات الخط والأذكار والمصحف</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="sub" style="margin-bottom:6px">نوع الخط العام (للمصحف والأذكار)</div>
    <div class="grid" style="margin:0 0 12px">${fonts.map(([f,l])=>`<button class="btn ${s.font===f?'g':E}" style="justify-content:center;font-family:'${f}',sans-serif" onclick="updSet('font','${f}')">${l}</button>`).join(E)}</div>
    <div class="row" style="margin-bottom:10px"><span class="sub">حجم خط الأذكار</span><div style="display:flex;gap:6px;align-items:center"><button class="btn" onclick="updSet('azSize',Math.max(15,P.set.azSize-1))">-</button><span class="pill">${arNum(s.azSize)}</span><button class="btn" onclick="updSet('azSize',Math.min(28,P.set.azSize+1))">+</button></div></div>
    <div class="row" style="margin-bottom:12px"><span class="sub">حجم خط المصحف</span><div style="display:flex;gap:6px;align-items:center"><button class="btn" onclick="updSet('qSize',Math.max(18,P.set.qSize-1))">-</button><span class="pill">${arNum(s.qSize)}</span><button class="btn" onclick="updSet('qSize',Math.min(32,P.set.qSize+1))">+</button></div></div>
    <div class="sub" style="margin-bottom:6px">تخصيص الأذكار</div>
    ${tog('azBold','خط عريض للأذكار')}${tog('showTashkeel','إظهار التشكيل في الأذكار')}${tog('showReward','إظهار الفضل والمصدر تحت الذكر')}${tog('autoHide','إخفاء الذكر تلقائياً بعد تمامه')}${tog('tapCard','الضغط على أي مكان في الكارت للعدّ')}${tog('vibrate','اهتزاز لطيف عند العدّ')}
    <div class="s-item" style="margin-bottom:12px" onclick="updSet('countMode',P.set.countMode==='down'?'up':'down')"><span>نمط العدّاد</span><span class="pill">${s.countMode==='down'?'تنازلي (المتبقي)':'تصاعدي (١/٣)'}</span></div>
    <div class="s-item" onclick="openReciterModal()"><span>القارئ: <b>${esc(REC[s.rc][0])}</b></span><span class="pill">تغيير (${arNum(REC.length)})</span></div>
  </div></div>`;
}

async function openAyahSheet(sn,ai){
  const sObj=getSurah(sn);if(!sObj)return;
  if(!P.tf[sn]){try{const r=await fetch(`https://api.alquran.cloud/v1/surah/${sn}/ar.muyassar`),d=await r.json();if(d.code===200){P.tf[sn]=d.data.ayahs.map(x=>x.text.trim());sv();}}catch(e){}}
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><span class="pill">سورة ${esc(sObj.name)} · آية ${arNum(ai+1)}</span><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body"><div style="font-size:21px;font-weight:500;line-height:2;text-align:center;padding:8px 4px">${esc(sObj.a[ai])} ${rosetteHTML(ai+1)}</div><div style="display:flex;gap:8px;justify-content:center;margin:10px 0"><button class="btn g" onclick="playAyah(${sn},${ai},${P.set.rc},true);closeModal()">${IC.vol} استماع من هنا</button><button class="btn" onclick="copyText(${ai},${sn})">${IC.copy} نسخ الآية</button></div><div class="az-reward"><b>التفسير الميسر:</b> ${esc((P.tf[sn]&&P.tf[sn][ai])||'التفسير يتطلب اتصالاً بالإنترنت في المرة الأولى لهذه السورة.')}</div></div></div>`;
}
function copyText(idx,sn){let txt=E;if(typeof sn==='number'){const s=getSurah(sn);txt=s?s.a[idx]:E;}else if(typeof sn==='string'){txt=getAzList(sn)[idx][1];}else txt=STORIES[idx].body;if(!txt)return;if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('تم النسخ إلى الحافظة')).catch(()=>fallbackCopy(txt));else fallbackCopy(txt);}
function fallbackCopy(txt){try{const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('تم النسخ إلى الحافظة');}catch(e){toast('تعذّر النسخ');}}
function openSurahModal(){renderSurahModal();}
function closeModal(){$('#modal').classList.remove('open');}
function renderSurahModal(){const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><b style="font-size:16px">فهرس المصحف الشريف (١١٤ سورة)</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><input class="inp" placeholder="ابحث باسم السورة أو رقمها…" value="${esc(mSearch)}" oninput="mSearch=this.value;renderSurahList()"><div class="chips" style="margin:6px 0">${[['all','الكل'],['cached','متاح أوفلاين'],['juz30','جزء عمّ'],['makki','مكية'],['madani','مدنية']].map(([k,l])=>`<button class="chip ${mFilter===k?'on':E}" onclick="mFilter='${k}';renderSurahModal()">${l}</button>`).join(E)}</div><div class="sheet-body" id="sList"></div></div>`;renderSurahList();}
function renderSurahList(){const q=N(mSearch),list=META.map((it,idx)=>({n:idx+1,name:it[0],c:it[1],mad:it[2],cached:isCached(idx+1)})).filter(s=>(!q||N(s.name).includes(q)||String(s.n)===mSearch.trim())&&(mFilter==='all'||(mFilter==='cached'&&s.cached)||(mFilter==='makki'&&!s.mad)||(mFilter==='madani'&&s.mad)||(mFilter==='juz30'&&s.n>=78)));const el=$('#sList');if(!el)return;el.innerHTML=`<div class="grid">${list.map(s=>`<div class="s-item" onclick="openSurah(${s.n},true)"><div style="display:flex;align-items:center;gap:9px"><span class="pill gold">${arNum(s.n)}</span><div><b style="font-size:14px">${esc(s.name)}</b><div class="sub" style="font-size:11px">${s.mad?'مدنية':'مكية'} · ${arNum(s.c)}</div></div></div><span class="sub">${s.cached?IC.check:'تحميل'}</span></div>`).join(E)}</div>`;}
function openStory(idx){const st=STORIES[idx],m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><span class="pill gold">${IC[st.ic]} ${esc(st.title)}</span><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><p style="font-size:18px;font-weight:500;line-height:2;padding:12px 4px">${esc(st.body)}</p><div style="display:flex;gap:8px;margin-top:10px"><button class="btn g" onclick="${st.surah?`openSurah(${st.surah},true)`:`closeModal();openAzCat('${st.az}')`}">${esc(st.actionLabel)}</button><button class="btn" onclick="copyText(${idx})">${IC.copy} نسخ</button></div></div>`;}
const surahBannerSVG=name=>`<div class="surah-frame"><svg viewBox="0 0 600 64" preserveAspectRatio="none"><rect x="3" y="4" width="594" height="56" rx="14" fill="var(--card2)" stroke="var(--gold)" stroke-width="1.6"/><rect x="9" y="9" width="582" height="46" rx="10" fill="none" stroke="var(--gold)" stroke-opacity=".42" stroke-width="1"/><circle cx="34" cy="32" r="14" fill="none" stroke="var(--gold)" stroke-width="1.3"/><circle cx="34" cy="32" r="5" fill="var(--gold)" fill-opacity=".35"/><circle cx="566" cy="32" r="14" fill="none" stroke="var(--gold)" stroke-width="1.3"/><circle cx="566" cy="32" r="5" fill="var(--gold)" fill-opacity=".35"/></svg><div class="surah-frame-txt">سُورَةُ ${esc(name)}</div></div>`;

function startModQuiz(mIdx){const mod=TJ_MODS[mIdx];tjQuiz={mode:'mod',mIdx,title:mod.title,qs:mod.quiz,idx:0,ans:null,score:0,wrongMods:[]};render();scrollTo(0,0);}
function startFinalQuiz(){tjQuiz={mode:'final',mIdx:-1,title:'الاختبار النهائي الشامل في التجويد',qs:TJ_FINAL,idx:0,ans:null,score:0,wrongMods:[]};render();scrollTo(0,0);}
function pickQuizOpt(oi){
  if(!tjQuiz||tjQuiz.ans!==null)return;
  tjQuiz.ans=oi;
  const q=tjQuiz.qs[tjQuiz.idx];
  if(oi===q.ans)tjQuiz.score++;
  else if(q.mod&&!tjQuiz.wrongMods.includes(q.mod))tjQuiz.wrongMods.push(q.mod);
  render();
}
function nextQuizStep(){
  if(tjQuiz.idx+1<tjQuiz.qs.length){tjQuiz.idx++;tjQuiz.ans=null;}
  else{
    tjQuiz.done=true;
    if(tjQuiz.mode==='mod'){const pct=Math.round(tjQuiz.score*100/tjQuiz.qs.length);P.tjDone[TJ_MODS[tjQuiz.mIdx].id]=Math.max(P.tjDone[TJ_MODS[tjQuiz.mIdx].id]||0,pct);sv();}
  }
  render();scrollTo(0,0);
}

function openAzCat(cat){azCat=cat;T='adhkar';stopMic();render();scrollTo(0,0);}
function tapAz(k,t){CT[k]=Math.min(t,(CT[k]||0)+1);if(P.set.vibrate&&navigator.vibrate)try{navigator.vibrate(12)}catch(e){}sv();render();}
function tapSebha(){sbCount++;if(P.set.vibrate&&navigator.vibrate)try{navigator.vibrate(10)}catch(e){}render();}
function handleSwipe(dx){if(Math.abs(dx)<55)return;if(dx>0)flipPage(1);else flipPage(-1);}

function render(){
  const isDark=document.body.classList.contains('dark'),nv=[['home',IC.home,'أذكاري'],['quran',IC.quran,'المصحف'],['adhkar',IC.dhikr,'الأذكار'],['tajweed',IC.tajweed,'التجويد']];
  $('#nav').innerHTML=nv.map(([k,ic,l])=>`<button class="${T===k?'on':E}" onclick="go('${k}')">${ic}<span>${l}</span></button>`).join(E);
  let h=E,dock=E;

  if(T==='home'){
    const {hijri,greg,daysToRam}=getHijriAndRamadan(),hr=new Date().getHours(),greet=hr<12?'صباح الخير':'مساء الخير',mainAzKey=hr<15?'أذكار الصباح':'أذكار المساء';
    const np=nextPrayerInfo(),mainArr=getAzList(mainAzKey),prArr=getAzList('أذكار الصلاة'),slArr=getAzList('أذكار النوم والاستيقاظ');
    const tasks=[
      {title:mainAzKey,sub:'حصنك اليومي الكامل',ic:hr<15?IC.sun:IC.moon,done:mainArr.length>0&&mainArr.every((_,i)=>(CT[mainAzKey+'_'+i]||0)>=mainArr[i][2]),fn:`openAzCat('${mainAzKey}')`},
      {title:'سورة الملك',sub:'ثلاثون آية شفعت لرجل حتى غفر له',ic:IC.quran,done:Boolean(P.wirdDone&&P.wirdDone.mulk),fn:`P.wirdDone=P.wirdDone||{};P.wirdDone.mulk=1;sv();openSurah(67,true)`},
      {title:'أذكار الصلاة',sub:'من الاستفتاح حتى ما بعد السلام',ic:IC.prayer,done:prArr.length>0&&prArr.every((_,i)=>(CT['أذكار الصلاة_'+i]||0)>=prArr[i][2]),fn:`openAzCat('أذكار الصلاة')`},
      {title:'أذكار النوم والاستيقاظ',sub:'المعوذات وآية الكرسي وخواتيم البقرة',ic:IC.moon,done:slArr.length>0&&slArr.every((_,i)=>(CT['أذكار النوم والاستيقاظ_'+i]||0)>=slArr[i][2]),fn:`openAzCat('أذكار النوم والاستيقاظ')`}
    ];
    const doneC=tasks.filter(x=>x.done).length,pct=Math.round(doneC*100/tasks.length),circ=2*Math.PI*22,off=circ*(1-pct/100);
    h=`<div class="topbar"><div style="display:flex;gap:6px"><button class="icon-btn" onclick="toggleTheme()">${isDark?IC.sun:IC.moon}</button><button class="icon-btn" onclick="openSettings()">${IC.sliders}</button></div><b style="font-size:18px">صدقة</b><button class="icon-btn" onclick="openSurahModal()">${IC.menu}</button></div>
    <div class="bismillah-top">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
    <div class="date-strip"><span class="sub">${esc(hijri)} • ${esc(greg)}</span><span class="ramadan-pill">${daysToRam===0?'رمضان مبارك':`باقي ${arNum(daysToRam)} يوماً على رمضان`}</span>${IC.lantern}</div>
    <div class="card">
      <div class="row">
        <div><div class="sub">مواقيت الصلاة · ${esc(prayerData?prayerData.label:P.loc.label)}</div>${np?`<b style="font-size:17px;color:var(--em)">${np.nm} ${np.time}</b> <span class="pill gold">متبقي ${np.left}</span>`:'<span class="sub">جارٍ تحميل المواقيت…</span>'}</div>
        <div style="display:flex;gap:6px"><button class="btn" onclick="fetchPrayers(true)">${IC.pin} موقعي</button><button class="btn" onclick="openPrayerModal()">تغيير</button></div>
      </div>
      ${prayerData?`<div class="chips" style="margin:8px 0 0;padding:0">${[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']].map(([k,nm])=>`<span class="pill ${np&&np.k===k?'gold':E}">${nm} ${fmt12(prayerData.t[k])}</span>`).join(E)}</div>`:E}
    </div>
    <div class="stories">${STORIES.map((st,idx)=>`<div class="story" onclick="openStory(${idx})"><div class="story-ring"><div class="story-in">${IC[st.ic]}</div></div><span>${esc(st.label)}</span></div>`).join(E)}</div>
    <div class="wird-hub"><div class="wird-head"><div><h1 style="font-size:21px">${greet}</h1><div class="sub">يومي، أنجزت ${arNum(doneC)} من ${arNum(tasks.length)}</div></div><div class="ring"><svg viewBox="0 0 54 54"><circle class="bg" cx="27" cy="27" r="22"/><circle class="fg" cx="27" cy="27" r="22" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span>٪${arNum(pct)}</span></div></div><div class="wird-list">${tasks.map(t=>`<div class="wird-item" onclick="${t.fn}"><div class="wird-l"><div class="wird-ic">${t.ic}</div><div><b style="font-size:14.5px">${esc(t.title)}</b><div class="sub" style="font-size:11.5px">${esc(t.sub)}</div></div></div>${t.done?`<span class="pill">${IC.check}</span>`:`<span class="btn g" style="padding:5px 12px;border-radius:99px">ابدأ الآن</span>`}</div>`).join(E)}</div></div>
    <h2>الاختصارات السريعة</h2><div class="grid"><div class="tile" onclick="hideText=true;revealedMap={};go('quran')"><div class="tile-ic">${IC.mic}</div><div><b>التسميع المباشر</b><div class="sub">صفحات مصحف وتقرير أخطاء</div></div></div><div class="tile" onclick="openReciterModal()"><div class="tile-ic">${IC.vol}</div><div><b>اختيار القارئ</b><div class="sub">${arNum(REC.length)} قارئاً من مشاهير القراء</div></div></div></div>`;
  }

  if(T==='quran'){
    const sObj=getSurah(cs)||getSurah(1),sn=sObj.n;
    if(!surahPages.length||!tarteelWordData.length)buildSurahPages();
    const pgObj=surahPages[curPg]||{mPage:1,ayahs:[]};
    h=`<div class="mushaf-head"><button class="icon-btn" onclick="openSurahModal()">${IC.menu}</button><button class="surah-pill-btn" onclick="openSurahModal()"><b>سورة ${esc(sObj.name)}</b><span>صفحة ${arNum(pgObj.mPage)} · جزء ${arNum(sObj.j||1)} · ${arNum(curPg+1)}/${arNum(surahPages.length)}</span></button><div style="display:flex;gap:5px"><button class="icon-btn" onclick="playingKey?stopA():playAyah(${sn},${pgObj.ayahs[0]||0},${P.set.rc},true)">${playingKey?IC.stop:IC.vol}</button><button class="icon-btn" onclick="openSettings()">${IC.sliders}</button></div></div>
    <div class="row" style="margin-bottom:6px"><span class="sub">القارئ: <b>${esc(REC[P.set.rc][0])}</b></span><button class="btn" style="padding:4px 10px" onclick="openReciterModal()">تبديل القارئ (${arNum(REC.length)})</button></div>`;
    if(curPg===0){h+=surahBannerSVG(sObj.name);if(sn!==1&&sn!==9)h+=`<div class="bismillah-top" style="font-size:19px;color:var(--tx);margin:0 0 8px">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;}
    let htmlAyahs=E;
    pgObj.ayahs.forEach(ai=>{const ws=tarteelWordData.filter(w=>w.ai===ai),isP=playingKey.startsWith(`${sn}_${ai}_`),wordsHtml=ws.map(w=>{const st=revealedMap[w.gi],cls=st?st:(hideText&&w.isWord?'hid':E);return `<span id="mw_${w.gi}" class="mw ${cls} ${isP?'hl':E}" onclick="openAyahSheet(${sn},${ai})">${esc(w.tok)}</span>`;}).join(' ');htmlAyahs+=`${wordsHtml} <span onclick="openAyahSheet(${sn},${ai})">${rosetteHTML(ai+1)}</span> `;});
    h+=`<div class="mushaf-sheet" ontouchstart="touchX=event.touches[0].clientX" ontouchend="handleSwipe(event.changedTouches[0].clientX-touchX)">${htmlAyahs}</div>
    <div class="page-nav"><button class="btn" ${curPg===0?'disabled style="opacity:.4"':E} onclick="flipPage(-1)">${IC.back} السابقة</button><span class="pill gold">صفحة ${arNum(curPg+1)} من ${arNum(surahPages.length)}</span><button class="btn g" ${curPg+1>=surahPages.length?'disabled style="opacity:.4"':E} onclick="flipPage(1)">التالية ${IC.next}</button></div>`;
    if(lastReport)h+=`<div class="card" style="margin-top:8px"><div class="row"><span>دقة التلاوة: <b style="color:var(--em)">٪${arNum(lastReport.pct)}</b> · أخطاء: <b style="color:var(--bad)">${arNum(lastReport.mistakes.length)}</b></span><button class="btn" onclick="openReportModal()">${IC.alert} تقرير الأخطاء</button></div></div>`;
    dock=`<div class="tarteel-dock"><div class="tarteel-pill"><button class="t-tool ${hideText?'on':E}" onclick="toggleHideMode()">${hideText?IC.eye:IC.eyeOff}<span>${hideText?'إظهار':'إخفاء'}</span></button><button class="t-tool" onclick="revealNextWord()">${IC.stepW}<span>كلمة</span></button><button class="t-tool" onclick="revealNextAyah()">${IC.stepA}<span>آية</span></button>${lastReport?`<button class="t-tool on" onclick="openReportModal()">${IC.alert}<span>الأخطاء</span></button>`:E}${hideText?`<button class="t-tool" onclick="revealedMap={};lastReport=null;render()">${IC.reset}</button>`:E}</div><button class="fab-mic ${wantRec?'rec':E}" onclick="toggleTarteelMic(this)">${IC.mic}</button></div>`;
  }

  if(T==='adhkar'){
    if(!azCat){
      const baseCats=[
        ['أذكار الصباح',IC.sun,'قائمتك الكاملة لحصن النهار'],
        ['أذكار المساء',IC.moon,'حصن الليل كاملاً'],
        ['أذكار الصلاة',IC.prayer,'من الاستفتاح لما بعد السلام'],
        ['أذكار النوم والاستيقاظ',IC.moon,'أدعية النوم والمنام والاستيقاظ'],
        ['أذكار اليوم والليلة',IC.spark,'الوضوء والمسجد والطعام والسفر'],
        ['الرقية والجوامع',IC.shield,'الرقية الشرعية وأدعية الكرب']
      ];
      P.customCats.forEach(c=>baseCats.push([c,IC.bookmark,'قسم أذكار مخصص']));
      h=`<div class="topbar"><h1>الأذكار والأدعية</h1><div style="display:flex;gap:6px"><button class="btn" onclick="openNewCatModal()">${IC.plus} قسم</button><button class="icon-btn" onclick="openSettings()">${IC.sliders}</button><button class="icon-btn" onclick="toggleTheme()">${isDark?IC.sun:IC.moon}</button></div></div>
      <div class="wird-list" style="border:1px solid var(--border);border-radius:18px">${baseCats.map(([nm,ic,sub])=>{
        const arr=getAzList(nm),doneN=arr.filter((_,i)=>(CT[nm+'_'+i]||0)>=arr[i][2]).length;
        return `<div class="wird-item" onclick="openAzCat('${esc(nm)}')"><div class="wird-l"><div class="wird-ic">${ic}</div><div><b>${esc(nm)}</b><div class="sub">${sub}</div></div></div><span class="pill">${arNum(doneN)}/${arNum(arr.length)}</span></div>`;
      }).join(E)}<div class="wird-item" onclick="openAzCat('المسبحة الحرة')"><div class="wird-l"><div class="wird-ic">${IC.dhikr}</div><div><b>المسبحة الحرة</b><div class="sub">تسبيح حر بأهداف مخصصة</div></div></div><span class="pill gold">${arNum(sbCount)}</span></div></div>`;
    }else if(azCat==='المسبحة الحرة'){
      const pct=sbTarget?Math.min(100,Math.round(sbCount*100/sbTarget)):100,circ=2*Math.PI*62,off=circ*(1-pct/100);
      h=`<div class="topbar"><button class="btn" onclick="azCat=null;render()">${IC.back} الأذكار</button><b>المسبحة الحرة</b><button class="btn" onclick="sbCount=0;render()">${IC.reset}</button></div>
      <div class="chips">${['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','اللهم صل على محمد'].map(ph=>`<button class="chip ${sbPhrase===ph?'on':E}" onclick="sbPhrase='${ph}';sbCount=0;render()">${ph}</button>`).join(E)}</div>
      <div class="chips">${[33,99,100,1000,0].map(tg=>`<button class="chip ${sbTarget===tg?'on':E}" onclick="sbTarget=${tg};render()">${tg?`الهدف: ${arNum(tg)}`:'مفتوح'}</button>`).join(E)}</div>
      <div class="card" style="text-align:center;padding:28px 16px"><div style="font-size:21px;font-weight:700;color:var(--em);margin-bottom:18px">${esc(sbPhrase)}</div>
      <button class="sebha-btn" onclick="tapSebha()"><svg viewBox="0 0 140 140"><circle class="bg" cx="70" cy="70" r="62"/><circle class="fg" cx="70" cy="70" r="62" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span>${arNum(sbCount)}${sbTarget?`<small>من ${arNum(sbTarget)}</small>`:E}</span></button>
      <p class="sub" style="margin-top:14px">اضغط على الدائرة للتسبيح</p></div>`;
    }else{
      const arr=getAzList(azCat),s=P.set;
      let itemsHtml=arr.map(([cat,txt,target,reward],i)=>{
        const k=azCat+'_'+i,cur=CT[k]||0,rem=Math.max(0,target-cur),done=rem===0;
        if(s.autoHide&&done)return E;
        const dispTxt=s.showTashkeel?txt:stripTashkeel(txt);
        const btnLbl=done?`${IC.check} تم بحمد الله`:(s.countMode==='down'?arNum(rem):`${arNum(cur)} / ${arNum(target)}`);
        return `<div class="az-card" ${s.tapCard?`onclick="tapAz('${k}',${target})"`:E}><div class="az-top"><span class="az-cat">${esc(cat)}</span><div style="position:absolute;left:10px;top:8px;display:flex;gap:2px"><button class="az-share" style="position:static" onclick="event.stopPropagation();openAzEdit('${esc(azCat)}',${i})" title="تعديل">${IC.edit}</button><button class="az-share" style="position:static" onclick="event.stopPropagation();copyText(${i},'${esc(azCat)}')" title="نسخ">${IC.copy}</button></div></div><div class="az-txt">${esc(dispTxt).replace(/\n/g,'<br>')}</div>${s.showReward&&reward?`<div class="az-meta"><b>الفضل:</b> ${esc(reward)}</div>`:E}<button class="az-bar ${done?'done':E}" onclick="event.stopPropagation();tapAz('${k}',${target})">${btnLbl}</button></div>`;
      }).join(E);
      if(!itemsHtml)itemsHtml=`<div class="card" style="text-align:center;padding:24px"><b style="color:var(--em)">${arr.length?'تم إتمام القسم بالكامل':'لا توجد أذكار بعد في هذا القسم'}</b><div style="margin-top:10px;display:flex;gap:8px;justify-content:center">${arr.length?`<button class="btn" onclick="arrReset('${esc(azCat)}')">${IC.reset} إعادة القراءة</button>`:E}<button class="btn g" onclick="openAzEdit('${esc(azCat)}',-1)">${IC.plus} إضافة ذكر</button></div></div>`;
      h=`<div class="topbar"><button class="btn" onclick="azCat=null;render()">${IC.back} رجوع</button><b style="font-size:15.5px">${esc(azCat)}</b><div style="display:flex;gap:5px"><button class="btn g" style="padding:6px 10px" onclick="openAzEdit('${esc(azCat)}',-1)">${IC.plus} إضافة</button><button class="icon-btn" onclick="openSettings()">${IC.sliders}</button></div></div>
      <div 
