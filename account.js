// Optional user accounts (email and password), using the same Supabase project as stats.js.
//
// Without an account, everything stays in this browser, as before.
// With an account, the app also saves to the person's own rows in Supabase (see supabase/accounts.sql):
//   - every question they answer (question ID, category, choice, right or wrong, time, study session),
//     which feeds the Dashboard tab and follows them to other devices
//   - their flashcard reviews, marks, notes and exam date
// Only the signed-in person can read their rows. Passwords go straight to Supabase Auth and are never stored here.
//
// Every answer is also kept in a local log (localStorage), so the Dashboard works offline and without an account.
(function(){
  const cfg=window.STEP1_SHARED||{};
  const URL_=(cfg.url||'').replace(/\/+$/,''),KEY=cfg.key||'';
  const enabled=!!(URL_&&KEY);

  const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v??d}catch(e){return d}};
  const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const del=k=>{try{localStorage.removeItem(k)}catch(e){}};

  let auth=enabled?get('step1auth',null):null; // {access_token, refresh_token, expires_at (s), user:{id,email}}
  const user=()=>auth&&auth.user?auth.user:null;
  // Storage key for this person's data. Guests keep the original keys.
  const key=base=>user()?base+':'+user().id:base;

  const listeners=[];
  const emit=()=>listeners.forEach(f=>{try{f()}catch(e){}});
  let status=''; // short message about syncing, shown in the account dialog
  const setStatus=s=>{status=s;emit()};

  // ---------- Auth (Supabase Auth REST API) ----------
  function friendly(j,code){
    const c=j&&(j.error_code||j.code||j.error)||'';
    const m=j&&(j.msg||j.message||j.error_description)||'';
    if(c==='invalid_credentials'||/invalid login/i.test(m))return 'Wrong email or password.';
    if(c==='user_already_exists'||c==='email_exists'||/already registered/i.test(m))return 'There is already an account with that email. Use Sign in instead.';
    if(c==='weak_password'||/password/i.test(m)&&/least|weak|characters/i.test(m))return 'That password is too short or too easy to guess. Use at least 8 characters.';
    if(c==='email_not_confirmed')return 'This account still needs its email confirmed. Ask the app owner to turn off "Confirm email" in Supabase (see docs/accounts-setup.md).';
    if(c==='email_address_invalid'||/invalid.*email|email.*invalid/i.test(m))return 'That email address doesn\'t look right.';
    if(c==='signup_disabled')return 'New accounts are turned off right now.';
    if(c==='over_request_rate_limit'||c==='over_email_send_rate_limit'||code===429)return 'Too many tries. Wait a few minutes and try again.';
    return m||'Something went wrong ('+(c||code)+'). Try again.';
  }
  async function authCall(path,body,token){
    const h={'Content-Type':'application/json',apikey:KEY};
    if(token)h.Authorization='Bearer '+token;else if(KEY.startsWith('eyJ'))h.Authorization='Bearer '+KEY;
    let r;
    try{r=await fetch(URL_+'/auth/v1/'+path,{method:'POST',headers:h,body:JSON.stringify(body||{})})}
    catch(e){throw new Error('Can\'t reach the server. Check your internet connection.')}
    const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
    if(!r.ok)throw Object.assign(new Error(friendly(j,r.status)),{status:r.status});
    return j;
  }
  function keep(j){
    auth={access_token:j.access_token,refresh_token:j.refresh_token,
      expires_at:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),
      user:{id:j.user.id,email:j.user.email}};
    put('step1auth',auth);
  }
  let refreshing=null;
  async function refresh(){
    if(!auth)return false;
    if(!refreshing)refreshing=(async()=>{
      try{keep(await authCall('token?grant_type=refresh_token',{refresh_token:auth.refresh_token}));return true}
      catch(e){
        // 400/401 means the session was revoked or expired for good: sign out on this device.
        if(e.status===400||e.status===401){signOutLocal();setStatus('You were signed out. Sign in again to keep syncing.')}
        return false;
      }finally{setTimeout(()=>{refreshing=null},0)}
    })();
    return refreshing;
  }
  async function token(){
    if(!auth)return null;
    if(auth.expires_at-60<Date.now()/1000)await refresh();
    return auth?auth.access_token:null;
  }

  // Copy this browser's guest progress into a brand-new account (only when the person ticks the box).
  function adoptGuestData(){
    const uid=user().id;
    const s=get('step1',null),log=get('step1log',[]);
    if(s)put('step1:'+uid,Object.assign(s,{u:Date.now()}));
    if(log.length){put('step1log:'+uid,log);put('step1aq:'+uid,log.slice())}
    if(s)put('step1pdirty:'+uid,1);
  }
  async function signUp(email,password,copyGuest){
    const j=await authCall('signup',{email,password});
    if(!j||!j.access_token){
      throw new Error('Account made, but it needs its email confirmed before you can sign in. Ask the app owner to turn off "Confirm email" in Supabase (see docs/accounts-setup.md).');
    }
    keep(j);
    if(copyGuest)adoptGuestData();
    location.reload();
  }
  async function signIn(email,password){
    keep(await authCall('token?grant_type=password',{email,password}));
    location.reload();
  }
  function signOutLocal(){auth=null;del('step1auth')}
  async function signOut(){
    const t=auth&&auth.access_token;
    await flushAttempts().catch(()=>{});
    await pushProgress().catch(()=>{});
    if(t)authCall('logout',{},t).catch(()=>{});
    signOutLocal();
    location.reload();
  }
  async function changePassword(password){
    const t=await token();if(!t)throw new Error('Sign in first.');
    const h={'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+t};
    const r=await fetch(URL_+'/auth/v1/user',{method:'PUT',headers:h,body:JSON.stringify({password})});
    if(!r.ok){let j=null;try{j=await r.json()}catch(e){}throw new Error(friendly(j,r.status))}
  }
  async function deleteAccount(){
    const uid=user()&&user().id;if(!uid)return;
    await rest('POST','rpc/delete_my_account',{});
    for(const b of ['step1','step1log','step1aq','step1pdirty','step1psync','step1pull'])del(b+':'+uid);
    signOutLocal();
    location.reload();
  }

  // ---------- Database (PostgREST), as the signed-in person ----------
  async function rest(method,path,body,prefer,retried){
    const t=await token();if(!t)throw new Error('signed out');
    const h={'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+t};
    if(prefer)h.Prefer=prefer;
    const r=await fetch(URL_+'/rest/v1/'+path,{method,headers:h,body:body==null?undefined:JSON.stringify(body)});
    if(r.status===401&&!retried&&await refresh())return rest(method,path,body,prefer,true);
    if(!r.ok)throw new Error(path+' '+r.status);
    const x=await r.text();return x?JSON.parse(x):null;
  }

  // ---------- Answer log ----------
  // Entry: {q: question ID, s: category, b: 'own'|'mm', m: mode, c: choice, ok: true/false, t: time (ms), sid: session}
  let log=get(key('step1log'),[]);
  let aq=user()?get(key('step1aq'),[]):[]; // entries waiting to upload
  const idx=new Map(log.map((e,i)=>[e.sid+'|'+e.q,i]));
  function addLocal(e){
    const k=e.sid+'|'+e.q;
    if(idx.has(k)){log[idx.get(k)]=e;return false}
    idx.set(k,log.length);log.push(e);return true;
  }
  function logAnswer(e){
    addLocal(e);put(key('step1log'),log);
    if(user()){aq.push(e);put(key('step1aq'),aq);clearTimeout(aqT);aqT=setTimeout(()=>flushAttempts().catch(()=>{}),3000)}
  }
  // Seed the log once from answers saved before the log existed, so the dashboard isn't empty.
  function seed(ans,info){
    if(log.length||!ans)return;
    for(const [q,v] of Object.entries(ans)){const i=info(q);if(i)addLocal({q,s:i.s,b:i.b,m:'earlier',c:v.c,ok:!!v.ok,t:v.t||0,sid:'earlier'})}
    put(key('step1log'),log);
    if(user()&&log.length){aq=aq.concat(log);put(key('step1aq'),aq)}
  }
  // Erase the answer log (used by "Reset all progress"), here and in the account.
  async function clearHistory(){
    log=[];idx.clear();aq=[];put(key('step1log'),log);put(key('step1aq'),aq);
    if(user()){del(key('step1pull'));await rest('DELETE','user_attempts?user_id=eq.'+user().id)}
  }
  let aqT=null,flushing=false;
  async function flushAttempts(){
    if(!user()||flushing||!aq.length||navigator.onLine===false)return;
    flushing=true;
    try{
      while(aq.length){
        const batch=aq.slice(0,500);
        await rest('POST','user_attempts?on_conflict=user_id,sid,qid',batch.map(e=>({sid:String(e.sid).slice(0,40),qid:e.q,sys:e.s||'',bank:e.b||'',mode:e.m||'',choice:e.c==null?null:e.c,correct:!!e.ok,at:new Date(e.t||Date.now()).toISOString()})),'resolution=ignore-duplicates,return=minimal');
        aq=aq.slice(batch.length);put(key('step1aq'),aq);
      }
    }finally{flushing=false}
  }
  // Fetch answers saved from this person's other devices.
  async function pullAttempts(){
    let since=get(key('step1pull'),null),added=0;
    for(let page=0;page<200;page++){
      const q='user_attempts?select=sid,qid,sys,bank,mode,choice,correct,at,saved_at&order=saved_at.asc&limit=1000'+(since?'&saved_at=gte.'+encodeURIComponent(since):'');
      const rows=await rest('GET',q);
      if(!rows||!rows.length)break;
      for(const r of rows)if(addLocal({q:r.qid,s:r.sys,b:r.bank,m:r.mode,c:r.choice,ok:r.correct,t:Date.parse(r.at),sid:r.sid}))added++;
      const last=rows[rows.length-1].saved_at;
      if(rows.length<1000||last===since)break;
      since=last;
    }
    if(since)put(key('step1pull'),since);
    if(added){log.sort((a,b)=>a.t-b.t);idx.clear();log.forEach((e,i)=>idx.set(e.sid+'|'+e.q,i));put(key('step1log'),log)}
    return added;
  }

  // ---------- Progress (flashcards, marks, notes, exam date, latest answer per question) ----------
  let getS=()=>null,pT=null;
  // Call whenever the app saves its state.
  function saveProgress(){
    if(!user())return;
    put(key('step1pdirty'),1);
    clearTimeout(pT);pT=setTimeout(()=>pushProgress().catch(()=>{}),4000);
  }
  async function pushProgress(){
    const S=getS();
    if(!user()||!S||!get(key('step1pdirty'),0)||navigator.onLine===false)return;
    const now=new Date().toISOString();
    const rows=await rest('POST','user_progress?on_conflict=user_id',{user_id:user().id,data:S,updated_at:now},'resolution=merge-duplicates,return=representation');
    put(key('step1psync'),rows&&rows[0]?rows[0].updated_at:now);
    del(key('step1pdirty'));
  }
  // Combine progress from the server with this device's. The newest answer per question wins;
  // for flashcards, marks and notes, this device wins only if it has unsaved changes.
  function merge(local,remote,localDirty){
    const out={ans:{},cards:{},set:{},marks:{},notes:{},...remote};
    for(const k of ['ans','cards','marks','notes'])out[k]={...(remote[k]||{})};
    out.set={...(remote.set||{})};
    for(const [q,v] of Object.entries(local.ans||{}))if(!out.ans[q]||(v.t||0)>(out.ans[q].t||0))out.ans[q]=v;
    if(localDirty){
      for(const k of ['cards','marks','notes'])Object.assign(out[k],local[k]||{});
      Object.assign(out.set,local.set||{});
    }
    return out;
  }
  async function pullProgress(onRemote){
    const rows=await rest('GET','user_progress?select=data,updated_at');
    const r=rows&&rows[0];
    const dirty=!!get(key('step1pdirty'),0);
    if(r&&r.updated_at!==get(key('step1psync'),null)){
      const merged=merge(getS()||{},r.data||{},dirty);
      put(key('step1psync'),r.updated_at);
      onRemote&&onRemote(merged);
      if(dirty)await pushProgress();
    }else if(!r&&getS()){put(key('step1pdirty'),1);await pushProgress()}
    else if(dirty)await pushProgress();
  }

  let lastSync=0;
  // Sync everything. onRemote(state) is called if another device changed the progress; onLog() if new answers arrived.
  async function sync(onRemote,onLog){
    if(!user()||navigator.onLine===false)return;
    lastSync=Date.now();
    try{
      setStatus('Syncing…');
      await flushAttempts();
      const added=await pullAttempts();
      await pullProgress(onRemote);
      if(added&&onLog)onLog();
      setStatus('Synced '+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'.');
    }catch(e){
      setStatus(user()?'Couldn\'t sync right now. Your progress is saved on this device and will sync later.':status);
    }
  }
  let hooks=null;
  // getState() returns the app's current state; the app must replace its state in onRemote.
  function start(getState,onRemote,onLog){
    getS=getState;hooks=[onRemote,onLog];
    if(!user())return;
    sync(onRemote,onLog);
    addEventListener('online',()=>sync(...hooks));
    document.addEventListener('visibilitychange',()=>{
      if(document.visibilityState==='hidden'){flushAttempts().catch(()=>{});pushProgress().catch(()=>{})}
      else if(Date.now()-lastSync>60e3)sync(...hooks);
    });
  }


  // ---------- Account dialog ----------
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let dlg=null,tab='in',confirmDel=false;
  function hasGuestData(){const s=get('step1',null);return !!(s&&(Object.keys(s.ans||{}).length||Object.keys(s.cards||{}).length))}
  function drawDialog(msg){
    const u=user();
    let body;
    if(u){
      body=`<p>Signed in as <b>${esc(u.email)}</b>.</p>
        <p class="small" role="status">${esc(status)}${aq.length?` ${aq.length} answer${aq.length>1?'s':''} waiting to upload.`:''}</p>
        <div class="row"><button class="btn" data-a="out">Sign out</button><button class="btn" data-a="sync">Sync now</button></div>
        <h3>Change password</h3>
        <form data-f="pw"><label for="aNew">New password</label><input id="aNew" type="password" autocomplete="new-password" minlength="8" required>
        <div class="row"><button class="btn">Change password</button></div></form>
        <h3>Delete account</h3>
        ${confirmDel?`<div class="dlg"><p style="margin-top:0">Delete your account and every answer and stat saved in it? This can't be undone.</p><div class="row" style="margin-top:0"><button class="btn p" data-a="delyes" style="background:var(--red);border-color:var(--red)">Delete my account</button><button class="btn" data-a="delno">Keep it</button></div></div>`
          :`<p class="small">Removes your account and everything saved in it from the server.</p><button class="btn" data-a="del">Delete account…</button>`}`;
    }else{
      const up=tab==='up';
      body=`<p class="small">With an account, your answers, stats, flashcards and notes are saved online and follow you between your computer and phone. Without one, everything stays in this browser.</p>
        <div class="seg" role="tablist"><button role="tab" aria-selected="${!up}" data-a="tin">Sign in</button><button role="tab" aria-selected="${up}" data-a="tup">Create account</button></div>
        <form data-f="${up?'up':'in'}">
          <label for="aEmail">Email</label><input id="aEmail" type="email" autocomplete="email" required>
          <label for="aPw">Password${up?' (at least 8 characters)':''}</label><input id="aPw" type="password" autocomplete="${up?'new-password':'current-password'}" ${up?'minlength="8"':''} required>
          ${up&&hasGuestData()?'<label class="chk"><input type="checkbox" id="aCopy" checked> Copy the progress already in this browser into my new account</label>':''}
          <div class="row"><button class="btn p">${up?'Create account':'Sign in'}</button></div>
        </form>
        ${up?'<p class="small">Use a password you don\'t use anywhere else. Password reset by email isn\'t available yet, so keep it somewhere safe.</p>':'<p class="small">Forgot your password? Password reset by email isn\'t available yet.</p>'}`;
    }
    dlg.querySelector('.bd').innerHTML=(msg?`<p class="amsg" role="alert">${esc(msg)}</p>`:'')+body;
  }
  function openDialog(){
    if(!enabled)return;
    if(!dlg){
      dlg=document.createElement('dialog');dlg.className='labdlg';dlg.id='acct';dlg.setAttribute('aria-labelledby','acctT');
      dlg.innerHTML='<div class="hd"><h2 id="acctT">Account</h2><button class="btn" data-a="close">Close</button></div><div class="bd"></div>';
      document.body.appendChild(dlg);
      dlg.addEventListener('click',async e=>{
        if(e.target===dlg)return dlg.close();
        const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
        if(a==='close')dlg.close();
        else if(a==='tin'||a==='tup'){tab=a==='tup'?'up':'in';drawDialog()}
        else if(a==='out'){e.target.disabled=true;await signOut()}
        else if(a==='sync'){await (hooks&&sync(...hooks));drawDialog()}
        else if(a==='del'){confirmDel=true;drawDialog()}
        else if(a==='delno'){confirmDel=false;drawDialog()}
        else if(a==='delyes'){try{e.target.disabled=true;await deleteAccount()}catch(err){confirmDel=false;drawDialog('Couldn\'t delete the account right now. Check your connection and try again.')}}
      });
      dlg.addEventListener('submit',async e=>{
        e.preventDefault();
        const fm=e.target,btn=fm.querySelector('button');btn.disabled=true;
        try{
          if(fm.dataset.f==='pw'){await changePassword(fm.querySelector('#aNew').value);drawDialog();dlg.querySelector('.bd').insertAdjacentHTML('afterbegin','<p class="amsg ok" role="status">Password changed.</p>');return}
          const em=fm.querySelector('#aEmail').value.trim(),pw=fm.querySelector('#aPw').value;
          if(fm.dataset.f==='up')await signUp(em,pw,!!fm.querySelector('#aCopy')?.checked);
          else await signIn(em,pw);
        }catch(err){
          const keepEmail=fm.querySelector('#aEmail')?.value;
          drawDialog(err.message);
          if(keepEmail&&dlg.querySelector('#aEmail'))dlg.querySelector('#aEmail').value=keepEmail;
        }finally{btn.disabled=false}
      });
      listeners.push(()=>{if(dlg.open&&!dlg.querySelector('form:focus-within'))drawDialog()});
    }
    confirmDel=false;drawDialog();dlg.showModal();
  }

  window.Account={
    enabled,user,key,
    signUp,signIn,signOut,changePassword,deleteAccount,
    logAnswer,seed,clearHistory,history:()=>log,
    saveProgress,start,sync:()=>hooks&&sync(...hooks),
    status:()=>status,
    pending:()=>aq.length,
    onChange:f=>listeners.push(f),
    openDialog
  };
})();
