/* ================= SECOND BANK: extra question patterns per topic ================= */
const pf=n=>{const o=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)o.push([p,e])}if(n>1)o.push([n,1]);return o};
const isP=n=>{if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true};
const EXTRA={
'number-properties':[
[1,()=>{const a=R(2,60),b=a+R(10,30),ps=range(b-a+1).map(i=>a+i).filter(isP),c=ps.length;if(c<2)return null;
 return Q(`How many prime numbers are there between ${a} and ${b}, inclusive?`,N(c,[c+1,c-1,c+2,c-2]),[
 `A prime number has exactly two factors: 1 and itself.`,
 `Check each number from ${a} to ${b}. Skip even numbers (except 2), numbers ending in 5 (except 5), and numbers whose digits add up to a multiple of 3 (except 3).`,
 `The primes are: ${ps.join(', ')}.`,
 `Count them: <b>${c}</b>.`])}],
[3,()=>{const K=pick([72,48,50,98,200,108,180,288,32,150,75,162,242,147,500,20,45,28,63,90,128,54,24,40,56,96,126,300]),f=pf(K),m=f.reduce((v,[p,e])=>v*p**Math.ceil(e/2),1);
 return Q(`If n is a positive integer and n² is divisible by ${K}, what is the largest positive integer that must divide n?`,N(m,[K,m/2,m*2,Math.round(Math.sqrt(K)),m*3].filter(Number.isInteger)),[
 `Prime factorization: ${K} = ${f.map(([p,e])=>e>1?sup(p,e):p).join(' × ')}.`,
 `In a perfect square such as n², every prime appears an <b>even</b> number of times. So n² must contain at least ${f.map(([p,e])=>sup(p,2*Math.ceil(e/2))).join(' × ')}.`,
 `Take half of each exponent to get n: n must contain at least ${f.map(([p,e])=>Math.ceil(e/2)>1?sup(p,Math.ceil(e/2)):p).join(' × ')}.`,
 `That equals <b>${m}</b>.`,
 `Check: if n = ${m}, then n² = ${m*m}, and ${m*m} ÷ ${K} = ${m*m/K}. ✓`])}]],
'percents':[
[1,()=>{const p=pick([5,10,12.5,20,25,30,40,60,75,80,120,150]),y=R(1,20)*40,x=y*p/100;
 return Q(`${fmt(x)} is what percent of ${fmt(y)}?`,N(p,[Math.round(y/x*100)/100,p/10,p*10,100-p,p+10].filter(v=>v>0),{suf:'%',step:5,pos:true}),[
 `"What percent of" means: divide the part by the whole, then multiply by 100.`,
 `The number after "of" is the whole: ${fmt(y)}.`,
 `${fmt(x)} ÷ ${fmt(y)} = ${fmt(x/y)}.`,
 `${fmt(x/y)} × 100 = <b>${p}%</b>.`])}],
[2,()=>{const p=R(3,7)*10,q=R(1,9)*10,r=R(1,9)*10;if(q===r)return null;const ans=(p*q+(100-p)*r)/100,[g,w]=pick([['employees','have a university degree'],['members','own a car'],['students','study a second language'],['voters','support the proposal']]);
 return Q(`In a group of ${g}, ${p}% are women. If ${q}% of the women and ${r}% of the men ${w}, what percent of all the ${g} ${w}?`,N(ans,[(q+r)/2,q+r,ans+5,ans-5],{suf:'%'}),[
 `Imagine there are 100 ${g}. Then ${p} are women and ${100-p} are men.`,
 `Women who ${w}: ${q}% of ${p} = ${fmt(p*q/100)}.`,
 `Men who ${w}: ${r}% of ${100-p} = ${fmt((100-p)*r/100)}.`,
 `Total: ${fmt(p*q/100)} + ${fmt((100-p)*r/100)} = ${fmt(ans)} out of 100, which is <b>${fmt(ans)}%</b>.`,
 `Trap: simply averaging ${q}% and ${r}% (${(q+r)/2}%) works only if there are equal numbers of women and men.`])}]],
'ratios':[
[1,()=>{const a=R(1,6),b=R(1,6),c=R(1,6),k=R(2,20);if(a===b||b===c)return null;const [x,y,z]=pick([['red','blue','green'],['gold','silver','bronze'],['small','medium','large']]);
 return Q(`A box contains ${x}, ${y}, and ${z} tokens in the ratio ${a}:${b}:${c}. If there are ${(a+b+c)*k} tokens in total, how many are ${y}?`,N(b*k,[a*k,c*k,k,(a+b+c)*k/3].filter(Number.isInteger)),[
 `Add the ratio numbers to find the total number of equal parts: ${a} + ${b} + ${c} = ${a+b+c}.`,
 `One part = ${(a+b+c)*k} ÷ ${a+b+c} = ${k} tokens.`,
 `${y[0].toUpperCase()+y.slice(1)} has ${b} part${b>1?'s':''}: ${b} × ${k} = <b>${b*k}</b>.`])}],
[3,()=>{const a=R(1,5),c=R(a+1,9),b=R(1,9),k=R(2,30)*10,[x,y,z]=shuf(NAMES);
 return Q(`A sum of money is divided among ${x}, ${y}, and ${z} in the ratio ${a}:${b}:${c}. If ${z} receives $${fmt((c-a)*k)} more than ${x}, what is the total sum?`,N((a+b+c)*k,[(c-a)*k*(a+b+c),c*k,(a+c)*k,(a+b+c)*k/2].map(Math.round),{pre:'$'}),[
 `Let one part be x dollars. ${x} gets ${a}x, ${y} gets ${b}x, and ${z} gets ${c}x.`,
 `${z} gets ${c}x − ${a}x = ${c-a}x more than ${x}.`,
 `${c-a}x = ${fmt((c-a)*k)}, so x = ${fmt(k)}.`,
 `Total = (${a} + ${b} + ${c})x = ${a+b+c} × ${fmt(k)} = <b>$${fmt((a+b+c)*k)}</b>.`])}]],
'exponents':[
[1,()=>{const p=pick([2,3,4,5,10]),n=R(1,4);if(p**n===p*n)return null;
 return Q(`What is the value of ${sup(p,'−'+n)}?`,T(`1/${fmt(p**n)}`,[`−${fmt(p**n)}`,`1/${p*n}`,`−1/${fmt(p**n)}`,`${fmt(p**n)}`,`−${p*n}`]),[
 `A negative exponent does <b>not</b> make the number negative. It means "one divided by".`,
 `${sup(p,'−'+n)} = 1 ÷ ${sup(p,n)}.`,
 `${sup(p,n)} = ${fmt(p**n)}.`,
 `So the value is <b>1/${fmt(p**n)}</b>.`])}],
[2,()=>{const k=pick([2,3,5,6,7]),m=R(1,5),n=R(1,5);if(m===n)return null;const a=k*m*m,b=k*n*n;
 return Q(`What is the value of √${a} × √${b}?`,N(k*m*n,[a+b,Math.round(Math.sqrt(a+b)),k*m*n*k,m*n,a*b]),[
 `Rule: √a × √b = √(a × b). Put both numbers under one root.`,
 `√${a} × √${b} = √${a*b}.`,
 `${a*b} = ${k*m*n} × ${k*m*n}, a perfect square.`,
 `√${a*b} = <b>${k*m*n}</b>.`,
 `Another way: √${a} = ${m>1?m:''}√${k} and √${b} = ${n>1?n:''}√${k}; multiply to get ${m*n} × ${k} = ${k*m*n}.`])}]],
'algebra':[
[1,()=>{const k=R(2,9),a=R(1,12),x=R(-6,15);if(x===a)return null;
 return Q(`If ${k}(x − ${a}) = ${fmt(k*(x-a))}, what is the value of x?`,N(x,[x-a,x-2*a,Math.round((k*(x-a)+a)/k),x+a]),[
 `Divide both sides by ${k} first. This is quicker than multiplying out the bracket.`,
 `x − ${a} = ${fmt(x-a)}.`,
 `Add ${a} to both sides: x = <b>${fmt(x)}</b>.`,
 `Check: ${k}(${fmt(x)} − ${a}) = ${k} × ${fmt(x-a)} = ${fmt(k*(x-a))}. ✓`])}],
[2,()=>{const b=R(3,15),k=R(3,6),m=R(2,k-1),n=b*(k-m)/(m-1);if(!Number.isInteger(n)||n>40)return null;const [x,y]=two();
 return Q(`${x} is now ${k} times as old as ${y}. In ${n} years, ${x} will be ${m===2?'twice':m+' times'} as old as ${y}. How old is ${x} now?`,N(k*b,[b,k*b+n,b+n,m*b]),[
 `Let ${y}'s age now be y. Then ${x}'s age now is ${k}y.`,
 `In ${n} years their ages will be y + ${n} and ${k}y + ${n}.`,
 `Equation: ${k}y + ${n} = ${m}(y + ${n}) → ${k}y + ${n} = ${m}y + ${m*n}.`,
 `${k-m}y = ${m*n-n}, so y = ${b}.`,
 `${x} is ${k} × ${b} = <b>${k*b}</b> now. Check: in ${n} years the ages are ${k*b+n} and ${b+n}, and ${k*b+n} = ${m} × ${b+n}. ✓`])}]],
'quadratics':[
[2,()=>{const y=R(1,12),x=y+R(1,9),d=x-y,Pp=x*y;
 return Q(`If x − y = ${d} and xy = ${Pp}, what is the value of x² + y²?`,N(d*d+2*Pp,[d*d,d*d-2*Pp,d*d+Pp,Pp*2].map(Math.abs)),[
 `Start from the identity (x − y)² = x² − 2xy + y².`,
 `Rearrange it: x² + y² = (x − y)² + 2xy.`,
 `Put in the numbers: ${d}² + 2 × ${Pp} = ${d*d} + ${2*Pp}.`,
 `x² + y² = <b>${d*d+2*Pp}</b>.`,
 `Check: x = ${x} and y = ${y} fit both facts, and ${x*x} + ${y*y} = ${x*x+y*y}. ✓`])}],
[3,()=>{const r=pick([-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8]),m=R(-9,9);if(!m||m===-r)return null;const c=r*m,k=-(r+m);
 return Q(`If x = ${fmt(r)} is a solution of the equation x² + kx ${sg(c)} = 0, what is the value of k?`,N(k,[-k,m,r+m+1,-(r*r+c),k+r]),[
 `A solution makes the equation true. So replace x with ${fmt(r)}.`,
 `(${fmt(r)})² + k(${fmt(r)}) ${sg(c)} = 0 → ${r*r} ${sg(r)}k ${sg(c)} = 0.`,
 `Collect the numbers: ${fmt(r)}k = ${fmt(-(r*r+c))}.`,
 `k = ${fmt(-(r*r+c))} ÷ (${fmt(r)}) = <b>${fmt(k)}</b>.`])}]],
'rates':[
[1,()=>{const v=18*R(1,8),w=pick(['cyclist','car','train','runner on a treadmill','delivery drone']);
 return Q(`A ${w} moves at ${v} kilometers per hour. What is this speed in meters per second?`,N(v/3.6,[v/6,v/3,v*3.6,v/1.8].map(Math.round)),[
 `1 kilometer = 1,000 meters and 1 hour = 3,600 seconds.`,
 `${v} km/h = ${v} × 1,000 meters ÷ 3,600 seconds.`,
 `That is ${fmt(v*1000)} ÷ 3,600 = <b>${v/3.6}</b> meters per second.`,
 `Shortcut: to change km/h to m/s, multiply by 5/18.`])}],
[3,()=>{const L=R(10,40)*10,Pl=R(10,50)*10,v=pick([10,15,20,25,30]),t=(L+Pl)/v;if(!Number.isInteger(t))return null;
 return Q(`A train ${L} meters long travels at ${v*3.6} km/h. How many seconds does it take to completely pass a platform ${Pl} meters long?`,N(t,[Pl/v,L/v,(L+Pl)/(v*3.6),t+L/v].map(Math.round)),[
 `To pass the platform completely, the front of the train must travel the length of the platform <b>plus</b> the length of the train: ${Pl} + ${L} = ${L+Pl} meters.`,
 `Change the speed to meters per second: ${v*3.6} × 5/18 = ${v} m/s.`,
 `Time = distance ÷ speed = ${L+Pl} ÷ ${v} = <b>${t}</b> seconds.`,
 `Trap: using only the platform length (${Pl} m) forgets that the back of the train also has to clear it.`])}]],
'profit-interest':[
[1,()=>{const M=R(2,60)*20,d=pick([5,10,15,20,25,30,40]),it=pick(['coat','lamp','suitcase','pair of shoes','chair']);
 return Q(`A ${it} is marked at $${fmt(M)} and is sold at a ${d}% discount. What is the sale price?`,N(M*(100-d)/100,[M*d/100,M-d,M*(100+d)/100,M*(100-d)/100-10],{pre:'$'}),[
 `Discount = ${d}% of ${fmt(M)} = $${fmt(M*d/100)}.`,
 `Sale price = ${fmt(M)} − ${fmt(M*d/100)} = <b>$${fmt(M*(100-d)/100)}</b>.`,
 `One step: a ${d}% discount leaves ${100-d}% of the price, and ${fmt((100-d)/100)} × ${fmt(M)} = ${fmt(M*(100-d)/100)}.`])}],
[2,()=>{const a=pick([10,20,25,30,40,50]),b=pick([10,20,25,30,40,50]),s=100-(100-a)*(100-b)/100;
 return Q(`A store reduces a price by ${a}% and then reduces the new price by a further ${b}%. The two reductions together are equal to a single reduction of what percent?`,N(s,[a+b,a+b-5,s-5,s+5,(a+b)/2],{suf:'%'}),[
 `Start with a price of $100.`,
 `After the first reduction: 100 − ${a} = $${100-a}.`,
 `The second reduction is ${b}% of <u>$${100-a}</u>, which is $${fmt((100-a)*b/100)}. New price: $${fmt(100-s)}.`,
 `Total reduction from $100 is $${fmt(s)}, so the single equivalent discount is <b>${fmt(s)}%</b>.`,
 `It is less than ${a}% + ${b}% = ${a+b}% because the second discount is taken on a smaller price.`])}]],
'statistics':[
[1,()=>{const m=R(10,60),a=R(5,70),b=R(5,70),c=R(5,70),x=4*m-a-b-c;if(x<=0||x>120)return null;
 return Q(`The average (arithmetic mean) of ${a}, ${b}, ${c}, and x is ${m}. What is the value of x?`,N(x,[m,3*m-a-b-c>0?3*m-a-b-c:m+1,x+m,Math.round((a+b+c)/3)]),[
 `If four numbers average ${m}, their sum must be 4 × ${m} = ${4*m}.`,
 `The three known numbers add up to ${a} + ${b} + ${c} = ${a+b+c}.`,
 `x = ${4*m} − ${a+b+c} = <b>${x}</b>.`])}],
[2,()=>{const n=R(4,12),m=R(10,60),nw=m+pick([-3,-2,-1,1,2,3]),x=n*m-(n-1)*nw;if(x<=0)return null;
 return Q(`The average (arithmetic mean) of ${n} numbers is ${m}. When one of the numbers is removed, the average of the remaining ${n-1} numbers is ${nw}. What number was removed?`,N(x,[m,nw,x+n,Math.abs(x-n),m+nw]),[
 `Sum of all ${n} numbers = ${n} × ${m} = ${n*m}.`,
 `Sum of the ${n-1} numbers that remain = ${n-1} × ${nw} = ${(n-1)*nw}.`,
 `The removed number is the difference: ${n*m} − ${(n-1)*nw} = <b>${x}</b>.`,
 `Sense check: the average went ${nw>m?'up':'down'}, so the removed number must be ${nw>m?'below':'above'} ${m}. ✓`])}]],
'sets':[
[1,()=>{const [g,x,y]=pick(SETCTX),b=R(3,30),a=R(5,50);
 return Q(`In a group of ${g}, ${a+b} ${x}, and ${b} of these also ${y}. How many of the ${g} ${x} but do not ${y}?`,N(a,[a+b,b,a+2*b,Math.abs(a-b)]),[
 `The ${a+b} who ${x} are made up of two kinds of people: those who also ${y}, and those who do not.`,
 `Take away the ones who do both: ${a+b} − ${b} = <b>${a}</b>.`])}],
[3,()=>{const a=R(5,25),b=R(5,25),c=R(5,25),ab=R(2,10),bc=R(2,10),ac=R(2,10),abc=R(1,6),A=a+ab+ac+abc,B=b+ab+bc+abc,Cc=c+ac+bc+abc,Tt=a+b+c+ab+bc+ac+abc,tw=ab+bc+ac;
 return Q(`Each of ${Tt} employees serves on at least one of three committees. The committees have ${A}, ${B}, and ${Cc} members. If ${abc} employees serve on all three committees, how many serve on exactly one?`,N(a+b+c,[tw,Tt-abc,a+b+c+abc,Tt-tw].map(Math.abs)),[
 `Adding the committee sizes gives ${A} + ${B} + ${Cc} = ${A+B+Cc}. But there are only ${Tt} employees, so there are ${A+B+Cc-Tt} extra counts.`,
 `Someone on exactly two committees is counted 1 extra time. Someone on all three is counted 2 extra times.`,
 `(exactly two) + 2 × ${abc} = ${A+B+Cc-Tt}, so exactly two = ${tw}.`,
 `Exactly one = total − exactly two − all three = ${Tt} − ${tw} − ${abc} = <b>${a+b+c}</b>.`])}]],
'counting-probability':[
[1,()=>{const s=R(2,9),p=R(2,8),h=R(2,6),[x,y,z,w]=pick([['shirts','pairs of trousers','hats','outfits consisting of one shirt, one pair of trousers, and one hat'],['starters','main courses','desserts','three-course meals consisting of one starter, one main course, and one dessert'],['routes from A to B','routes from B to C','routes from C to D','ways to travel from A to D through B and C']]);
 return Q(`There are ${s} ${x}, ${p} ${y}, and ${h} ${z}. How many different ${w} are possible?`,N(s*p*h,[s+p+h,s*p+h,s*p,s*p*h*2]),[
 `Each choice is made separately, and any choice can be combined with any other.`,
 `When choices are made one after another, <b>multiply</b> the number of options.`,
 `${s} × ${p} × ${h} = <b>${s*p*h}</b>.`,
 `Trap: adding (${s} + ${p} + ${h} = ${s+p+h}) would count the items, not the combinations.`])}],
[2,()=>{const fs=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[1,5],[4,5]],[a1,a2]=pick(fs),[b1,b2]=pick(fs),k=R(0,2),[x,y]=two();
 const n=[a1*b1,a2*b2-(a2-a1)*(b2-b1),(a2-a1)*(b2-b1)][k],d=a2*b2;if(n<=0||n>=d)return null;
 return Q(`${x} and ${y} each try to solve a puzzle, working independently. The probability that ${x} solves it is ${a1}/${a2}, and the probability that ${y} solves it is ${b1}/${b2}. What is the probability that ${['both of them solve it','at least one of them solves it','neither of them solves it'][k]}?`,FRO(n,d,[[a1*b1,d],[(a2-a1)*(b2-b1),d],[a1*b2+b1*a2,d],[a1+b1,a2+b2]]),k===0?[
 `"Independently" means one result does not affect the other.`,
 `For two independent events to <b>both</b> happen, multiply the probabilities.`,
 `${a1}/${a2} × ${b1}/${b2} = ${a1*b1}/${d} = <b>${fr(n,d)}</b>.`]:[
 `Find the chance that each one <b>fails</b>: ${x} fails with probability 1 − ${a1}/${a2} = ${fr(a2-a1,a2)}; ${y} fails with probability 1 − ${b1}/${b2} = ${fr(b2-b1,b2)}.`,
 `Both fail: ${fr(a2-a1,a2)} × ${fr(b2-b1,b2)} = ${fr((a2-a1)*(b2-b1),d)}.`,
 k===2?`That is the answer: <b>${fr(n,d)}</b>.`:`"At least one solves it" is the opposite of "both fail": 1 − ${fr((a2-a1)*(b2-b1),d)} = <b>${fr(n,d)}</b>.`])}]],
'data-sufficiency':[
[2,()=>{const b=R(5,40),k=R(2,20),a=b+k,[x,y]=two(),it=pick(['books','stamps','coins','trading cards']),P=R(0,2);
 const s1=[`${x} has ${k} more ${it} than ${y}.`,false,`This gives the difference but not either amount`],s2=[`Together they have ${a+b} ${it}.`,false,`This gives the total but not how it is split`],s3=[`${y} has ${b} ${it}.`,false,`This says nothing about ${x}`];
 if(P===0)return ds(`How many ${it} does ${x} have?`,s1,s2,true,`Sum ${a+b} and difference ${k}: ${x} has (${a+b} + ${k}) ÷ 2 = ${a}`);
 if(P===1)return ds(`How many ${it} does ${x} have?`,s1,s3,true,`${x} has ${b} + ${k} = ${a}`);
 return ds(`How many ${it} does ${x} have?`,s2,s3,true,`${x} has ${a+b} − ${b} = ${a}`)}],
[3,()=>{const k=R(2,20);
 return ds(`Is x &gt; ${k}?`,[`x² &gt; ${k*k}`,false,`x could be ${k+1} (yes) or −${k+1} (no), because both have squares above ${k*k}`],[`x &gt; −${k}`,false,`x could be 0 (no) or ${k+1} (yes)`],true,`Statement (1) means x &gt; ${k} or x &lt; −${k}. Statement (2) rules out x &lt; −${k}. So x &gt; ${k}: a definite yes`)}]]
};
