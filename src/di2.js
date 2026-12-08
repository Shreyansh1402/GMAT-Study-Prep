/* ---------- Two-Part Analysis topic (quantitative templates + verbal items built from the CR arguments) ---------- */
(function(){const verbal=(list,qs)=>{list.forEach(([d,st,A,W,S,X])=>{const rows=shuf([[S[0],'s',S[1]],[W[0],'w',W[1]]].concat(X.map(x=>[x[0],'x',x[1]])));
  qs.push({d,type:'two',t:`<p class="arg">${st}</p>Select the statement that, if true, would most <b>strengthen</b> the argument, and the statement that, if true, would most <b>weaken</b> it. Make only two selections, one in each column.`,cols:['Strengthens','Weakens'],rows:rows.map(r=>r[0]),a:[rows.findIndex(r=>r[1]==='s'),rows.findIndex(r=>r[1]==='w')],
  s:'<ul class="why">'+rows.map((r,i)=>`<li class="${r[1]!=='x'?'ok':''}"><b>Row ${i+1}${r[1]==='s'?' (strengthens)':r[1]==='w'?' (weakens)':' (neither)'}:</b> ${r[2]}</li>`).join('')+'</ul>'})});return shuf(qs).sort((a,b)=>a.d-b.d)};
 const oq=bank(34,TPQ,72);rnd=mulberry(35);const qs=verbal(CR,oq.slice());
 const eq=bank(534,TPQ,78,oq);rnd=mulberry(535);const ex=verbal(CR2,eq);
 topic('two-part','Data Insights','Two-Part Analysis','One problem, two linked answers: solve for both and select one in each column',qs,ex)})();

/* ---------- Multi-Source Reasoning ---------- */
const src=(h,b)=>`<div class="src"><h4>${h}</h4>${b}</div>`;
const msrWrap=(x,its)=>({type:'multi',x,t:`For each statement, select <b>Yes</b> if it can be concluded from the information in the sources. Otherwise select <b>No</b>.`,items:its.map(i=>({t:tidy(i.t),o:['Yes','No'],a:i.a?0:1})),s:tidy(ol(its.map((i,n)=>`<b>Statement ${n+1}: ${i.a?'Yes':'No'}.</b> ${i.w}`)))+'<p class="tip">Multi-source questions reward a quick map of what each source contains. Read the rules once, carefully, then apply them line by line.</p>'});
function msrA(hard){return()=>{const T0=pick([200,250,300,400]),S0=pick([4.0,4.2,4.5]),p=pick([2,4,5,10]),rise=pick([10,20]),T1=T0*(100+rise)/100;
 const reps=shuf(NAMES).slice(0,5).sort().map(n=>({n,s:T0+R(-8,16)*10,r:R(36,49)/10}));if(reps.some(r=>r.s===T0||r.s===T1||r.r===S0))return null;
 const q=r=>r.s>T0&&r.r>=S0,bon=r=>q(r)?(r.s-T0)*10*p:0,Qs=reps.filter(q),nq=Qs.length,tot=sum(reps.map(bon));if(nq<1||nq>4)return null;
 const whyQ=r=>`${r.n}: sales $${r.s},000 ${r.s>T0?'meet':'are below'} the $${T0},000 target; rating ${r.r.toFixed(1)} ${r.r>=S0?'meets':'is below'} the required ${S0.toFixed(1)}`;
 const x=src('Source 1: Bonus policy memo',`<p>A sales representative earns a quarterly bonus only if <b>both</b> conditions are met: (i) quarterly sales of at least $${T0},000, and (ii) a customer rating of at least ${S0.toFixed(1)}. The bonus equals ${p}% of the amount by which the representative's sales exceed $${T0},000.</p>`)+
  src("Source 2: This quarter's results",`<div class="tw"><table class="data"><tr><th>Representative</th><th>Sales ($ thousands)</th><th>Customer rating</th></tr>${reps.map(r=>`<tr><th>${r.n}</th><td>${r.s}</td><td>${r.r.toFixed(1)}</td></tr>`).join('')}</table></div>`)+
  src('Source 3: Email from the sales director',`<p>Starting next quarter, the sales target in the bonus policy will rise by ${rise}%. The rating requirement and the bonus percentage will not change.</p>`);
 let its;
 if(!hard){const [a,b]=shuf(reps),k=rnd()<.5?nq:nq+pick([-1,1]);its=[a,b].map(r=>({t:`${r.n} earns a bonus this quarter.`,a:q(r),w:whyQ(r)+`. Both conditions must hold, so ${r.n} ${q(r)?'qualifies':'does not qualify'}.`}));
  its.push({t:`Exactly ${k} of the five representatives earn a bonus this quarter.`,a:k===nq,w:`Check both conditions for each person. Those who qualify: ${Qs.map(r=>r.n).join(', ')}. That is ${nq}.`})}
 else{const big=shuf(reps.filter(r=>r.s>T0))[0],raw=(big.s-T0)*10*p,thr=raw+pick([-1,1])*pick([100,200]);if(thr<=0)return null;const r2=pick(Qs),t3=tot+pick([-1,1])*pick([100,300,500]);if(t3<=0)return null;
  its=[{t:`${big.n}'s bonus this quarter is more than $${fmt(thr)}.`,a:bon(big)>thr,w:q(big)?`${big.n} qualifies. Excess sales = ${big.s} − ${T0} = ${big.s-T0} thousand dollars. ${p}% of $${fmt((big.s-T0)*1000)} = $${fmt(raw)}, which is ${raw>thr?'more':'less'} than $${fmt(thr)}.`:`${big.n}'s sales are above the target, but the rating of ${big.r.toFixed(1)} is below ${S0.toFixed(1)}. With one condition failed, the bonus is $0.`},
   {t:`If every representative repeats this quarter's sales and rating next quarter, ${r2.n} will earn a bonus next quarter.`,a:r2.s>T1,w:`Source 3 raises the target by ${rise}%: ${T0} × ${1+rise/100} = $${fmt(T1)},000. ${r2.n}'s sales of $${r2.s},000 are ${r2.s>T1?'still above':'below'} the new target${r2.s>T1?', and the rating still qualifies':''}.`},
   {t:`The total of all bonuses paid this quarter is less than $${fmt(t3)}.`,a:tot<t3,w:`Bonuses: ${Qs.map(r=>`${r.n} ${p}% × $${fmt((r.s-T0)*1000)} = $${fmt(bon(r))}`).join('; ')}. Total = $${fmt(tot)}, which is ${tot<t3?'less':'more'} than $${fmt(t3)}.`}]}
 return msrWrap(x,its)}}
function msrB(hard){return()=>{const F=pick([5,8,10,12]),r=pick([2,3,4]),W=pick([10,15,20]),d=pick([10,20,25]),E=pick([6,9,15]),Z=pick([4,5,7]);
 const os=range(5).map(i=>({id:101+i,w:R(3,30),x:rnd()<.45,z:rnd()<.45?2:1}));if(os.some(o=>o.w===W))return null;const nd=os.filter(o=>o.w>W).length;if(nd<1||nd>4)return null;
 const base=o=>(F+r*o.w)*(o.w>W?(100-d)/100:1),cost=o=>base(o)+(o.x?E:0)+(o.z===2?Z:0),tot=sum(os.map(cost));
 const how=o=>`Order ${o.id}: ${F} + ${r} × ${o.w} = $${F+r*o.w}`+(o.w>W?`; over ${W} kg, so ${d}% off → $${fmt(base(o))}`:`; not over ${W} kg, so no discount`)+(o.x?`; + $${E} express`:'')+(o.z===2?`; + $${Z} Zone 2`:'')+` = <b>$${fmt(cost(o))}</b>`;
 const x=src('Source 1: Rate card',`<p>Every order is charged a base fee of $${F} plus $${r} per kilogram. An order weighing more than ${W} kilograms receives a ${d}% discount on the sum of the base fee and the weight charge. Express delivery costs an additional $${E}, added after any discount.</p>`)+
  src("Source 2: Today's orders",`<div class="tw"><table class="data"><tr><th>Order</th><th>Weight (kg)</th><th>Express?</th><th>Destination</th></tr>${os.map(o=>`<tr><th>${o.id}</th><td>${o.w}</td><td>${o.x?'Yes':'No'}</td><td>Zone ${o.z}</td></tr>`).join('')}</table></div>`)+
  src('Source 3: Customer service note',`<p>Orders sent to Zone 2 carry a surcharge of $${Z}. Like the express fee, the surcharge is added after any weight discount and is never discounted.</p>`);
 let its;
 if(!hard){const [a,b]=shuf(os),thr=Math.round(cost(b))+pick([-5,-3,-2,2,3,5]),both=os.filter(o=>o.x&&o.z===2).length,k=rnd()<.5?both:both+1;if(thr===cost(b))return null;
  its=[{t:`Order ${a.id} qualifies for the weight discount.`,a:a.w>W,w:`The discount needs a weight of more than ${W} kg. Order ${a.id} weighs ${a.w} kg.`},
   {t:`The total charge for order ${b.id} is more than $${thr}.`,a:cost(b)>thr,w:how(b)+'.'},
   {t:`Exactly ${k} of the orders are charged both the express fee and the Zone 2 surcharge.`,a:k===both,w:`Look for rows with "Yes" under Express and "Zone 2" under Destination: ${os.filter(o=>o.x&&o.z===2).map(o=>o.id).join(', ')||'none'}. That is ${both}.`}]}
 else{const [a,b]=shuf(os);if(Math.abs(cost(a)-cost(b))<.01)return null;const t2=Math.round(tot)+pick([-9,-6,-4,4,6,9]);if(t2===tot)return null;const c=pick(os.filter(o=>o.x||o.z===2).concat(os)),t3=Math.round(base(c))+pick([-2,-1,1,2]);if(t3===base(c))return null;
  its=[{t:`Order ${a.id} costs more than order ${b.id}.`,a:cost(a)>cost(b),w:how(a)+'. '+how(b)+'.'},
   {t:`The five orders together cost less than $${t2}.`,a:tot<t2,w:os.map(o=>`${o.id}: $${fmt(cost(o))}`).join('; ')+`. Total = $${fmt(tot)}.`},
   {t:`If order ${c.id} had been sent to Zone 1 without express delivery, its charge would have been less than $${t3}.`,a:base(c)<t3,w:`Without the express fee and the Zone 2 surcharge, only the base fee and weight charge remain: ${F} + ${r} × ${c.w} = $${F+r*c.w}${c.w>W?`, less ${d}% = $${fmt(base(c))}`:' (no discount)'}.`}]}
 return msrWrap(x,its)}}
topicB('multi-source','Data Insights','Multi-Source Reasoning','Combine rules, tables and messages from several sources',36,[[1,msrA(false)],[2,msrB(false)],[2,msrA(true)],[3,msrB(true)]],108);
