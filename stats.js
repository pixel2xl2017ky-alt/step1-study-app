// Difficulty and shared answer statistics.
//
// Every question gets a difficulty: easy, medium or hard.
//   - Until 30 people have answered it, the app estimates difficulty from how many
//     reasoning steps the question needs (see estSteps below).
//   - Once 30 or more people have answered it, difficulty comes from the share who got it right.
//
// Shared answers are optional and anonymous. If config.js has a Supabase URL and public key,
// the app sends, for the FIRST time each person answers a question only:
//   a random ID made by this browser (not linked to any name, email or account),
//   the question ID, which choice was picked, and whether it was right.
// Nothing else is sent. Answers wait in a queue while offline and are sent later.
// Anyone can turn sharing off on the Progress tab. See supabase/setup.sql for the database side.
(function(){
  const cfg=window.STEP1_SHARED||{};
  const URL_=(cfg.url||'').replace(/\/+$/,''),KEY=cfg.key||'';
  const on=!!(URL_&&KEY);
  const MIN_SHOW=10;   // show "% got this right" from this many answers
  const MIN_LABEL=30;  // use real data for the difficulty label from this many answers
  const EASY=70,HARD=45; // % correct: 70 or more is easy, under 45 is hard

  const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v??d}catch(e){return d}};
  const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

  function anonId(){
    let id=get('step1anon',null);
    if(!id){id=crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)});put('step1anon',id)}
    return id;
  }
  let queue=get('step1queue',[]);
  let stats=get('step1stats',{t:0,d:{}});
  const sharing=()=>on&&localStorage.getItem('step1share')!=='off';

  function headers(){
    const h={'Content-Type':'application/json',apikey:KEY};
    if(KEY.startsWith('eyJ'))h.Authorization='Bearer '+KEY; // older "anon" keys are JWTs; new publishable keys go in apikey only
    return h;
  }
  async function rpc(fn,body){
    const r=await fetch(URL_+'/rest/v1/rpc/'+fn,{method:'POST',headers:headers(),body:JSON.stringify(body||{})});
    if(!r.ok)throw new Error(fn+' '+r.status);
    const t=await r.text();return t?JSON.parse(t):null;
  }

  let sending=false;
  async function flush(){
    if(!sharing()||sending||!queue.length||navigator.onLine===false)return;
    sending=true;
    try{
      while(queue.length){
        const batch=queue.slice(0,100);
        await rpc('submit_answers',{rows:batch.map(x=>({anon_id:anonId(),qid:x.q,choice:x.c,correct:x.ok}))});
        queue=queue.slice(batch.length);put('step1queue',queue);
      }
    }catch(e){}
    sending=false;
  }
  let flushT=null;
  // Call when someone answers a question for the first time.
  function send(qid,choice,ok){
    if(!sharing()||choice==null)return;
    queue.push({q:qid,c:choice,ok:!!ok});put('step1queue',queue);
    clearTimeout(flushT);flushT=setTimeout(flush,3000);
  }

  const listeners=[];
  async function refresh(force){
    if(!on||navigator.onLine===false)return;
    if(!force&&Date.now()-stats.t<30*60e3)return;
    try{
      const d=await rpc('question_stats');
      stats={t:Date.now(),d:d||{}};put('step1stats',stats);
      listeners.forEach(f=>f());
    }catch(e){}
  }

  // Rough count of reasoning steps a question needs, used until real data arrives.
  function estSteps(q){
    const ask=(q.ask||String(q.q).split(/(?<=[.?])\s+/).pop()||'').toLowerCase();
    let s=1; // read the case and recognize what is going on
    if(!/most likely diagnosis|which (condition|disease|disorder)\b|which organism|which cancer|cause of (his|her|the) (symptoms|condition)|which drug is|what is the (sensitivity|specificity)/.test(ask))s++; // asks one step beyond the diagnosis
    if(/mechanism|process|step in|explain|\bwhy\b|target|gene\b|enzyme|receptor|protein|molecule|derived|predispos|made this possible|site\b/.test(ask))s++; // down to mechanism, gene or site
    if(/, and |\band why\b|\band which\b/.test(ask))s++; // two-part question
    if((q.ex||[]).length)s++; // graph, EKG, chart or image to read
    if((q.labs||[]).length>=8)s++; // many lab results to sort through
    if(String(q.q).split(/\s+/).length>=230)s++; // long case to read
    return s;
  }
  const estLevel=q=>{const s=estSteps(q);return s<=2?'easy':s===3?'medium':'hard'};

  // How others did on a question: {n, ok, pct, picks:{choiceIndex:count}} or null.
  function seen(q){
    const v=stats.d[q.id];if(!v)return null;
    const n=v.n||0;if(!n)return null;
    return {n,ok:v.ok||0,pct:Math.round(100*(v.ok||0)/n),picks:v.c||{}};
  }
  // {level:'easy'|'medium'|'hard', from:'data'|'estimate', n, pct}
  function diff(q){
    if(q.df)return {level:q.df,from:'author'};
    const s=seen(q);
    if(s&&s.n>=MIN_LABEL)return {level:s.pct>=EASY?'easy':s.pct<HARD?'hard':'medium',from:'data',n:s.n,pct:s.pct};
    return {level:estLevel(q),from:'estimate'};
  }
  // Questions whose answer data looks off, for someone to check.
  function flags(q){
    const s=seen(q);if(!s||s.n<MIN_LABEL)return [];
    const out=[];
    if(s.pct>=95)out.push('Almost everyone gets this right ('+s.pct+'%). The case may give the answer away.');
    if(s.pct<25)out.push('Very few get this right ('+s.pct+'%). Check the answer key and the wording.');
    const right=s.picks[q.a]||0;
    for(const k in s.picks)if(+k!==q.a&&s.picks[k]>right){out.push('A wrong choice ("'+String(q.c[+k]?.[0]||'').slice(0,80)+'") is picked more often than the right answer. Check the answer key.');break}
    return out;
  }

  addEventListener('online',()=>{flush();refresh()});
  setTimeout(()=>{flush();refresh()},1500);

  window.Stats={
    enabled:on,
    sharing,
    setSharing(v){localStorage.setItem('step1share',v?'on':'off');if(v)flush();else{queue=[];put('step1queue',queue)}},
    send,refresh,diff,seen,flags,estSteps,
    pending:()=>queue.length,
    updated:()=>stats.t,
    onUpdate:f=>listeners.push(f),
    MIN_SHOW,MIN_LABEL
  };
})();
