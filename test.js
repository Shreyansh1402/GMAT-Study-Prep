const fs=require('fs'),vm=require('vm');
const files=['core','extra','quant1','quant2','cr2','cr','rc2','rc','di','di2'];
const code=files.map(f=>fs.readFileSync(__dirname+'/src/'+f+'.js','utf8')).join('\n')+'\n;globalThis.TOPICS=TOPICS;';
vm.runInThisContext(code);
let bad=0,total=0;
for(const t of TOPICS){const ds=[0,0,0,0];const pos=[0,0,0,0,0,0,0];
  t.qs.forEach((q,i)=>{total++;ds[q.d]++;const err=m=>{bad++;if(bad<40)console.log('BAD',t.id,i,m,JSON.stringify(q).slice(0,300))};
    const txt=JSON.stringify(q);if(/NaN|undefined|Infinity|\[object/.test(txt))err('nan/undef');
    if(!q.s||!q.t)err('missing');
    if(q.type==='multi'){q.items.forEach(it=>{if(!(it.a>=0&&it.a<it.o.length))err('multi idx');if(new Set(it.o).size!==it.o.length)err('dup opts')})}
    else if(q.type==='two'){if(q.rows.length<5||new Set(q.rows).size!==q.rows.length)err('two rows');if(!(q.a[0]>=0&&q.a[1]>=0)||q.a[0]===q.a[1])err('two idx')}
    else{if(q.o.length!==5)err('opts '+q.o.length);if(new Set(q.o).size!==5)err('dup');if(!(q.a>=0&&q.a<5))err('idx');pos[q.a]++}
  });
  console.log(t.sec.padEnd(13),t.id.padEnd(22),String(t.qs.length).padStart(4),'easy/med/hard',ds.slice(1).join('/'),'answer positions',pos.slice(0,5).join(','));
}
console.log('total',total,'bad',bad);
const sig=TOPICS.map(t=>t.id+':'+t.qs.filter(q=>q.id<1000).sort((a,b)=>a.id-b.id).map(q=>(q.t+(q.x||'')).length+'.'+JSON.stringify(q.a)).join('|')).join('\n');console.log('orig-signature',require('crypto').createHash('md5').update(sig).digest('hex'), TOPICS.map(t=>t.qs.filter(q=>q.id<1000).length).join(','));
if(process.argv[2]){const t=TOPICS.find(t=>t.id===process.argv[2]);for(const i of process.argv.slice(3))console.log(JSON.stringify(t.qs[+i],null,1))}
