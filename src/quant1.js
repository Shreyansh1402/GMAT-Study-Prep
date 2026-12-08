/* ================= QUANT 1: Number properties ================= */
topicB('number-properties','Quant','Number Properties','Divisibility, primes, factors, LCM and GCD, remainders, units digits',11,[
[1,()=>{const g=R(2,6),a=g*R(2,6),b=g*R(3,9);if(a%b===0||b%a===0)return null;const G=gcd(a,b),L=lcm(a,b);
 return Q(`What is the least common multiple (LCM) of ${a} and ${b}?`,N(L,[a*b,G,2*L,a+b]),[
 `The LCM is the smallest positive number that both ${a} and ${b} divide into evenly.`,
 `Shortcut: LCM = (product of the two numbers) ÷ (their greatest common divisor).`,
 `The greatest common divisor of ${a} and ${b} is ${G} (the largest number that divides both).`,
 `LCM = (${a} × ${b}) ÷ ${G} = ${a*b} ÷ ${G} = <b>${L}</b>.`,
 `Check: ${L} ÷ ${a} = ${L/a} and ${L} ÷ ${b} = ${L/b}. Both are whole numbers.`])}],
[1,()=>{const g=R(4,18),m=R(2,9),n=R(2,9);if(gcd(m,n)!==1)return null;const a=g*m,b=g*n;
 return Q(`What is the greatest common divisor (GCD) of ${a} and ${b}?`,N(g,[g*2,m,n,lcm(a,b),Math.abs(a-b)]),[
 `The GCD is the largest number that divides both ${a} and ${b}.`,
 `Break each number up: ${a} = ${g} × ${m} and ${b} = ${g} × ${n}.`,
 `${m} and ${n} share no factor other than 1, so nothing bigger than ${g} can divide both numbers.`,
 `GCD = <b>${g}</b>.`])}],
[1,()=>{const k=R(3,9),A=R(10,60),B=A+R(40,150);const first=Math.ceil(A/k)*k,last=Math.floor(B/k)*k,c=(last-first)/k+1;
 return Q(`How many multiples of ${k} are there between ${A} and ${B}, inclusive?`,N(c,[c-1,c+1,Math.floor((B-A)/k),Math.round(B/k)]),[
 `Find the first multiple of ${k} that is at least ${A}: it is ${first}.`,
 `Find the last multiple of ${k} that is at most ${B}: it is ${last}.`,
 `Count = (last − first) ÷ ${k} + 1 = (${last} − ${first}) ÷ ${k} + 1 = ${(last-first)/k} + 1 = <b>${c}</b>.`,
 `The "+ 1" is needed because both ends are counted. Forgetting it is the most common mistake here.`])}],
[2,()=>{const ps=shuf([2,3,5,7]).slice(0,R(2,3)).sort((a,b)=>a-b),es=ps.map(()=>R(1,4));const n=ps.reduce((v,p,i)=>v*p**es[i],1);if(n>3000||n<20)return null;
 const c=es.reduce((v,e)=>v*(e+1),1);
 return Q(`How many positive factors does ${fmt(n)} have?`,N(c,[sum(es),es.reduce((v,e)=>v*e,1),c-2,c+2,sum(es)+ps.length]),[
 `Write the prime factorization: ${fmt(n)} = ${ps.map((p,i)=>sup(p,es[i])).join(' × ')}.`,
 `Rule: add 1 to each exponent, then multiply the results.`,
 `Why it works: a factor can use each prime anywhere from 0 times up to its exponent, so there are (exponent + 1) choices per prime.`,
 `Number of factors = ${es.map(e=>`(${e} + 1)`).join(' × ')} = ${es.map(e=>e+1).join(' × ')} = <b>${c}</b>.`])}],
[2,()=>{const a=R(5,12),r=R(2,a-1),k=R(2,6);if(k*r<a)return null;const ans=(k*r)%a;
 return Q(`When the positive integer n is divided by ${a}, the remainder is ${r}. What is the remainder when ${k}n is divided by ${a}?`,N(ans,shuf(range(a))),[
 `"Remainder ${r} when divided by ${a}" means n = ${a}q + ${r} for some whole number q.`,
 `Multiply by ${k}: ${k}n = ${a}(${k}q) + ${k*r}.`,
 `The first part, ${a}(${k}q), is a multiple of ${a}, so it leaves no remainder. Only ${k*r} matters.`,
 `${k*r} ÷ ${a} = ${Math.floor(k*r/a)} remainder ${ans}.`,
 `Quick check with a real number: n = ${a+r} gives ${k}n = ${k*(a+r)}, and ${k*(a+r)} ÷ ${a} leaves remainder <b>${ans}</b>.`])}],
[2,()=>{const b=pick([2,3,7,8,12,13,17,18,22,23,27,28,33,37]),e=R(10,99),u=b%10,cyc=[u,u*u%10,u*u*u%10,u*u*u*u%10],m=e%4,ans=cyc[(m+3)%4];
 return Q(`What is the units digit of ${sup(b,e)}?`,N(ans,cyc.concat([1,9,3,7,5,0])),[
 `Only the units digit of the base matters, so look at powers of ${u}.`,
 `Units digits of ${u}¹, ${u}², ${u}³, ${u}⁴ are ${cyc.join(', ')}. After that the pattern repeats every 4 powers.`,
 `Divide the exponent by 4: ${e} ÷ 4 leaves remainder ${m}.`,
 m===0?`Remainder 0 means we are at the end of a cycle, so use the 4th value: <b>${ans}</b>.`:`Remainder ${m} means use value number ${m} in the cycle: <b>${ans}</b>.`])}],
[2,()=>{const n=R(20,200);const parts=[];for(let p=5;p<=n;p*=5)parts.push(Math.floor(n/p));const z=sum(parts);
 return Q(`How many zeros are at the end of ${n}! (the product of all integers from 1 to ${n})?`,N(z,[parts[0],Math.floor(n/10),z+1,z-1,z+parts[0]]),[
 `Each trailing zero comes from one factor of 10 = 2 × 5. There are plenty of 2s, so count the 5s.`,
 `Count multiples of 5, then of 25 (they give an extra 5), then of 125, and so on.`,
 parts.map((v,i)=>`⌊${n} ÷ ${5**(i+1)}⌋ = ${v}`).join(';&nbsp; ')+'.',
 `Total = ${parts.join(' + ')} = <b>${z}</b> zeros.`])}],
[2,()=>{const a=R(5,40),b=a+R(10,60),n=b-a+1,s=(a+b)*n/2;
 return Q(`What is the sum of all integers from ${a} to ${b}, inclusive?`,N(s,[(a+b)*(n-1)/2,(a+b)*n,s-a,s+b]),[
 `Count the terms: ${b} − ${a} + 1 = ${n}.`,
 `For evenly spaced numbers, average = (first + last) ÷ 2 = (${a} + ${b}) ÷ 2 = ${fmt((a+b)/2)}.`,
 `Sum = average × number of terms = ${fmt((a+b)/2)} × ${n} = <b>${fmt(s)}</b>.`])}],
[3,()=>{const Nn=pick([100,120,150,200,240,300,360,400,500,600]),[a,b]=pick([[2,3],[2,5],[3,5],[3,4],[4,6],[2,7],[3,7],[4,5],[6,8],[5,6],[6,9],[4,10]]),L=lcm(a,b);
 const x=Math.floor(Nn/a),y=Math.floor(Nn/b),z=Math.floor(Nn/L),ans=Nn-x-y+z;
 return Q(`How many integers from 1 to ${Nn}, inclusive, are divisible by neither ${a} nor ${b}?`,N(ans,[Nn-x-y,x+y-z,Nn-x-y-z,x+y]),[
 `Multiples of ${a}: ⌊${Nn} ÷ ${a}⌋ = ${x}. Multiples of ${b}: ⌊${Nn} ÷ ${b}⌋ = ${y}.`,
 `Numbers divisible by both are multiples of the LCM, ${L}: ⌊${Nn} ÷ ${L}⌋ = ${z}. These were counted twice.`,
 `Divisible by ${a} or ${b} = ${x} + ${y} − ${z} = ${x+y-z}.`,
 `Divisible by neither = ${Nn} − ${x+y-z} = <b>${ans}</b>.`])}],
[3,()=>{const [a,b]=pick([[3,5],[4,7],[5,6],[5,7],[3,8],[4,9],[7,8],[5,9],[6,7],[3,7],[4,5],[5,8],[7,9],[3,10]]),r1=R(1,a-1),r2=R(1,b-1);if(r1===r2)return null;
 let n=1;while(n%a!==r1||n%b!==r2)n++;if(n<=b)return null;const list=[];for(let v=r2;v<=n;v+=b)list.push(v);
 return Q(`What is the smallest positive integer that leaves a remainder of ${r1} when divided by ${a} and a remainder of ${r2} when divided by ${b}?`,N(n,[n+a,n+b,a*b+r1,a*b+r2,n-a,r1*b+r2]),[
 `List numbers that leave remainder ${r2} when divided by ${b} (start at ${r2} and keep adding ${b}): ${list.join(', ')}, …`,
 `Test each one for the first condition (remainder ${r1} when divided by ${a}).`,
 `${n} ÷ ${a} = ${Math.floor(n/a)} remainder ${r1}. It is the first number in the list that works.`,
 `Answer: <b>${n}</b>. (Later solutions repeat every ${a*b}, the LCM of ${a} and ${b}.)`])}],
[3,()=>{const p=pick([2,3,7]),n=R(20,100);const parts=[];for(let q=p;q<=n;q*=p)parts.push(Math.floor(n/q));const z=sum(parts);
 return Q(`What is the greatest integer k for which ${sup(p,'k')} is a factor of ${n}!?`,N(z,[parts[0],z+1,z-1,Math.floor(n/p)+1,z+2]),[
 `We need to count how many times the prime ${p} appears in 1 × 2 × 3 × … × ${n}.`,
 `Count multiples of ${p}, then of ${p*p} (each gives an extra ${p}), then of ${p**3}, and so on until the power exceeds ${n}.`,
 parts.map((v,i)=>`⌊${n} ÷ ${p**(i+1)}⌋ = ${v}`).join(';&nbsp; ')+'.',
 `k = ${parts.join(' + ')} = <b>${z}</b>.`])}],
]);

/* ================= Fractions, decimals, percents ================= */
const pc=v=>v===0?'No change':`${fmt(Math.abs(v))}% ${v>0?'increase':'decrease'}`;
topicB('percents','Quant','Fractions, Decimals & Percents','Percent change, successive changes, reverse percents, fractions of a remainder',12,[
[1,()=>{const p=pick([5,12,15,20,24,35,40,45,60,75,125]),n=R(2,40)*20,a=p*n/100;if(!Number.isInteger(a))return null;
 return Q(`What is ${p}% of ${fmt(n)}?`,N(a,[n/p,a*10,a/10,n-a,n*p/1000]),[
 `"Percent" means "out of 100", so ${p}% = ${p}/100 = ${p/100}.`,
 `${p}% of ${fmt(n)} = ${p/100} × ${fmt(n)}.`,
 `Easy way: 1% of ${fmt(n)} is ${fmt(n/100)}. Multiply by ${p}: ${fmt(n/100)} × ${p} = <b>${fmt(a)}</b>.`])}],
[1,()=>{const A=R(4,40)*5,p=pick([-40,-25,-20,-10,10,20,25,30,40,50,60,75,80,120,150]),B=A*(1+p/100);if(!Number.isInteger(B))return null;const up=p>0,ch=Math.abs(B-A);
 return Q(`The price of an item ${up?'rose':'fell'} from $${A} to $${B}. By what percent did the price ${up?'increase':'decrease'}?`,N(Math.abs(p),[ch,Math.round(ch/B*100),Math.abs(p)+10,Math.abs(p)-5],{suf:'%'}),[
 `Percent change = (change ÷ <u>original</u> value) × 100.`,
 `Change = ${Math.max(A,B)} − ${Math.min(A,B)} = ${ch}. The original value is ${A}.`,
 `${ch} ÷ ${A} = ${fmt(ch/A)}, and ${fmt(ch/A)} × 100 = <b>${Math.abs(p)}%</b>.`,
 `Trap: dividing by the new price (${B}) instead of the original price gives a wrong answer.`])}],
[1,()=>{const b=R(2,9),d=R(2,9);if(b===d)return null;const a=R(1,b-1),c=R(1,d-1);if(gcd(a,b)>1||gcd(c,d)>1)return null;const L=lcm(b,d),n=a*L/b+c*L/d;
 return Q(`What is ${a}/${b} + ${c}/${d}?`,FRO(n,L,[[a+c,b+d],[a+c,L],[a*c,b*d],[n,b*d*2]],false),[
 `Fractions can only be added when they have the same denominator.`,
 `The least common denominator of ${b} and ${d} is ${L}.`,
 `${a}/${b} = ${a*L/b}/${L} and ${c}/${d} = ${c*L/d}/${L}.`,
 `Add the numerators: ${a*L/b} + ${c*L/d} = ${n}, so the sum is ${n}/${L}${fr(n,L)!==n+'/'+L?` = <b>${fr(n,L)}</b> in lowest terms`:''}.`,
 `Trap: adding tops and bottoms separately, (${a} + ${c})/(${b} + ${d}), is never correct.`])}],
[2,()=>{const p=pick([10,20,25,30,40,50]),q=pick([10,20,25,30,40,50]),net=Math.round(((100+p)*(100-q)/100-100)*100)/100;
 return Q(`The price of a stock increased by ${p}% and then decreased by ${q}%. What was the net percent change in the price?`,T(pc(net),[pc(p-q),pc(-net),pc(net+5),pc(net-5),pc(q-p),pc(net+10),pc(net-10),pc(p),pc(-q)]),[
 `Percent changes in a row do not simply add, because the second change applies to a new base.`,
 `Start with an easy number: 100.`,
 `After a ${p}% increase: 100 × ${1+p/100} = ${100+p}.`,
 `After a ${q}% decrease: ${100+p} × ${fmt(1-q/100)} = ${fmt(100+net)}.`,
 `Compared with the starting 100, this is a <b>${pc(net).toLowerCase()}</b>.`,
 `Trap: ${p}% − ${q}% = ${pc(p-q).toLowerCase()} ignores the changed base.`])}],
[2,()=>{const o=R(4,60)*20,p=pick([10,15,20,25,30,40,50,60]),up=rnd()<.5,nw=o*(1+(up?p:-p)/100);if(!Number.isInteger(nw))return null;
 return Q(up?`After a ${p}% price increase, a jacket costs $${fmt(nw)}. What was its price before the increase?`:`During a sale, a jacket is discounted by ${p}% and now costs $${fmt(nw)}. What was its original price?`,
 N(o,[Math.round(nw*(1+(up?-p:p)/100)),up?nw-p:nw+p,Math.round(nw*p/100)],{pre:'$'}),[
 `Let the original price be x.`,
 `A ${p}% ${up?'increase':'discount'} means the new price is ${up?100+p:100-p}% of the original: ${fmt(1+(up?p:-p)/100)}x = ${fmt(nw)}.`,
 `x = ${fmt(nw)} ÷ ${fmt(1+(up?p:-p)/100)} = <b>$${fmt(o)}</b>.`,
 `Trap: taking ${p}% of $${fmt(nw)} and ${up?'subtracting':'adding'} it gives $${fmt(Math.round(nw*(1+(up?-p:p)/100)))}, which is wrong because the ${p}% was a percent of the <i>original</i> price, not the new one.`])}],
[2,()=>{const p=pick([20,25,30,40,50,60,75,80,120,150]),q=pick([20,25,30,40,50,60,75,80,120,150]),a=p*q/100;
 return Q(`If A is ${p}% of B and B is ${q}% of C, then A is what percent of C?`,N(a,[p+q,Math.abs(p-q),p*q/10,p*q/1000,(p+q)/2],{suf:'%'}),[
 `Turn each sentence into an equation: A = ${p/100}B and B = ${q/100}C.`,
 `Substitute the second into the first: A = ${p/100} × ${q/100} × C = ${fmt(p*q/10000)}C.`,
 `${fmt(p*q/10000)} as a percent is <b>${fmt(a)}%</b>.`,
 `You can check with C = 100: then B = ${q} and A = ${p}% of ${q} = ${fmt(a)}.`])}],
[2,()=>{const a=R(2,6),b=R(2,6),k=R(1,12),s=a*b*100*k,x=s*(a-1)*(b-1)/(a*b),nm=pick(NAMES);
 return Q(`${nm} spends 1/${a} of a monthly salary on rent and 1/${b} of the remainder on food. If $${fmt(x)} is left after these two expenses, what is the monthly salary?`,
 N(s,[a*b-a-b>0?Math.round(x*a*b/(a*b-a-b)):x*2,x*a,x*b,x+s/a],{pre:'$'}),[
 `Let the salary be S.`,
 `After rent, the fraction left is 1 − 1/${a} = ${fr(a-1,a)} of S.`,
 `Food takes 1/${b} of <u>what is left</u>, so ${fr(b-1,b)} of the remainder stays: ${fr(a-1,a)} × ${fr(b-1,b)} = ${fr((a-1)*(b-1),a*b)} of S.`,
 `${fr((a-1)*(b-1),a*b)} × S = ${fmt(x)}, so S = ${fmt(x)} × ${fr(a*b,(a-1)*(b-1))} = <b>$${fmt(s)}</b>.`,
 `Trap: "1/${b} of the remainder" is not 1/${b} of the salary.`])}],
[3,()=>{const more=rnd()<.5,[p,ans]=pick(more?[[25,'20'],[50,'33 1/3'],[100,'50'],[20,'16 2/3'],[60,'37.5'],[150,'60'],[300,'75'],[400,'80'],[12.5,'11 1/9'],[10,'9 1/11']]:[[20,'25'],[50,'100'],[25,'33 1/3'],[60,'150'],[75,'300'],[80,'400'],[37.5,'60'],[10,'11 1/9'],[40,'66 2/3']]);
 const [X,Y]=pick([['Asha’s salary','Ben’s salary'],['the price of a laptop','the price of a tablet'],['x','y'],['City A’s population','City B’s population'],['the weight of crate P','the weight of crate Q']]);
 const base=more?100+p:100-p;
 return Q(`${X[0].toUpperCase()+X.slice(1)} is ${p}% ${more?'greater':'less'} than ${Y}. ${Y[0].toUpperCase()+Y.slice(1)} is what percent ${more?'less':'greater'} than ${X}?`,
 T(ans+'%',[p+'%'].concat(shuf(['20%','25%','33 1/3%','50%','60%','75%','16 2/3%','37.5%','100%','150%','66 2/3%','11 1/9%']))),[
 `Pick an easy value: let ${Y} = 100.`,
 `Then ${X} = 100 ${more?'+':'−'} ${p} = ${base}.`,
 `The difference between them is ${p}, but now the comparison base is ${X} (${base}), because the question says "than ${X}".`,
 `${p} ÷ ${base} × 100 = <b>${ans}%</b>.`,
 `Trap: answering ${p}%. A percent "greater than" and the reverse percent "less than" use different bases, so they are never equal.`])}],
[3,()=>{const o=R(2,30)*1000,p=pick([10,20,25,50]),q=pick([10,20,25,50]),f=o*(100+p)*(100+q)/10000;if(!Number.isInteger(f)||p===q)return null;
 return Q(`A town's population increased by ${p}% in the first year and by ${q}% in the second year. If the population is now ${fmt(f)}, what was it two years ago?`,
 N(o,[Math.round(f/(1+(p+q)/100)/10)*10,Math.round(f*(1-p/100)*(1-q/100)/10)*10,Math.round(f*(1-(p+q)/100))]),[
 `Let the population two years ago be x.`,
 `After year 1: x × ${1+p/100}. After year 2: x × ${1+p/100} × ${1+q/100} = ${fmt((1+p/100)*(1+q/100))}x.`,
 `${fmt((1+p/100)*(1+q/100))}x = ${fmt(f)}, so x = ${fmt(f)} ÷ ${fmt((1+p/100)*(1+q/100))} = <b>${fmt(o)}</b>.`,
 `Trap: the total growth is not ${p}% + ${q}% = ${p+q}%; it is ${fmt(((1+p/100)*(1+q/100)-1)*100)}% because the second increase applies to a larger number.`])}],
[3,()=>{const L=R(2,30)*50,d=pick([10,20,25,30,40]),t=pick([5,8,10,12,20]),f=L*(100-d)*(100+t)/10000;if(Math.abs(f*100-Math.round(f*100))>1e-6)return null;
 return Q(`A television has a list price of $${fmt(L)}. It is sold at a ${d}% discount, and a ${t}% sales tax is then charged on the discounted price. What is the final amount paid?`,
 N(f,[L*(100-d+t)/100,L*(100-d)/100,L*(100+t)/100,f+L*t/100*d/100],{pre:'$',step:Math.max(5,Math.round(f*0.04))}),[
 `Discounted price = ${fmt(L)} × ${fmt(1-d/100)} = $${fmt(L*(100-d)/100)}.`,
 `Tax = ${t}% of the discounted price = ${fmt(L*(100-d)/100)} × ${t/100} = $${fmt(L*(100-d)/100*t/100)}.`,
 `Final amount = ${fmt(L*(100-d)/100)} + ${fmt(L*(100-d)/100*t/100)} = <b>$${fmt(f)}</b>.`,
 `Trap: netting the percents (−${d}% + ${t}% = −${d-t}%) gives $${fmt(L*(100-d+t)/100)}, which is wrong because the tax is charged on the lower price.`])}],
]);

/* ================= Ratios ================= */
topicB('ratios','Quant','Ratios, Proportions & Mixtures','Sharing in a ratio, combining ratios, direct and inverse proportion, mixtures',13,[
[1,()=>{const a=R(1,8),b=R(a+1,9),k=R(3,40);if(gcd(a,b)>1)return null;const [x,y]=two(),Tt=(a+b)*k;
 return Q(`$${fmt(Tt)} is divided between ${x} and ${y} in the ratio ${a}:${b}. How much does ${y} receive?`,N(b*k,[a*k,Tt/2,Math.round(Tt/b),Math.round(Tt*a/b)],{pre:'$'}),[
 `A ratio of ${a}:${b} means the money is cut into ${a} + ${b} = ${a+b} equal parts.`,
 `One part = ${fmt(Tt)} ÷ ${a+b} = $${fmt(k)}.`,
 `${y} gets ${b} parts: ${b} × ${fmt(k)} = <b>$${fmt(b*k)}</b>.`,
 `Check: ${x} gets ${a} × ${k} = $${fmt(a*k)}, and ${fmt(a*k)} + ${fmt(b*k)} = ${fmt(Tt)}.`])}],
[1,()=>{const a=R(2,9),b=R(2,9),k=R(2,15);if(gcd(a,b)>1)return null;const [u,v,w]=pick([['flour','sugar','cups'],['cement','sand','kilograms'],['blue paint','white paint','liters'],['oats','nuts','grams'],['water','syrup','milliliters']]);
 return Q(`A recipe mixes ${u} and ${v} in the ratio ${a}:${b}. If ${a*k} ${w} of ${u} are used, how many ${w} of ${v} are needed?`,N(b*k,[a*k+b-a>0?a*k+b-a:b,Math.round(a*k*a/b),a*k,b*k+a]),[
 `The ratio ${a}:${b} says: for every ${a} ${w} of ${u}, use ${b} ${w} of ${v}.`,
 `${a*k} ${w} of ${u} is ${a*k} ÷ ${a} = ${k} times the ratio amount.`,
 `So ${v} = ${b} × ${k} = <b>${b*k}</b> ${w}.`])}],
[1,()=>{const u=R(2,30),k=R(3,12),m=R(13,40),it=pick(['notebooks','tickets','chairs','mugs','textbooks','lamps']);
 return Q(`If ${k} ${it} cost $${fmt(k*u)}, how much do ${m} ${it} cost at the same rate?`,N(m*u,[m*k,k*u+m,(m-k)*u,m*u+k*u],{pre:'$'}),[
 `Find the cost of one: ${fmt(k*u)} ÷ ${k} = $${u} each.`,
 `Cost of ${m} = ${m} × ${u} = <b>$${fmt(m*u)}</b>.`])}],
[2,()=>{const a=R(2,7),b=R(2,7),c=R(2,7),d=R(2,7);if(gcd(a,b)>1||gcd(c,d)>1||b===c)return null;const ans=rt(a*c,b*d);
 return Q(`If the ratio of A to B is ${a}:${b} and the ratio of B to C is ${c}:${d}, what is the ratio of A to C?`,T(ans,[rt(a,d),rt(b*d,a*c),rt(a*d,b*c),rt(b,c),rt(a+c,b+d),rt(a*c+1,b*d)]),[
 `B appears in both ratios but with different numbers (${b} and ${c}). Make B the same in both.`,
 `Multiply the first ratio by ${c}: A:B = ${a*c}:${b*c}. Multiply the second by ${b}: B:C = ${b*c}:${b*d}.`,
 `Now A:B:C = ${a*c}:${b*c}:${b*d}.`,
 `A:C = ${a*c}:${b*d}${rt(a*c,b*d)!==a*c+':'+b*d?` = <b>${ans}</b> after simplifying`:` → <b>${ans}</b>`}.`,
 `Shortcut: A/C = (A/B) × (B/C) = ${a}/${b} × ${c}/${d}.`])}],
[2,()=>{const a=R(2,7),b=R(2,7),k=R(3,12),n=R(2,20);if(gcd(a,b)>1)return null;const B=a*k,G=b*k+n,g=gcd(B,G),c=B/g,d=G/g;const [u,v]=pick([['boys','girls'],['managers','engineers'],['red marbles','blue marbles'],['cats','dogs']]);
 return Q(`The ratio of ${u} to ${v} in a group is ${a}:${b}. After ${n} more ${v} join, the ratio becomes ${c}:${d}. How many ${u} are in the group?`,N(B,[b*k,G,k,B+n,a*n]),[
 `Let the original numbers be ${a}x ${u} and ${b}x ${v}.`,
 `After ${n} ${v} join: ${a}x / (${b}x + ${n}) = ${c}/${d}.`,
 `Cross-multiply: ${d} × ${a}x = ${c} × (${b}x + ${n}) → ${d*a}x = ${c*b}x + ${c*n}.`,
 `${d*a-c*b}x = ${c*n}, so x = ${k}.`,
 `Number of ${u} = ${a} × ${k} = <b>${B}</b>. Check: ${v} become ${b*k} + ${n} = ${G}, and ${B}:${G} = ${c}:${d}.`])}],
[2,()=>{const x=R(2,20),y=R(2,20),p=R(1,9)*5,q=R(10,18)*5;const r=(x*p+y*q)/(x+y);if(!Number.isInteger(r))return null;
 return Q(`${x} liters of a ${p}% acid solution are mixed with ${y} liters of a ${q}% acid solution. What is the acid concentration of the mixture?`,N(r,[(p+q)/2,r+5,r-5,p+q],{suf:'%'}),[
 `Track the amount of pure acid, not the percents.`,
 `Acid in first solution: ${p}% of ${x} = ${fmt(x*p/100)} liters. Acid in second: ${q}% of ${y} = ${fmt(y*q/100)} liters.`,
 `Total acid = ${fmt((x*p+y*q)/100)} liters in a total volume of ${x} + ${y} = ${x+y} liters.`,
 `Concentration = ${fmt((x*p+y*q)/100)} ÷ ${x+y} = ${fmt(r/100)} = <b>${r}%</b>.`,
 x!==y?`Trap: the simple average (${p} + ${q}) ÷ 2 = ${fmt((p+q)/2)}% only works when the two volumes are equal.`:`Here the volumes are equal, so the answer is also the simple average of ${p}% and ${q}%.`])}],
[2,()=>{const w=R(3,16),d=R(4,30),w2=R(2,24);if(w2===w||(w*d)%w2)return null;const ans=w*d/w2;
 return Q(`${w} workers can complete a job in ${d} days. Working at the same rate, how many days would ${w2} workers need to complete the same job?`,N(ans,[Math.round(d*w2/w),d+(w-w2),Math.abs(d-(w2-w)),w*d]),[
 `More workers means fewer days, so this is an <i>inverse</i> proportion: workers × days stays constant.`,
 `Total work = ${w} × ${d} = ${w*d} worker-days.`,
 `Days for ${w2} workers = ${w*d} ÷ ${w2} = <b>${fmt(ans)}</b>.`,
 `Trap: using a direct proportion (${d} × ${w2} ÷ ${w}) would say ${w2>w?'more':'fewer'} workers take ${w2>w?'longer':'less time'}, which makes no sense.`])}],
[3,()=>{const q=R(1,6)*5,r=q+R(1,5)*5,p=r+R(1,6)*5,V=R(2,30)*2,x=V*(r-q)/(p-r);if(!Number.isInteger(x)||p>100)return null;
 return Q(`How many liters of a ${p}% alcohol solution must be added to ${V} liters of a ${q}% alcohol solution to produce a ${r}% alcohol solution?`,N(x,[V*(r-q)/p,V*r/p,V*(p-r)/(r-q),V/2].map(Math.round)),[
 `Let x = liters of the ${p}% solution to add.`,
 `Alcohol before mixing: ${q/100} × ${V} + ${p/100} × x. Alcohol after mixing: ${r/100} × (${V} + x).`,
 `Set them equal and multiply by 100: ${q*V} + ${p}x = ${r*V} + ${r}x.`,
 `${p-r}x = ${r*V-q*V}, so x = <b>${x}</b> liters.`,
 `Balance check: the weak solution is ${r-q} points below the target and the strong one is ${p-r} points above, so the volumes must be in the ratio ${rt(p-r,r-q)} (weak : strong). ${V}:${x} = ${rt(V,x)}. ✓`])}],
[3,()=>{const p=R(4,12)*5,r=R(1,p/5-1)*5,V=R(2,30)*2,x=V*p/r-V;if(!Number.isInteger(x))return null;
 return Q(`How many liters of pure water must be added to ${V} liters of a ${p}% alcohol solution to reduce the concentration to ${r}%?`,N(x,[V*(p-r)/100,V*r/p,V*p/r,V*(p-r)/p].map(Math.round)),[
 `Adding water does not change the amount of alcohol. Alcohol = ${p}% of ${V} = ${fmt(V*p/100)} liters.`,
 `In the new solution this same alcohol must be ${r}% of the total: ${r/100} × (new total) = ${fmt(V*p/100)}.`,
 `New total = ${fmt(V*p/100)} ÷ ${r/100} = ${fmt(V*p/r)} liters.`,
 `Water added = ${fmt(V*p/r)} − ${V} = <b>${x}</b> liters.`])}],
[3,()=>{const a=R(1,7),b=R(a+1,9),k=R(2,9),n=R(2,12);if(gcd(a,b)>1)return null;const [x,y]=two(),A=a*k+n,B=b*k+n,g=gcd(A,B),c=A/g,d=B/g;
 return Q(`The ratio of ${x}'s age to ${y}'s age is ${a}:${b}. In ${n} years, the ratio will be ${c}:${d}. How old is ${y} now?`,N(b*k,[a*k,B,A,k,b*k-n]),[
 `Let the present ages be ${a}x and ${b}x.`,
 `In ${n} years: (${a}x + ${n}) / (${b}x + ${n}) = ${c}/${d}.`,
 `Cross-multiply: ${d}(${a}x + ${n}) = ${c}(${b}x + ${n}) → ${d*a}x + ${d*n} = ${c*b}x + ${c*n}.`,
 `${Math.abs(d*a-c*b)}x = ${Math.abs(c*n-d*n)}, so x = ${k}.`,
 `${y} is ${b} × ${k} = <b>${b*k}</b> now. Check: in ${n} years the ages are ${A} and ${B}, ratio ${c}:${d}. ✓`])}],
]);

/* ================= Exponents & roots ================= */
topicB('exponents','Quant','Exponents & Roots','Exponent rules, fractional and negative exponents, simplifying roots, same-base equations',14,[
[1,()=>{const b=pick([2,3,5,7]),m=R(2,12),n=R(2,12),k=R(1,8),a=m+n-k;
 return Q(`If ${sup(b,m)} × ${sup(b,n)} ÷ ${sup(b,k)} = ${sup(b,'x')}, what is the value of x?`,N(a,[m*n-k,m+n+k,m*n,m+n,Math.abs(m-n-k)]),[
 `When multiplying powers of the same base, <b>add</b> the exponents: ${sup(b,m)} × ${sup(b,n)} = ${sup(b,m+n)}.`,
 `When dividing, <b>subtract</b> the exponents: ${sup(b,m+n)} ÷ ${sup(b,k)} = ${sup(b,m+n-k)}.`,
 `So x = ${m} + ${n} − ${k} = <b>${a}</b>.`])}],
[1,()=>{const a=R(2,7),b=R(2,6),c=R(1,9),ans=a*b-c;if(ans===a+b-c)return null;
 return Q(`(${sup('y',a)})<sup>${b}</sup> ÷ ${sup('y',c)} = ${sup('y','k')} for all nonzero y. What is k?`,N(ans,[a+b-c,a*b+c,a**b>60?a+b:a**b-c,a*b]),[
 `A power raised to a power: <b>multiply</b> the exponents. (${sup('y',a)})<sup>${b}</sup> = ${sup('y',a*b)}.`,
 `Dividing: <b>subtract</b> the exponents. ${sup('y',a*b)} ÷ ${sup('y',c)} = ${sup('y',ans)}.`,
 `k = ${a} × ${b} − ${c} = <b>${ans}</b>.`,
 `Trap: adding ${a} + ${b} for the first step. Adding is for multiplication of two powers, not for a power of a power.`])}],
[1,()=>{const a=R(2,9),b=pick([2,3,5,6,7,10]);if(a===b)return null;const n=a*a*b;
 return Q(`Which of the following is equal to √${n}?`,T(`${a}√${b}`,[`${b}√${a}`,`${a*a}√${b}`,`${a}√${a*b}`,`${a+1}√${b}`,`${a-1}√${b}`]),[
 `Look for the largest perfect square that divides ${n}.`,
 `${n} = ${a*a} × ${b}, and ${a*a} is a perfect square (${a} × ${a}).`,
 `√${n} = √${a*a} × √${b} = <b>${a}√${b}</b>.`,
 `Check by squaring: (${a}√${b})² = ${a*a} × ${b} = ${n}. ✓`])}],
[2,()=>{const p=pick([2,3,5]),a=R(1,9),b=R(1,6),x=a+2*b;
 return Q(`If ${sup(p,'x + '+a)} = ${sup(p*p,'x − '+b)}, what is the value of x?`,N(x,[a+b,a-b>0?a-b:a*b,2*a+b,a+2*b+1,2*(a+b)]),[
 `To solve an equation with exponents, make the bases the same.`,
 `${p*p} = ${sup(p,2)}, so the right side is (${sup(p,2)})<sup>x − ${b}</sup> = ${sup(p,'2(x − '+b+')')} = ${sup(p,'2x − '+2*b)}.`,
 `Same base on both sides, so the exponents must be equal: x + ${a} = 2x − ${2*b}.`,
 `x = ${a} + ${2*b} = <b>${x}</b>.`])}],
[2,()=>{const b=pick([2,3,4,5]),n=R(5,40);
 return Q(`If ${Array(b).fill(sup(b,n)).join(' + ')} = ${sup(b,'x')}, what is x?`,N(n+1,[b*n,n+b,2*n,n*n,n]),[
 `You cannot add exponents when <i>adding</i> powers. Instead, count how many identical terms there are.`,
 `There are ${b} copies of ${sup(b,n)}, so the sum is ${b} × ${sup(b,n)}.`,
 `${b} is ${sup(b,1)}, so ${sup(b,1)} × ${sup(b,n)} = ${sup(b,n+1)}.`,
 `x = <b>${n+1}</b>.`])}],
[2,()=>{const [B,n,d,v]=pick([[8,2,3,4],[27,2,3,9],[16,3,4,8],[32,3,5,8],[81,3,4,27],[64,2,3,16],[125,2,3,25],[16,5,4,32],[9,3,2,27],[4,5,2,32],[25,3,2,125],[64,5,6,32],[8,4,3,16],[27,4,3,81],[4,3,2,8],[32,2,5,4],[100,3,2,1000],[36,3,2,216]]);const neg=rnd()<.5,root=Math.round(B**(1/d));
 return Q(neg?`What is the value of (1/${B})<sup>−${n}/${d}</sup>?`:`What is the value of ${B}<sup>${n}/${d}</sup>?`,N(v,[B*n/d,root,root*n,Math.round(B*n/d)+1,v*2,B/d].filter(Number.isInteger)),[
 neg?`A negative exponent flips the fraction: (1/${B})<sup>−${n}/${d}</sup> = ${B}<sup>${n}/${d}</sup>.`:`A fractional exponent has two jobs: the bottom number is a root, the top number is a power.`,
 `${B}<sup>${n}/${d}</sup> means: take the ${d===2?'square':d===3?'cube':d+'th'} root of ${B}, then raise the result to the power ${n}.`,
 `The ${d===2?'square':d===3?'cube':d+'th'} root of ${B} is ${root} (because ${sup(root,d)} = ${B}).`,
 `${sup(root,n)} = <b>${fmt(v)}</b>.`,
 `Trap: ${B} × ${n}/${d} is multiplication, not an exponent.`])}],
[2,()=>{const b=pick([2,3,5]),A=pick([7,11,13,6,10,14,15,20,12,21]),k=R(1,4),ans=A*b**k;
 return Q(`If ${sup(b,'x')} = ${A}, what is the value of ${sup(b,'x + '+k)}?`,N(ans,[A+k,A*k,A+b**k,A**2,A*b*k]),[
 `You do not need to find x. Split the exponent: ${sup(b,'x + '+k)} = ${sup(b,'x')} × ${sup(b,k)}.`,
 `${sup(b,'x')} = ${A} (given) and ${sup(b,k)} = ${b**k}.`,
 `${A} × ${b**k} = <b>${fmt(ans)}</b>.`,
 `Trap: adding ${k} to ${A}. Adding to an exponent means <i>multiplying</i> the value.`])}],
[3,()=>{const b=R(5,20),e=R(1,6),twos=rnd()<.5,lead=(twos?2:5)**e,ans=(''+lead).length+b;
 return Q(`How many digits does the number ${twos?sup(2,b+e)+' × '+sup(5,b):sup(2,b)+' × '+sup(5,b+e)} have?`,N(ans,[b,b+e,2*b+e,b+1,ans+1,ans-1]),[
 `Pair each 2 with a 5, because 2 × 5 = 10.`,
 `There are ${b} such pairs, with ${e} extra factor${e>1?'s':''} of ${twos?2:5} left over: the number equals ${sup(twos?2:5,e)} × ${sup(10,b)}.`,
 `${sup(twos?2:5,e)} = ${fmt(lead)}, which has ${(''+lead).length} digit${(''+lead).length>1?'s':''}. Multiplying by ${sup(10,b)} adds ${b} zeros.`,
 `Total digits = ${(''+lead).length} + ${b} = <b>${ans}</b>.`])}],
[3,()=>{const p=pick([2,3,5]),x=R(3,7),minus=rnd()<.5,Nv=minus?(p-1)*p**(x-1):(p+1)*p**x;
 return Q(minus?`If ${sup(p,'x')} − ${sup(p,'x − 1')} = ${fmt(Nv)}, what is x?`:`If ${sup(p,'x + 1')} + ${sup(p,'x')} = ${fmt(Nv)}, what is x?`,N(x,[x+1,x-1,x+2,x-2]),minus?[
 `Factor out the smaller power, ${sup(p,'x − 1')}: ${sup(p,'x')} − ${sup(p,'x − 1')} = ${sup(p,'x − 1')}(${p} − 1) = ${p-1} × ${sup(p,'x − 1')}.`,
 `So ${p-1} × ${sup(p,'x − 1')} = ${fmt(Nv)}, which gives ${sup(p,'x − 1')} = ${fmt(Nv/(p-1))}.`,
 `${fmt(Nv/(p-1))} = ${sup(p,x-1)}, so x − 1 = ${x-1}.`,
 `x = <b>${x}</b>.`]:[
 `Factor out the smaller power, ${sup(p,'x')}: ${sup(p,'x + 1')} + ${sup(p,'x')} = ${sup(p,'x')}(${p} + 1) = ${p+1} × ${sup(p,'x')}.`,
 `So ${p+1} × ${sup(p,'x')} = ${fmt(Nv)}, which gives ${sup(p,'x')} = ${fmt(Nv/(p+1))}.`,
 `${fmt(Nv/(p+1))} = ${sup(p,x)}.`,
 `x = <b>${x}</b>.`])}],
[3,()=>{const a=R(3,60);if(rnd()<.5)return Q(`If ${sup(2,a)} + ${sup(2,a)} + ${sup(2,a+1)} + ${sup(2,a+2)} = ${sup(2,'n')}, what is n?`,N(a+3,[4*a+3,a+2,a+4,2*a+3,a+5]),[
 `Work from the smallest powers upward, combining equal terms.`,
 `${sup(2,a)} + ${sup(2,a)} = 2 × ${sup(2,a)} = ${sup(2,a+1)}.`,
 `Now ${sup(2,a+1)} + ${sup(2,a+1)} = ${sup(2,a+2)}.`,
 `Finally ${sup(2,a+2)} + ${sup(2,a+2)} = ${sup(2,a+3)}.`,
 `n = <b>${a+3}</b>.`]);
 return Q(`If ${sup(4,a)} + ${sup(4,a)} + ${sup(4,a)} + ${sup(4,a)} = ${sup(2,'n')}, what is n?`,N(2*a+2,[a+1,4*a,2*a+1,2*a+4,a+2]),[
 `Four copies of ${sup(4,a)} is 4 × ${sup(4,a)} = ${sup(4,a+1)}.`,
 `Change to base 2: 4 = ${sup(2,2)}, so ${sup(4,a+1)} = ${sup(2,'2('+(a+1)+')')} = ${sup(2,2*a+2)}.`,
 `n = <b>${2*a+2}</b>.`,
 `Trap: stopping at ${a+1}. The question asks for the exponent with base 2, not base 4.`])}],
]);

/* ================= Linear algebra ================= */
topicB('algebra','Quant','Linear Equations, Inequalities & Absolute Value','Solving equations and systems, inequalities, absolute value, translating word problems',15,[
[1,()=>{const x=R(-9,12),a=R(2,9),b=R(-20,20);if(!b||!x)return null;const c=a*x+b;
 return Q(`If ${a}x ${sg(b)} = ${fmt(c)}, what is the value of x?`,N(x,[-x,Math.round((c+b)/a),c-b,x+1]),[
 `Goal: get x alone. Undo the operations in reverse order.`,
 `${b>0?'Subtract':'Add'} ${Math.abs(b)} ${b>0?'from':'to'} both sides: ${a}x = ${fmt(c-b)}.`,
 `Divide both sides by ${a}: x = <b>${fmt(x)}</b>.`,
 `Check: ${a}(${fmt(x)}) ${sg(b)} = ${fmt(c)}. ✓`])}],
[1,()=>{const y=R(-6,15),x=y+R(1,14),wantX=rnd()<.5;
 return Q(`If x + y = ${fmt(x+y)} and x − y = ${x-y}, what is the value of ${wantX?'x':'y'}?`,N(wantX?x:y,[wantX?y:x,x+y,x-y,(x+y)*2]),[
 `Add the two equations. The y terms cancel: 2x = ${fmt(x+y)} + ${x-y} = ${fmt(2*x)}.`,
 `x = ${fmt(x)}.`,
 `Put x back into x + y = ${fmt(x+y)}: y = ${fmt(x+y)} − ${fmt(x)} = ${fmt(y)}.`,
 `The question asks for ${wantX?'x':'y'}: <b>${fmt(wantX?x:y)}</b>. Always re-read which variable is wanted.`])}],
[1,()=>{const st=pick([1,2]),ev=st===2&&rnd()<.5,m=st===2?(ev?2*R(3,40):2*R(3,40)+1):R(5,80),S=3*m,lab=st===1?'consecutive integers':ev?'consecutive even integers':'consecutive odd integers';
 return Q(`The sum of three ${lab} is ${S}. What is the largest of the three?`,N(m+st,[m,m-st,m+2*st,S/3+3]),[
 `Call the middle number m. The three numbers are m − ${st}, m, and m + ${st}.`,
 `Their sum is 3m (the −${st} and +${st} cancel), so 3m = ${S} and m = ${m}.`,
 `The numbers are ${m-st}, ${m}, ${m+st}.`,
 `The largest is <b>${m+st}</b>.`])}],
[2,()=>{const x=R(-5,9),y=R(-5,9),a=R(1,6),b=R(1,6),c=R(1,6),d=R(1,6),det=a*d-b*c;if(!det||x===y)return null;const e=a*x+b*y,f=c*x+d*y;
 return Q(`If ${a}x + ${b}y = ${fmt(e)} and ${c}x + ${d}y = ${fmt(f)}, what is the value of x + y?`,N(x+y,[x-y,x,y,x*y,x+y+1]),[
 `Eliminate y. Multiply the first equation by ${d} and the second by ${b} so the y terms match.`,
 `${a*d}x + ${b*d}y = ${fmt(e*d)} and ${b*c}x + ${b*d}y = ${fmt(f*b)}.`,
 `Subtract the second from the first: ${fmt(det)}x = ${fmt(e*d-f*b)}, so x = ${fmt(x)}.`,
 `Substitute into the first equation: ${a}(${fmt(x)}) + ${b}y = ${fmt(e)} → ${b}y = ${fmt(e-a*x)} → y = ${fmt(y)}.`,
 `x + y = ${fmt(x)} + (${fmt(y)}) = <b>${fmt(x+y)}</b>.`])}],
[2,()=>{const k=R(2,4),b=R(-9,9),lo=R(-15,10),hi=lo+R(8,30);const xs=[];for(let x=-100;x<=100;x++){const v=k*x+b;if(v>lo&&v<=hi)xs.push(x)}if(xs.length<2||!b)return null;
 return Q(`How many integers x satisfy ${fmt(lo)} &lt; ${k}x ${sg(b)} ≤ ${fmt(hi)}?`,N(xs.length,[xs.length+1,xs.length-1,hi-lo,Math.round((hi-lo)/k)+2]),[
 `Treat it like an equation done to all three parts at once.`,
 `${b>0?'Subtract':'Add'} ${Math.abs(b)} everywhere: ${fmt(lo-b)} &lt; ${k}x ≤ ${fmt(hi-b)}.`,
 `Divide everywhere by ${k}: ${fmt((lo-b)/k)} &lt; x ≤ ${fmt((hi-b)/k)}.`,
 `The integers in this range run from ${fmt(xs[0])} to ${fmt(xs[xs.length-1])}. Note the left end is strict (&lt;) and the right end is included (≤).`,
 `Count = ${fmt(xs[xs.length-1])} − (${fmt(xs[0])}) + 1 = <b>${xs.length}</b>.`])}],
[2,()=>{const a=R(1,12),b=R(1,15),pr=rnd()<.5;if(a===b)return null;const ans=pr?(a-b)*(a+b):2*a;
 return Q(`What is the ${pr?'product':'sum'} of all values of x that satisfy |x − ${a}| = ${b}?`,N(ans,[pr?(a+b)*(a+b):2*b,a+b,a-b,pr?-(a-b)*(a+b):a*b,pr?a*b:a]),[
 `|something| = ${b} means the something is ${b} or −${b}.`,
 `Case 1: x − ${a} = ${b} → x = ${a+b}.`,
 `Case 2: x − ${a} = −${b} → x = ${fmt(a-b)}.`,
 `${pr?'Product':'Sum'} = ${a+b} ${pr?'×':'+'} (${fmt(a-b)}) = <b>${fmt(ans)}</b>.`,
 `Picture it: the two answers are the points exactly ${b} units away from ${a} on the number line.`])}],
[2,()=>{const pa=R(8,25),pcx=R(3,pa-2),A=R(20,150),Cn=R(20,150);if(A===Cn)return null;const n=A+Cn,rev=pa*A+pcx*Cn;
 return Q(`A theater sold ${n} tickets for a total of $${fmt(rev)}. Adult tickets cost $${pa} each and child tickets cost $${pcx} each. How many adult tickets were sold?`,N(A,[Cn,Math.round(rev/pa),Math.round(n/2),A+10,A-10]),[
 `Let a = adult tickets and c = child tickets.`,
 `Count equation: a + c = ${n}. Money equation: ${pa}a + ${pcx}c = ${fmt(rev)}.`,
 `From the first, c = ${n} − a. Substitute: ${pa}a + ${pcx}(${n} − a) = ${fmt(rev)}.`,
 `${pa}a + ${fmt(pcx*n)} − ${pcx}a = ${fmt(rev)} → ${pa-pcx}a = ${fmt(rev-pcx*n)}.`,
 `a = <b>${A}</b>. Check: ${A} adults and ${Cn} children give ${pa}×${A} + ${pcx}×${Cn} = $${fmt(rev)}. ✓`])}],
[3,()=>{const k=R(2,3),a=R(1,15),b=R(3,15);const xs=[];for(let x=-100;x<=100;x++)if(Math.abs(k*x-a)<b)xs.push(x);if(xs.length<2)return null;
 return Q(`How many integers x satisfy |${k}x − ${a}| &lt; ${b}?`,N(xs.length,[xs.length+1,xs.length-1,2*b-1,2*b,Math.round(2*b/k)+1]),[
 `|something| &lt; ${b} means the something lies between −${b} and ${b}: −${b} &lt; ${k}x − ${a} &lt; ${b}.`,
 `Add ${a} to all three parts: ${fmt(a-b)} &lt; ${k}x &lt; ${a+b}.`,
 `Divide by ${k}: ${fmt((a-b)/k)} &lt; x &lt; ${fmt((a+b)/k)}.`,
 `Integers strictly inside this range: ${xs.map(fmt).join(', ')}.`,
 `That is <b>${xs.length}</b> integers.`])}],
[3,()=>{const k=R(2,6),v=R(-9,9),b=R(-12,12),a=b+k*v;if(!v)return null;
 return Q(`Which of the following describes all values of x for which ${fmt(a)} − ${k}x &gt; ${fmt(b)}?`,T(`x < ${fmt(v)}`,[`x > ${fmt(v)}`,`x < ${fmt(-v)}`,`x > ${fmt(-v)}`,`x < ${fmt(a-b)}`,`x > ${fmt(a-b)}`,`x < ${fmt(v+1)}`]),[
 `Subtract ${fmt(a)} from both sides: −${k}x &gt; ${fmt(b-a)}.`,
 `Divide both sides by −${k}. <b>Dividing an inequality by a negative number flips the sign.</b>`,
 `x &lt; ${fmt(b-a)} ÷ (−${k}), so <b>x &lt; ${fmt(v)}</b>.`,
 `Check with a value: x = ${fmt(v-1)} gives ${fmt(a)} − ${k}(${fmt(v-1)}) = ${fmt(a-k*(v-1))}, which is greater than ${fmt(b)}. ✓`])}],
[3,()=>{const t=R(1,7),u=R(t+1,9),k=u-t,n=10*t+u;
 return Q(`The sum of the digits of a two-digit number is ${t+u}. When the digits are reversed, the new number is ${9*k} greater than the original number. What is the original number?`,N(n,[10*u+t,n+9,n-9,n+11,n+18].filter(v=>v>9&&v<100)),[
 `Let the tens digit be t and the units digit be u. The number is 10t + u.`,
 `Reversed, it is 10u + t. The difference: (10u + t) − (10t + u) = 9u − 9t = 9(u − t).`,
 `9(u − t) = ${9*k}, so u − t = ${k}. Also t + u = ${t+u}.`,
 `Add the two equations: 2u = ${t+u+k}, so u = ${u} and t = ${t}.`,
 `The original number is <b>${n}</b>. Check: ${10*u+t} − ${n} = ${9*k}. ✓`])}],
]);

/* ================= Quadratics, functions, sequences ================= */
const quad=(b,c)=>'x²'+(b?(' '+(b<0?'−':'+')+' '+(Math.abs(b)===1?'':Math.abs(b))+'x'):'')+(c?' '+sg(c):'');
topicB('quadratics','Quant','Quadratics, Functions & Sequences','Factoring, roots, function notation, arithmetic and geometric sequences, maximum and minimum',16,[
[1,()=>{const r=R(-9,9),s=R(-9,9);if(r>=s||!r||!s||r+s===0)return null;
 return Q(`What is the greater of the two solutions of ${quad(-(r+s),r*s)} = 0?`,N(s,[r,-r,-s,r+s,r*s]),[
 `Factor: find two numbers that multiply to ${fmt(r*s)} and add to ${fmt(-(r+s))}.`,
 `Those numbers are ${fmt(-r)} and ${fmt(-s)}, so the equation is (x ${sg(-r)})(x ${sg(-s)}) = 0.`,
 `A product is zero when one factor is zero: x = ${fmt(r)} or x = ${fmt(s)}.`,
 `The greater solution is <b>${fmt(s)}</b>.`,
 `Trap: the signs inside the brackets are the opposite of the solutions.`])}],
[1,()=>{const a=R(1,4),b=R(-6,6),c=R(-9,9),k=R(-4,5);if(!b||!k)return null;const v=a*k*k+b*k+c;
 return Q(`If f(x) = ${a===1?'':a}x² ${sg(b)}x ${sg(c)}, what is f(${fmt(k)})?`,N(v,[k<0?-a*k*k+b*k+c:a*k*k-b*k+c,a*k*2+b*k+c,v+2*Math.abs(b*k),a*k*k+b+c]),[
 `f(${fmt(k)}) means: replace every x with ${fmt(k)}.`,
 `${a===1?'':a+' × '}(${fmt(k)})² = ${a===1?'':a+' × '}${k*k}${a===1?'':' = '+a*k*k}. ${k<0?'A negative number squared is positive.':''}`,
 `${fmt(b)} × (${fmt(k)}) = ${fmt(b*k)}.`,
 `Add: ${a*k*k} + (${fmt(b*k)}) + (${fmt(c)}) = <b>${fmt(v)}</b>.`])}],
[1,()=>{const a=R(-10,20),d=pick([2,3,4,5,6,7,8,9,-2,-3,-4]),n=R(8,40),v=a+(n-1)*d;
 return Q(`In an arithmetic sequence, the first term is ${fmt(a)} and each term after the first is ${Math.abs(d)} ${d>0?'more':'less'} than the term before it. What is the ${n}th term?`,N(v,[a+n*d,a+(n-2)*d,n*d,a*n+d]),[
 `To get from term 1 to term ${n} you take ${n} − 1 = ${n-1} steps, not ${n}.`,
 `Each step ${d>0?'adds':'subtracts'} ${Math.abs(d)}. Total change = ${n-1} × ${fmt(d)} = ${fmt((n-1)*d)}.`,
 `${n}th term = ${fmt(a)} + (${fmt((n-1)*d)}) = <b>${fmt(v)}</b>.`,
 `Formula: a<sub>n</sub> = a<sub>1</sub> + (n − 1)d.`])}],
[2,()=>{const r=R(1,9),s=R(1,9);if(r===s)return null;const B=r+s,Cc=r*s;
 return Q(`If r and s are the two solutions of ${quad(-B,Cc)} = 0, what is the value of r² + s²?`,N(B*B-2*Cc,[B*B,B*B-Cc,B*B+2*Cc,Cc*Cc,B*B-4*Cc]),[
 `For x² − (sum)x + (product) = 0, the solutions add up to the middle number and multiply to the last number.`,
 `So r + s = ${B} and rs = ${Cc}.`,
 `Use the identity (r + s)² = r² + 2rs + s², which rearranges to r² + s² = (r + s)² − 2rs.`,
 `r² + s² = ${B}² − 2(${Cc}) = ${B*B} − ${2*Cc} = <b>${B*B-2*Cc}</b>.`,
 `Check: the solutions are ${Math.min(r,s)} and ${Math.max(r,s)}; ${r*r} + ${s*s} = ${r*r+s*s}. ✓`])}],
[2,()=>{const y=R(1,15),x=y+R(1,12),d=x-y,Nv=x*x-y*y;
 return Q(`If x² − y² = ${Nv} and x − y = ${d}, what is the value of x?`,N(x,[y,x+y,Nv/d-d,d*2]),[
 `Difference of squares: x² − y² = (x − y)(x + y).`,
 `So ${d} × (x + y) = ${Nv}, which gives x + y = ${x+y}.`,
 `Now add the two simple equations: (x + y) + (x − y) = ${x+y} + ${d} → 2x = ${2*x}.`,
 `x = <b>${x}</b>.`])}],
[2,()=>{const a=R(1,15),d=R(2,7),n=R(10,30),last=a+(n-1)*d,S=n*(a+last)/2;
 return Q(`What is the sum of the first ${n} terms of the arithmetic sequence ${a}, ${a+d}, ${a+2*d}, …?`,N(S,[n*(a+a+n*d)/2,(n-1)*(a+last)/2,n*last,S-last].map(Math.round)),[
 `The common difference is ${d}.`,
 `Last (${n}th) term = ${a} + (${n} − 1) × ${d} = ${last}.`,
 `Sum = (number of terms) × (first + last) ÷ 2.`,
 `Sum = ${n} × (${a} + ${last}) ÷ 2 = ${n} × ${fmt((a+last)/2)} = <b>${fmt(S)}</b>.`])}],
[2,()=>{const a=R(1,5),r=pick([2,3,-2]),n=R(4,8),v=a*r**(n-1);
 return Q(`The first term of a sequence is ${a}, and each term after the first is ${fmt(r)} times the preceding term. What is the ${n}th term?`,N(v,[a*r**n,a*r**(n-2),a*r*(n-1),-v].filter(z=>r<0||z>0)),[
 `Each step multiplies by ${fmt(r)}. From term 1 to term ${n} there are ${n-1} steps.`,
 `${n}th term = ${a} × (${fmt(r)})<sup>${n-1}</sup>.`,
 `(${fmt(r)})<sup>${n-1}</sup> = ${fmt(r**(n-1))}.${r<0?` An ${((n-1)%2)?'odd':'even'} power of a negative number is ${((n-1)%2)?'negative':'positive'}.`:''}`,
 `${a} × ${fmt(r**(n-1))} = <b>${fmt(v)}</b>.`])}],
[3,()=>{const a=R(2,5),b=R(-6,6),c=R(-5,6),k=R(-4,5),fg=rnd()<.5;if(!b||!c||!k)return null;const g=k*k+c,f=a*k+b,v=fg?a*g+b:f*f+c,w=fg?f*f+c:a*g+b;if(v===w)return null;
 return Q(`If f(x) = ${a}x ${sg(b)} and g(x) = x² ${sg(c)}, what is ${fg?'f(g('+fmt(k)+'))':'g(f('+fmt(k)+'))'}?`,N(v,[w,f*g,f+g,v+a]),fg?[
 `Work from the inside out. First find g(${fmt(k)}).`,
 `g(${fmt(k)}) = (${fmt(k)})² ${sg(c)} = ${k*k} ${sg(c)} = ${fmt(g)}.`,
 `Now put that result into f: f(${fmt(g)}) = ${a}(${fmt(g)}) ${sg(b)} = ${fmt(a*g)} ${sg(b)}.`,
 `= <b>${fmt(v)}</b>.`,
 `Trap: doing f first and g second gives ${fmt(w)}. Order matters.`]:[
 `Work from the inside out. First find f(${fmt(k)}).`,
 `f(${fmt(k)}) = ${a}(${fmt(k)}) ${sg(b)} = ${fmt(f)}.`,
 `Now put that result into g: g(${fmt(f)}) = (${fmt(f)})² ${sg(c)} = ${f*f} ${sg(c)}.`,
 `= <b>${fmt(v)}</b>.`,
 `Trap: doing g first and f second gives ${fmt(w)}. Order matters.`])}],
[3,()=>{const p=R(2,9),m=R(2,3),k=R(1,5),n=pick([4,5]);const t=[p];for(let i=1;i<n;i++)t.push(m*t[i-1]-k);if(t[1]===p)return null;
 return Q(`A sequence is defined by a<sub>1</sub> = ${p} and a<sub>n</sub> = ${m}a<sub>n−1</sub> − ${k} for all n &gt; 1. What is a<sub>${n}</sub>?`,N(t[n-1],[t[n-2],m*t[n-1]-k,t[n-1]+k,m*t[n-2]]),
 [`The rule says: to get any term, multiply the previous term by ${m} and subtract ${k}. Build the terms one at a time.`].concat(t.slice(1).map((v,i)=>`a<sub>${i+2}</sub> = ${m}(${fmt(t[i])}) − ${k} = ${i+2===n?'<b>'+fmt(v)+'</b>':fmt(v)}.`)))}],
[3,()=>{const B=pick([2,4,5,10,20]),p=R(5,40),A=2*B*p,it=pick(['calculators','backpacks','headphones','desk lamps']);
 return Q(`When a store charges p dollars per unit, it sells ${fmt(A)} − ${B}p ${it} per week. What price p gives the greatest weekly revenue?`,N(p,[A/B,2*p+B,p/2,p+B].map(Math.round),{pre:'$'}),[
 `Revenue = price × quantity = p(${fmt(A)} − ${B}p).`,
 `This is a parabola that opens downward. It is zero at p = 0 and at p = ${fmt(A)} ÷ ${B} = ${A/B}.`,
 `A parabola is symmetric, so its highest point is exactly halfway between those two zeros.`,
 `Best price = (0 + ${A/B}) ÷ 2 = <b>$${p}</b>.`,
 `At that price the store sells ${A-B*p} units for revenue of $${fmt(p*(A-B*p))}.`])}],
[3,()=>{const h=R(-8,8),c=R(-10,30);if(!h)return null;const mn=c-h*h;
 return Q(`What is the least possible value of ${quad(-2*h,c)}?`,N(mn,[c,c+h*h,-h*h,h,mn-1]),[
 `Complete the square. Half of the x-coefficient (${fmt(-2*h)}) is ${fmt(-h)}, and (${fmt(-h)})² = ${h*h}.`,
 `${quad(-2*h,c)} = (x ${sg(-h)})² − ${h*h} ${sg(c)} = (x ${sg(-h)})² ${sg(mn)}.`,
 `A square is never negative, so its smallest value is 0 (when x = ${fmt(h)}).`,
 `Least value = 0 ${sg(mn)} = <b>${fmt(mn)}</b>.`])}],
]);
