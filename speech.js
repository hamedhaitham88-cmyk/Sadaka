const JUZ_PG=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
const ttsText=t=>String(t).replace(/[\u06D6-\u06ED]/g,E).replace(/ٱ/g,'ا').replace(/و\u0670/g,'ا').replace(/(رحم|إل|ه|ذ|لك)([\u064E-\u0652]*)\u0670/g,'$1$2').replace(/\u0670/g,'ا');

// ═══ مشغل الصوت المتصل بدون سكوت ═══
const ayUrl=(sn,ai,rIdx)=>`https://everyayah.com/data/${REC[rIdx][1]}/${p3(sn)}${p3(ai+1)}.mp3`;
function stopA(){
  clearInterval(auTimer);auTimer=null;
  if(auA){auA.onended=auA.onerror=null;auA.pause();auA=null;}
  if(auB){auB.onended=auB.onerror=null;auB.pause();auB=null;}
  speechSynthesis.cancel();
  if(playingKey){playingKey=E;render();}
}
function playSingleAyah(sn,ai,rIdx=P.set.rc){
  stopA();playingKey=`${sn}_${ai}_${rIdx}`;render();
  auA=new Audio(ayUrl(sn,ai,rIdx));auA.playbackRate=P.set.speed||1;
  auA.onended=()=>{playingKey=E;render();};
  auA.onerror=()=>{const pObj=getMushafPage(curMushafPg),it=pObj&&pObj.items.find(x=>x.sn===sn&&x.ai===ai);playingKey=E;render();if(it){const sp=new SpeechSynthesisUtterance(ttsText(it.txt));sp.lang='ar-SA';sp.rate=.85;speechSynthesis.speak(sp);}};
  auA.play().catch(()=>auA.onerror());
}
function playPageItem(pg,idx,repLeft){
  const pObj=getMushafPage(pg);if(!pObj||!pObj.items[idx]){stopA();return;}
  const it=pObj.items[idx],rIdx=P.set.rc,repTarget=P.set.rep||1;if(repLeft===undefined)repLeft=repTarget;
  let nextPg=pg,nextIdx=idx,nextRep=repLeft-1;
  if(nextRep<=0&&repTarget!==99){nextIdx=idx+1;nextRep=undefined;}
  if(nextIdx>=pObj.items.length){nextPg=pg+1;nextIdx=0;}
  const nextObj=(nextPg<=604)?getMushafPage(nextPg):null,nextIt=nextObj&&nextObj.items[nextIdx];
  clearInterval(auTimer);if(auA){auA.onended=auA.onerror=null;auA.pause();}
  playingKey=`${it.sn}_${it.ai}_${rIdx}`;render();
  if(auB&&auB._key===`${it.sn}_${it.ai}_${rIdx}`){auA=auB;auB=null;}else{auA=new Audio(ayUrl(it.sn,it.ai,rIdx));}
  auA.playbackRate=P.set.speed||1;
  if(nextIt){auB=new Audio(ayUrl(nextIt.sn,nextIt.ai,rIdx));auB._key=`${nextIt.sn}_${nextIt.ai}_${rIdx}`;auB.preload='auto';auB.load();}else auB=null;
  let advanced=false;
  const goNext=async()=>{
    if(advanced)return;advanced=true;clearInterval(auTimer);
    if(nextPg!==curMushafPg&&nextPg<=604){
      if(!getMushafPage(nextPg))await fetchMushafPage(nextPg);
      if(getMushafPage(nextPg))curMushafPg=nextPg;else{stopA();return;}
    }
    playPageItem(nextPg,nextIdx,nextRep);
  };
  auA.onended=goNext;auA.onerror=()=>playSingleAyah(it.sn,it.ai,rIdx);
  if(P.set.gapless){auTimer=setInterval(()=>{if(!auA||!auA.duration||auA.paused)return;const rem=(auA.duration-auA.currentTime)/(auA.playbackRate||1);if(auA.duration>1.4&&rem<=0.38)goNext();},70);}
  auA.play().catch(()=>auA.onerror());
}

// ═══ القراء ═══
function openReciterModal(){const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><b>اختر القارئ (${arNum(REC.length)} قارئاً)</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><input class="inp" placeholder="ابحث باسم القارئ…" value="${esc(recSearch)}" oninput="recSearch=this.value;renderRecList()"><div class="sheet-body" id="rList" style="margin-top:8px"></div></div>`;renderRecList();}
function renderRecList(){const q=N(recSearch),el=$('#rList');if(!el)return;el.innerHTML=REC.map((r,i)=>({name:r[0],i})).filter(x=>!q||N(x.name).includes(q)).map(x=>`<div class="s-item" style="margin-bottom:7px;${P.set.rc===x.i?'border-color:var(--em)':E}" onclick="pickReciter(${x.i})"><span>${esc(x.name)}</span>${P.set.rc===x.i?`<span class="pill">${IC.check}</span>`:E}</div>`).join(E);}
function pickReciter(i){P.set.rc=i;sv();closeModal();toast('تم اختيار '+REC[i][0]);if(playingKey){const [sn,ay]=playingKey.split('_').map(Number),pObj=getMushafPage(curMushafPg),idx=pObj?pObj.items.findIndex(x=>x.sn===sn&&x.ai===ay):0;playPageItem(curMushafPg,Math.max(0,idx));}else render();}

// ═══ البحث في القرآن الكريم ═══
function openSearchModal(){
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><b>البحث في القرآن الكريم</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div>
  <div class="row" style="margin-bottom:8px"><input id="qSrch" class="inp" style="flex:1" placeholder="اكتب كلمة أو آية للبحث…" value="${esc(qSearch)}" onkeydown="if(event.key==='Enter')runQuranSearch()"><button class="btn g" onclick="runQuranSearch()">${IC.search} بحث</button></div>
  <div class="sheet-body" id="qRes"><div class="sub" style="text-align:center;padding:18px">اكتب كلمة أو جزءاً من آية واضغط بحث</div></div></div>`;
  if(qResults.length)renderSearchResults();
}
async function runQuranSearch(){
  const raw=($('#qSrch').value||E).trim();qSearch=raw;
  const qNorm=N(raw);if(!qNorm||qNorm.length<2)return toast('اكتب كلمتين أو أكثر للبحث');
  const el=$('#qRes');if(el)el.innerHTML='<div class="sub" style="text-align:center;padding:18px">جارٍ البحث في المصحف الشريف…</div>';
  const hits=[];
  // بحث محلي أولاً
  Object.values({...OFFLINE_PAGES,...P.mPages}).forEach(pObj=>{
    if(!pObj||!pObj.items)return;
    pObj.items.forEach(it=>{if(N(it.txt).includes(qNorm))hits.push({pg:pObj.pg,sn:it.sn,ai:it.ai,sName:it.sName,txt:it.txt});});
  });
  // بحث أونلاين شامل
  try{
    const r=await fetch(`https://api.quran.com/api/v4/search?q=${encodeURIComponent(raw)}&size=15`);
    const d=await r.json();
    if(d&&d.search&&Array.isArray(d.search.results)){
      d.search.results.forEach(x=>{
        const [s,a]=(x.verse_key||E).split(':').map(Number);
        if(s&&!hits.some(h=>h.sn===s&&h.ai===a-1))hits.push({pg:0,sn:s,ai:a-1,sName:META[s-1][0],txt:(x.text||E).replace(/<[^>]+>/g,E)});
      });
    }
  }catch(e){}
  if(hits.length<3){
    try{
      const r2=await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(raw)}/all/quran-simple-clean`);
      const d2=await r2.json();
      if(d2.code===200&&d2.data&&d2.data.matches){
        d2.data.matches.slice(0,15).forEach(m=>{
          const s=m.surah.number,a=m.numberInSurah-1;
          if(!hits.some(h=>h.sn===s&&h.ai===a))hits.push({pg:0,sn:s,ai:a,sName:META[s-1][0],txt:m.text});
        });
      }
    }catch(e){}
  }
  qResults=hits.slice(0,25);renderSearchResults();
}
function renderSearchResults(){
  const el=$('#qRes');if(!el)return;
  if(!qResults.length){el.innerHTML='<div class="sub" style="text-align:center;padding:18px">لم يُعثر على نتائج مطابقة</div>';return;}
  el.innerHTML=qResults.map((r,i)=>`<div class="card" style="padding:11px;margin:6px 0;cursor:pointer" onclick="openSearchHit(${i})"><div class="row" style="margin-bottom:4px"><span class="pill gold">سورة ${esc(r.sName)} · آية ${arNum(r.ai+1)}</span>${r.pg?`<span class="sub">ص ${arNum(r.pg)}</span>`:E}</div><div style="font-family:'Amiri',serif;font-size:19px;line-height:1.8">${esc(r.txt)}</div></div>`).join(E);
}
async function openSearchHit(idx){
  const r=qResults[idx];if(!r)return;
  if(r.pg)return openMushafPage(r.pg,true);
  if(OFFLINE_S[r.sn])return openMushafPage(OFFLINE_S[r.sn].p,true);
  toast('جارٍ فتح الصفحة…');
  try{
    const res=await fetch(`https://api.alquran.cloud/v1/ayah/${r.sn}:${r.ai+1}/quran-uthmani`),d=await res.json();
    if(d.code===200&&d.data)return openMushafPage(d.data.page,true);
  }catch(e){}
  toast('تعذّر فتح الصفحة، تأكد من الاتصال بالإنترنت');
}

// ═══ التفسير الميسر للصفحة والآية ═══
async function openPageTafsir(){
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><b>التفسير الميسر — صفحة ${arNum(curMushafPg)}</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body" id="tfPgBody"><div class="sub" style="text-align:center;padding:18px">جارٍ تحميل التفسير الميسر…</div></div></div>`;
  if(!P.pageTf[curMushafPg]){
    try{
      const r=await fetch(`https://api.alquran.cloud/v1/page/${curMushafPg}/ar.muyassar`),d=await r.json();
      if(d.code===200&&d.data&&d.data.ayahs){
        P.pageTf[curMushafPg]=d.data.ayahs.map(x=>({sn:x.surah.number,ai:x.numberInSurah-1,tf:x.text.trim()}));
        sv();
      }
    }catch(e){}
  }
  const el=$('#tfPgBody'),pObj=getMushafPage(curMushafPg),tfArr=P.pageTf[curMushafPg];
  if(!el)return;
  if(!tfArr||!pObj){el.innerHTML='<div class="sub" style="text-align:center;padding:18px">التفسير يتطلب اتصالاً بالإنترنت في المرة الأولى لهذه الصفحة.</div>';return;}
  el.innerHTML=pObj.items.map((it,idx)=>{
    const found=tfArr.find(x=>x.sn===it.sn&&x.ai===it.ai);
    return `<div class="card" style="padding:12px;margin:6px 0"><div class="row" style="margin-bottom:4px"><span class="pill gold">${esc(it.sName)} · آية ${arNum(it.ai+1)}</span><button class="btn" style="padding:3px 9px" onclick="playPageItem(${curMushafPg},${idx});closeModal()">${IC.vol} سماع</button></div><div style="font-family:'Amiri',serif;font-size:19px;line-height:1.85;margin-bottom:6px">${esc(it.txt)}</div><div class="az-reward" style="margin:0"><b>التفسير:</b> ${esc(found?found.tf:E)}</div></div>`;
  }).join(E);
}

async function openAyahSheet(sn,ai){
  const pObj=getMushafPage(curMushafPg),it=pObj&&pObj.items.find(x=>x.sn===sn&&x.ai===ai);if(!it)return;
  if(!P.tf[sn]){try{const r=await fetch(`https://api.alquran.cloud/v1/surah/${sn}/ar.muyassar`),d=await r.json();if(d.code===200){P.tf[sn]=d.data.ayahs.map(x=>x.text.trim());sv();}}catch(e){}}
  const idxInPg=pObj.items.indexOf(it),m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><span class="pill">سورة ${esc(it.sName)} · آية ${arNum(ai+1)}</span><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body"><div style="font-family:'Amiri',serif;font-size:22px;line-height:2;text-align:center;padding:8px 4px">${esc(it.txt)} ${rosetteHTML(ai+1)}</div><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px 0"><button class="btn g" onclick="playPageItem(${curMushafPg},${idxInPg});closeModal()">${IC.vol} سماع من هنا</button><button class="btn" onclick="copyText(${ai},${sn})">${IC.copy} نسخ</button></div><div class="az-reward"><b>التفسير الميسر:</b> ${esc((P.tf[sn]&&P.tf[sn][ai])||'التفسير يتطلب اتصالاً بالإنترنت في المرة الأولى لهذه السورة.')}</div></div></div>`;
}

// ═══ الشرائط (Bookmarks) ═══
function openBookmarksModal(){
  const pObj=getMushafPage(curMushafPg),sName=pObj&&pObj.items[0]?pObj.items[0].sName:'المصحف';
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>الشرائط وعلامات القراءة</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="row" style="margin-bottom:12px"><button class="btn g" style="flex:1;justify-content:center" onclick="saveKhatmahMark();openBookmarksModal()">${IC.bookmark} حفظ «قرأت إلى هنا» (ص ${arNum(curMushafPg)})</button><button class="btn" onclick="addBookmark(${curMushafPg},'${esc(sName)}')">${IC.plus} شريط جديد</button></div>
    ${P.khatmah?`<div class="card" style="background:var(--gold-soft);border-color:rgba(176,130,43,.35);cursor:pointer" onclick="openMushafPage(${P.khatmah.pg},true)"><div class="row"><div><div class="sub" style="color:var(--gold)">علامة الختمة الرئيسية</div><b>سورة ${esc(P.khatmah.name)} · صفحة ${arNum(P.khatmah.pg)}</b></div><span class="pill gold">فتح</span></div></div>`:E}
    <div class="sub" style="margin:8px 0 4px">الشرائط المحفوظة</div>
    ${P.bookmarks.length?P.bookmarks.map((b,i)=>`<div class="s-item" style="margin-bottom:6px" onclick="openMushafPage(${b.pg},true)"><div><b>سورة ${esc(b.name)}</b> <span class="sub">· صفحة ${arNum(b.pg)}</span></div><button class="btn" style="padding:4px 8px;color:var(--bad)" onclick="event.stopPropagation();delBookmark(${i})">${IC.trash}</button></div>`).join(E):'<div class="sub" style="text-align:center;padding:12px">لا توجد شرائط إضافية بعد</div>'}
  </div></div>`;
}
function addBookmark(pg,name){if(!P.bookmarks.some(b=>b.pg===pg))P.bookmarks.unshift({pg,name});sv();toast('تمت إضافة الشريط ✓');openBookmarksModal();}
function delBookmark(i){P.bookmarks.splice(i,1);sv();openBookmarksModal();}

// ═══ إعدادات القراءة والمظهر والأذكار ═══
function updSet(k,v){P.set[k]=v;applyPrefs();sv();render();if(T==='quran')openMushafSettings();else openSettings();}
function openMushafSettings(){
  const s=P.set,m=$('#modal');m.classList.add('open');
  const qFonts=[['Amiri','أميري (خط المصحف)'],['Scheherazade New','شهرزاد (نسخ عثماني)'],['Noto Naskh Arabic','نسخ عربي'],['IBM Plex Sans Arabic','حديث متناسق']];
  const mThemes=[['paper','ورق مصحف كريمي'],['white','أبيض ناصع'],['night','ليلي مريح للعين']];
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إعدادات القراءة والاستماع (Aa)</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="sub" style="margin-bottom:6px">مظهر ورق المصحف</div>
    <div class="chips" style="margin-bottom:10px">${mThemes.map(([k,l])=>`<button class="chip ${s.mTheme===k?'on':E}" onclick="updSet('mTheme','${k}')">${l}</button>`).join(E)}</div>
    <div class="sub" style="margin-bottom:6px">الخط القرآني</div>
    <div class="grid" style="margin:0 0 10px">${qFonts.map(([f,l])=>`<button class="btn ${s.qFont===f?'g':E}" style="justify-content:center;font-family:'${f}',serif" onclick="updSet('qFont','${f}')">${l}</button>`).join(E)}</div>
    <div class="s-item" style="margin-bottom:8px" onclick="updSet('autoFit',!P.set.autoFit)"><span>ضبط الخط تلقائياً لصفحة واحدة بدون تمرير</span><span class="pill">${s.autoFit?'مفعّل':'يدوي'}</span></div>
    ${!s.autoFit?`<div class="row" style="margin-bottom:10px"><span class="sub">حجم خط المصحف</span><div style="display:flex;gap:6px;align-items:center"><button class="btn" onclick="updSet('qSize',Math.max(15,P.set.qSize-1))">-</button><span class="pill">${arNum(s.qSize)}</span><button class="btn" onclick="updSet('qSize',Math.min(32,P.set.qSize+1))">+</button></div></div>`:E}
    <div class="row" style="margin-bottom:8px"><span class="sub">تكرار الآية:</span><div style="display:flex;gap:5px">${[[1,'١×'],[3,'٣×'],[5,'٥×'],[99,'∞']].map(([v,l])=>`<button class="btn ${s.rep===v?'g':E}" style="padding:4px 9px" onclick="updSet('rep',${v})">${l}</button>`).join(E)}</div></div>
    <div class="row" style="margin-bottom:10px"><span class="sub">سرعة التلاوة:</span><div style="display:flex;gap:5px">${[0.85,1,1.15].map(sp=>`<button class="btn ${(s.speed||1)===sp?'g':E}" style="padding:4px 9px" onclick="P.set.speed=${sp};if(auA)auA.playbackRate=${sp};sv();openMushafSettings()">${arNum(sp)}×</button>`).join(E)}</div></div>
    <div class="s-item" style="margin-bottom:8px" onclick="updSet('gapless',!P.set.gapless)"><span>وصل الآيات بدون سكوت</span><span class="pill">${s.gapless?'مفعّل':'معطّل'}</span></div>
    <div class="s-item" onclick="openReciterModal()"><span>القارئ: <b>${esc(REC[s.rc][0])}</b></span><span class="pill">تغيير (${arNum(REC.length)})</span></div>
  </div></div>`;
}

function openSettings(){
  const s=P.set,m=$('#modal');m.classList.add('open');
  const fonts=[['IBM Plex Sans Arabic','حديث متناسق'],['Noto Naskh Arabic','نسخ عربي'],['Amiri','أميري'],['Cairo','كايرو']];
  const tog=(k,lbl)=>`<div class="s-item" style="margin-bottom:7px" onclick="updSet('${k}',!P.set['${k}'])"><span>${lbl}</span><span class="pill" style="${s[k]?E:'background:var(--card);color:var(--mu)'}">${s[k]?'مفعّل':'معطّل'}</span></div>`;
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إعدادات الخط والأذكار</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="sub" style="margin-bottom:6px">نوع الخط العام</div>
    <div class="grid" style="margin:0 0 12px">${fonts.map(([f,l])=>`<button class="btn ${s.font===f?'g':E}" style="justify-content:center;font-family:'${f}',sans-serif" onclick="updSet('font','${f}')">${l}</button>`).join(E)}</div>
    <div class="row" style="margin-bottom:12px"><span class="sub">حجم خط الأذكار</span><div style="display:flex;gap:6px;align-items:center"><button class="btn" onclick="updSet('azSize',Math.max(15,P.set.azSize-1))">-</button><span class="pill">${arNum(s.azSize)}</span><button class="btn" onclick="updSet('azSize',Math.min(28,P.set.azSize+1))">+</button></div></div>
    ${tog('azBold','خط عريض للأذكار')}${tog('showTashkeel','إظهار التشكيل في الأذكار')}${tog('showReward','إظهار الفضل والمصدر')}${tog('autoHide','إخفاء الذكر تلقائياً بعد تمامه')}${tog('tapCard','الضغط على الكارت كله للعدّ')}${tog('vibrate','اهتزاز لطيف عند العدّ')}
    <div class="s-item" style="margin-bottom:10px" onclick="updSet('countMode',P.set.countMode==='down'?'up':'down')"><span>نمط العدّاد</span><span class="pill">${s.countMode==='down'?'تنازلي':'تصاعدي'}</span></div>
    <div class="s-item" onclick="openNotifModal()"><span>تنبيهات الأذكار الدورية والصباح/المساء</span><span class="pill">${P.notif.on?'مفعّل':'إعداد'}</span></div>
  </div></div>`;
}

function copyText(idx,sn){let txt=E;if(typeof sn==='number'){const pObj=getMushafPage(curMushafPg),it=pObj&&pObj.items.find(x=>x.sn===sn&&x.ai===idx);txt=it?it.txt:E;}else if(typeof sn==='string'){txt=getAzList(sn)[idx][1];}else txt=STORIES[idx].body;if(!txt)return;if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('تم النسخ إلى الحافظة')).catch(()=>fallbackCopy(txt));else fallbackCopy(txt);}
function fallbackCopy(txt){try{const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('تم النسخ إلى الحافظة');}catch(e){toast('تعذّر النسخ');}}

let pickTab='surahs';
function openSurahModal(){renderSurahModal();}
function closeModal(){$('#modal').classList.remove('open');}
function renderSurahModal(){
  const m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><b style="font-size:16px">فهرس المصحف الشريف</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div>${chips(['السور (١١٤)','الأجزاء (٣٠)','انتقال لصفحة'],pickTab==='surahs'?0:pickTab==='juz'?1:2,'setPickTab')}<div class="sheet-body" id="sList"></div></div>`;
  renderPickBody();
}
function setPickTab(i){pickTab=['surahs','juz','page'][i];renderSurahModal();}
function renderPickBody(){
  const el=$('#sList');if(!el)return;
  if(pickTab==='surahs'){el.innerHTML=`<input class="inp" style="margin-bottom:8px" placeholder="ابحث باسم السورة أو رقمها…" value="${esc(mSearch)}" oninput="mSearch=this.value;renderSurahItems()"><div id="sItems"></div>`;renderSurahItems();}
  else if(pickTab==='juz'){el.innerHTML=`<div class="grid">${JUZ_PG.map((pg,i)=>`<div class="s-item" onclick="openMushafPage(${pg},true)"><b>الجزء ${arNum(i+1)}</b><span class="pill gold">ص ${arNum(pg)}</span></div>`).join(E)}</div>`;}
  else{el.innerHTML=`<div class="card"><div class="sub" style="margin-bottom:8px">اكتب رقم الصفحة (من ١ إلى ٦٠٤)</div><div class="row"><input id="pgInp" type="number" min="1" max="604" class="inp" style="flex:1" value="${curMushafPg}"><button class="btn g" onclick="openMushafPage(Number(document.getElementById('pgInp').value),true)">انتقال</button></div></div>`;}
}
function renderSurahItems(){
  const q=N(mSearch),el=$('#sItems');if(!el)return;
  const list=META.map((it,idx)=>({n:idx+1,name:it[0],c:it[1],mad:it[2],cached:Boolean(OFFLINE_S[idx+1]||P.surahPg[idx+1])})).filter(s=>!q||N(s.name).includes(q)||String(s.n)===mSearch.trim());
  el.innerHTML=`<div class="grid">${list.map(s=>`<div class="s-item" onclick="openSurah(${s.n},true)"><div style="display:flex;align-items:center;gap:9px"><span class="pill gold">${arNum(s.n)}</span><div><b style="font-size:14px">${esc(s.name)}</b><div class="sub" style="font-size:11px">${s.mad?'مدنية':'مكية'} · ${arNum(s.c)}</div></div></div><span class="sub">${s.cached?IC.check:'فتح'}</span></div>`).join(E)}</div>`;
}
function openStory(idx){const st=STORIES[idx],m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><span class="pill gold">${IC[st.ic]} ${esc(st.title)}</span><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><p style="font-size:18px;font-weight:500;line-height:2;padding:12px 4px">${esc(st.body)}</p><div style="display:flex;gap:8px;margin-top:10px"><button class="btn g" onclick="${st.surah?`openSurah(${st.surah},true)`:`closeModal();openAzCat('${st.az}')`}">${esc(st.actionLabel)}</button><button class="btn" onclick="copyText(${idx})">${IC.copy} نسخ</button></div></div>`;}
