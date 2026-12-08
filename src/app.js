/* ================= APP ================= */
const KEY='gmat-prep-v1';let store={a:{},mocks:[]};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.a)store=Object.assign(store,s)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const $=s=>document.querySelector(s);
const SECS=['Quant','Verbal','Data Insights'],SECNAME={Quant:'Quantitative Reasoning',Verbal:'Verbal Reasoning','Data Insights':'Data Insights'},DN=['','Easy','Medium','Hard'];
const byId=id=>TOPICS.find(t=>t.id===id);
const rec=t=>store.a[t.id]||{};
const nDone=t=>Object.keys(rec(t)).length,nRight=t=>Object.values(rec(t)).filter(v=>v.c).length;
const isDone=(q,g)=>g!=null&&(q.type==='multi'?q.items.every((_,i)=>g[i]!=null):q.type==='two'?g[0]!=null&&g[1]!=null:true);
const isRight=(q,g)=>q.type==='multi'?q.items.every((it,i)=>g[i]===it.a):q.type==='two'?g[0]===q.a[0]&&g[1]===q.a[1]:g===q.a;

/* ---------- question rendering (shared by practice, tests and review) ---------- */
function qHTML(q,g,shown,name){let h=q.x?`<div class="exhibit">${q.x}</div>`:'';h+=`<div class="stem">${q.t}</div>`;const dis=shown?'disabled':'';
 if(q.type==='multi')h+='<div class="items">'+q.items.map((it,i)=>{const gi=g?g[i]:null,st=shown?(gi===it.a?' ok':' no'):'';
  if(it.o.length===2)return`<div class="item${st}"><div class="it">${it.t}</div><div class="pills">${it.o.map((o,k)=>`<button type="button" class="pill${gi===k?' sel':''}${shown&&k===it.a?' key':''}" data-i="${i}" data-k="${k}" ${dis}>${o}</button>`).join('')}</div></div>`;
  const sel=`<select data-i="${i}" id="${name}-s${i}" aria-label="Blank ${i+1}" ${dis}><option value="">Select…</option>${it.o.map((o,k)=>`<option value="${k}"${gi===k?' selected':''}>${o}</option>`).join('')}</select>`;
  return`<div class="item${st}"><div class="it">${it.t.replace('___',sel)}${shown&&gi!==it.a?`<span class="keytxt">Correct: ${it.o[it.a]}</span>`:''}</div></div>`}).join('')+'</div>';
 else if(q.type==='two')h+=`<div class="tw"><table class="two"><tr><th>${q.cols[0]}</th><th>${q.cols[1]}</th><th></th></tr>`+q.rows.map((r,i)=>`<tr>${[0,1].map(c=>`<td><button type="button" class="dot${g&&g[c]===i?' sel':''}${shown&&q.a[c]===i?' key':''}${shown&&g&&g[c]===i&&q.a[c]!==i?' bad':''}" data-c="${c}" data-r="${i}" aria-label="${q.cols[c]}, option ${i+1}" ${dis}></button></td>`).join('')}<td class="rowt">${r}</td></tr>`).join('')+'</table></div>';
 else h+='<div class="opts">'+q.o.map((o,k)=>`<button type="button" class="opt${g===k?' sel':''}${shown&&k===q.a?' key':''}${shown&&g===k&&k!==q.a?' bad':''}" data-k="${k}" ${dis}><span class="lt">${'ABCDE'[k]}</span><span>${o}</span></button>`).join('')+'</div>';
 return h}
function pickFrom(e,q,g){const b=e.target.closest('button,select');if(!b||b.disabled)return undefined;
 if(b.classList.contains('opt'))return +b.dataset.k;
 if(b.classList.contains('pill')){const n=(g||[]).slice();n[+b.dataset.i]=+b.dataset.k;return n}
 if(b.classList.contains('dot')){const n=(g||[null,null]).slice();n[+b.dataset.c]=+b.dataset.r;return n}
 if(b.tagName==='SELECT'&&e.type==='change'){const n=(g||[]).slice();n[+b.dataset.i]=b.value===''?null:+b.value;return n}
 return undefined}
const solHTML=(q,ok)=>`<p class="verdict ${ok?'ok':'no'}">${ok?'Correct.':'Not quite.'} ${q.type?'':'The answer is '+'ABCDE'[q.a]+'.'}</p><div class="sol"><h4>Step-by-step solution</h4>${q.s}</div>`;

/* ---------- lesson animations ---------- */
function mountAnims(root){root.querySelectorAll('.anim').forEach(el=>{const A=ANIMS[el.dataset.anim];if(!A)return;const n=A.caps.length;let step=n-1,timer=null;
 el.innerHTML=`<h4>Animation: ${A.title}</h4><svg viewBox="0 0 520 200" role="img" aria-label="${A.title}">${A.svg}</svg><p class="cap" aria-live="polite"></p><div class="actions"><button type="button" class="btn sm" data-a="play">Play animation</button><button type="button" class="btn ghost sm" data-a="back">Back</button><button type="button" class="btn ghost sm" data-a="next">Next step</button><span class="stat"></span></div>`;
 const show=()=>{el.querySelectorAll('[data-from]').forEach(e=>{const f=+e.dataset.from,t=e.dataset.to==null?99:+e.dataset.to;e.classList.toggle('on',step>=f&&step<t)});
  el.querySelectorAll('[data-tr]').forEach(e=>{let v='';e.dataset.tr.split(';').forEach(p=>{const k=p.indexOf(':');if(+p.slice(0,k)<=step)v=p.slice(k+1)});e.style.transform=v});
  el.querySelector('.cap').innerHTML=A.caps[step];el.querySelector('.stat').textContent=`Step ${step+1} of ${n}`};
 const stop=()=>{clearInterval(timer);timer=null;el.querySelector('[data-a=play]').textContent='Play animation'};
 el.querySelector('.actions').onclick=e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==='play'){if(timer){stop();return}step=0;show();e.target.textContent='Pause';timer=setInterval(()=>{if(step>=n-1||!el.isConnected){stop();return}step++;show()},2800)}
  else{stop();step=Math.max(0,Math.min(n-1,step+(a==='next'?1:-1)));show()}};
 show()})}

/* ---------- navigation ---------- */
function navHTML(){$('#navtopics').innerHTML=SECS.map(s=>`<div class="navh">${SECNAME[s]}</div><div class="navgroup">`+TOPICS.filter(t=>t.sec===s).map(t=>`<a class="nl" href="#${t.id}" data-v="${t.id}"><span>${t.name}</span><small>${nDone(t)}/${t.qs.length}</small></a>`).join('')+'</div>').join('');
 const tot=TOPICS.reduce((n,t)=>n+t.qs.length,0),dn=TOPICS.reduce((n,t)=>n+nDone(t),0);$('#topstat').textContent=`${dn} of ${tot.toLocaleString()} done`;
 document.querySelectorAll('.nl').forEach(a=>a.classList.toggle('on',a.dataset.v===view))}
let view='home';
function route(){const h=(location.hash||'#home').slice(1);view=byId(h)||['mock-test','mistakes'].includes(h)?h:'home';
 $('#v-home').hidden=view!=='home';$('#v-topic').hidden=!byId(view);$('#v-mock').hidden=view!=='mock-test';$('#v-mistakes').hidden=view!=='mistakes';
 $('#side').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
 if(view==='home')home();else if(view==='mock-test')mockView();else if(view==='mistakes')mistakes();else topicView(byId(view));
 navHTML();window.scrollTo(0,0)}
$('#menu').onclick=()=>{const o=$('#side').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)};
window.addEventListener('hashchange',route);

/* ---------- home ---------- */
function home(){const tot=TOPICS.reduce((n,t)=>n+t.qs.length,0);document.querySelectorAll('.qtotal').forEach(e=>e.textContent=tot.toLocaleString());
 $('#overall').innerHTML=SECS.map(s=>`<div class="sec"><h3>${SECNAME[s]}</h3>`+TOPICS.filter(t=>t.sec===s).map(t=>{const d=nDone(t),r=nRight(t),n=t.qs.length;return`<a class="trow" href="#${t.id}"><span>${t.name}</span><small>${d}/${n}</small><span class="bar"><i style="width:${r/n*100}%"></i><b style="width:${(d-r)/n*100}%"></b></span></a>`}).join('')+'</div>').join('')+`<p class="stat" style="grid-column:1/-1;margin:0">${tot.toLocaleString()} practice questions in total. Green shows questions answered correctly; red, incorrectly. Progress is saved in this browser only.</p>`}

/* ---------- topic: lesson + practice ---------- */
const P={};/* per-topic UI state: tab, index (position in the list), filter, drafts (by question id) */
function topicView(t){const st=P[t.id]||(P[t.id]={tab:nDone(t)?'practice':'lesson',i:firstOpen(t),f:0,draft:{}});const el=$('#v-topic');
 el.innerHTML=`<p class="eyebrow">${SECNAME[t.sec]}</p><h1>${t.name}</h1><p class="lead">${t.blurb}.</p>
 <div class="tabs" role="tablist"><button type="button" role="tab" data-tab="lesson" class="${st.tab==='lesson'?'on':''}" aria-selected="${st.tab==='lesson'}">Lesson</button><button type="button" role="tab" data-tab="practice" class="${st.tab==='practice'?'on':''}" aria-selected="${st.tab==='practice'}">Practice (${t.qs.length} questions)</button></div><div id="tabbody"></div>`;
 el.querySelector('.tabs').onclick=e=>{const b=e.target.closest('button');if(b){st.tab=b.dataset.tab;topicView(t)}};
 if(st.tab==='lesson'){$('#tabbody').innerHTML=`<div class="prose">${LESSONS[t.id]||''}</div><div class="actions"><button type="button" class="btn" id="go">Start the practice questions</button><button type="button" class="btn ghost" id="drill">Take a timed 10-question drill</button></div>`;mountAnims($('#tabbody'));
  $('#go').onclick=()=>{st.tab='practice';topicView(t);window.scrollTo(0,0)};$('#drill').onclick=()=>{startMock(drillSet(t.id,0));location.hash='#mock-test'}}
 else practice(t,st)}
function firstOpen(t){const r=rec(t),k=t.qs.findIndex(q=>!r[q.id]);return k<0?0:k}
function practice(t,st){const r=rec(t),list=range(t.qs.length).filter(i=>!st.f||t.qs[i].d===st.f);if(!list.includes(st.i))st.i=list[0];
 const q=t.qs[st.i],saved=r[q.id],g=saved?saved.g:st.draft[q.id],pos=list.indexOf(st.i),d=nDone(t),rt=nRight(t),R_=i=>r[t.qs[i].id];
 let grid='',last=0;list.forEach(i=>{const dq=t.qs[i].d,x=R_(i);if(dq!==last){grid+=`<span class="lab">${DN[dq]}</span>`;last=dq}grid+=`<button type="button" class="cell${x?(x.c?' ok':' no'):''}${i===st.i?' cur':''}" data-i="${i}" aria-label="Question ${i+1}${x?(x.c?', correct':', incorrect'):''}">${i+1}</button>`});
 $('#tabbody').innerHTML=`<div class="toolbar"><div class="chips" role="group" aria-label="Difficulty filter">${['All levels','Easy','Medium','Hard'].map((n,k)=>`<button type="button" class="chip${st.f===k?' on':''}" data-f="${k}">${n}</button>`).join('')}</div>
 <span class="stat">${d} of ${t.qs.length} answered${d?` · ${Math.round(rt/d*100)}% correct`:''}</span></div>
 <details class="map"${st.map?' open':''}><summary>Question map</summary><div class="qgrid">${grid}</div></details>
 <div class="card"><div class="qhead"><span>Question ${st.i+1} of ${t.qs.length}</span><span class="lvl d${q.d}">${DN[q.d]}</span></div>
 <div id="qbody">${qHTML(q,g,!!saved,'p')}</div>
 ${saved?solHTML(q,saved.c):''}
 <div class="actions">${saved?`<button type="button" class="btn" id="next">Next question</button><button type="button" class="btn ghost sm" id="retry">Try this one again</button>`:`<button type="button" class="btn" id="check" ${isDone(q,g)?'':'disabled'}>Check answer</button><button type="button" class="btn ghost sm" id="reveal">Show solution</button>`}
 <span class="sp"></span><button type="button" class="btn ghost sm" id="prev" ${pos<=0?'disabled':''}>Previous</button><button type="button" class="btn ghost sm" id="skip" ${pos>=list.length-1?'disabled':''}>${saved?'Next':'Skip'}</button></div></div>
 <div class="actions"><button type="button" class="btn ghost sm" id="jump">Go to first unanswered</button><button type="button" class="btn ghost sm" id="drill2">Timed 10-question drill</button><span class="sp"></span><button type="button" class="btn danger sm" id="reset">Erase my answers for this topic</button></div>`;
 const re=()=>practice(t,st),qb=$('#qbody');
 const onPick=e=>{if(saved)return;const n=pickFrom(e,q,st.draft[q.id]);if(n!==undefined){st.draft[q.id]=n;const y=window.scrollY;re();window.scrollTo(0,y)}};qb.onclick=onPick;qb.onchange=onPick;
 const tb=$('#tabbody');
 tb.querySelector('.chips').onclick=e=>{const b=e.target.closest('button');if(b){st.f=+b.dataset.f;re()}};
 tb.querySelector('.qgrid').onclick=e=>{const b=e.target.closest('button');if(b){st.i=+b.dataset.i;re()}};
 tb.querySelector('details').ontoggle=e=>{st.map=e.target.open};
 const commit=gv=>{(store.a[t.id]=store.a[t.id]||{})[q.id]={g:gv,c:gv!=null&&isDone(q,gv)&&isRight(q,gv)?1:0};save();delete st.draft[q.id];re();navHTML()};
 if(!saved){$('#check').onclick=()=>commit(st.draft[q.id]);$('#reveal').onclick=()=>commit(st.draft[q.id]==null?(q.type?[]:null):st.draft[q.id])}
 else{$('#next').onclick=()=>{const nx=list.slice(pos+1).find(i=>!R_(i));st.i=nx!=null?nx:list[Math.min(pos+1,list.length-1)];re();$('#v-topic .card').scrollIntoView({block:'start'})};$('#retry').onclick=()=>{delete store.a[t.id][q.id];save();re();navHTML()}}
 $('#prev').onclick=()=>{st.i=list[pos-1];re()};$('#skip').onclick=()=>{st.i=list[pos+1];re()};
 $('#jump').onclick=()=>{const nx=list.find(i=>!R_(i));if(nx!=null){st.i=nx;re()}};
 $('#drill2').onclick=()=>{startMock(drillSet(t.id,st.f));location.hash='#mock-test'};
 $('#reset').onclick=e=>{if(e.target.dataset.sure){delete store.a[t.id];save();st.i=0;st.draft={};re();navHTML()}else{e.target.dataset.sure=1;e.target.textContent='Click again to erase'}}}

/* ---------- mistakes ---------- */
const wrongOf=t=>Object.entries(rec(t)).filter(e=>!e[1].c).map(e=>t.qs.findIndex(q=>q.id===+e[0])).filter(i=>i>=0).sort((a,b)=>a-b);
function mistakes(){const el=$('#v-mistakes');let n=0;const body=SECS.map(s=>TOPICS.filter(t=>t.sec===s).map(t=>{const w=wrongOf(t);if(!w.length)return'';n+=w.length;
  return`<h3>${t.name}</h3><div class="mlist">${w.map(i=>`<button type="button" class="btn ghost sm" data-t="${t.id}" data-i="${i}">Question ${i+1} · ${DN[t.qs[i].d]}</button>`).join('')}</div>`}).join('')).join('');
 el.innerHTML=`<p class="eyebrow">Review</p><h1>My mistakes</h1><p class="lead">Every question you answered incorrectly, or revealed without answering. Open one to read the solution, then press “Try this one again”. It leaves this list once you get it right.</p>${n?`<div class="actions"><button type="button" class="btn" id="mdrill">Timed set from my mistakes (up to 10 questions)</button></div>`+body:'<p class="empty">Nothing here yet. Questions you get wrong in practice will be collected on this page.</p>'}`;
 el.onclick=e=>{if(e.target.id==='mdrill'){const all=TOPICS.flatMap(t=>wrongOf(t).map(i=>({q:t.qs[i],t:t.id})));const qs=sample(all,10);startMock({title:'Mistakes drill',parts:[{name:'My mistakes',qs,mins:Math.max(4,qs.length*2)}]});location.hash='#mock-test';return}
  const b=e.target.closest('button[data-t]');if(!b)return;const t=byId(b.dataset.t),i=+b.dataset.i;P[t.id]=Object.assign(P[t.id]||{draft:{}},{tab:'practice',i,f:0});location.hash='#'+t.id}}

/* ---------- timed tests ---------- */
let mock=null,tick=null;
const sample=(a,n)=>{a=a.slice();const o=[];while(o.length<n&&a.length)o.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);return o};
const pool=(id,lv)=>byId(id).qs.filter(q=>!lv||q.d===lv).map(q=>({q,t:id}));
function rcSets(nPass,per,lv){const rc=byId('reading-comprehension').qs.filter(q=>!lv||q.d===lv);return sample([...new Set(rc.map(q=>q.x))],nPass).map(x=>{const all=rc.filter(q=>q.x===x);return sample(all,per).sort((a,b)=>all.indexOf(a)-all.indexOf(b)).map(q=>({q,t:'reading-comprehension'}))})}
function sectionSet(sec,n){/* n = full section length or 10 for a quick set */
 if(sec==='Quant'){const ts=TOPICS.filter(t=>t.sec==='Quant');return sample(ts.flatMap(t=>sample(pool(t.id),2)),n)}
 if(sec==='Verbal'){if(n===10){const p=rcSets(1,3)[0],cr=sample(pool('critical-reasoning'),7);return[...cr.slice(0,4),...p,...cr.slice(4)]}
  const ps=rcSets(3,4),cr=sample(pool('critical-reasoning'),11);return[...cr.slice(0,4),...ps[0],...cr.slice(4,8),...ps[1],...cr.slice(8),...ps[2]]}
 const k=n===10?[4,2,1,1,2]:[7,4,3,3,3];return sample(['data-sufficiency','two-part','table-analysis','graphics','multi-source'].flatMap((id,i)=>sample(pool(id),k[i])),n)}
const FULLN={Quant:21,Verbal:23,'Data Insights':20},QUICKM={Quant:21,Verbal:20,'Data Insights':22};
const fullSection=s=>({name:SECNAME[s],qs:sectionSet(s,FULLN[s]),mins:45});
function drillSet(id,lv){const t=byId(id);const qs=id==='reading-comprehension'?rcSets(2,5,lv).flat():sample(pool(id,lv),10);return{title:`${t.name} drill${lv?' ('+DN[lv]+')':''}`,parts:[{name:t.name,qs,mins:t.sec==='Data Insights'?23:20}]}}
function startMock(m){clearInterval(tick);m.parts.forEach(p=>p.g=[]);mock=Object.assign(m,{p:0,i:0,live:true,end:Date.now()+m.parts[0].mins*60000})}
const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const okAt=(part,k)=>isDone(part.qs[k].q,part.g[k])&&isRight(part.qs[k].q,part.g[k]);
function mockView(){const el=$('#v-mock');clearInterval(tick);
 if(!mock){el.innerHTML=`<p class="eyebrow">Practice under exam conditions</p><h1>Timed tests</h1><p class="lead">No feedback until you finish, as on the exam. Questions are drawn at random from the whole bank, so every test is different.</p>
  <h2>Full exam</h2><div class="mockpick"><div class="sec wide"><h3>All three sections, back to back</h3><p>64 questions in three 45-minute sections: Quantitative, Verbal, then Data Insights. Each section has its own clock. Allow 2 hours 15 minutes.</p><button type="button" class="btn" data-go="full">Start the full exam</button></div></div>
  <h2>One full section</h2><div class="mockpick">${SECS.map(s=>`<div class="sec"><h3>${SECNAME[s]}</h3><p>${FULLN[s]} questions · 45 minutes</p><button type="button" class="btn" data-go="sec" data-sec="${s}">Start section</button></div>`).join('')}</div>
  <h2>Quick sets</h2><div class="mockpick">${SECS.map(s=>`<div class="sec"><h3>${SECNAME[s]}</h3><p>10 mixed questions · ${QUICKM[s]} minutes</p><button type="button" class="btn ghost" data-go="quick" data-sec="${s}">Start quick set</button></div>`).join('')}</div>
  <h2>Single-topic drill</h2><div class="sec"><p style="margin-top:0">Ten questions from one topic at exam pace.</p><div class="toolbar"><label for="dtopic">Topic</label><select id="dtopic">${SECS.map(s=>`<optgroup label="${SECNAME[s]}">${TOPICS.filter(t=>t.sec===s).map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</optgroup>`).join('')}</select><label for="dlevel">Level</label><select id="dlevel"><option value="0">Mixed</option><option value="1">Easy</option><option value="2">Medium</option><option value="3">Hard</option></select><button type="button" class="btn ghost" data-go="drill">Start drill</button></div></div>
  <h2>Past results</h2>${store.mocks&&store.mocks.length?`<div class="tw"><table class="data fmt"><tr><th>Date</th><th>Test</th><th>Correct</th><th>Time used</th></tr>${store.mocks.slice().reverse().map(m=>`<tr><td>${new Date(m.d).toLocaleDateString()}</td><td>${SECNAME[m.s]||m.s}</td><td>${m.r} of ${m.n} (${Math.round(m.r/m.n*100)}%)</td><td>${mmss(m.t)}</td></tr>`).join('')}</table></div>`:'<p class="empty">No tests taken yet.</p>'}
  <p class="note">These tests report the number of correct answers. They cannot produce a 205–805 score, because the real exam is adaptive and scored by a method that is not public. As a rough guide, aim for at least 80% correct here before sitting the official practice exams.</p>`;
  el.onclick=e=>{const b=e.target.closest('button[data-go]');if(!b)return;const go=b.dataset.go,s=b.dataset.sec;
   if(go==='full')startMock({title:'Full exam',parts:SECS.map(fullSection)});else if(go==='sec')startMock({title:SECNAME[s]+' section',parts:[fullSection(s)]});
   else if(go==='quick')startMock({title:SECNAME[s]+' quick set',parts:[{name:SECNAME[s],qs:sectionSet(s,10),mins:QUICKM[s]}]});else startMock(drillSet($('#dtopic').value,+$('#dlevel').value));
   mockView();window.scrollTo(0,0)};return}
 el.onclick=null;
 if(!mock.live){const tot=mock.parts.reduce((n,p)=>n+p.qs.length,0),r=mock.parts.reduce((n,p)=>n+p.qs.filter((_,k)=>okAt(p,k)).length,0);
  el.innerHTML=`<p class="eyebrow">${mock.title} · result</p><h1>Review your test</h1><p class="score">${r} of ${tot} correct <span class="stat">(${Math.round(r/tot*100)}%)</span></p>
  <p class="lead">Open each question to see your answer, the correct answer and the solution. Start with the ones you missed.</p>
  ${mock.parts.map((p,pi)=>`<h2>${p.name}: ${p.qs.filter((_,k)=>okAt(p,k)).length} of ${p.qs.length} · time used ${mmss(p.used||0)}</h2>`+p.qs.map((o,k)=>{const ok=okAt(p,k);return`<details class="rev"><summary class="${ok?'ok':'no'}">Question ${k+1} · ${byId(o.t).name} · ${ok?'correct':isDone(o.q,p.g[k])?'incorrect':'not answered'}</summary><div class="card">${qHTML(o.q,p.g[k],true,'r'+pi+'-'+k)}${solHTML(o.q,ok)}</div></details>`}).join('')).join('')}
  <div class="actions"><button type="button" class="btn" id="again">Back to the test menu</button></div>`;$('#again').onclick=()=>{mock=null;mockView();window.scrollTo(0,0)};return}
 const part=()=>mock.parts[mock.p];
 const draw=()=>{const p=part(),o=p.qs[mock.i],n=p.qs.length,ans=p.qs.filter((x,k)=>isDone(x.q,p.g[k])).length,lastPart=mock.p===mock.parts.length-1;
  el.innerHTML=`<div class="mockbar"><span><b>${p.name}</b>${mock.parts.length>1?` (section ${mock.p+1} of ${mock.parts.length})`:''} · Question ${mock.i+1} of ${n} · ${ans} answered</span><span class="timer" id="timer"></span><button type="button" class="btn danger sm" id="finish">${lastPart?'Finish test':'Finish this section'}</button></div>
  <div class="card"><div id="qbody">${qHTML(o.q,p.g[mock.i],false,'m')}</div>
  <div class="actions"><button type="button" class="btn ghost sm" id="mprev" ${mock.i?'':'disabled'}>Previous</button><span class="sp"></span><button type="button" class="btn" id="mnext">${mock.i<n-1?'Next question':lastPart?'Review and finish':'Finish this section'}</button></div></div>
  <details class="map"><summary>Jump to a question</summary><div class="qgrid">${p.qs.map((x,k)=>`<button type="button" class="cell${k===mock.i?' cur':''}" data-i="${k}" style="${isDone(x.q,p.g[k])?'background:var(--soft)':''}">${k+1}</button>`).join('')}</div></details>`;
  const pk=e=>{const v=pickFrom(e,o.q,p.g[mock.i]);if(v!==undefined){p.g[mock.i]=v;const y=window.scrollY;draw();window.scrollTo(0,y)}};$('#qbody').onclick=pk;$('#qbody').onchange=pk;
  $('#mprev').onclick=()=>{mock.i--;draw();window.scrollTo(0,0)};$('#mnext').onclick=()=>{if(mock.i<n-1){mock.i++;draw();window.scrollTo(0,0)}else finish(false)};
  el.querySelector('.qgrid').onclick=e=>{const b=e.target.closest('button');if(b){mock.i=+b.dataset.i;draw();window.scrollTo(0,0)}};
  $('#finish').onclick=()=>finish(false);time()};
 const time=()=>{const left=mock.end-Date.now(),tm=$('#timer');if(tm){tm.textContent=mmss(left)+' left';tm.classList.toggle('low',left<5*60000)}if(left<=0)finish(true)};
 const finish=auto=>{const p=part();if(!auto){const un=p.qs.filter((x,k)=>!isDone(x.q,p.g[k])).length,b=$('#finish');if(!b.dataset.sure){b.dataset.sure=1;b.textContent=un?`${un} unanswered. Click again to finish`:'Click again to finish';return}}
  p.used=Math.min(p.mins*60000,p.mins*60000-(mock.end-Date.now()));
  if(mock.p<mock.parts.length-1){mock.p++;mock.i=0;mock.end=Date.now()+part().mins*60000;if(view==='mock-test'){draw();window.scrollTo(0,0)}return}
  clearInterval(tick);mock.live=false;const tot=mock.parts.reduce((n,x)=>n+x.qs.length,0),r=mock.parts.reduce((n,x)=>n+x.qs.filter((_,k)=>okAt(x,k)).length,0);
  (store.mocks=store.mocks||[]).push({d:Date.now(),s:mock.title,r,n:tot,t:mock.parts.reduce((n,x)=>n+(x.used||0),0)});save();if(view==='mock-test'){mockView();window.scrollTo(0,0)}};
 draw();tick=setInterval(time,1000)}

route();
