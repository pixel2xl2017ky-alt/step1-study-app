// Dashboard tab: scores overall, per category (organ system) and per study session.
// Works from the answer log in account.js (Account.history()), so it works with or without an account.
// Dashboard.render(el, {sys: [category names]}) draws everything into el.
(function(){
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pct=(r,n)=>n?Math.round(100*r/n):null;
  const MODES={tutor:'Tutor',timed:'Timed',exam:'Exam simulation',earlier:'Before tracking',day:'Day'};
  const ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const fmtDate=t=>new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'});
  const fmtFull=t=>new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  const f={bank:'',days:0,cat:'',by:'block'}; // filters
  let open=null; // session whose category breakdown is open
  let el=null,opts=null;

  function filtered(){
    const since=f.days?Date.now()-f.days*864e5:0;
    return Account.history().filter(e=>(!f.bank||e.b===f.bank)&&(!since||e.t>=since));
  }
  // Group answers into sessions: one per block/exam, or one per calendar day.
  function sessions(list){
    const m=new Map();
    for(const e of list){
      const k=f.by==='day'?(e.sid==='earlier'?'earlier':ymd(e.t)):e.sid;
      let s=m.get(k);
      if(!s){s={k,m:f.by==='day'&&k!=='earlier'?'day':e.m,t0:e.t,t1:e.t,n:0,r:0,cats:{}};m.set(k,s)}
      s.t0=Math.min(s.t0,e.t);s.t1=Math.max(s.t1,e.t);s.n++;if(e.ok)s.r++;
      const c=s.cats[e.s]||(s.cats[e.s]={n:0,r:0});c.n++;if(e.ok)c.r++;
    }
    return [...m.values()].sort((a,b)=>(a.k==='earlier'?-1:b.k==='earlier'?1:a.t0-b.t0));
  }
  const label=s=>s.k==='earlier'?'Before tracking':f.by==='day'?new Date(s.t0).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}):fmtFull(s.t0);

  function kpis(list,ss){
    const r=list.filter(e=>e.ok).length,uq=new Set(list.map(e=>e.q)).size;
    const real=ss.filter(s=>s.k!=='earlier');
    const last=real[real.length-1],avg=pct(r,list.length);
    const lp=last?pct(last.r,last.n):null,d=lp!=null&&avg!=null?lp-avg:null;
    return `<div class="big dk">
      <div><b>${avg==null?'–':avg+'%'}</b>overall score<span class="small">${r} of ${list.length} answers right</span></div>
      <div><b>${uq}</b>different questions<span class="small">${list.length} answers in all</span></div>
      <div><b>${real.length}</b>${f.by==='day'?'study days':'study sessions'}</div>
      <div><b>${lp==null?'–':lp+'%'}</b>last ${f.by==='day'?'study day':'session'}<span class="small">${last?last.r+' of '+last.n+' right'+(d?', '+(d>0?'▲ '+d:'▼ '+(-d))+' pts vs. overall':''):''}</span></div>
    </div>`;
  }

  // Line chart: score of each session (in the chosen category, if one is picked).
  function chart(ss){
    const pts=ss.map(s=>{const c=f.cat?s.cats[f.cat]:s;return c&&c.n?{s,n:c.n,r:c.r,p:100*c.r/c.n}:null}).filter(Boolean);
    if(pts.length<2)return `<p class="small">${pts.length?'Do one more session to see your trend.':'No sessions yet'+(f.cat?' with '+esc(f.cat)+' questions':'')+'.'}</p>`;
    const shown=pts.slice(-60);
    // Draw at the container's real width so text stays readable on phones.
    const W=Math.round(Math.min(900,Math.max(300,(el&&el.clientWidth)||760))),H=W<500?200:260,L=40,R=14,T=14,B=30,w=W-L-R,h=H-T-B;
    const x=i=>L+(shown.length===1?w/2:i*w/(shown.length-1)),y=p=>T+h-(p/100)*h;
    const tot=pts.reduce((a,p)=>[a[0]+p.r,a[1]+p.n],[0,0]),avg=100*tot[0]/tot[1];
    const grid=[0,25,50,75,100].map(v=>`<line class="gl" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L-8}" y="${y(v)+4}" text-anchor="end">${v}%</text>`).join('');
    const step=Math.max(1,Math.ceil(shown.length/(W<500?4:7)));
    // Dates on the x-axis; times instead when every session shown is on the same day.
    const oneDay=f.by!=='day'&&ymd(shown[0].s.t0)===ymd(shown[shown.length-1].s.t0);
    const xlab=s=>s.k==='earlier'?'Before':oneDay?new Date(s.t0).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'}):fmtDate(s.t0);
    const xl=shown.map((p,i)=>(i%step===0||i===shown.length-1)&&!(i!==shown.length-1&&shown.length-1-i<step/2)?`<text class="ax" x="${x(i)}" y="${H-8}" text-anchor="${i===0?'start':i===shown.length-1?'end':'middle'}">${xlab(p.s)}</text>`:'').join('');
    const path=shown.map((p,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(p.p).toFixed(1)).join(' ');
    const dots=shown.map((p,i)=>`<circle class="pt" cx="${x(i)}" cy="${y(p.p)}" r="4.5"/>`).join('');
    const hits=shown.map((p,i)=>{const x0=i?(x(i-1)+x(i))/2:L,x1=i<shown.length-1?(x(i)+x(i+1))/2:W-R;return `<rect class="hit" data-i="${i}" x="${x0}" y="${T}" width="${x1-x0}" height="${h}"/>`}).join('');
    return `<figure class="dchart" data-pts='${esc(JSON.stringify(shown.map(p=>({l:label(p.s),m:MODES[p.s.m]||'',r:p.r,n:p.n,p:Math.round(p.p)}))))}'>
      <figcaption><span class="lg"><i class="sw"></i>${f.cat?esc(f.cat)+' score':'Score'} each ${f.by==='day'?'day':'session'}</span><span class="lg"><i class="sw av"></i>Average, ${Math.round(avg)}%</span>${pts.length>shown.length?`<span class="small">Showing the last ${shown.length} of ${pts.length}.</span>`:''}</figcaption>
      <div class="cw"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((f.cat||'Overall')+' score by session: '+shown.map(p=>Math.round(p.p)+'%').join(', '))}">
        ${grid}<line class="avl" x1="${L}" x2="${W-R}" y1="${y(avg)}" y2="${y(avg)}"/>
        <line class="xh" x1="0" x2="0" y1="${T}" y2="${T+h}" hidden/>
        <path class="ln" d="${path}"/>${dots}${xl}${hits}
      </svg><div class="tip" hidden></div></div>
    </figure>`;
  }

  function cats(list,ss){
    const rows=opts.sys.map(s=>{
      const es=list.filter(e=>e.s===s),r=es.filter(e=>e.ok).length;
      // Trend: last 3 sessions with this category vs. all earlier ones.
      const sc=ss.filter(x=>x.cats[s]&&x.k!=='earlier');let tr=null;
      if(sc.length>=4){const a=sc.slice(-3),b=sc.slice(0,-3);const sum=(xs)=>xs.reduce((t,x)=>[t[0]+x.cats[s].r,t[1]+x.cats[s].n],[0,0]);const A=sum(a),Bb=sum(b);tr=Math.round(100*A[0]/A[1]-100*Bb[0]/Bb[1])}
      return {s,n:es.length,r,p:pct(r,es.length),q:new Set(es.map(e=>e.q)).size,tr};
    });
    rows.sort((a,b)=>(a.n?0:1)-(b.n?0:1)||(a.p??0)-(b.p??0)||a.s.localeCompare(b.s));
    const row=x=>`<tr class="${f.cat===x.s?'sel':''}"><th scope="row"><button class="lk" data-cat="${esc(x.s)}" title="Show ${esc(x.s)} in the chart">${esc(x.s)}</button></th>
        <td>${x.n?x.n+(x.q!==x.n?` <span class="small">(${x.q} questions)</span>`:''):'<span class="small">none yet</span>'}</td>
        <td class="num">${x.n?x.p+'%':'–'}</td>
        <td class="bc"><div class="track" title="${x.r} right, ${x.n-x.r} wrong"><i style="width:${x.p||0}%;background:var(--blue)"></i></div></td>
        <td>${x.tr==null?'–':x.tr===0?'no change':(x.tr>0?'▲ up ':'▼ down ')+Math.abs(x.tr)+' pts'}</td></tr>`;
    const done=rows.filter(x=>x.n),todo=rows.filter(x=>!x.n);
    return `<div class="tw"><table class="dt"><thead><tr><th scope="col">Category</th><th scope="col">Answers</th><th scope="col">Score</th><th scope="col" class="bc"><span class="vh">Score bar</span></th><th scope="col">Recent trend</th></tr></thead><tbody>
      ${done.map(row).join('')}
    </tbody></table></div>
    ${todo.length?`<p class="small">Not started yet: ${todo.map(x=>esc(x.s)).join(', ')}.</p>`:''}
    <p class="small">Weakest categories are listed first. Recent trend compares your last 3 sessions with that category to the ones before, once you have 4 or more. Tap a category to chart it.</p>`;
  }

  function sessTable(ss){
    if(!ss.length)return '';
    const rows=ss.slice().reverse();
    const row=x=>`<tr class="${f.cat===x.s?'sel':''}"><th scope="row"><button class="lk" data-cat="${esc(x.s)}" title="Show ${esc(x.s)} in the chart">${esc(x.s)}</button></th>
        <td>${x.n?x.n+(x.q!==x.n?` <span class="small">(${x.q} questions)</span>`:''):'<span class="small">none yet</span>'}</td>
        <td class="num">${x.n?x.p+'%':'–'}</td>
        <td class="bc"><div class="track" title="${x.r} right, ${x.n-x.r} wrong"><i style="width:${x.p||0}%;background:var(--blue)"></i></div></td>
        <td>${x.tr==null?'–':x.tr===0?'no change':(x.tr>0?'▲ up ':'▼ down ')+Math.abs(x.tr)+' pts'}</td></tr>`;
    const done=rows.filter(x=>x.n),todo=rows.filter(x=>!x.n);
    return `<div class="tw"><table class="dt"><thead><tr><th scope="col">${f.by==='day'?'Day':'Session'}</th>${f.by==='day'?'':'<th scope="col" class="md">Mode</th>'}<th scope="col" class="md">Answers</th><th scope="col">Score</th><th scope="col"><span class="vh">Details</span></th></tr></thead><tbody>
      ${rows.map(s=>{
        const p=pct(s.r,s.n),isOpen=open===s.k;
        const det=isOpen?`<tr class="det"><td colspan="${f.by==='day'?4:5}"><table class="dt in"><tbody>${Object.entries(s.cats).sort((a,b)=>a[1].r/a[1].n-b[1].r/b[1].n).map(([c,v])=>`<tr><th scope="row">${esc(c)}</th><td>${v.r} of ${v.n}</td><td class="num">${pct(v.r,v.n)}%</td><td class="bc"><div class="track"><i style="width:${pct(v.r,v.n)}%;background:var(--blue)"></i></div></td></tr>`).join('')}</tbody></table>${s.k!=='earlier'&&f.by!=='day'&&s.t1-s.t0>60e3?`<p class="small">Took about ${Math.max(1,Math.round((s.t1-s.t0)/60e3))} minutes.</p>`:''}</td></tr>`:'';
        return `<tr><td class="when">${esc(label(s))}${f.by==='day'?'':`<span class="small mo"><br>${MODES[s.m]||esc(s.m||'')}</span>`}</td>${f.by==='day'?'':`<td class="md">${MODES[s.m]||esc(s.m||'')}</td>`}<td class="md">${s.n}</td><td class="num">${s.r} of ${s.n}, <b>${p}%</b></td><td><button class="tb" data-open="${esc(s.k)}" aria-expanded="${isOpen}">${isOpen?'Hide':'By category'}</button></td></tr>${det}`;
      }).join('')}
    </tbody></table></div>`;
  }

  function render(target,o){
    el=target||el;opts=o||opts;if(!el)return;
    if(f.cat&&!opts.sys.includes(f.cat))f.cat='';
    const list=filtered(),ss=sessions(list);
    const u=Account.user();
    const acct=!Account.enabled?'':u?`<p class="small">Signed in as <b>${esc(u.email)}</b>. Your stats are saved to your account and follow you to other devices.</p>`
      :`<p class="small">These stats are saved in this browser only. <button class="lk" data-signin>Sign in or make an account</button> to keep them and see them on your other devices.</p>`;
    const sel=(id,lab,v,os)=>`<div><label for="${id}">${lab}</label><select id="${id}">${os.map(([a,b])=>`<option value="${esc(a)}"${String(v)===String(a)?' selected':''}>${esc(b)}</option>`).join('')}</select></div>`;
    el.innerHTML=`<h2>Dashboard</h2>${acct}
      <div class="dfil">
        ${sel('dCat','Category',f.cat,[['','All categories'],...opts.sys.map(s=>[s,s])])}
        ${sel('dBank','Question bank',f.bank,[['','Both banks'],['own','Scenario questions'],['mm','Quick review (MedMCQA)']])}
        ${sel('dDays','Time',f.days,[[0,'All time'],[7,'Last 7 days'],[30,'Last 30 days'],[90,'Last 90 days']])}
        ${sel('dBy','Sessions',f.by,[['block','Each block or exam'],['day','Each study day']])}
      </div>
      ${list.length?kpis(f.cat?list.filter(e=>e.s===f.cat):list,f.cat?ss.filter(s=>s.cats[f.cat]).map(s=>({...s,...s.cats[f.cat]})):ss)+
        `<h3>${f.cat?esc(f.cat)+' score':'Score'} over time</h3>${chart(ss)}
         <h3>By category</h3>${cats(list,ss)}
         <h3>${f.by==='day'?'Study days':'Sessions'}</h3><p class="small">Newest first. ${f.by==='day'?'All answers from one day together.':'Each block of questions or exam simulation is one session.'}</p>${sessTable(f.cat?ss.filter(s=>s.cats[f.cat]).map(s=>({...s,n:s.cats[f.cat].n,r:s.cats[f.cat].r,cats:{[f.cat]:s.cats[f.cat]}})):ss)}`
       :'<p>No answers yet'+(f.bank||f.days?' for these filters':'')+'. Do a block of questions on the Questions tab and your scores will show up here.</p>'}`;
  }

  function wire(root){
    root.addEventListener('change',e=>{
      const t=e.target;
      if(t.id==='dCat')f.cat=t.value;else if(t.id==='dBank')f.bank=t.value;else if(t.id==='dDays')f.days=+t.value;else if(t.id==='dBy'){f.by=t.value;open=null}else return;
      render();
    });
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.cat!=null){f.cat=f.cat===b.dataset.cat?'':b.dataset.cat;render();root.querySelector('.dchart,h3')?.scrollIntoView({block:'nearest',behavior:'smooth'})}
      else if(b.dataset.open!=null){open=open===b.dataset.open?null:b.dataset.open;render();root.querySelector(`[data-open="${CSS.escape(b.dataset.open)}"]`)?.focus()}
      else if(b.hasAttribute('data-signin'))Account.openDialog&&Account.openDialog();
    });
    // Chart hover and tap: crosshair plus tooltip.
    const move=e=>{
      const r=e.target.closest?.('.hit');const fig=e.target.closest?.('.dchart');
      root.querySelectorAll('.dchart').forEach(fg=>{if(fg!==fig||!r){fg.querySelector('.tip').hidden=true;fg.querySelector('.xh').setAttribute('hidden','')}});
      if(!r||!fig)return;
      const pts=JSON.parse(fig.dataset.pts),i=+r.dataset.i,p=pts[i];
      const svg=fig.querySelector('svg'),vb=svg.viewBox.baseVal,box=svg.getBoundingClientRect();
      const dot=svg.querySelectorAll('.pt')[i],px=+dot.getAttribute('cx');
      const xh=fig.querySelector('.xh');xh.setAttribute('x1',px);xh.setAttribute('x2',px);xh.removeAttribute('hidden');
      const tip=fig.querySelector('.tip');
      tip.innerHTML=`<b>${esc(p.l)}</b>${p.m?'<br>'+esc(p.m):''}<br>${p.r} of ${p.n} right, <b>${p.p}%</b>`;
      tip.hidden=false;
      const sx=box.width/vb.width,left=px*sx,top=(+dot.getAttribute('cy'))*sx;
      tip.style.left=Math.min(Math.max(left,70),box.width-70)+'px';tip.style.top=Math.max(top-12,0)+'px';
    };
    root.addEventListener('pointermove',move);
    root.addEventListener('pointerdown',move);
    root.addEventListener('pointerleave',()=>root.querySelectorAll('.dchart .tip').forEach(t=>t.hidden=true));
  }
  let wired=new WeakSet();
  window.Dashboard={render(target,o){if(target&&!wired.has(target)){wire(target);wired.add(target)}render(target,o)}};
})();
