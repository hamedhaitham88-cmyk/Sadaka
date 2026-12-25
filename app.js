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
stop:`<svg class="ic sm" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
sliders:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`,
menu:`<svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
check:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>`,
x:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
pin:`<svg class="ic sm" viewBox="0 0 24 24"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>`,
paper:`<svg class="ic sm" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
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

let T='home',cs=1,curPg=0,surahPages=[],hideText=false,tarteelWordData=[],revealedMap={},playingKey=E;
let rec=null,wantRec=false,committedTxt=E,curFinTxt=E,au=null,azCat=null,sbIdx=null;
let tjModIdx=null,tjQuiz=null,mSearch=E,mFilter='all',recSearch=E,lastReport=null,touchX=0,cityQuery=E;

let P={};try{P=JSON.parse(localStorage.getItem('sadaqa_v8')||'{}')}catch(e){}
if(!P.hifz)P.hifz={};if(!P.cache)P.cache={};if(!P.tf)P.tf={};if(!P.pg)P.pg={};
if(!P.customAz)P.customAz={};if(!P.customCats)P.customCats=[];if(!P.tjDone)P.tjDone={};
if(!P.customSb)P.customSb=[];if(!P.sbCnt)P.sbCnt={};
if(!P.loc)P.loc={type:'city',city:'Cairo',country:'Egypt',label:'القاهرة، مصر',method:5};
if(!P.set)P.set={font:'IBM Plex Sans Arabic',azSize:19,qSize:23,azBold:false,showReward:true,showTashkeel:true,autoHide:false,tapCard:false,countMode:'down',vibrate:true,paper:true,rc:0};
if(P.set.paper===undefined)P.set.paper=true;
const todayStr=()=>new Date().toISOString().slice(0,10);
if(P.azDate!==todayStr()){P.azDate=todayStr();P.azCnt={};P.wirdDone={};}
let CT=P.azCnt||{};
if(P.theme==='dark')document.body.classList.add('dark');

const sv=()=>{P.azDate=todayStr();P.azCnt=CT;try{localStorage.setItem('sadaqa_v8',JSON.stringify(P))}catch(e){}};
const applyPrefs=()=>{const s=P.set;document.documentElement.style.setProperty('--app-font',`'${s.font}',system-ui,sans-serif`);document.documentElement.style.setProperty('--az-size',s.azSize+'px');document.documentElement.style.setProperty('--az-weight',s.azBold?'700':'500');document.documentElement.style.setProperty('--q-size',s.qSize+'px');};
applyPrefs();

const $=s=>document.querySelector(s),arNum=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),p3=n=>String(n).padStart(3,'0');
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const stripTashkeel=t=>String(t).replace(/[\u064B-\u065F\u0670]/g,E);
const chips=(arr,cur,fn)=>`<div class="chips">${arr.map((x,i)=>`<button class="chip ${cur===i?'on':E}" onclick="${fn}(${i})">${esc(x)}</button>`).join(E)}</div>`;
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',3400)}
function toggleTheme(){P.theme=document.body.classList.toggle('dark')?'dark':'light';sv();render();}

// ═══ إدارة الأذكار (إضافة + تعديل + حذف + تغيير الترتيب) ═══
const getAzList=cat=>P.customAz[cat]||(AZ[cat]?AZ[cat]:[]);
const ensureEditableCat=cat=>{if(!P.customAz[cat])P.customAz[cat]=(AZ[cat]||[]).map(x=>[...x]);};
function moveAz(cat,idx,dir){
  ensureEditableCat(cat);
  const arr=P.customAz[cat],j=idx+dir;
  if(j<0||j>=arr.length)return;
  [arr[idx],arr[j]]=[arr[j],arr[idx]];
  const k1=cat+'_'+idx,k2=cat+'_'+j,v1=CT[k1]||0,v2=CT[k2]||0;
  if(v2)CT[k1]=v2;else delete CT[k1];
  if(v1)CT[k2]=v1;else delete CT[k2];
  sv();render();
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
function openNewCatModal(){
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إضافة قسم أذكار خاص</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><input id="ncInp" class="inp" placeholder="اسم القسم (مثال: أذكاري الخاصة)"><button class="btn g" style="width:100%;justify-content:center;margin-top:10px" onclick="createCustomCat()">${IC.plus} إنشاء القسم</button></div>`;
}
function createCustomCat(){
  const nm=($('#ncInp').value||E).replace(/['"\\]/g,E).trim();if(!nm)return;
  if(AZ[nm]||P.customCats.includes(nm))return toast('هذا القسم موجود بالفعل');
  P.customCats.push(nm);P.customAz[nm]=[];sv();closeModal();openAzCat(nm);toast('تم إنشاء القسم — أضف أذكارك الآن');
}

// ═══ المسبحة الحرة المقسّمة ═══
const getSebhaList=()=>[...SEBHA_DEF,...P.customSb];
function openNewSebhaModal(){
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إضافة تسبيحة جديدة</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div>
  <div class="sub">نص الذكر أو التسبيح</div><input id="sbP" class="inp" style="margin:4px 0 10px" placeholder="مثال: أستغفر الله الذي لا إله إلا هو">
  <div class="sub">الهدف (اختياري، ٠ لمفتوح)</div><input id="sbT" type="number" min="0" class="inp" style="margin:4px 0 12px" value="33">
  <button class="btn g" style="width:100%;justify-content:center" onclick="addCustomSebha()">${IC.plus} إضافة</button></div>`;
}
function addCustomSebha(){
  const ph=($('#sbP').value||E).trim(),tg=Math.max(0,Number($('#sbT').value)||0);
  if(!ph)return toast('يرجى كتابة نص التسبيح');
  P.customSb.push([ph,tg]);sv();closeModal();sbIdx=getSebhaList().length-1;toast('تمت الإضافة ✓');render();
}

// ═══ ختمة المصحف ومواقيت الصلاة ═══
function saveKhatmahMark(){
  const sObj=getSurah(cs)||getSurah(1),pgObj=surahPages[curPg]||{mPage:1};
  P.khatmah={sn:sObj.n,name:sObj.name,pgIdx:curPg,mPage:pgObj.mPage};
  sv();toast(`تم حفظ الموضع: سورة ${sObj.name} · صفحة ${arNum(pgObj.mPage)}`);render();
}
async function resumeKhatmah(){
  if(!P.khatmah)return;const k=P.khatmah;
  await openSurah(k.sn,true);
  if(k.pgIdx>=0&&k.pgIdx<surahPages.length){curPg=k.pgIdx;buildPageWords();render();}
}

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
  }catch(e){return{hijri:'١٥ رجب ١٤٤٨ هـ',greg:'٢٥ ديسمبر ٢٠٢٦',daysToRam:45};}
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
