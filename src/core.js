/* ---------- helpers ---------- */
function mulberry(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rnd=Math.random;
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>Array.from({length:n},(_,i)=>i);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?''+n:n+'/'+d};
const rt=(a,b)=>{const g=gcd(a,b)||1;return a/g+':'+b/g};
const fmt=n=>{const v=Math.round(n*10000)/10000;return (Number.isInteger(v)?v.toLocaleString('en-US'):v.toString()).replace('-','−')};
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const F=n=>n<2?1:n*F(n-1);
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const sg=n=>n<0?`− ${fmt(-n)}`:`+ ${fmt(n)}`;
const sum=a=>a.reduce((x,y)=>x+y,0);
const NAMES=['Asha','Ben','Carla','Dev','Elena','Farid','Grace','Hiro','Isha','Jon','Kavya','Leo','Maya','Nikhil','Omar','Priya'];
const two=()=>{const s=shuf(NAMES);return[s[0],s[1]]};

/* numeric options: correct value + wrong values, padded to five, sorted */
function N(c,wr,o={}){const f=o.f||(v=>(o.pre||'')+fmt(v)+(o.suf||''));const seen=new Set([f(c)]),vals=[c];
 const ok=v=>Number.isFinite(v)&&!(c>=0&&v<0)&&!(o.pos&&v<=0)&&!(Number.isInteger(c)&&!Number.isInteger(v))&&!seen.has(f(v));
 const add=v=>{if(vals.length<5&&ok(v)){seen.add(f(v));vals.push(v)}};
 const step=o.step||(Number.isInteger(c)?Math.max(1,Math.round(Math.abs(c)*0.1)):0.5),tgt=R(0,4);let kb=1,ka=1;
 const room=v=>v<c?vals.filter(z=>z<c).length<tgt:vals.filter(z=>z>c).length<4-tgt;
 for(const v of wr){if(room(v))add(v)}
 for(let g=0;vals.length<5&&g<120;g++){if(room(c-1e-9)&&kb<40){add(c-kb*step);kb++}else if(room(c+1e-9)){add(c+ka*step);ka++}else break}
 for(const v of wr)add(v);
 for(let k=1;vals.length<5&&k<80;k++){add(c+k*step);add(c-k*step)}
 vals.sort((a,b)=>a-b);return{o:vals.map(f),a:vals.indexOf(c)}}
/* text options */
function T(c,wr){const s=[c];for(const w of wr)if(s.length<5&&!s.includes(w))s.push(w);const o=shuf(s);return{o,a:o.indexOf(c)}}
/* fraction options */
function FRO(n,d,wr=[],prob=true){const c=fr(n,d);const cand=wr.concat([[n+1,d],[d-n,d],[n,d+1],[n-1,d],[n,d-1],[n+2,d],[n,2*d],[2*n,d],[n+1,d+1],[n,d+2]])
 .filter(([x,y])=>x>0&&y>0&&(!prob||x<y)).map(([x,y])=>fr(x,y));return T(c,cand)}
const tidy=s=>s.replace(/\b(a|A) ((?:8\d*|11|18)(?:\.\d+)?%)/g,(m,a,b)=>a+'n '+b).replace(/\$(\d[\d,]*\.\d)(?!\d)/g,'$$$10');
function Q(t,opt,steps,x){return{t:tidy(t),o:opt.o.map(tidy),a:opt.a,s:tidy(Array.isArray(steps)?'<ol><li>'+steps.join('</li><li>')+'</li></ol>':steps),x}}

/* build a bank: each template is [difficulty, generator]; seeded so questions never change between visits */
function bank(seed,tpls,target=105,avoid){rnd=mulberry(seed);const per=Math.ceil(target/tpls.length);let out=[];const seen=new Set((avoid||[]).map(q=>q.t+(q.x||'')));
 for(const [d,f] of tpls){let n=0,tries=0;while(n<per&&tries<600){tries++;let q=f();if(!q)continue;const k=q.t+(q.x||'');if(seen.has(k))continue;seen.add(k);q.d=d;out.push(q);n++}}
 out=shuf(out);return out.sort((a,b)=>a.d-b.d)}
const TOPICS=[];const LESSONS={};
/* ids: first bank = 0.., second bank = 1000.. ; saved answers are keyed by id, so the first bank must never change */
function topic(id,sec,name,blurb,qs,extra=[]){qs.forEach((q,i)=>q.id=i);extra.forEach((q,i)=>q.id=1000+i);TOPICS.push({id,sec,name,blurb,qs:qs.concat(extra).sort((a,b)=>a.d-b.d)})}
function topicB(id,sec,name,blurb,seed,tpls,target=105){const o=bank(seed,tpls,target);topic(id,sec,name,blurb,o,bank(seed+500,tpls.concat(EXTRA[id]||[]),target+6,o))}
