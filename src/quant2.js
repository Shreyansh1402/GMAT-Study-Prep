/* ================= Rates, work, speed ================= */
topicB('rates','Quant','Rates, Work & Speed','Distance = speed × time, average speed, combined work, pipes, boats and trains',17,[
[1,()=>{const s=R(4,9)*10,t=pick([1.5,2,2.5,3,3.5,4,4.5]),v=pick(['car','train','bus','truck']);
 return Q(`A ${v} travels at a constant speed of ${s} kilometers per hour. How far does it travel in ${t} hours?`,N(s*t,[s/t,s+t,s*(t+1),s*(t-0.5)].map(Math.round),{suf:' km'}),[
 `Distance = speed × time.`,
 `Distance = ${s} × ${t} = <b>${s*t} km</b>.`,
 `Units check: (km per hour) × hours = km.`])}],
[1,()=>{const s1=R(3,9)*10,s2=R(3,9)*10,t1=R(1,4),t2=R(1,4);if(s1===s2)return null;const d1=s1*t1,d2=s2*t2,av=(d1+d2)/(t1+t2);if(!Number.isInteger(av)||t1===t2)return null;
 return Q(`A driver travels ${d1} km at ${s1} km/h and then ${d2} km at ${s2} km/h. What is the average speed for the whole trip?`,N(av,[(s1+s2)/2,av+5,av-5],{suf:' km/h'}),[
 `Average speed = total distance ÷ total time. It is <u>not</u> the average of the two speeds.`,
 `Time for first part = ${d1} ÷ ${s1} = ${t1} h. Time for second part = ${d2} ÷ ${s2} = ${t2} h.`,
 `Total distance = ${d1+d2} km. Total time = ${t1+t2} h.`,
 `Average speed = ${d1+d2} ÷ ${t1+t2} = <b>${av} km/h</b>.`])}],
[1,()=>{const r=R(12,90),t=R(2,6),T2=R(7,15),it=pick(['bolts','bottles','labels','circuit boards','envelopes']);
 return Q(`A machine produces ${fmt(r*t)} ${it} in ${t} hours. At this rate, how many ${it} does it produce in ${T2} hours?`,N(r*T2,[r*t+T2,r*(T2-t),r*T2+r*t,r*t*T2]),[
 `Rate = output ÷ time = ${fmt(r*t)} ÷ ${t} = ${r} ${it} per hour.`,
 `In ${T2} hours: ${r} × ${T2} = <b>${fmt(r*T2)}</b> ${it}.`])}],
[2,()=>{const a=R(3,45),b=R(3,60);if(a===b||(a*b)%(a+b))return null;const t=a*b/(a+b),[x,y]=two();
 const stem=pick([`Pipe A can fill a tank in ${a} hours and pipe B can fill the same tank in ${b} hours. If both pipes are open, how many hours does it take to fill the tank?`,
 `${x} can paint a fence in ${a} hours and ${y} can paint the same fence in ${b} hours. Working together at these rates, how many hours do they need to paint the fence?`,
 `One printer can finish a print job in ${a} minutes and a second printer can finish it in ${b} minutes. Running together, how many minutes do they need to finish the job?`]);
 return Q(stem,N(t,[(a+b)/2,a+b,Math.min(a,b)/2,Math.abs(a-b)].map(Math.round)),[
 `For work problems, add <b>rates</b> (job per unit of time), never times.`,
 `First rate = 1/${a} of the job per unit of time. Second rate = 1/${b}.`,
 `Combined rate = 1/${a} + 1/${b} = ${fr(a+b,a*b)} of the job per unit of time.`,
 `Time = 1 ÷ rate = ${fr(a*b,a+b)} = <b>${t}</b>.`,
 `Sense check: the answer must be less than the faster one's time alone (${Math.min(a,b)}).`])}],
[2,()=>{const v1=R(8,18)*5,v2=R(8,18)*5,t=pick([1.5,2,2.5,3,4]),D=(v1+v2)*t;if(v1===v2||!Number.isInteger(D))return null;
 return Q(`Two trains start at the same time from stations ${fmt(D)} km apart and travel toward each other at ${v1} km/h and ${v2} km/h. After how many hours do they meet?`,N(t,[D/Math.abs(v1-v2),D/v1,D/v2,t+1,t+0.5].map(v=>Math.round(v*2)/2)),[
 `When two objects move toward each other, the gap closes at the <b>sum</b> of their speeds.`,
 `Closing speed = ${v1} + ${v2} = ${v1+v2} km/h.`,
 `Time = distance ÷ closing speed = ${fmt(D)} ÷ ${v1+v2} = <b>${t}</b> hours.`])}],
[2,()=>{const a=R(2,24)*5,b=R(2,24)*5;if(a>=b||(2*a*b)%(a+b))return null;const av=2*a*b/(a+b),nm=pick(NAMES);
 return Q(`${nm} drives from home to the office at ${a} km/h and returns along the same route at ${b} km/h. What is the average speed for the round trip?`,N(av,[(a+b)/2,av+2,av-2,Math.round(Math.sqrt(a*b))],{suf:' km/h'}),[
 `The distance each way is the same, but more <i>time</i> is spent at the slower speed, so the average is pulled below ${(a+b)/2}.`,
 `Pick an easy distance each way: ${lcm(a,b)} km (a multiple of both speeds).`,
 `Time out = ${lcm(a,b)} ÷ ${a} = ${lcm(a,b)/a} h. Time back = ${lcm(a,b)} ÷ ${b} = ${lcm(a,b)/b} h.`,
 `Average speed = total distance ÷ total time = ${2*lcm(a,b)} ÷ ${lcm(a,b)/a+lcm(a,b)/b} = <b>${av} km/h</b>.`,
 `Shortcut for equal distances: 2ab ÷ (a + b) = 2 × ${a} × ${b} ÷ ${a+b}.`])}],
[2,()=>{const v1=R(4,12)*5,h=R(1,3),v2=v1+R(1,6)*5,t=v1*h/(v2-v1);if(Math.round(t*2)!==t*2)return null;const [x,y]=two();
 return Q(`${x} leaves town driving at ${v1} km/h. ${h===1?'One hour':h+' hours'} later, ${y} leaves from the same place and follows the same road at ${v2} km/h. How many hours after ${y} leaves does ${y} catch up with ${x}?`,N(t,[t+h,v1*h/v2,h,t*2].map(v=>Math.round(v*2)/2)),[
 `When ${y} starts, ${x} is already ${v1} × ${h} = ${v1*h} km ahead.`,
 `${y} gains on ${x} at the <b>difference</b> of the speeds: ${v2} − ${v1} = ${v2-v1} km/h.`,
 `Time to close the gap = ${v1*h} ÷ ${v2-v1} = <b>${fmt(t)}</b> hours.`,
 `Check: in ${fmt(t)} h ${y} covers ${fmt(v2*t)} km; ${x} has driven ${fmt(t+h)} h and covered ${fmt(v1*(t+h))} km. ✓`])}],
[3,()=>{const a=R(4,30),b=R(4,30),t=R(1,6);if(a===b||(t*b)%a)return null;const ans=b-t-t*b/a;if(ans<=0)return null;const [x,y]=two();
 return Q(`Working alone, ${x} can complete a job in ${a} hours and ${y} can complete it in ${b} hours. They work together for ${t} hour${t>1?'s':''}, and then ${x} leaves. How many more hours does ${y} need to finish the job alone?`,N(ans,[b-t,a-t,ans+t,Math.round(b/2)]),[
 `Rates: ${x} does 1/${a} of the job per hour, ${y} does 1/${b}.`,
 `Together for ${t} h they finish ${t} × (1/${a} + 1/${b}) = ${fr(t*(a+b),a*b)} of the job.`,
 `Remaining work = 1 − ${fr(t*(a+b),a*b)} = ${fr(a*b-t*(a+b),a*b)}.`,
 `${y} alone needs (remaining work) ÷ (${y}'s rate) = ${fr(a*b-t*(a+b),a*b)} × ${b} = <b>${ans}</b> hours.`])}],
[3,()=>{const b=R(6,20),c=R(1,5),L=lcm(b+c,b-c),d=L*R(1,3);if(d>400)return null;const tt=d/(b+c)+d/(b-c);
 return Q(`A boat travels at ${b} km/h in still water. The river's current flows at ${c} km/h. How many hours does the boat take to travel ${d} km downstream and then return ${d} km upstream?`,N(tt,[2*d/b,d/(b-c),d/(b+c)+d/b,tt+1].map(Math.round)),[
 `Downstream the current helps: speed = ${b} + ${c} = ${b+c} km/h. Upstream it slows the boat: speed = ${b} − ${c} = ${b-c} km/h.`,
 `Time downstream = ${d} ÷ ${b+c} = ${d/(b+c)} h.`,
 `Time upstream = ${d} ÷ ${b-c} = ${d/(b-c)} h.`,
 `Total = ${d/(b+c)} + ${d/(b-c)} = <b>${tt}</b> hours.`,
 `Trap: using ${b} km/h both ways gives about ${(2*d/b).toFixed(1)} h. The current does not cancel out, because the boat spends longer going upstream.`])}],
[3,()=>{const a=R(3,20),b=R(a+1,60);if((a*b)%(b-a))return null;const t=a*b/(b-a);if(t>120)return null;const w=pick(['tank','swimming pool','reservoir']);
 return Q(`An inlet pipe can fill an empty ${w} in ${a} hours. A drain can empty the full ${w} in ${b} hours. If the ${w} is empty and both the pipe and the drain are open, how many hours does it take to fill the ${w}?`,N(t,[b-a,Math.round(a*b/(a+b)),a+b,t+a]),[
 `The pipe adds 1/${a} of the ${w} per hour. The drain removes 1/${b} per hour.`,
 `Net rate = 1/${a} − 1/${b} = ${fr(b-a,a*b)} of the ${w} per hour.`,
 `Time = 1 ÷ (net rate) = ${fr(a*b,b-a)} = <b>${t}</b> hours.`,
 `Sense check: with the drain open it must take longer than ${a} hours. ✓`])}],
]);

/* ================= Profit, loss, interest ================= */
const pl=v=>v===0?'No profit or loss':`${fmt(Math.abs(v))}% ${v>0?'profit':'loss'}`;
topicB('profit-interest','Quant','Profit, Discount & Interest','Cost and selling price, markup and discount, simple and compound interest',18,[
[1,()=>{const Cst=R(2,40)*20,p=pick([5,10,12.5,15,20,25,30,40,50,60,-10,-20,-25,-40]),S=Cst*(1+p/100);if(!Number.isInteger(S))return null;const g=p>0,df=Math.abs(S-Cst);
 return Q(`A trader buys an item for $${fmt(Cst)} and sells it for $${fmt(S)}. What is the ${g?'profit':'loss'} percent?`,N(Math.abs(p),[Math.round(df/S*1000)/10,Math.abs(p)+5,Math.abs(p)*2,Math.abs(p)/2],{suf:'%',step:2.5}),[
 `${g?'Profit':'Loss'} = ${fmt(Math.max(S,Cst))} − ${fmt(Math.min(S,Cst))} = $${fmt(df)}.`,
 `Profit or loss percent is always measured against the <b>cost price</b> unless the question says otherwise.`,
 `${fmt(df)} ÷ ${fmt(Cst)} × 100 = <b>${Math.abs(p)}%</b>.`])}],
[1,()=>{const P=R(2,40)*500,r=R(3,12),t=R(2,8),I=P*r*t/100,amt=rnd()<.5;
 return Q(`$${fmt(P)} is invested at ${r}% simple annual interest. ${amt?'What is the total value of the investment':'How much interest is earned'} after ${t} years?`,N(amt?P+I:I,amt?[I,P+P*r/100,P+I+P*r/100,P+I/2]:[P*r/100,P+I,I+P*r/100,I/2],{pre:'$'}),[
 `Simple interest earns the same amount every year, always on the original principal.`,
 `Interest per year = ${r}% of ${fmt(P)} = $${fmt(P*r/100)}.`,
 `Over ${t} years: ${fmt(P*r/100)} × ${t} = $${fmt(I)}.`,
 amt?`Total value = ${fmt(P)} + ${fmt(I)} = <b>$${fmt(P+I)}</b>.`:`Interest earned = <b>$${fmt(I)}</b>. (The question asks for interest only, not the total value.)`])}],
[1,()=>{const Cst=R(2,60)*20,p=pick([5,10,15,20,25,30,35,40,50]),S=Cst*(100+p)/100;
 return Q(`An item costs a shop $${fmt(Cst)}. At what price must it be sold to make a profit of ${p}%?`,N(S,[Cst+p,Cst*p/100,Cst*(100-p)/100,Math.round(Cst/(1-p/100))],{pre:'$'}),[
 `Profit = ${p}% of cost = ${p/100} × ${fmt(Cst)} = $${fmt(Cst*p/100)}.`,
 `Selling price = cost + profit = ${fmt(Cst)} + ${fmt(Cst*p/100)} = <b>$${fmt(S)}</b>.`,
 `One-step version: ${fmt(Cst)} × ${1+p/100} = ${fmt(S)}.`])}],
[2,()=>{const m=pick([20,25,30,40,50,60,80]),d=pick([10,20,25,30,40]),v=Math.round(((100+m)*(100-d)/100-100)*100)/100;
 return Q(`A shopkeeper marks an item ${m}% above its cost and then sells it at a ${d}% discount on the marked price. What is the shopkeeper's profit or loss percent?`,T(pl(v),[pl(m-d),pl(-v),pl(v+5),pl(v-5),pl(v+10),pl(m),pl(v-10),pl(-d)]),[
 `Let the cost be $100 (percent questions with no amounts are easiest with 100).`,
 `Marked price = 100 + ${m}% = $${100+m}.`,
 `Discount = ${d}% of ${100+m} = $${fmt((100+m)*d/100)}. Selling price = ${100+m} − ${fmt((100+m)*d/100)} = $${fmt(100+v)}.`,
 `Compared with the $100 cost, that is a <b>${pl(v).toLowerCase()}</b>.`,
 `Trap: ${m}% − ${d}% = ${fmt(m-d)}%. The discount is taken on the larger marked price, so it is worth more than ${d}% of cost.`])}],
[2,()=>{const P=R(1,30)*2000,r=pick([5,10,15,20,25]),A=P*(100+r)**2/10000,int=rnd()<.5;
 return Q(`$${fmt(P)} is invested at ${r}% annual interest, compounded annually. ${int?'How much interest is earned in':'What is the value of the investment after'} 2 years?`,N(int?A-P:A,int?[2*P*r/100,P*r/100,A,A-P+P*r/100]:[P+2*P*r/100,P+P*r/100,A+P*r/100,A-P],{pre:'$'}),[
 `Compound interest means each year's interest is added to the balance, and the next year's interest is calculated on the new balance.`,
 `After year 1: ${fmt(P)} × ${1+r/100} = $${fmt(P*(100+r)/100)}.`,
 `After year 2: ${fmt(P*(100+r)/100)} × ${1+r/100} = $${fmt(A)}.`,
 int?`Interest = ${fmt(A)} − ${fmt(P)} = <b>$${fmt(A-P)}</b>.`:`Value after 2 years = <b>$${fmt(A)}</b>.`,
 `Trap: simple interest would give only $${fmt(2*P*r/100)} of interest. Compounding adds the extra "interest on interest" of $${fmt(A-P-2*P*r/100)}.`])}],
[2,()=>{const Cst=R(2,50)*20,g=rnd()<.6,p=g?pick([10,20,25,30,40,50,60]):pick([10,20,25,30,40]),S=Cst*(1+(g?p:-p)/100);if(!Number.isInteger(S))return null;
 return Q(`A dealer sold a bicycle for $${fmt(S)}, making a ${g?'profit':'loss'} of ${p}% on its cost. What was the cost of the bicycle?`,N(Cst,[Math.round(S*(1+(g?-p:p)/100)),g?S-p:S+p,Math.round(S*p/100)],{pre:'$'}),[
 `The ${p}% is a percent of the <b>cost</b>, which is unknown. Call it C.`,
 `Selling price = ${g?100+p:100-p}% of C, so ${fmt(1+(g?p:-p)/100)} × C = ${fmt(S)}.`,
 `C = ${fmt(S)} ÷ ${fmt(1+(g?p:-p)/100)} = <b>$${fmt(Cst)}</b>.`,
 `Trap: taking ${p}% of the selling price ($${fmt(S)}) and ${g?'subtracting':'adding'} it gives $${fmt(Math.round(S*(1+(g?-p:p)/100)))}, which is wrong.`])}],
[2,()=>{const P=R(2,50)*400,r=pick([5,10,15,20]),d=P*r*r/10000;
 return Q(`What is the difference between the compound interest (compounded annually) and the simple interest earned on $${fmt(P)} at ${r}% per year for 2 years?`,N(d,[P*r/100,d*2,d/2,2*P*r/100].filter(Number.isInteger),{pre:'$'}),[
 `Simple interest for 2 years = 2 × ${r}% × ${fmt(P)} = $${fmt(2*P*r/100)}.`,
 `Compound: after 2 years the balance is ${fmt(P)} × ${1+r/100}² = $${fmt(P*(100+r)**2/10000)}, so interest = $${fmt(P*(100+r)**2/10000-P)}.`,
 `Difference = ${fmt(P*(100+r)**2/10000-P)} − ${fmt(2*P*r/100)} = <b>$${fmt(d)}</b>.`,
 `Why: the only extra money is second-year interest on the first year's interest: ${r}% of $${fmt(P*r/100)} = $${fmt(d)}.`])}],
[3,()=>{const p=pick([4,5,8,10,12,15,16,20,24,25,30,35,40,45,50]),v=p*p/100,it=pick(['two cars','two watches','two phones','two paintings','two plots of land']);
 return Q(`A dealer sells ${it} for the same price. On one the dealer makes a ${p}% profit, and on the other a ${p}% loss. What is the dealer's overall result?`,T(pl(-v),['No profit or loss',pl(v),pl(-p),pl(-p/2),pl(-2*v)]),[
 `It is tempting to say the two cancel. They do not, because the ${p}% is taken on two <i>different</i> cost prices.`,
 `Choose a convenient selling price for each: $${fmt((100+p)*(100-p))}.`,
 `Item sold at a profit: cost × ${1+p/100} = ${fmt((100+p)*(100-p))}, so cost = $${fmt(100*(100-p))}.`,
 `Item sold at a loss: cost × ${fmt(1-p/100)} = ${fmt((100+p)*(100-p))}, so cost = $${fmt(100*(100+p))}.`,
 `Total cost = $20,000. Total received = 2 × ${fmt((100+p)*(100-p))} = $${fmt(2*(100+p)*(100-p))}. Loss = $${fmt(2*p*p)}.`,
 `Loss percent = ${fmt(2*p*p)} ÷ 20,000 × 100 = <b>${fmt(v)}% loss</b>. (Rule: same selling price, ±p% → always a loss of p²/100 percent.)`])}],
[3,()=>{const l=pick([5,10,15,20,25]),g=pick([5,10,15,20,25]),Cst=R(2,40)*100,X=Cst*(l+g)/100;
 return Q(`A merchant sells an article at a loss of ${l}%. If it had been sold for $${fmt(X)} more, the merchant would have made a profit of ${g}%. What is the cost price of the article?`,N(Cst,[X*100/l,X*100/g,X*100/Math.abs(g-l||1),X*(l+g)].map(Math.round),{pre:'$'}),[
 `Going from a ${l}% loss to a ${g}% profit is a swing of ${l} + ${g} = ${l+g}% of the cost price.`,
 `That swing equals the extra $${fmt(X)}.`,
 `${l+g}% of cost = ${fmt(X)}, so cost = ${fmt(X)} ÷ ${(l+g)/100} = <b>$${fmt(Cst)}</b>.`,
 `Check: selling prices are $${fmt(Cst*(100-l)/100)} and $${fmt(Cst*(100+g)/100)}; the difference is $${fmt(X)}. ✓`])}],
[3,()=>{const P=R(1,25)*10000,r=pick([4,6,8,10,12,20]),A=P*(200+r)**2/40000;
 return Q(`$${fmt(P)} is deposited in an account that pays ${r}% annual interest, compounded semiannually. What is the balance after 1 year?`,N(A,[P*(100+r)/100,P*(100+r/2)/100,A+P*r/200,P*(100+r)**2/10000],{pre:'$'}),[
 `"Compounded semiannually" means interest is added twice a year, each time at half the annual rate.`,
 `Rate per half-year = ${r}% ÷ 2 = ${r/2}%. Number of periods in 1 year = 2.`,
 `After 6 months: ${fmt(P)} × ${1+r/200} = $${fmt(P*(200+r)/200)}.`,
 `After 12 months: ${fmt(P*(200+r)/200)} × ${1+r/200} = <b>$${fmt(A)}</b>.`,
 `Trap: applying ${r}% once gives $${fmt(P*(100+r)/100)}. Semiannual compounding earns a little more.`])}],
]);

/* ================= Statistics ================= */
topicB('statistics','Quant','Statistics','Mean, median, range, weighted averages, standard deviation',19,[
[1,()=>{const a=Array.from({length:5},()=>R(3,60)),s=sum(a);if(s%5)return null;const srt=a.slice().sort((x,y)=>x-y);
 return Q(`What is the average (arithmetic mean) of ${a.join(', ')}?`,N(s/5,[srt[2],s/5+1,s/5-1,Math.round(s/4)]),[
 `Mean = (sum of the values) ÷ (number of values).`,
 `Sum = ${a.join(' + ')} = ${s}.`,
 `Mean = ${s} ÷ 5 = <b>${s/5}</b>.`])}],
[1,()=>{const n=pick([5,6,7,8]),a=Array.from({length:n},()=>R(2,50)),srt=a.slice().sort((x,y)=>x-y),med=n%2?srt[(n-1)/2]:(srt[n/2-1]+srt[n/2])/2;if(new Set(a).size<n)return null;
 return Q(`What is the median of the following list?<br>${a.join(', ')}`,N(med,[n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2,srt[Math.floor(n/2)-1],srt[Math.floor(n/2)+ (n%2?1:0)],Math.round(sum(a)/n)]),[
 `The median is the middle value <b>after sorting</b>.`,
 `Sorted: ${srt.join(', ')}.`,
 n%2?`There are ${n} values, so the middle one is number ${(n+1)/2}: <b>${med}</b>.`:`There are ${n} values (an even count), so average the two middle ones: (${srt[n/2-1]} + ${srt[n/2]}) ÷ 2 = <b>${med}</b>.`,
 `Trap: picking the middle of the unsorted list.`])}],
[1,()=>{const n=R(5,7),a=Array.from({length:n},()=>R(-20,40)),mx=Math.max(...a),mn=Math.min(...a);if(mn>=0||new Set(a).size<n)return null;
 return Q(`What is the range of the following list?<br>${a.map(fmt).join(', ')}`,N(mx-mn,[mx+mn,mx,Math.abs(a[0]-a[n-1]),mx-mn-1].map(Math.abs)),[
 `Range = greatest value − least value.`,
 `Greatest = ${mx}. Least = ${fmt(mn)}.`,
 `Range = ${mx} − (${fmt(mn)}) = ${mx} + ${-mn} = <b>${mx-mn}</b>.`,
 `Subtracting a negative number is the same as adding its positive.`])}],
[2,()=>{const n=R(4,12),m=R(10,60),dl=pick([-5,-4,-3,-2,-1,1,2,3,4,5]),m2=m+dl,x=m2*(n+1)-m*n;if(x<=0)return null;
 return Q(`The average (arithmetic mean) of ${n} numbers is ${m}. When one more number is included, the average of the ${n+1} numbers is ${m2}. What is the number that was included?`,N(x,[m2,m+dl*n,m2+n,x-dl]),[
 `Averages hide sums. Sum = average × count.`,
 `Sum of the original ${n} numbers = ${m} × ${n} = ${m*n}.`,
 `Sum of all ${n+1} numbers = ${m2} × ${n+1} = ${m2*(n+1)}.`,
 `The new number is the difference: ${m2*(n+1)} − ${m*n} = <b>${x}</b>.`])}],
[2,()=>{const n1=R(8,40),n2=R(8,40),a1=R(50,90),a2=R(50,90);if(n1===n2||a1===a2)return null;const av=(n1*a1+n2*a2)/(n1+n2);if(!Number.isInteger(av))return null;
 return Q(`Class A has ${n1} students with an average test score of ${a1}. Class B has ${n2} students with an average score of ${a2}. What is the average score of all the students in both classes?`,N(av,[(a1+a2)/2,av+1,av-1,av+2]),[
 `The classes are different sizes, so the simple average of ${a1} and ${a2} is wrong. Use total points ÷ total students.`,
 `Class A total = ${n1} × ${a1} = ${n1*a1}. Class B total = ${n2} × ${a2} = ${n2*a2}.`,
 `Combined total = ${n1*a1+n2*a2}. Number of students = ${n1+n2}.`,
 `Average = ${n1*a1+n2*a2} ÷ ${n1+n2} = <b>${av}</b>.`,
 `Sense check: the answer is closer to ${n1>n2?a1:a2} because Class ${n1>n2?'A':'B'} is larger.`])}],
[2,()=>{const n=R(3,6),A=R(60,88),B=A+R(1,4),x=B*(n+1)-A*n;if(x>100)return null;const nm=pick(NAMES);
 return Q(`${nm}'s average score on ${n} tests is ${A}. What score does ${nm} need on the next test to raise the average to ${B}?`,N(x,[B,A+(B-A)*n,x-1,B+n]),[
 `Total points so far = ${A} × ${n} = ${A*n}.`,
 `Total points needed for an average of ${B} over ${n+1} tests = ${B} × ${n+1} = ${B*(n+1)}.`,
 `Score needed = ${B*(n+1)} − ${A*n} = <b>${x}</b>.`,
 `Another way to see it: the new test must be ${B} itself, plus ${B-A} extra point${B-A>1?'s':''} for each of the ${n} old tests: ${B} + ${B-A} × ${n} = ${x}.`])}],
[2,()=>{const st=pick([1,2,3,5]),n=pick([5,7,9,11,13,15]),a=st*R(2,30),med=a+st*(n-1)/2,lab=st===1?'consecutive integers':st===2?(a%2?'consecutive odd integers':'consecutive even integers'):`consecutive multiples of ${st}`;
 return Q(`A set consists of ${n} ${lab}, the smallest of which is ${a}. What is the median of the set?`,N(med,[a+st*n,a+st*(n-1),a+st*(n+1)/2,med-st]),[
 `In an evenly spaced set, the median equals the mean, and it is the middle term.`,
 `With ${n} terms, the middle one is term number ${(n+1)/2}, which is ${(n-1)/2} steps after the first.`,
 `Each step is ${st}. Median = ${a} + ${(n-1)/2} × ${st} = <b>${med}</b>.`,
 `Check: the largest term is ${a+st*(n-1)}, and (${a} + ${a+st*(n-1)}) ÷ 2 = ${med}. ✓`])}],
[3,()=>{const s=pick([2,2.5,3,4,4.5,5,6,8,1.5]),k=pick([-4,-3,-2,2,3,4,5]),c=R(2,20),ans=Math.abs(k)*s;
 return Q(`A data set has a standard deviation of ${s}. Every value in the set is multiplied by ${fmt(k)} and then increased by ${c}. What is the standard deviation of the new set?`,N(ans,[Math.abs(k)*s+c,s+c,s,k*k*s,Math.abs(k*s)-c].filter(v=>v>0)),[
 `Standard deviation measures <b>spread</b>: how far the values are from each other.`,
 `Adding ${c} to every value slides the whole set along the number line. The gaps between values do not change, so adding has <b>no effect</b>.`,
 `Multiplying every value by ${fmt(k)} stretches every gap by a factor of ${Math.abs(k)}.${k<0?' The negative sign only flips the order; spread is never negative.':''}`,
 `New standard deviation = ${Math.abs(k)} × ${s} = <b>${fmt(ans)}</b>.`])}],
[3,()=>{const a=R(40,75),b=a+R(4,25),M=R(a+1,b-1),r=rt(b-M,M-a);if(b-M===M-a)return null;const [g1,g2,w]=pick([['men','women','weight in kilograms'],['day-shift workers','night-shift workers','hourly wage in dollars'],['juniors','seniors','exam score'],['group X','group Y','age in years']]);
 return Q(`In a company, the average ${w} of the ${g1} is ${a} and that of the ${g2} is ${b}. If the average for everyone combined is ${M}, what is the ratio of the number of ${g1} to the number of ${g2}?`,T(r,[rt(M-a,b-M),rt(a,b),'1:1',rt(b,a),rt(b-M+1,M-a),rt(M,b)]),[
 `A combined average sits closer to the larger group. Measure how far each group's average is from the overall average.`,
 `${g1[0].toUpperCase()+g1.slice(1)}: ${M} − ${a} = ${M-a} below. ${g2[0].toUpperCase()+g2.slice(1)}: ${b} − ${M} = ${b-M} above.`,
 `The group sizes are in the <b>opposite</b> ratio of these distances: ${g1} : ${g2} = ${b-M} : ${M-a}.`,
 `Simplified: <b>${r}</b>.`,
 `Check with ${(b-M)/gcd(b-M,M-a)} and ${(M-a)/gcd(b-M,M-a)} people: (${(b-M)/gcd(b-M,M-a)} × ${a} + ${(M-a)/gcd(b-M,M-a)} × ${b}) ÷ ${(b-a)/gcd(b-M,M-a)} = ${M}. ✓`])}],
[3,()=>{const f=R(0,2),a=R(2,30),d=R(1,9);
 if(f===2){const m=a+2*d,set=[m-2*d,m-d,m,m+d,m+2*d];return Q(`What is the standard deviation of the set {${set.join(', ')}}?`,T(`${d===1?'':d}√2`,[`${d}`,`${2*d}`,`${d===1?'':d}√5`,`${d===1?'':d}√10`,`${2*d*d}`]),[
 `Step 1, mean: the set is evenly spaced, so the mean is the middle value, ${m}.`,
 `Step 2, distances from the mean: −${2*d}, −${d}, 0, ${d}, ${2*d}.`,
 `Step 3, square them: ${4*d*d}, ${d*d}, 0, ${d*d}, ${4*d*d}. Their sum is ${10*d*d}.`,
 `Step 4, average of the squares (the variance): ${10*d*d} ÷ 5 = ${2*d*d}.`,
 `Step 5, square root: √${2*d*d} = <b>${d===1?'':d}√2</b>.`])}
 const b=a+2*d,k=f?3:2,set=Array(k).fill(a).concat(Array(k).fill(b));
 return Q(`What is the standard deviation of the set {${set.join(', ')}}?`,N(d,[2*d,(a+b)/2,d*d,d/2,b].filter(Number.isInteger)),[
 `Step 1, mean: half the values are ${a} and half are ${b}, so the mean is (${a} + ${b}) ÷ 2 = ${a+d}.`,
 `Step 2, distance of each value from the mean: every value is exactly ${d} away (either ${a+d} − ${a} or ${b} − ${a+d}).`,
 `Step 3, square the distances: each is ${d*d}. The average of these squares (the variance) is ${d*d}.`,
 `Step 4, square root: √${d*d} = <b>${d}</b>.`,
 `Idea to remember: standard deviation is the "typical distance from the mean". When every value is the same distance from the mean, that distance is the standard deviation.`])}],
]);

/* ================= Overlapping sets ================= */
const SETCTX=[['students','play cricket','play football'],['employees','speak Spanish','speak French'],['households','own a car','own a bicycle'],['customers','drink coffee','drink tea'],['club members','do yoga','swim'],['tourists','plan to visit the museum','plan to visit the zoo']];
topicB('sets','Quant','Overlapping Sets','Two-set and three-set problems, the double-set table, minimum and maximum overlap',20,[
[1,()=>{const [g,x,y]=pick(SETCTX),b=R(3,25),a=R(5,40),c=R(5,40),n=R(3,30),Tt=a+b+c+n;
 return Q(`Of ${Tt} ${g}, ${a+b} ${x}, ${c+b} ${y}, and ${b} do both. How many of the ${g} do neither?`,N(n,[Tt-(a+b)-(c+b),a+c,n+b,Tt-a-c].map(Math.abs)),[
 `Formula: Total = Group 1 + Group 2 − Both + Neither.`,
 `"Both" is subtracted because those ${g} were counted twice, once in each group.`,
 `${Tt} = ${a+b} + ${c+b} − ${b} + Neither → ${Tt} = ${a+b+c} + Neither.`,
 `Neither = ${Tt} − ${a+b+c} = <b>${n}</b>.`])}],
[1,()=>{const [g,x,y]=pick(SETCTX),b=R(3,25),a=R(5,40),c=R(5,40);
 return Q(`In a group of ${g}, ${a+b} ${x}, ${c+b} ${y}, and ${b} do both. How many ${g} do at least one of the two?`,N(a+b+c,[a+b+c+b,a+c,a+b+c+2*b,a+c-b].map(Math.abs)),[
 `If you simply add ${a+b} + ${c+b} = ${a+2*b+c}, the ${b} who do both are counted twice.`,
 `Subtract them once: ${a+2*b+c} − ${b} = <b>${a+b+c}</b>.`,
 `Breakdown: ${a} do only the first, ${c} do only the second, ${b} do both. ${a} + ${c} + ${b} = ${a+b+c}. ✓`])}],
[2,()=>{const [g,x,y]=pick(SETCTX),b=R(3,25),a=R(5,40),c=R(5,40),n=R(3,30),Tt=a+b+c+n;
 return Q(`Of ${Tt} ${g}, ${a+b} ${x}, ${c+b} ${y}, and ${n} do neither. How many do both?`,N(b,[a+b+c+b-Tt+2*n,Math.abs(a-c),b+n,Tt-n-a-b].map(Math.abs)),[
 `First remove the "neither" group: ${Tt} − ${n} = ${Tt-n} ${g} do at least one.`,
 `Adding the two groups gives ${a+b} + ${c+b} = ${a+2*b+c}, which is more than ${Tt-n}.`,
 `The extra is exactly the people counted twice, the "both" group.`,
 `Both = ${a+2*b+c} − ${Tt-n} = <b>${b}</b>.`])}],
[2,()=>{const [g,x,y]=pick(SETCTX),b=R(3,25),a=R(5,40),c=R(5,40),n=R(3,30),Tt=a+b+c+n;if(c===a)return null;
 return Q(`Of ${Tt} ${g}, ${a+b} ${x}, ${b} of whom also ${y}. If ${n} of the ${g} do neither, how many ${y} but do not ${x.replace(/^(visited|bought)/,m=>m==='visited'?'visit':'buy')}?`,N(c,[c+b,a,Tt-n-b,Tt-a-b].map(Math.abs)),[
 `Everyone falls into exactly one of four boxes: only the first, both, only the second, neither.`,
 `The first activity's total (${a+b}) already covers "only the first" and "both".`,
 `So: ${a+b} + (only the second) + ${n} = ${Tt}.`,
 `Only the second = ${Tt} − ${a+b} − ${n} = <b>${c}</b>.`,
 `The "${b} of whom also" detail is a distractor here; it is already inside the ${a+b}.`])}],
[2,()=>{const [g,x,y]=pick(SETCTX),p=R(6,14)*5,q=R(6,14)*5,r=R(2,9)*5,nn=100-(p+q-r),Nn=R(2,30)*20;if(nn<5||r>=Math.min(p,q))return null;
 return Q(`In a survey of ${fmt(Nn)} ${g}, ${p}% ${x}, ${q}% ${y}, and ${r}% do both. How many of the ${g} do neither?`,N(Nn*nn/100,[Nn*(100-p-q+2*r)/100,Nn*r/100,Nn*(p+q-r)/100,nn].filter(v=>Number.isInteger(v)&&v>0)),[
 `Work in percents first. At least one = ${p}% + ${q}% − ${r}% = ${p+q-r}%.`,
 `Neither = 100% − ${p+q-r}% = ${nn}%.`,
 `${nn}% of ${fmt(Nn)} = ${nn/100} × ${fmt(Nn)} = <b>${fmt(Nn*nn/100)}</b>.`,
 `The question asks for a number of ${g}, not a percent, so do not stop at ${nn}.`])}],
[2,()=>{const mp=R(8,40),mf=R(5,30),fp=R(8,40),ff=R(5,30),Nn=mp+mf+fp+ff,M=mp+mf,P=mp+fp;
 return Q(`A total of ${Nn} candidates took an exam. ${M} of the candidates were men, ${P} candidates passed, and ${ff} women failed. How many men passed?`,N(mp,[fp,mf,P-ff,M-ff].map(Math.abs)),[
 `Use a 2 × 2 table: rows Men/Women, columns Passed/Failed. Fill in what is known and subtract to find the rest.`,
 `Women = ${Nn} − ${M} = ${Nn-M}.`,
 `Women who passed = ${Nn-M} − ${ff} (failed) = ${fp}.`,
 `Men who passed = total passed − women who passed = ${P} − ${fp} = <b>${mp}</b>.`,
 `<table class="mini"><tr><th></th><th>Passed</th><th>Failed</th><th>Total</th></tr><tr><th>Men</th><td><b>${mp}</b></td><td>${mf}</td><td>${M}</td></tr><tr><th>Women</th><td>${fp}</td><td>${ff}</td><td>${Nn-M}</td></tr><tr><th>Total</th><td>${P}</td><td>${mf+ff}</td><td>${Nn}</td></tr></table>`])}],
[3,()=>{const a=R(5,25),b=R(5,25),c=R(5,25),ab=R(2,10),bc=R(2,10),ac=R(2,10),abc=R(1,6),none=R(3,20),A=a+ab+ac+abc,B=b+ab+bc+abc,Cc=c+ac+bc+abc,Tt=a+b+c+ab+bc+ac+abc+none;
 return Q(`In a survey of ${Tt} people, ${A} read newspaper X, ${B} read newspaper Y, and ${Cc} read newspaper Z. ${ab+abc} read both X and Y, ${bc+abc} read both Y and Z, ${ac+abc} read both X and Z, and ${abc} read all three. How many read none of the three newspapers?`,N(none,[Tt-A-B-Cc+ab+bc+ac+2*abc,none+abc,Tt-(A+B+Cc-ab-bc-ac-3*abc)-abc,none+2*abc].map(Math.abs)),[
 `Three-set formula: At least one = X + Y + Z − (X and Y) − (Y and Z) − (X and Z) + (all three).`,
 `Why add "all three" back? Those people were added three times and then subtracted three times, so they must be put back once.`,
 `At least one = ${A} + ${B} + ${Cc} − ${ab+abc} − ${bc+abc} − ${ac+abc} + ${abc} = ${Tt-none}.`,
 `None = ${Tt} − ${Tt-none} = <b>${none}</b>.`])}],
[3,()=>{const a=R(5,25),b=R(5,25),c=R(5,25),ab=R(2,10),bc=R(2,10),ac=R(2,10),abc=R(1,6),none=R(0,15),A=a+ab+ac+abc,B=b+ab+bc+abc,Cc=c+ac+bc+abc,Tt=a+b+c+ab+bc+ac+abc+none,ex=ab+bc+ac;
 return Q(`Each of ${Tt} students may join the chess, drama, and music clubs. ${A} joined chess, ${B} joined drama, and ${Cc} joined music. ${abc} students joined all three clubs, and ${none===0?'every student joined at least one club':none+' joined none'}. How many students joined exactly two clubs?`,N(ex,[A+B+Cc-(Tt-none),ex+abc,ex-abc,ex+2*abc].map(Math.abs)),[
 `Add the three club totals: ${A} + ${B} + ${Cc} = ${A+B+Cc}. This counts a student in exactly two clubs twice and a student in all three clubs three times.`,
 `Students in at least one club = ${Tt}${none?' − '+none:''} = ${Tt-none}.`,
 `Extra counts = ${A+B+Cc} − ${Tt-none} = ${A+B+Cc-(Tt-none)}. Each "exactly two" student gives 1 extra count; each "all three" student gives 2 extra counts.`,
 `(exactly two) + 2 × ${abc} = ${A+B+Cc-(Tt-none)}.`,
 `Exactly two = ${A+B+Cc-(Tt-none)} − ${2*abc} = <b>${ex}</b>.`])}],
[3,()=>{const [g,x,y]=pick(SETCTX),p=R(11,19)*5,q=R(11,19)*5,kind=R(0,2);if(p===q)return null;const ans=[p+q-100,Math.min(p,q),100-Math.max(p,q)][kind];
 return Q(`In a large group of ${g}, ${p}% ${x} and ${q}% ${y}. What is the ${['least','greatest','greatest'][kind]} possible percent of the ${g} who ${kind===2?'do neither':'do both'}?`,N(ans,[p+q-100,Math.min(p,q),100-Math.max(p,q),100-Math.min(p,q),Math.abs(p-q),Math.max(p,q)],{suf:'%'}),
 kind===0?[`To make the overlap as small as possible, spread the two groups apart as much as you can.`,
 `But ${p}% + ${q}% = ${p+q}%, which is more than 100%. The excess cannot be avoided.`,
 `Least possible overlap = ${p+q}% − 100% = <b>${ans}%</b>.`,
 `(This happens when nobody does neither.)`]:kind===1?[`To make the overlap as large as possible, put the smaller group entirely inside the larger group.`,
 `The smaller group is ${Math.min(p,q)}%. The overlap can never be bigger than the smaller group.`,
 `Greatest possible overlap = <b>${ans}%</b>.`]:[`"Neither" is largest when the two groups overlap as much as possible, so that together they cover the fewest people.`,
 `Put the smaller group (${Math.min(p,q)}%) completely inside the larger one (${Math.max(p,q)}%). Then ${Math.max(p,q)}% do at least one.`,
 `Greatest possible "neither" = 100% − ${Math.max(p,q)}% = <b>${ans}%</b>.`])}],
],108);

/* ================= Counting & probability ================= */
topicB('counting-probability','Quant','Counting & Probability','Permutations, combinations, arrangements with restrictions, probability rules',21,[
[1,()=>{const n=R(5,12),r=R(2,4),v=F(n)/F(n-r),prizes=['first and second prizes','gold, silver, and bronze medals','four differently ranked awards'][r-2];
 return Q(`In how many different ways can ${prizes} be awarded among ${n} contestants, if no contestant can win more than one?`,N(v,[C(n,r),n**r,n*r,v/r]),[
 `The prizes are different from each other, so <b>order matters</b>. Fill the positions one at a time.`,
 Array.from({length:r},(_,i)=>`${['First','Second','Third','Fourth'][i]} position: ${n-i} choices`).join('. ')+'.',
 `Multiply: ${Array.from({length:r},(_,i)=>n-i).join(' × ')} = <b>${fmt(v)}</b>.`,
 `Trap: C(${n}, ${r}) = ${C(n,r)} would be correct only if the prizes were identical.`])}],
[1,()=>{const n=R(5,12),r=R(2,4),v=C(n,r);
 return Q(`A committee of ${r} people is to be chosen from ${n} candidates. How many different committees are possible?`,N(v,[F(n)/F(n-r),n*r,v+n,n**2]),[
 `A committee has no ranks or positions, so <b>order does not matter</b>. Use combinations.`,
 `If order mattered there would be ${Array.from({length:r},(_,i)=>n-i).join(' × ')} = ${fmt(F(n)/F(n-r))} ordered selections.`,
 `Each committee of ${r} has been counted ${r}! = ${F(r)} times (once for every ordering of the same people).`,
 `Committees = ${fmt(F(n)/F(n-r))} ÷ ${F(r)} = <b>${v}</b>.`])}],
[1,()=>{const r=R(2,9),b=R(2,9),g=R(2,9),k=R(0,2),cnt=[r,b,g][k],t=r+b+g;
 return Q(`A bag contains ${r} red, ${b} blue, and ${g} green marbles. If one marble is drawn at random, what is the probability that it is ${['red','blue','green'][k]}?`,FRO(cnt,t,[[cnt,t-cnt],[1,3],[t-cnt,t],[1,cnt]]),[
 `Probability = (number of favorable outcomes) ÷ (total number of outcomes).`,
 `Total marbles = ${r} + ${b} + ${g} = ${t}.`,
 `Favorable = ${cnt} ${['red','blue','green'][k]} marbles.`,
 `Probability = ${cnt}/${t}${fr(cnt,t)!==cnt+'/'+t?' = <b>'+fr(cnt,t)+'</b>':' → <b>'+fr(cnt,t)+'</b>'}.`,
 `Trap: ${cnt}/${t-cnt} compares to the <i>other</i> marbles instead of to all marbles.`])}],
[2,()=>{const w=pick(['LEVEL','APPLE','BANANA','LETTER','COFFEE','GOOGLE','PEPPER','BALLOON','SUCCESS','ELEMENT','ASSESS','BUBBLE','DAGGER','ERROR','TOMATO','ARRANGE','CHEESE','COOKIE','SETTEE','BANNER','PUZZLE','MAMMAL']);
 const cnt={};for(const ch of w)cnt[ch]=(cnt[ch]||0)+1;const rep=Object.entries(cnt).filter(e=>e[1]>1),v=F(w.length)/rep.reduce((p,e)=>p*F(e[1]),1);
 return Q(`How many different arrangements of the letters of the word ${w} are possible?`,N(v,[F(w.length),v*2,v/2,F(w.length)/rep.length,F(w.length-1)].filter(Number.isInteger)),[
 `If all ${w.length} letters were different, there would be ${w.length}! = ${fmt(F(w.length))} arrangements.`,
 `But some letters repeat: ${rep.map(e=>`${e[0]} appears ${e[1]} times`).join(', ')}.`,
 `Swapping identical letters does not create a new arrangement, so divide by the factorial of each repeat count.`,
 `${fmt(F(w.length))} ÷ (${rep.map(e=>e[1]+'!').join(' × ')}) = ${fmt(F(w.length))} ÷ ${rep.reduce((p,e)=>p*F(e[1]),1)} = <b>${fmt(v)}</b>.`])}],
[2,()=>{const M=R(4,8),W=R(4,8),a=R(1,3),b=R(1,3),v=C(M,a)*C(W,b);
 return Q(`A team of ${a} ${a>1?'men':'man'} and ${b} ${b>1?'women':'woman'} is to be selected from ${M} men and ${W} women. How many different teams are possible?`,N(v,[C(M,a)+C(W,b),C(M+W,a+b),M*W,v*2]),[
 `Choose the men and the women separately, then multiply (every choice of men can go with every choice of women).`,
 `Ways to choose ${a} of ${M} men: C(${M}, ${a}) = ${C(M,a)}.`,
 `Ways to choose ${b} of ${W} women: C(${W}, ${b}) = ${C(W,b)}.`,
 `Teams = ${C(M,a)} × ${C(W,b)} = <b>${fmt(v)}</b>.`,
 `"And" → multiply. "Or" → add.`])}],
[2,()=>{const r=R(3,8),b=R(2,8),t=r+b;
 return Q(`A box contains ${r} red balls and ${b} blue balls. Two balls are drawn at random, one after the other, without replacement. What is the probability that both are red?`,FRO(r*(r-1),t*(t-1),[[r*r,t*t],[r,t],[2*r,2*t-1],[r-1,t-1]]),[
 `First draw: ${r} red out of ${t}, so the probability is ${r}/${t}.`,
 `The first ball is <b>not put back</b>. Now there are ${r-1} red out of ${t-1}.`,
 `Second draw: ${r-1}/${t-1}.`,
 `Both events must happen, so multiply: ${r}/${t} × ${r-1}/${t-1} = ${r*(r-1)}/${t*(t-1)} = <b>${fr(r*(r-1),t*(t-1))}</b>.`,
 `Trap: (${r}/${t})² = ${fr(r*r,t*t)} would be right only if the first ball were put back.`])}],
[2,()=>{const n=R(3,7),k=R(1,n-1),v=C(n,k);
 return Q(`A fair coin is tossed ${n} times. What is the probability of getting exactly ${k} head${k>1?'s':''}?`,FRO(v,2**n,[[k,n],[1,2**k],[k,2**n],[v,2**(n-1)]]),[
 `Each toss has 2 outcomes, so there are ${sup(2,n)} = ${2**n} equally likely sequences.`,
 `Count the sequences with exactly ${k} head${k>1?'s':''}: choose which ${k} of the ${n} tosses are heads. C(${n}, ${k}) = ${v}.`,
 `Probability = ${v}/${2**n}${fr(v,2**n)!==v+'/'+2**n?' = <b>'+fr(v,2**n)+'</b>':' → <b>'+fr(v,2**n)+'</b>'}.`])}],
[3,()=>{const n=R(8,15),d=R(2,4),k=R(2,3),good=C(n-d,k),tot=C(n,k);
 return Q(`A shipment of ${n} phones contains ${d} defective ones. If ${k} phones are selected at random, what is the probability that at least one of them is defective?`,FRO(tot-good,tot,[[good,tot],[d,n],[d*k,n],[d,tot]]),[
 `"At least one" is easiest through the opposite event: P(at least one) = 1 − P(none).`,
 `Ways to choose ${k} phones from all ${n}: C(${n}, ${k}) = ${tot}.`,
 `Ways to choose ${k} phones that are all good (from the ${n-d} good ones): C(${n-d}, ${k}) = ${good}.`,
 `P(none defective) = ${good}/${tot} = ${fr(good,tot)}.`,
 `P(at least one defective) = 1 − ${fr(good,tot)} = <b>${fr(tot-good,tot)}</b>.`])}],
[3,()=>{const n=R(4,8),tog=rnd()<.5,[x,y]=two(),v=tog?2*F(n-1):F(n)-2*F(n-1),w=pick(['people are to stand in a row for a photograph','friends are to sit in a row of seats at a cinema','speakers are to be scheduled one after another']);
 return Q(`${n} ${w}. In how many arrangements are ${x} and ${y}, two of the ${n}, ${tog?'next to each other':'not next to each other'}?`,N(v,[tog?F(n)-2*F(n-1):2*F(n-1),F(n-1),F(n),F(n)/2,tog?F(n-1)*n:F(n)-F(n-1)]),[
 `First count arrangements with ${x} and ${y} <b>together</b>. Glue them into one block.`,
 `The block plus the other ${n-2} people make ${n-1} items: ${n-1}! = ${fmt(F(n-1))} arrangements.`,
 `Inside the block the two can swap places (2 ways): 2 × ${fmt(F(n-1))} = ${fmt(2*F(n-1))} arrangements with them together.`,
 tog?`Answer: <b>${fmt(v)}</b>.`:`All arrangements with no restriction: ${n}! = ${fmt(F(n))}. Not together = ${fmt(F(n))} − ${fmt(2*F(n-1))} = <b>${fmt(v)}</b>.`])}],
[3,()=>{const M=R(4,7),W=R(2,5),k=R(3,4),v=C(M+W,k)-C(M,k);
 return Q(`A committee of ${k} is to be chosen from ${M} men and ${W} women. How many committees include at least one woman?`,N(v,[C(M+W,k),C(M,k),W*C(M,k-1),W*C(M+W-1,k-1)]),[
 `"At least one woman" covers many cases (1 woman, 2 women, …). It is faster to count everything and remove the committees with <b>no</b> women.`,
 `All committees: C(${M+W}, ${k}) = ${C(M+W,k)}.`,
 `Committees of men only: C(${M}, ${k}) = ${C(M,k)}.`,
 `At least one woman = ${C(M+W,k)} − ${C(M,k)} = <b>${v}</b>.`,
 `Trap: "pick 1 woman, then fill the rest from everyone left" (${W} × C(${M+W-1}, ${k-1}) = ${W*C(M+W-1,k-1)}) counts the same committee more than once.`])}],
[3,()=>{const kind=R(0,3),s=kind===0?R(3,11):kind===1?R(8,11):kind===2?R(3,6):0;let cnt=0;const list=[];for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){const ok=kind===0?i+j===s:kind===1?i+j>=s:kind===2?i+j<=s:(i*j)%2===0;if(ok){cnt++;if(list.length<12)list.push(`(${i},${j})`)}}
 const what=['the sum of the two numbers is '+s,'the sum of the two numbers is at least '+s,'the sum of the two numbers is at most '+s,'the product of the two numbers is even'][kind];
 return Q(`Two fair six-sided dice are rolled. What is the probability that ${what}?`,FRO(cnt,36,[[cnt,12],[1,6],[cnt+1,36],[cnt-1,36],[1,2]]),kind===3?[
 `There are 6 × 6 = 36 equally likely outcomes.`,
 `A product is even unless <b>both</b> numbers are odd, so use the opposite event.`,
 `P(both odd) = 3/6 × 3/6 = 1/4.`,
 `P(product even) = 1 − 1/4 = <b>3/4</b>.`]:[
 `There are 6 × 6 = 36 equally likely outcomes. Treat (first die, second die) as an ordered pair, so (2,5) and (5,2) are different.`,
 `List the outcomes where ${what}: ${list.join(', ')}${cnt>12?', …':''}.`,
 `That is ${cnt} outcomes.`,
 `Probability = ${cnt}/36${fr(cnt,36)!==cnt+'/36'?' = <b>'+fr(cnt,36)+'</b>':' → <b>'+fr(cnt,36)+'</b>'}.`])}],
]);
