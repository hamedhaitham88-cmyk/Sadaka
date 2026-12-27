const WIN_MSGS=[
  'تقبّل الله منك! «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ»',
  'بارك الله فيك، أتممت وردك كاملاً — حفظك الله بحفظه المتين',
  'ما شاء الله! «فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ»',
  'طوبى لمن واظب على ذكر ربه — جعل الله لك بكل حرف نوراً وبركة'
];

function showAzCompleteBanner(catName){
  const msg=WIN_MSGS[Math.floor(Math.random()*WIN_MSGS.length)];
  showInAppFloat(`أتممت ${catName} بنجاح — ${msg}`);
  if(P.notif&&P.notif.sendSys&&typeof pushSysNotif==='function'){
    pushSysNotif(`أتممت ${catName} ✓`,msg,'./index.html?az=morning','az-done');
  }
  if(P.set.vibrate&&navigator.vibrate)try{navigator.vibrate([25,60,35]);}catch(e){}
}

function startModQuiz(mIdx){const mod=TJ_MODS[mIdx];tjQuiz={mode:'mod',mIdx,title:mod.title,qs:mod.quiz,idx:0,ans:null,score:0,wrongMods:[]};render();scrollTo(0,0);}
function startFinalQuiz(){tjQuiz={mode:'final',mIdx:-1,title:'الاختبار النهائي الشامل في التجويد',qs:TJ_FINAL,idx:0,ans:null,score:0,wrongMods:[]};render();scrollTo(0,0);}
function pickQuizOpt(oi){
  if(!tjQuiz||tjQuiz.ans!==null)return;
  tjQuiz.ans=oi;const q=tjQuiz.qs[tjQuiz.idx];
  if(oi===q.ans)tjQuiz.score++;else if(q.mod&&!tjQuiz.wrongMods.includes(q.mod))tjQuiz.wrongMods.push(q.mod);
  render();
}
function nextQuizStep(){
  if(tjQuiz.idx+1<tjQuiz.qs.length){tjQuiz.idx++;tjQuiz.ans=null;}
  else{tjQuiz.done=true;if(tjQuiz.mode==='mod'){const pct=Math.round(tjQuiz.score*100/tjQuiz.qs.length);P.tjDone[TJ_MODS[tjQuiz.mIdx].id]=Math.max(P.tjDone[TJ_MODS[tjQuiz.mIdx].id]||0,pct);sv();}}
  render();scrollTo(0,0);
}

function openAzCat(cat){azCat=cat;if(cat==='المسبحة الحرة')sbIdx=null;T='adhkar';stopMic();stopA();render();scrollTo(0,0);}
function tapAz(k,t){
  const list=getAzList(azCat);
  const wasAllDone=list.length>0&&list.every((_,i)=>(CT[azCat+'_'+i]||0)>=list[i][2]);
  CT[k]=Math.min(t,(CT[k]||0)+1);
  if(P.set.vibrate&&navigator.vibrate)try{navigator.vibrate(12)}catch(e){}
  sv();
  const nowAllDone=list.length>0&&list.every((_,i)=>(CT[azCat+'_'+i]||0)>=list[i][2]);
  if(!wasAllDone&&nowAllDone)showAzCompleteBanner(azCat);
  render();
}
function tapSebhaItem(i){
  const sbList=getSebhaList(),defTg=(sbList[i]||sbList[0])[1];
  const tg=(P.sbTg&&P.sbTg[i]!==undefined)?P.sbTg[i]:defTg;
  const c=(P.sbCnt[i]||0)+1;
  P.sbCnt[i]=c;
  if(P.set.vibrate&&navigator.vibrate)try{navigator.vibrate(tg&&c%tg===0?[25,50,25]:10)}catch(e){}
  sv();
  if(tg>0&&c%tg===0)toast(`ما شاء الله! أتممت دورة (${arNum(tg)}) — تقبّل الله`);
  render();
}
function delCustomSebha(i){const cIdx=i-SEBHA_DEF.length;if(cIdx>=0){P.customSb.splice(cIdx,1);delete P.sbCnt[i];sbIdx=null;sv();toast('تم الحذف');render();}}
function switchQMode(){stopMic();stopA();qMode=qMode==='recite'?'listen':'recite';render();}

const ornateBanner=name=>`<div class="orn-banner"><svg viewBox="0 0 600 54" preserveAspectRatio="none"><rect x="2" y="3" width="596" height="48" rx="8" fill="none" stroke="var(--gold)" stroke-width="1.5" stroke-opacity=".75"/><rect x="7" y="7" width="586" height="40" rx="5" fill="var(--gold-soft)" fill-opacity=".35" stroke="var(--gold)" stroke-width="1" stroke-opacity=".45"/><path d="M52 7C66 15 66 39 52 47M548 7C534 15 534 39 548 47" fill="none" stroke="var(--gold)" stroke-width="1.3" stroke-opacity=".7"/><circle cx="28" cy="27" r="13" fill="none" stroke="var(--gold)" stroke-width="1.2"/><circle cx="28" cy="27" r="5" fill="var(--gold)" fill-opacity=".3"/><circle cx="572" cy="27" r="13" fill="none" stroke="var(--gold)" stroke-width="1.2"/><circle cx="572" cy="27" r="5" fill="var(--gold)" fill-opacity=".3"/></svg><div class="orn-banner-txt">سُورَةُ ${esc(name)}</div></div>`;

function render(){
  const isDark=document.body.classList.contains('dark'),nv=[['home',IC.home,'أذكاري'],['quran',IC.quran,'المصحف'],['adhkar',IC.dhikr,'الأذكار'],['tajweed',IC.tajweed,'التجويد']];
  document.body.classList.toggle('in-mushaf',T==='quran');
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
    h=`<div class="topbar"><div style="display:flex;gap:6px"><button class="icon-btn" onclick="toggleTheme()">${isDark?IC.sun:IC.moon}</button><button class="icon-btn" onclick="openNotifModal()" title="تنبيهات الأذكار" style="${P.notif.on?'color:var(--em);border-color:var(--em)':E}">${IC.bell}</button><button class="icon-btn" onclick="openSettings()">${IC.sliders}</button></div><b style="font-size:18px">صدقة</b><button class="icon-btn" onclick="openSurahModal()">${IC.menu}</button></div>
    <div class="bismillah-top">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
    <div class="date-strip"><span class="sub">${esc(hijri)} • ${esc(greg)}</span><span class="ramadan-pill">${daysToRam===0?'رمضان مبارك':`باقي ${arNum(daysToRam)} يوماً على رمضان`}</span>${IC.lantern}</div>
    <div class="card">
      <div class="row">
        <div><div class="sub">مواقيت الصلاة · ${esc(prayerData?prayerData.label:P.loc.label)}</div>${np?`<b style="font-size:17px;color:var(--em)">${np.nm} ${np.time}</b> <span class="pill gold">متبقي ${np.left}</span>`:'<span class="sub">جارٍ تحميل المواقيت…</span>'}</div>
        <div style="display:flex;gap:6px"><button class="btn" onclick="fetchPrayers(true)">${IC.pin} موقعي</button><button class="btn" onclick="openPrayerModal()">تغيير</button></div>
      </div>
      ${prayerData?`<div class="chips" style="margin:8px 0 0;padding:0">${[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']].map(([k,nm])=>`<span class="pill ${np&&np.k===k?'gold':E}">${nm} ${fmt12(prayerData.t[k])}</span>`).join(E)}</div>`:E}
    </div>
    ${P.khatmah?`<div class="card" style="background:var(--gold-soft);border-color:rgba(176,130,43,.35)"><div class="row"><div><div class="sub" style="color:var(--gold)">متابعة الختمة</div><b>سورة ${esc(P.khatmah.name)} · صفحة ${arNum(P.khatmah.pg)}</b></div><button class="btn g" onclick="resumeKhatmah()">أكمل القراءة</button></div></div>`:E}
    <div class="stories">${STORIES.map((st,idx)=>`<div class="story" onclick="openStory(${idx})"><div class="story-ring"><div class="story-in">${IC[st.ic]}</div></div><span>${esc(st.label)}</span></div>`).join(E)}</div>
    <div class="wird-hub"><div class="wird-head"><div><h1 style="font-size:21px">${greet}</h1><div class="sub">يومي، أنجزت ${arNum(doneC)} من ${arNum(tasks.length)}</div></div><div class="ring"><svg viewBox="0 0 54 54"><circle class="bg" cx="27" cy="27" r="22"/><circle class="fg" cx="27" cy="27" r="22" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span>٪${arNum(pct)}</span></div></div><div class="wird-list">${tasks.map(t=>`<div class="wird-item" onclick="${t.fn}"><div class="wird-l"><div class="wird-ic">${t.ic}</div><div><b style="font-size:14.5px">${esc(t.title)}</b><div class="sub" style="font-size:11.5px">${esc(t.sub)}</div></div></div>${t.done?`<span class="pill">${IC.check}</span>`:`<span class="btn g" style="padding:5px 12px;border-radius:99px">ابدأ الآن</span>`}</div>`).join(E)}</div></div>
    <h2>الاختصارات السريعة</h2><div class="grid"><div class="tile" onclick="hideText=true;qMode='recite';resetRecite();go('quran')"><div class="tile-ic">${IC.mic}</div><div><b>التسميع المباشر</b><div class="sub">تعرف تلقائي على السورة والآية</div></div></div><div class="tile" onclick="openNotifModal()"><div class="tile-ic">${IC.bell}</div><div><b>تذكير الأذكار</b><div class="sub">تنبيهات الصباح والمساء والدوري</div></div></div></div>`;
  }

  if(T==='quran'){
    const pObj=getMushafPage(curMushafPg);
    if(pObj&&!tarteelWordData.length)buildPageWords();
    const firstIt=pObj&&pObj.items[0];
    const isMarked=P.khatmah&&P.khatmah.pg===curMushafPg;

    h=`<div class="tarteel-bar">
      <button class="t-icon" onclick="openSurahModal()" title="الفهرس">${IC.menu}</button>
      <div class="t-head-box" onclick="openSurahModal()">
        <div><b>سُورَةُ ${esc(firstIt?firstIt.sName:'الفاتحة')}</b><span>صفحة ${arNum(curMushafPg)} | جزء ${arNum(pObj?pObj.j:1)} | حزب ${arNum(pObj?pObj.hizb:1)}</span></div>
        <button class="t-icon" style="${isMarked?'color:var(--gold)':E}" onclick="event.stopPropagation();saveKhatmahMark()" title="قرأت إلى هنا">${IC.bookmark}</button>
      </div>
      <button class="t-icon" onclick="toggleTheme()" title="الوضع الليلي / ورق المصحف">${isDark?IC.sun:IC.moon}</button>
      <button class="t-icon" onclick="openReciterModal()" title="اختيار القارئ">${IC.vol}</button>
      <button class="t-icon" onclick="openSettings()" title="الإعدادات">${IC.sliders}</button>
    </div>`;

    if(pgLoading||!pObj){
      h+=`<div class="card" style="margin:20px 14px;text-align:center;padding:36px 16px"><b style="color:var(--em)">جارٍ تحميل صفحة ${arNum(curMushafPg)} من المصحف…</b><p class="sub" style="margin-top:6px">تُحفظ الصفحة تلقائياً للعمل بدون إنترنت</p></div>`;
    }else{
      let bodyHtml=E,sheetOpen=false;
      pObj.items.forEach(it=>{
        if(it.ai===0){
          if(sheetOpen){bodyHtml+='</div>';sheetOpen=false;}
          bodyHtml+=ornateBanner(it.sName);
          if(it.sn!==1&&it.sn!==9)bodyHtml+=`<div class="mushaf-bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
        }
        if(!sheetOpen){bodyHtml+='<div class="mushaf-sheet">';sheetOpen=true;}
        const ws=tarteelWordData.filter(w=>w.sn===it.sn&&w.ai===it.ai),isP=playingKey.startsWith(`${it.sn}_${it.ai}_`);
        const wordsHtml=ws.map(w=>{const st=revealedMap[w.gi],cls=st?st:(hideText&&w.isWord?'hid':E);return `<span id="mw_${w.gi}" class="mw ${cls} ${isP?'hl':E}" onclick="openAyahSheet(${it.sn},${it.ai})">${esc(w.tok)}</span>`;}).join(' ');
        bodyHtml+=`${wordsHtml} <span onclick="openAyahSheet(${it.sn},${it.ai})">${rosetteHTML(it.ai+1)}</span> `;
      });
      if(sheetOpen)bodyHtml+='</div>';

      h+=`<div class="mushaf-leaf">${bodyHtml}</div>
      <div class="mushaf-foot-bar">
        <button class="btn" style="padding:5px 11px" ${curMushafPg<=1?'disabled style="opacity:.35"':E} onclick="flipPage(-1)">${IC.back} السابقة</button>
        <span style="cursor:pointer;font-weight:700" onclick="pickTab='page';openSurahModal()">صفحة ${arNum(curMushafPg)} / ٦٠٤</span>
        <button class="btn g" style="padding:5px 11px" ${curMushafPg>=604?'disabled style="opacity:.35"':E} onclick="flipPage(1)">التالية ${IC.next}</button>
      </div>`;
    }

    if(qMode==='listen'){
      h+=`<div class="listen-strip">
        <div class="row" style="margin-bottom:6px"><span class="sub">تكرار الآية (${esc(REC[P.set.rc][0])}):</span><div style="display:flex;gap:5px">${[[1,'١×'],[3,'٣×'],[5,'٥×'],[99,'∞']].map(([v,l])=>`<button class="btn ${P.set.rep===v?'g':E}" style="padding:4px 9px" onclick="P.set.rep=${v};sv();render()">${l}</button>`).join(E)}</div></div>
        <div class="row"><span class="sub">السرعة والوصل:</span><div style="display:flex;gap:5px">${[0.85,1,1.15].map(sp=>`<button class="btn ${(P.set.speed||1)===sp?'g':E}" style="padding:4px 9px" onclick="P.set.speed=${sp};if(auA)auA.playbackRate=${sp};sv();render()">${arNum(sp)}×</button>`).join(E)}<button class="btn ${P.set.gapless?'g':E}" style="padding:4px 9px" onclick="P.set.gapless=!P.set.gapless;sv();render()">وصل متصل</button></div></div>
      </div>`;
    }else if(recPaused&&!wantRec&&Object.keys(revealedMap).length){
      h+=`<div class="card" style="margin:8px 12px 0"><div class="row"><div><b style="color:var(--em)">التسميع متوقف مؤقتاً</b><div class="sub">${lastReport?`الدقة ٪${arNum(lastReport.pct)} · أخطاء ${arNum(lastReport.mistakes.length)}`:'اضغط المايك للمتابعة من حيث توقفت'}</div></div><div style="display:flex;gap:6px">${lastReport?`<button class="btn" onclick="openReportModal()">${IC.alert} الأخطاء</button>`:E}<button class="btn" onclick="resetRecite()">${IC.reset} من البداية</button></div></div></div>`;
    }else if(lastReport){
      h+=`<div class="card" style="margin:8px 12px 0"><div class="row"><span>دقة التلاوة: <b style="color:var(--em)">٪${arNum(lastReport.pct)}</b> · أخطاء: <b style="color:var(--bad)">${arNum(lastReport.mistakes.length)}</b></span><button class="btn" onclick="openReportModal()">${IC.alert} تقرير الأخطاء</button></div></div>`;
    }

    const fabHtml=qMode==='recite'
      ?`<button class="fab-mic ${wantRec?'rec':E}" onclick="toggleTarteelMic(this)" title="${wantRec?'إيقاف مؤقت':recPaused?'متابعة التسميع':'ابدأ التسميع'}">${IC.mic}</button>`
      :`<button class="fab-mic ${playingKey?'rec':E}" onclick="${playingKey?'stopA()':`playPageItem(${curMushafPg},0)`}" title="تشغيل / إيقاف التلاوة">${playingKey?IC.stop:IC.play}</button>`;

    dock=`<div class="tarteel-dock"><div class="tarteel-pill">
      <button class="t-tool on" onclick="switchQMode()">${qMode==='recite'?`${IC.vol}<span>سماع</span>`:`${IC.mic}<span>تسميع</span>`}</button>
      <button class="t-tool ${hideText?'on':E}" onclick="toggleHideMode()">${hideText?IC.eye:IC.eyeOff}<span>${hideText?'إظهار':'إخفاء'}</span></button>
      <button class="t-tool" onclick="revealNextWord()">${IC.stepW}<span>كلمة</span></button>
      <button class="t-tool" onclick="revealNextAyah()">${IC.stepA}<span>آية</span></button>
      ${lastReport&&qMode==='recite'?`<button class="t-tool on" onclick="openReportModal()">${IC.alert}<span>الأخطاء</span></button>`:E}
      ${(hideText||Object.keys(revealedMap).length)?`<button class="t-tool" onclick="resetRecite()" title="بدء من جديد">${IC.reset}</button>`:E}
    </div>${fabHtml}</div>`;
  }

  if(T==='adhkar'){
    if(!azCat){
      const baseCats=[
        ['أذكار الصباح',IC.sun,'كاملة من حصن المسلم'],
        ['أذكار المساء',IC.moon,'كاملة من حصن المسلم'],
        ['أذكار الصلاة',IC.prayer,'من الاستفتاح لما بعد السلام'],
        ['أذكار النوم والاستيقاظ',IC.moon,'المعوذات وآية الكرسي وخواتيم البقرة'],
        ['أذكار اليوم والليلة',IC.spark,'الوضوء والمسجد والطعام والسفر'],
        ['الرقية والجوامع',IC.shield,'الرقية الشرعية وأدعية الكرب']
      ];
      P.customCats.forEach(c=>baseCats.push([c,IC.bookmark,'قسم أذكار مخصص']));
      const totSb=Object.values(P.sbCnt).reduce((a,b)=>a+b,0);
      h=`<div class="topbar"><h1>الأذكار والأدعية</h1><div style="display:flex;gap:6px"><button class="btn" onclick="openNewCatModal()">${IC.plus} قسم</button><button class="icon-btn" onclick="openNotifModal()">${IC.bell}</button><button class="icon-btn" onclick="openSettings()">${IC.sliders}</button><button class="icon-btn" onclick="toggleTheme()">${isDark?IC.sun:IC.moon}</button></div></div>
      <div class="wird-list" style="border:1px solid var(--border);border-radius:18px">${baseCats.map(([nm,ic,sub])=>{
        const arr=getAzList(nm),doneN=arr.filter((_,i)=>(CT[nm+'_'+i]||0)>=arr[i][2]).length;
        return `<div class="wird-item" onclick="openAzCat('${esc(nm)}')"><div class="wird-l"><div class="wird-ic">${ic}</div><div><b>${esc(nm)}</b><div class="sub">${sub}</div></div></div><span class="pill">${arNum(doneN)}/${arNum(arr.length)}</span></div>`;
      }).join(E)}<div class="wird-item" onclick="openAzCat('المسبحة الحرة')"><div class="wird-l"><div class="wird-ic">${IC.dhikr}</div><div><b>المسبحة الحرة</b><div class="sub">قائمة التسبيحات المستقلة</div></div></div><span class="pill gold">${arNum(totSb)}</span></div></div>`;
    }else if(azCat==='المسبحة الحرة'){
      const sbList=getSebhaList();
      if(sbIdx===null){
        const totSb=Object.values(P.sbCnt).reduce((a,b)=>a+b,0);
        h=`<div class="topbar"><button class="btn" onclick="azCat=null;render()">${IC.back} الأذكار</button><b>المسبحة الحرة</b><button class="btn g" onclick="openNewSebhaModal()">${IC.plus} إضافة</button></div>
        <div class="card"><div class="row"><span>إجمالي تسبيحاتك</span><span class="pill gold">${arNum(totSb)}</span></div></div>
        <div class="wird-list" style="border:1px solid var(--border);border-radius:18px">${sbList.map(([ph,tg],i)=>{
          const c=P.sbCnt[i]||0;
          return `<div class="wird-item" onclick="sbIdx=${i};render();scrollTo(0,0)"><div class="wird-l"><div class="wird-ic">${IC.dhikr}</div><div><b style="font-size:14.5px">${esc(ph)}</b><div class="sub">${tg?`الهدف: ${arNum(tg)}`:'تسبيح مفتوح'}</div></div></div><span class="pill">${tg?`${arNum(c)}/${arNum(tg)}`:arNum(c)}</span></div>`;
        }).join(E)}</div>`;
      }else{
        const [ph,defTg]=sbList[sbIdx]||sbList[0];
        if(!P.sbTg)P.sbTg={};
        const tg=P.sbTg[sbIdx]!==undefined?P.sbTg[sbIdx]:defTg,c=P.sbCnt[sbIdx]||0;
        const rounds=tg?Math.floor(c/tg):0;
        const curInRound=tg?((c>0&&c%tg===0)?tg:(c%tg)):c;
        const pct=tg?Math.round(curInRound*100/tg):100;
        const r=82,circ=2*Math.PI*r,off=circ*(1-pct/100);
        h=`<div class="topbar"><button class="btn" onclick="sbIdx=null;render()">${IC.back} التسبيحات</button><b>المسبحة الحرة</b><button class="btn" onclick="P.sbCnt[${sbIdx}]=0;sv();render()">${IC.reset} تصفير</button></div>
        <div class="chips">${[33,99,100,1000,0].map(v=>`<button class="chip ${tg===v?'on':E}" onclick="P.sbTg=P.sbTg||{};P.sbTg[${sbIdx}]=${v};sv();render()">${v?`الهدف: ${arNum(v)}`:'مفتوح'}</button>`).join(E)}</div>
        <div class="sebha-stage">
          <div class="sebha-phrase">${esc(ph)}</div>
          <button class="sebha-dial" onclick="tapSebhaItem(${sbIdx})">
            <svg viewBox="0 0 196 196">
              <defs><linearGradient id="sbGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--em)"/><stop offset="100%" stop-color="var(--gold)"/></linearGradient></defs>
              <circle class="ring-bg" cx="98" cy="98" r="${r}"/>
              <circle class="ring-ticks" cx="98" cy="98" r="92"/>
              <circle class="ring-fg" cx="98" cy="98" r="${r}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
            </svg>
            <div class="sebha-center">
              <div class="sebha-num">${arNum(curInRound)}</div>
              <div class="sebha-sub">${tg?`من ${arNum(tg)}`:'تسبيح حر'}</div>
            </div>
          </button>
          <div class="sebha-stats">
            ${tg?`<span class="pill gold">الدورات: ${arNum(rounds)}</span><span class="pill">المتبقي: ${arNum(tg-curInRound)}</span>`:E}
            <span class="pill">الإجمالي: ${arNum(c)}</span>
          </div>
          ${sbIdx>=SEBHA_DEF.length?`<div style="margin-top:12px"><button class="btn" style="color:var(--bad)" onclick="delCustomSebha(${sbIdx})">${IC.trash} حذف التسبيحة</button></div>`:E}
        </div>`;
      }
    }else{
      const arr=getAzList(azCat),s=P.set;
      let itemsHtml=arr.map(([cat,txt,target,reward],i)=>{
        const k=azCat+'_'+i,cur=CT[k]||0,rem=Math.max(0,target-cur),done=rem===0;
        if(s.autoHide&&done)return E;
        const dispTxt=s.showTashkeel?txt:stripTashkeel(txt),btnLbl=done?`${IC.check} تم بحمد الله`:(s.countMode==='down'?arNum(rem):`${arNum(cur)} / ${arNum(target)}`);
        return `<div class="az-card" ${s.tapCard?`onclick="tapAz('${k}',${target})"`:E}><div class="az-top"><span class="az-cat">${esc(cat)}</span><div class="az-act">
          ${i>0?`<button class="az-share" onclick="event.stopPropagation();moveAz('${esc(azCat)}',${i},-1)" title="تقديم لأعلى">${IC.up}</button>`:E}
          ${i<arr.length-1?`<button class="az-share" onclick="event.stopPropagation();moveAz('${esc(azCat)}',${i},1)" title="تأخير لأسفل">${IC.down}</button>`:E}
          <button class="az-share" onclick="event.stopPropagation();openAzEdit('${esc(azCat)}',${i})" title="تعديل">${IC.edit}</button>
          <button class="az-share" onclick="event.stopPropagation();copyText(${i},'${esc(azCat)}')" title="نسخ">${IC.copy}</button>
        </div></div><div class="az-txt">${esc(dispTxt).replace(/\n/g,'<br>')}</div>${s.showReward&&reward?`<div class="az-meta"><b>الفضل:</b> ${esc(reward)}</div>`:E}<button class="az-bar ${done?'done':E}" onclick="event.stopPropagation();tapAz('${k}',${target})">${btnLbl}</button></div>`;
      }).join(E);
      if(!itemsHtml)itemsHtml=`<div class="card" style="text-align:center;padding:24px"><b style="color:var(--em)">${arr.length?'تم إتمام القسم بالكامل':'لا توجد أذكار بعد في هذا القسم'}</b><div style="margin-top:10px;display:flex;gap:8px;justify-content:center">${arr.length?`<button class="btn" onclick="arrReset('${esc(azCat)}')">${IC.reset} إعادة القراءة</button>`:E}<button class="btn g" onclick="openAzEdit('${esc(azCat)}',-1)">${IC.plus} إضافة ذكر</button></div></div>`;
      h=`<div class="topbar"><button class="btn" onclick="azCat=null;render()">${IC.back} رجوع</button><b style="font-size:15.5px">${esc(azCat)}</b><div style="display:flex;gap:5px"><button class="btn g" style="padding:6px 10px" onclick="openAzEdit('${esc(azCat)}',-1)">${IC.plus} إضافة</button><button class="icon-btn" onclick="openSettings()">${IC.sliders}</button></div></div>
      <div class="row" style="margin-bottom:4px"><span class="sub">${arNum(arr.length)} ذكر · استخدم ▲ ▼ للترتيب</span><div style="display:flex;gap:6px"><button class="btn" style="padding:4px 10px" onclick="arrReset('${esc(azCat)}')">${IC.reset} تصفير</button>${P.customAz[azCat]&&AZ[azCat]?`<button class="btn" style="padding:4px 10px" onclick="resetAzToDefault('${esc(azCat)}')">الأصلي</button>`:E}</div></div>`+itemsHtml;
    }
  }

  if(T==='tajweed'){
    if(tjQuiz){
      if(tjQuiz.done){
        const pct=Math.round(tjQuiz.score*100/tjQuiz.qs.length);
        h=`<div class="topbar"><button class="btn" onclick="tjQuiz=null;render()">${IC.back} رجوع</button><b>النتيجة النهائية</b><span></span></div>
        <div class="card" style="text-align:center;padding:24px 16px"><div class="pill gold" style="margin-bottom:10px">${esc(tjQuiz.title)}</div><h1 style="font-size:34px;color:${pct>=75?'var(--em)':'var(--gold)'}">٪${arNum(pct)}</h1><p class="sub" style="margin:6px 0 14px">أجبت صحيحاً على ${arNum(tjQuiz.score)} من ${arNum(tjQuiz.qs.length)} أسئلة</p>${tjQuiz.wrongMods.length?`<div class="az-reward" style="text-align:right"><b>أجزاء يُنصح بمراجعتها:</b> ${esc(tjQuiz.wrongMods.join('، '))}</div>`:'<div class="pill" style="margin-bottom:10px">ممتاز — إتقان كامل للأحكام</div>'}<div class="row" style="justify-content:center;margin-top:12px"><button class="btn" onclick="tjQuiz.idx=0;tjQuiz.ans=null;tjQuiz.score=0;tjQuiz.done=false;tjQuiz.wrongMods=[];render()">${IC.reset} إعادة الاختبار</button>${tjQuiz.mode==='mod'&&tjQuiz.mIdx+1<TJ_MODS.length?`<button class="btn g" onclick="tjQuiz=null;tjModIdx=${tjQuiz.mIdx+1};render()">الجزء التالي ${IC.next}</button>`:`<button class="btn g" onclick="tjQuiz=null;tjModIdx=null;render()">قائمة التجويد</button>`}</div></div>`;
      }else{
        const q=tjQuiz.qs[tjQuiz.idx];
        h=`<div class="topbar"><button class="btn" onclick="tjQuiz=null;render()">${IC.back} خروج</button><b style="font-size:14.5px">${esc(tjQuiz.title)}</b><span class="pill">${arNum(tjQuiz.idx+1)}/${arNum(tjQuiz.qs.length)}</span></div>
        <div class="card"><div class="row" style="margin-bottom:8px"><span class="pill gold">النتيجة: ${arNum(tjQuiz.score)}</span>${q.mod?`<span class="sub">${esc(q.mod)}</span>`:E}</div><h2 style="margin:8px 0">${esc(q.q)}</h2>${q.opts.map((op,oi)=>`<button class="quiz-opt ${tjQuiz.ans===null?E:oi===q.ans?'right':oi===tjQuiz.ans?'wrong':E}" onclick="pickQuizOpt(${oi})">${esc(op)}</button>`).join(E)}${tjQuiz.ans!==null?`<div class="az-reward" style="margin:10px 0 0"><b>السبب التجويدي:</b> ${esc(q.why)}</div><button class="btn g" style="margin-top:10px;width:100%;justify-content:center" onclick="nextQuizStep()">${tjQuiz.idx+1<tjQuiz.qs.length?'السؤال التالي':'عرض النتيجة'}</button>`:E}</div>`;
      }
    }else if(tjModIdx!==null){
      const mod=TJ_MODS[tjModIdx];
      h=`<div class="topbar"><button class="btn" onclick="tjModIdx=null;render()">${IC.back} الأجزاء</button><b style="font-size:15px">${esc(mod.title)}</b><button class="btn g" onclick="startModQuiz(${tjModIdx})">اختبار الجزء</button></div>
      <div class="card"><p class="sub">${esc(mod.summary)}</p></div>`+
      mod.rules.map(r=>`<div class="card"><b style="font-size:15.5px;color:var(--em)">${esc(r.name)}</b><div class="ltr-box">${r.letters.map(l=>`<span class="ltr">${esc(l)}</span>`).join(E)}</div><p style="font-size:13.5px;line-height:1.85;margin-bottom:8px">${esc(r.desc)}</p><div class="az-reward"><b>طريقة النطق العملي:</b> ${esc(r.how)}</div>${r.warn?`<div class="az-reward" style="border-color:var(--gold);background:var(--gold-soft)"><b>تنبيه مهم:</b> ${esc(r.warn)}</div>`:E}${r.ex.map(ex=>{const isExPlay=playingKey===`${ex.s}_${ex.a-1}_0`;return `<div class="card" style="background:var(--card2);margin:6px 0;padding:10px 12px"><div class="row"><div style="font-size:20px;font-weight:500">${ex.txt}</div><button class="btn ${isExPlay?E:'g'}" onclick="${isExPlay?'stopA()':`playSingleAyah(${ex.s},${ex.a-1},0)`}">${isExPlay?`${IC.stop} إيقاف`:`${IC.vol} الحصري`}</button></div><div class="sub" style="margin-top:3px">${esc(ex.note)}</div></div>`;}).join(E)}</div>`).join(E)+
      `<button class="btn g" style="width:100%;justify-content:center;padding:13px;margin:8px 0" onclick="startModQuiz(${tjModIdx})">ابدأ اختبار هذا الجزء (${arNum(mod.quiz.length)} أسئلة)</button>`;
    }else{
      const doneMods=TJ_MODS.filter(m=>(P.tjDone[m.id]||0)>=70).length;
      h=`<div class="topbar"><h1>أكاديمية التجويد</h1><button class="icon-btn" onclick="toggleTheme()">${isDark?IC.sun:IC.moon}</button></div>
      <div class="card"><div class="row"><div><b>منهج التجويد التطبيقي</b><div class="sub">اختر جزءاً للشرح المفصل ثم اختبر نفسك عليه</div></div><span class="pill">${arNum(doneMods)}/${arNum(TJ_MODS.length)} متقن</span></div></div>
      <div class="wird-list" style="border:1px solid var(--border);border-radius:18px;margin-bottom:12px">${TJ_MODS.map((m,i)=>{const sc=P.tjDone[m.id];return `<div class="wird-item" onclick="tjModIdx=${i};render();scrollTo(0,0)"><div class="wird-l"><div class="wird-ic">${IC.tajweed}</div><div><b>${esc(m.title)}</b><div class="sub">${esc(m.sub)}</div></div></div>${sc?`<span class="pill">٪${arNum(sc)}</span>`:`<span class="sub">${IC.next}</span>`}</div>`;}).join(E)}</div>
      <div class="card" style="background:var(--gold-soft);border-color:rgba(176,130,43,.35)"><div class="row"><div><b style="color:var(--gold)">الاختبار النهائي الشامل</b><div class="sub">١٢ سؤالاً تطبيقياً على جميع أحكام التجويد</div></div><button class="btn g" onclick="startFinalQuiz()">ابدأ النهائي</button></div></div>`;
    }
  }

  $('#v').innerHTML=h;$('#dock').innerHTML=dock;
}

function arrReset(cat){getAzList(cat).forEach((_,i)=>delete CT[cat+'_'+i]);sv();toast('تم تصفير '+cat);render();}
const go=k=>{if(k==='adhkar'&&T!=='adhkar')azCat=null;if(k==='tajweed'&&T!=='tajweed'){tjModIdx=null;tjQuiz=null;}recStartGi=0;T=k;stopMic();stopA();render();scrollTo(0,0);};

(function init(){
  const qp=new URLSearchParams(location.search);
  restorePausedForPage(curMushafPg);
  if(qp.get('az')==='morning')openAzCat('أذكار الصباح');
  else if(qp.get('az')==='evening')openAzCat('أذكار المساء');
  else if(qp.get('tab')==='quran'){T='quran';buildPageWords();render();}
  else{buildPageWords();render();}
  if(!getMushafPage(curMushafPg))fetchMushafPage(curMushafPg).then(ok=>{if(ok){buildPageWords();render();}});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
  setTimeout(checkNotifSchedule,2000);
})();
