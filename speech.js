const JUZ_PG=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
const STOP_W=new Set(['الله','من','في','على','الى','عن','ان','ما','لا','لم','لن','قد','كان','هو','هم','الذين','الذي','التي','قل','يا','ايها','رب','ربنا','عليهم','لهم','بهم','فيها','منها','ولهم','وما','ولا','الا','اذا','ثم','او','بل']);
const cleanBase=t=>String(t).replace(/[\u064B-\u065F\u06D6-\u06ED\u0640\u06E5\u06E6]/g,E).replace(/ءا/g,'ا').replace(/[ٱأإآ]/g,'ا').replace(/[ؤئء]/g,'ء').replace(/ى/g,'ي').replace(/ة/g,'ه');
const N=t=>cleanBase(t).replace(/و\u0670/g,'ا').replace(/\u0670/g,E).replace(/[^\u0621-\u064A ]/g,E).trim();
const phon=w=>w.replace(/ذ/g,'ز').replace(/ث/g,'س').replace(/ظ/g,'ض').replace(/ص/g,'س');
const skel=w=>w.length<5?phon(w):phon(w[0]+w.slice(1).replace(/[اوي]/g,E));

let recAudioUrl=E,mr=null,mrStream=null,mrChunks=[],mrBlocked=false;

function makeForms(tok){
  const raw=String(tok),b=cleanBase(raw);
  const f1=b.replace(/و\u0670/g,'ا').replace(/\u0670/g,E).replace(/[^\u0621-\u064A]/g,E);
  if(!f1)return[E];
  const out=[f1,b.replace(/و\u0670/g,'ا').replace(/\u0670/g,'ا').replace(/[^\u0621-\u064A]/g,E),b.replace(/\u0670/g,E).replace(/[^\u0621-\u064A]/g,E)];
  if(f1.includes('نب'))out.push(f1.replace(/نب/g,'مب'));
  if(f1.endsWith('ت'))out.push(f1.slice(0,-1)+'ه');
  if(f1.endsWith('وا'))out.push(f1.slice(0,-1));
  if(raw.includes('\u064B')&&f1.endsWith('ا')){const base=f1.slice(0,-1);out.push(base,base+'ن');}
  if(/[\u064B\u064C\u064D]/.test(raw))out.push(f1+'ن');
  if(f1==='يايها')out.push('ياايها');
  if(f1==='هؤلاء')out.push('هاولاء');
  return[...new Set(out.filter(Boolean))];
}

const ttsText=t=>String(t).replace(/[\u06D6-\u06ED]/g,E).replace(/ٱ/g,'ا').replace(/و\u0670/g,'ا').replace(/(رحم|إل|ه|ذ|لك)([\u064E-\u0652]*)\u0670/g,'$1$2').replace(/\u0670/g,'ا');
function lev(a,b){const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]?1:0));return d[a.length][b.length]}
const simStr=(a,b)=>a===b||(a.length>=3&&b.length>=3&&(phon(a)===phon(b)||lev(a,b)<=1||(a.length>=5&&b.length>=5&&(skel(a)===skel(b)||lev(a,b)<=2))));
const sim=(exp,sp)=>exp.forms.some(f=>simStr(f,sp));

function stripLeadingIntro(spoken,firstExp){
  if(!firstExp||sim(firstExp,spoken[0]||E))return spoken;
  const intro=new Set(['اعوذ','بالله','من','الشيطان','الرجيم','بسم','الله','الرحمن','الرحيم']);
  let idx=0;while(idx<spoken.length&&idx<9&&intro.has(spoken[idx])&&!sim(firstExp,spoken[idx]))idx++;
  return spoken.slice(idx);
}

// ═══ محرك مطابقة محكوم بنطاق 3x3 (لا يقفز أبداً ولا يعلق على كلمة خاطئة) ═══
function alignBounded(rw,spoken){
  const ok=Array(rw.length).fill(false),matchedJ=Array(rw.length).fill(-1);
  let i=0,j=0;
  while(i<rw.length&&j<spoken.length){
    if(sim(rw[i],spoken[j])){ok[i]=true;matchedJ[i]=j;i++;j++;continue;}
    if(j+1<spoken.length&&sim(rw[i],spoken[j]+spoken[j+1])){ok[i]=true;matchedJ[i]=j;i++;j+=2;continue;}
    if(i+1<rw.length){
      const a0=rw[i].forms[0],b0=rw[i+1].forms[0];
      const mm=simStr(a0+b0,spoken[j])||(a0.endsWith('ن')&&(simStr(a0.slice(0,-1)+b0,spoken[j])||simStr(a0.slice(0,-1)+'م'+b0,spoken[j])));
      if(mm){ok[i]=true;ok[i+1]=true;matchedJ[i]=j;matchedJ[i+1]=j;i+=2;j++;continue;}
    }
    let found=false;
    for(let d=1;d<=5&&!found;d++){
      for(let di=0;di<=Math.min(3,d)&&!found;di++){
        const dj=d-di;
        if(dj>3||i+di>=rw.length||j+dj>=spoken.length)continue;
        if(sim(rw[i+di],spoken[j+dj])){
          const nextConf=(i+di+1<rw.length&&j+dj+1<spoken.length&&sim(rw[i+di+1],spoken[j+dj+1]));
          const strong1=(di<=1&&spoken[j+dj].length>=4);
          if(di===0||nextConf||strong1){
            i+=di;j+=dj;ok[i]=true;matchedJ[i]=j;i++;j++;found=true;
          }
        }
      }
    }
    if(!found)j++;
  }
  return{ok,matchedJ};
}

function setLiveStatus(){const lb=$('#liveBar');if(lb)lb.style.display='none';}

function stopAudioRec(){
  if(mr&&mr.state!=='inactive'){try{mr.stop();}catch(e){}}
  else if(mrStream){mrStream.getTracks().forEach(t=>t.stop());mrStream=null;}
}

function startAudioRec(stream){
  try{
    mrStream=stream;mrChunks=[];
    const opts=MediaRecorder.isTypeSupported('audio/webm')?{mimeType:'audio/webm'}:MediaRecorder.isTypeSupported('audio/mp4')?{mimeType:'audio/mp4'}:{};
    mr=new MediaRecorder(stream,opts);
    mr.ondataavailable=ev=>{if(ev.data&&ev.data.size>0)mrChunks.push(ev.data);};
    mr.onstop=()=>{
      if(mrChunks.length){
        if(recAudioUrl)try{URL.revokeObjectURL(recAudioUrl);}catch(e){}
        recAudioUrl=URL.createObjectURL(new Blob(mrChunks,{type:mr.mimeType||'audio/webm'}));
      }
      if(mrStream){mrStream.getTracks().forEach(t=>t.stop());mrStream=null;}
      mr=null;
      if(T==='quran')render();
    };
    mr.start(300);
  }catch(e){mr=null;if(mrStream){mrStream.getTracks().forEach(t=>t.stop());mrStream=null;}}
}

function stopMic(){
  wantRec=false;
  if(rec){try{rec.stop()}catch(e){}rec=null;}
  stopAudioRec();
  document.querySelectorAll('.fab-mic.rec').forEach(b=>b.classList.remove('rec'));
  setLiveStatus();
}

function buildMistakeReport(realWords,okArr,matchedJ,spoken){
  const lastOk=okArr.lastIndexOf(true);if(lastOk<0)return null;
  const span=lastOk+1,mistakes=[];let okCount=0;
  for(let k=0;k<span;k++){
    if(okArr[k]){okCount++;continue;}
    let prevJ=-1,nextJ=spoken.length;
    for(let p=k-1;p>=0;p--)if(matchedJ[p]>=0){prevJ=matchedJ[p];break;}
    for(let q=k+1;q<span;q++)if(matchedJ[q]>=0){nextJ=matchedJ[q];break;}
    mistakes.push({tok:realWords[k].tok,sn:realWords[k].sn,ai:realWords[k].ai,heard:spoken.slice(prevJ+1,nextJ).join(' ')||'سقطت أثناء التلاوة'});
  }
  return{pct:Math.round(okCount*100/span),total:span,ok:okCount,mistakes};
}

function savePageProgress(){
  const pObj=getMushafPage(curMushafPg);if(!pObj)return;
  pObj.items.forEach(it=>{
    const ws=tarteelWordData.filter(w=>w.sn===it.sn&&w.ai===it.ai&&w.isWord);
    const okC=ws.filter(w=>revealedMap[w.gi]==='ok').length;
    if(ws.length&&okC>0){P.hifz[it.sn]=P.hifz[it.sn]||{};P.hifz[it.sn][it.ai]=Math.max(P.hifz[it.sn][it.ai]||0,Math.round(okC*100/ws.length));}
  });sv();
}

// ═══ التعرف الدقيق على أي سورة أو آية في المصحف كله ═══
let detectBusy=false,lastDetectLen=0,advancingPage=false;
function scorePhraseMatch(txt,spoken){
  const wds=txt.trim().split(/\s+/).map(t=>({forms:makeForms(t)})).filter(x=>x.forms[0]);
  if(!wds.length)return 0;
  const {ok}=alignBounded(wds,spoken.slice(0,Math.min(spoken.length,wds.length+3)));
  return ok.filter(Boolean).length;
}

async function autoDetectAndJump(spoken,sessionInfo){
  if(detectBusy||spoken.length<3||spoken.length===lastDetectLen)return;
  detectBusy=true;lastDetectLen=spoken.length;
  try{
    let best=null;
    const minNeeded=spoken.length>=4?3:2;
    let cands=[];
    // 1. البحث في المصحف الكامل أولاً عبر Quran.com لضمان دقة الآية المطلوبة في كل السور
    try{
      const r=await fetch(`https://api.quran.com/api/v4/search?q=${encodeURIComponent(spoken.slice(0,7).join(' '))}&size=10`);
      const d=await r.json();
      if(d&&d.search&&Array.isArray(d.search.results)){
        cands=d.search.results.map(x=>{const [s,a]=(x.verse_key||'').split(':').map(Number);return{sn:s,ai:a-1,txt:x.text||E};}).filter(x=>x.sn);
      }
    }catch(e){}
    // 2. بديل عبر AlQuran.cloud بأقوى كلمتين مميزتين
    if(!cands.length){
      const kws=[...spoken].filter(w=>w.length>=4&&!STOP_W.has(w)).sort((a,b)=>b.length-a.length);
      for(const kw of kws.slice(0,2)){
        try{
          const r2=await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(kw)}/all/quran-simple-clean`);
          const d2=await r2.json();
          if(d2.code===200&&d2.data&&d2.data.matches){
            cands.push(...d2.data.matches.slice(0,20).map(m=>({sn:m.surah.number,ai:m.numberInSurah-1,txt:m.text})));
          }
        }catch(e){}
      }
    }
    // 3. تقييم الكاش المحلي أيضاً (للأوفلاين)
    const allCached={...OFFLINE_PAGES,...P.mPages};
    Object.values(allCached).forEach(pObj=>{
      if(!pObj||!pObj.items)return;
      pObj.items.forEach(it=>{cands.push({pg:pObj.pg,sn:it.sn,ai:it.ai,txt:it.txt});});
    });

    for(const c of cands){
      const sc=scorePhraseMatch(c.txt,spoken);
      const wLen=c.txt.trim().split(/\s+/).length;
      const req=wLen<=2?wLen:minNeeded;
      if(sc>=req&&(!best||sc>best.sc))best={pg:c.pg||0,sn:c.sn,ai:c.ai,sc};
    }

    if(best&&!best.pg){
      if(OFFLINE_S[best.sn])best.pg=OFFLINE_S[best.sn].p;
      else if(P.surahPg[best.sn]&&best.ai===0)best.pg=P.surahPg[best.sn];
      else{
        const r3=await fetch(`https://api.alquran.cloud/v1/ayah/${best.sn}:${best.ai+1}/quran-uthmani`);
        const d3=await r3.json();
        if(d3.code===200&&d3.data)best.pg=d3.data.page;
      }
    }

    if(best&&best.pg&&wantRec){
      if(!getMushafPage(best.pg))await fetchMushafPage(best.pg);
      if(getMushafPage(best.pg)&&wantRec){
        curMushafPg=best.pg;revealedMap={};lastReport=null;recPaused=false;delete P.pausedRecite;sv();buildPageWords();
        const fWord=tarteelWordData.find(w=>w.sn===best.sn&&w.ai===best.ai&&w.isWord);
        sessionInfo.realWords=tarteelWordData.slice(fWord?fWord.gi:0).filter(w=>w.isWord);
        sessionInfo.locked=true;
        toast(`سورة ${META[best.sn-1][0]} · آية ${arNum(best.ai+1)}`);
        render();
        const fab=document.querySelector('.fab-mic');if(fab)fab.classList.add('rec');
        applyMatchToSession(spoken,sessionInfo);
      }
    }
  }catch(e){}
  detectBusy=false;
}

async function advanceRecitePage(spokenAfter,sessionInfo){
  if(advancingPage||curMushafPg>=604||!wantRec)return;
  advancingPage=true;
  savePageProgress();
  const nextPg=curMushafPg+1;
  if(!getMushafPage(nextPg))await fetchMushafPage(nextPg);
  if(getMushafPage(nextPg)&&wantRec){
    curMushafPg=nextPg;revealedMap={};lastReport=null;recStartGi=0;recPaused=false;delete P.pausedRecite;sv();buildPageWords();
    sessionInfo.realWords=tarteelWordData.filter(w=>w.isWord);
    sessionInfo.spokenOffset+=spokenAfter;
    sessionInfo.locked=true;
    toast(`صفحة ${arNum(nextPg)}`);
    render();
    const fab=document.querySelector('.fab-mic');if(fab)fab.classList.add('rec');
  }
  advancingPage=false;
}

function applyMatchToSession(allSpoken,sessionInfo){
  const spoken=allSpoken.slice(sessionInfo.spokenOffset);
  if(!spoken.length)return;
  const rw=sessionInfo.realWords;
  let {ok,matchedJ}=alignBounded(rw,spoken);
  let matchedCnt=ok.filter(Boolean).length;

  if(!sessionInfo.locked){
    // لازم تطابق حقيقي من البداية أو من نفس الصفحة، وإلا ابحث عن السورة الجديدة في المصحف
    if(matchedCnt>=2||(rw.length<=2&&matchedCnt>=1)){
      sessionInfo.locked=true;
    }else if(spoken.length>=3){
      const pObj=getMushafPage(curMushafPg);
      let samePgHit=null;
      if(pObj){
        pObj.items.forEach(it=>{
          const sc=scorePhraseMatch(it.txt,spoken),wLen=it.txt.trim().split(/\s+/).length;
          if(sc>=(wLen<=2?wLen:3)&&(!samePgHit||sc>samePgHit.sc))samePgHit={sn:it.sn,ai:it.ai,sc};
        });
      }
      if(samePgHit){
        const fW=tarteelWordData.find(w=>w.sn===samePgHit.sn&&w.ai===samePgHit.ai&&w.isWord);
        if(fW){
          sessionInfo.realWords=tarteelWordData.slice(fW.gi).filter(w=>w.isWord);
          sessionInfo.locked=true;
          const res2=alignBounded(sessionInfo.realWords,spoken);
          ok=res2.ok;matchedJ=res2.matchedJ;matchedCnt=ok.filter(Boolean).length;
        }
      }else if(P.set.autoJump){
        autoDetectAndJump(spoken,sessionInfo);
        return;
      }
    }else return;
  }

  const lastOk=ok.lastIndexOf(true);
  if(lastOk>=0){
    for(let k=0;k<=lastOk;k++){
      const w=sessionInfo.realWords[k];
      if(ok[k]){revealedMap[w.gi]='ok';const el=document.getElementById('mw_'+w.gi);if(el)el.className='mw ok';}
      else if(k<=lastOk-2){revealedMap[w.gi]='err';const el=document.getElementById('mw_'+w.gi);if(el)el.className='mw err';}
    }
    sessionInfo.last={expSlice:sessionInfo.realWords,ok,matchedJ,spoken};
    // تقلب الصفحة تلقائياً فقط لما تخلص آخر كلمة في الصفحة
    if(lastOk>=rw.length-1&&curMushafPg<604){
      advanceRecitePage((matchedJ[lastOk]>=0?matchedJ[lastOk]+1:spoken.length),sessionInfo);
    }
  }
}

function startSpeechSession(btn,sessionInfo){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  curFinTxt=E;lastDetectLen=0;
  rec=new SR();rec.lang='ar-SA';rec.continuous=true;rec.interimResults=true;rec.maxAlternatives=5;
  rec.onresult=e=>{
    let finParts=[],intr=E;
    for(let i=0;i<e.results.length;i++){
      const res=e.results[i],tr=(res[0].transcript||E).trim();if(!tr)continue;
      if(res.isFinal){if(finParts[finParts.length-1]!==tr)finParts.push(tr);}
      else intr+=' '+tr;
    }
    curFinTxt=finParts.join(' ').trim();
    const fullTxt=(committedTxt+' '+curFinTxt+' '+intr).trim();
    let spoken=N(fullTxt).split(/\s+/).filter(Boolean);if(!spoken.length)return;
    if(!sessionInfo.locked)spoken=stripLeadingIntro(spoken,sessionInfo.realWords[0]);
    if(!spoken.length)return;
    applyMatchToSession(spoken,sessionInfo);
  };
  rec.onerror=e=>{
    if(e.error==='no-speech'||e.error==='aborted')return;
    if(e.error==='audio-capture'&&mr){mrBlocked=true;stopAudioRec();return;}
    wantRec=false;
    const m={'not-allowed':'تم رفض إذن الميكروفون.','service-not-allowed':'التعرف الصوتي يتطلب Chrome على HTTPS.','audio-capture':'تعذّر الوصول للميكروفون.','network':'التعرف الصوتي يحتاج إنترنت.'};
    toast(m[e.error]||'تعذّر التسجيل: '+e.error);
  };
  rec.onend=()=>{
    if(curFinTxt){committedTxt=(committedTxt+' '+curFinTxt).trim();curFinTxt=E;}
    rec=null;
    if(wantRec){setTimeout(()=>{if(wantRec)startSpeechSession(btn,sessionInfo);},200);return;}
    stopAudioRec();
    btn.classList.remove('rec');setLiveStatus();
    if(sessionInfo.last){
      const {expSlice,ok,matchedJ,spoken}=sessionInfo.last,lastOk=ok.lastIndexOf(true);
      for(let k=0;k<=lastOk;k++){revealedMap[expSlice[k].gi]=ok[k]?'ok':'err';}
      lastReport=buildMistakeReport(expSlice,ok,matchedJ,spoken);
      if(lastReport&&lastReport.mistakes.length)toast(`توقف (${arNum(lastReport.pct)}%) — اضغط الأخطاء أو استمع لتسجيلك`);
      else if(lastReport)toast('ما شاء الله! تلاوة متقنة ١٠٠٪');
    }
    if(Object.keys(revealedMap).length){
      recPaused=true;
      P.pausedRecite={pg:curMushafPg,revealedMap:{...revealedMap},lastReport};
    }
    savePageProgress();render();
  };
  try{rec.start();}catch(e){wantRec=false;rec=null;stopAudioRec();btn.classList.remove('rec');toast('تعذّر تشغيل الميكروفون هنا');}
}

async function toggleTarteelMic(btn){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)return toast('التعرف الصوتي غير مدعوم هنا — افتح الصفحة في Chrome');
  if(wantRec||rec){wantRec=false;if(rec)try{rec.stop()}catch(e){}return;}
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
    try{
      const st=await navigator.mediaDevices.getUserMedia({audio:true});
      if(!mrBlocked&&typeof MediaRecorder!=='undefined')startAudioRec(st);
      else st.getTracks().forEach(t=>t.stop());
    }catch(err){return toast(location.protocol==='file:'?'الميكروفون محجوب على file:// — افتح عبر HTTPS':'يرجى السماح بإذن الميكروفون');}
  }
  if(!tarteelWordData.length)buildPageWords();
  let ss=recStartGi>0?recStartGi:tarteelWordData.findIndex(w=>w.isWord&&!revealedMap[w.gi]);
  if(ss<0||ss>=tarteelWordData.length){revealedMap={};ss=0;recStartGi=0;recPaused=false;delete P.pausedRecite;sv();render();}
  const realWords=tarteelWordData.slice(ss).filter(w=>w.isWord);
  // locked = false عند الضغط العادي ليتمكن من التعرف والانتقال لأي سورة جديدة يقرأها
  const sessionInfo={realWords,spokenOffset:0,locked:recStartGi>0,last:null};
  committedTxt=E;curFinTxt=E;lastReport=null;wantRec=true;recStartGi=0;
  const fab=document.querySelector('.fab-mic')||btn;fab.classList.add('rec');
  setLiveStatus();
  startSpeechSession(fab,sessionInfo);
}

function startReciteFrom(sn,ai){
  const first=tarteelWordData.find(w=>w.sn===sn&&w.ai===ai&&w.isWord);
  if(first){recStartGi=first.gi;tarteelWordData.filter(w=>w.gi>=first.gi).forEach(w=>delete revealedMap[w.gi]);}
  qMode='recite';closeModal();render();
  setTimeout(()=>{const fab=document.querySelector('.fab-mic');if(fab)toggleTarteelMic(fab);},80);
}

function openReportModal(){if(!lastReport)return;const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>تقرير تصحيح التلاوة (الدقة ٪${arNum(lastReport.pct)})</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">${recAudioUrl?`<div class="card" style="padding:10px"><div class="sub" style="margin-bottom:6px">استمع لتسجيلك الصوتي:</div><audio controls src="${recAudioUrl}" style="width:100%;height:38px"></audio></div>`:E}${lastReport.mistakes.length===0?'<div class="card" style="text-align:center;color:var(--em)"><b>تلاوة صحيحة بالكامل بدون أي أخطاء</b></div>':lastReport.mistakes.map(ms=>`<div class="card" style="padding:12px"><div class="row"><div><span class="sub">الكلمة الصحيحة:</span> <b style="color:var(--em);font-size:18px">${esc(ms.tok)}</b> <span class="pill">${esc(META[ms.sn-1][0])} · آية ${arNum(ms.ai+1)}</span></div><button class="btn g" onclick="playSingleAyah(${ms.sn},${ms.ai})">${IC.vol} استماع</button></div><div class="sub" style="margin-top:6px">ما سُمع منك: <b style="color:var(--bad)">${esc(ms.heard)}</b></div></div>`).join(E)}</div></div>`;}
function revealNextWord(){if(!hideText){hideText=true;revealedMap={};render();return;}const next=tarteelWordData.find(w=>w.isWord&&!revealedMap[w.gi]);if(!next)return toast('تم كشف الصفحة كاملة');revealedMap[next.gi]='ok';const el=document.getElementById('mw_'+next.gi);if(el)el.className='mw ok';else render();}
function revealNextAyah(){if(!hideText){hideText=true;revealedMap={};render();return;}const next=tarteelWordData.find(w=>w.isWord&&!revealedMap[w.gi]);if(!next)return toast('تم كشف الصفحة كاملة');tarteelWordData.filter(w=>w.sn===next.sn&&w.ai===next.ai&&w.isWord).forEach(w=>revealedMap[w.gi]='ok');render();}
function toggleHideMode(){hideText=!hideText;if(hideText){resetRecite();}else render();}

const ayUrl=(sn,ai,rIdx)=>`https://everyayah.com/data/${REC[rIdx][1]}/${p3(sn)}${p3(ai+1)}.mp3`;
function stopA(){clearInterval(auTimer);auTimer=null;if(auA){auA.onended=auA.onerror=null;auA.pause();auA=null;}if(auB){auB.onended=auB.onerror=null;auB.pause();auB=null;}speechSynthesis.cancel();if(playingKey){playingKey=E;render();}}
function playSingleAyah(sn,ai,rIdx=P.set.rc){stopA();playingKey=`${sn}_${ai}_${rIdx}`;render();auA=new Audio(ayUrl(sn,ai,rIdx));auA.playbackRate=P.set.speed||1;auA.onended=()=>{playingKey=E;render();};auA.onerror=()=>{const pObj=getMushafPage(curMushafPg),it=pObj&&pObj.items.find(x=>x.sn===sn&&x.ai===ai);playingKey=E;render();if(it){const sp=new SpeechSynthesisUtterance(ttsText(it.txt));sp.lang='ar-SA';sp.rate=.85;speechSynthesis.speak(sp);}};auA.play().catch(()=>auA.onerror());}
function playPageItem(pg,idx,repLeft){
  const pObj=getMushafPage(pg);if(!pObj||!pObj.items[idx]){stopA();return;}
  const it=pObj.items[idx],rIdx=P.set.rc,repTarget=P.set.rep||1;if(repLeft===undefined)repLeft=repTarget;
  if(hideText&&P.set.listenReveal)tarteelWordData.filter(w=>w.sn===it.sn&&w.ai===it.ai&&w.isWord).forEach(w=>revealedMap[w.gi]='ok');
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
  const goNext=async()=>{if(advanced)return;advanced=true;clearInterval(auTimer);if(nextPg!==curMushafPg&&nextPg<=604){if(!getMushafPage(nextPg))await fetchMushafPage(nextPg);if(getMushafPage(nextPg)){curMushafPg=nextPg;revealedMap={};buildPageWords();}else{stopA();return;}}playPageItem(nextPg,nextIdx,nextRep);};
  auA.onended=goNext;auA.onerror=()=>playSingleAyah(it.sn,it.ai,rIdx);
  if(P.set.gapless){auTimer=setInterval(()=>{if(!auA||!auA.duration||auA.paused)return;const rem=(auA.duration-auA.currentTime)/(auA.playbackRate||1);if(auA.duration>1.4&&rem<=0.38)goNext();},70);}
  auA.play().catch(()=>auA.onerror());
}

function openReciterModal(){const m=$('#modal');m.classList.add('open');m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><b>اختر القارئ (${arNum(REC.length)} قارئاً)</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><input class="inp" placeholder="ابحث باسم القارئ…" value="${esc(recSearch)}" oninput="recSearch=this.value;renderRecList()"><div class="sheet-body" id="rList" style="margin-top:8px"></div></div>`;renderRecList();}
function renderRecList(){const q=N(recSearch),el=$('#rList');if(!el)return;el.innerHTML=REC.map((r,i)=>({name:r[0],i})).filter(x=>!q||N(x.name).includes(q)).map(x=>`<div class="s-item" style="margin-bottom:7px;${P.set.rc===x.i?'border-color:var(--em)':E}" onclick="pickReciter(${x.i})"><span>${esc(x.name)}</span>${P.set.rc===x.i?`<span class="pill">${IC.check}</span>`:E}</div>`).join(E);}
function pickReciter(i){P.set.rc=i;sv();closeModal();toast('تم اختيار '+REC[i][0]);if(playingKey){const [sn,ay]=playingKey.split('_').map(Number),pObj=getMushafPage(curMushafPg),idx=pObj?pObj.items.findIndex(x=>x.sn===sn&&x.ai===ay):0;playPageItem(curMushafPg,Math.max(0,idx));}else render();}

function updSet(k,v){P.set[k]=v;applyPrefs();sv();render();openSettings();}
function openSettings(){
  const s=P.set,m=$('#modal');m.classList.add('open');
  const fonts=[['IBM Plex Sans Arabic','حديث متناسق'],['Noto Naskh Arabic','نسخ عربي'],['Amiri','أميري قرآني'],['Cairo','كايرو']];
  const tog=(k,lbl)=>`<div class="s-item" style="margin-bottom:7px" onclick="updSet('${k}',!P.set['${k}'])"><span>${lbl}</span><span class="pill" style="${s[k]?E:'background:var(--card);color:var(--mu)'}">${s[k]?'مفعّل':'معطّل'}</span></div>`;
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:10px"><b>إعدادات الخط والمصحف والأذكار</b><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body">
    <div class="sub" style="margin-bottom:6px">نوع الخط العام</div>
    <div class="grid" style="margin:0 0 12px">${fonts.map(([f,l])=>`<button class="btn ${s.font===f?'g':E}" style="justify-content:center;font-family:'${f}',sans-serif" onclick="updSet('font','${f}')">${l}</button>`).join(E)}</div>
    <div class="row" style="margin-bottom:10px"><span class="sub">حجم خط الأذكار</span><div style="display:flex;gap:6px;align-items:center"><button class="btn" onclick="updSet('azSize',Math.max(15,P.set.azSize-1))">-</button><span class="pill">${arNum(s.azSize)}</span><button class="btn" onclick="updSet('azSize',Math.min(28,P.set.azSize+1))">+</button></div></div>
    <div class="row" style="margin-bottom:12px"><span class="sub">حجم خط المصحف</span><div style="display:flex;gap:6px;align-items:center"><button class="btn" onclick="updSet('qSize',Math.max(18,P.set.qSize-1))">-</button><span class="pill">${arNum(s.qSize)}</span><button class="btn" onclick="updSet('qSize',Math.min(32,P.set.qSize+1))">+</button></div></div>
    ${tog('autoJump','التعرف والانتقال التلقائي للسورة عند القراءة')}${tog('paper','ورق المصحف الكريمي المريح')}${tog('gapless','وصل صوت الشيوخ بدون سكوت بين الآيات')}${tog('listenReveal','كشف الآية تلقائياً مع صوت القارئ')}${tog('azBold','خط عريض للأذكار')}${tog('showTashkeel','إظهار التشكيل في الأذكار')}${tog('showReward','إظهار الفضل والمصدر')}${tog('autoHide','إخفاء الذكر تلقائياً بعد تمامه')}${tog('tapCard','الضغط على الكارت كله للعدّ')}${tog('vibrate','اهتزاز لطيف عند العدّ')}
    <div class="s-item" style="margin-bottom:10px" onclick="updSet('countMode',P.set.countMode==='down'?'up':'down')"><span>نمط العدّاد</span><span class="pill">${s.countMode==='down'?'تنازلي':'تصاعدي'}</span></div>
    <div class="s-item" style="margin-bottom:10px" onclick="openNotifModal()"><span>تنبيهات الأذكار الدورية والصباح/المساء</span><span class="pill">${P.notif.on?'مفعّل':'إعداد'}</span></div>
    <div class="s-item" onclick="openReciterModal()"><span>القارئ: <b>${esc(REC[s.rc][0])}</b></span><span class="pill">تغيير (${arNum(REC.length)})</span></div>
  </div></div>`;
}

async function openAyahSheet(sn,ai){
  const pObj=getMushafPage(curMushafPg),it=pObj&&pObj.items.find(x=>x.sn===sn&&x.ai===ai);if(!it)return;
  if(!P.tf[sn]){try{const r=await fetch(`https://api.alquran.cloud/v1/surah/${sn}/ar.muyassar`),d=await r.json();if(d.code===200){P.tf[sn]=d.data.ayahs.map(x=>x.text.trim());sv();}}catch(e){}}
  const idxInPg=pObj.items.indexOf(it),m=$('#modal');m.classList.add('open');
  m.innerHTML=`<div class="sheet"><div class="row" style="margin-bottom:8px"><span class="pill">سورة ${esc(it.sName)} · آية ${arNum(ai+1)}</span><button class="btn" onclick="closeModal()">${IC.x} إغلاق</button></div><div class="sheet-body"><div style="font-size:21px;font-weight:500;line-height:2;text-align:center;padding:8px 4px">${esc(it.txt)} ${rosetteHTML(ai+1)}</div><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px 0"><button class="btn g" onclick="playPageItem(${curMushafPg},${idxInPg});closeModal()">${IC.vol} سماع</button><button class="btn" onclick="startReciteFrom(${sn},${ai})">${IC.mic} تسميع من هنا</button><button class="btn" onclick="copyText(${ai},${sn})">${IC.copy} نسخ</button></div><div class="az-reward"><b>التفسير الميسر:</b> ${esc((P.tf[sn]&&P.tf[sn][ai])||'التفسير يتطلب اتصالاً بالإنترنت في المرة الأولى لهذه السورة.')}</div></div></div>`;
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
