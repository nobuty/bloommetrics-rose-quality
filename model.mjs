export const FARMS=['Greenridge','Lakeview','Hillcrest'];
export const VARIETIES=['Crimson Vale','Ivory Pearl','Blush Dawn'];
export const WEEKS=['2026-12-07','2026-12-14','2026-12-21'];
export const TARGET=10;
export const SPEC={'Crimson Vale':60,'Ivory Pearl':50,'Blush Dawn':55};
export const today='2026-12-28';
export function seed(){
 const batches=[];
 for(let w=0;w<3;w++)for(let f=0;f<3;f++)for(let v=0;v<3;v++)for(let r=0;r<2;r++){
  let i=batches.length+1;
  const base=11+w+(v===1?1:0)-(f===1&&v===0?4:0)-(r===0&&w===2&&v===2?2:0);
  const samples=Array.from({length:5+(i%3)},(_,j)=>Math.max(4,base+((i*3+j*7)%5)-2));
  const min=SPEC[VARIETIES[v]];
  const length=min+4-(i%7===0?8:0);
  const available=150+(i*73)%620, reserved=Math.floor(available*(0.44+(i%5)*0.14));
  const stems=available+Math.floor(available*0.07);
  batches.push({id:'RB-'+String(i).padStart(3,'0'),week:WEEKS[w],farm:FARMS[f],variety:VARIETIES[v],samples,length,stems,available,reserved,grade:i%11===0?'B':'A',note:'Synthetic completed vase-life test'});
 }
 const claims=[
  {id:'CL-001',batchId:'RB-007',category:'Short vase life',account:'Account North',opened:'2026-12-12',due:'2026-12-18',status:'Closed',notes:'Reviewed sample test; closed in demo.'},
  {id:'CL-002',batchId:'RB-025',category:'Short vase life',account:'Account West',opened:'2026-12-18',due:'2026-12-24',status:'Investigating',notes:'Repeat test requested.'},
  {id:'CL-003',batchId:'RB-042',category:'Stem length',account:'Account East',opened:'2026-12-23',due:'2026-12-30',status:'Open',notes:'Check grading record and photograph.'},
  {id:'CL-004',batchId:'RB-050',category:'Bent neck',account:'Account North',opened:'2026-12-26',due:'2027-01-02',status:'Open',notes:'Inspect cold-chain sample.'}
 ];
 return {batches,claims,audit:[]}
}
export const mean=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:null;
export const pass=a=>a.length?a.filter(x=>x>=TARGET).length/a.length*100:null;
export function validBatch(b){
 return !!b.id&&WEEKS.includes(b.week)&&FARMS.includes(b.farm)&&VARIETIES.includes(b.variety)&&Array.isArray(b.samples)&&b.samples.length>0&&b.samples.every(n=>Number.isInteger(n)&&n>0&&n<=40)&&Number.isInteger(b.length)&&b.length>0&&b.length<=120&&[b.stems,b.available,b.reserved].every(n=>Number.isInteger(n)&&n>=0)&&b.available<=b.stems&&b.reserved<=b.available&&['A','B'].includes(b.grade)
}
export const issues=b=>[mean(b.samples)<TARGET?'Vase life below target':null,b.length<SPEC[b.variety]?'Length below spec':null,b.grade!=='A'?'Grade B':null,b.reserved>=b.available&&b.available>0?'Fully reserved':null].filter(Boolean);
export function select(rows, filters){return rows.filter(r=>Object.entries(filters).every(([k,v])=>v==='all'||r[k]===v));}
export function summarize(rows){
 const samples=rows.flatMap(r=>r.samples);
 return {count:rows.length,n:samples.length,avg:mean(samples),pass:pass(samples),flagged:rows.filter(b=>issues(b).some(x=>x!=='Fully reserved')).length,
 available:rows.reduce((s,b)=>s+b.available,0),reserved:rows.reduce((s,b)=>s+b.reserved,0),free:rows.reduce((s,b)=>s+b.available-b.reserved,0)};
}
export function groups(rows,key){return [...new Set(rows.map(r=>r[key]))].sort().map(name=>({name,...summarize(rows.filter(r=>r[key]===name))}));}
export function recurring(rows){const map={};for(const b of rows)if(mean(b.samples)<TARGET){let key=b.farm+' · '+b.variety;(map[key]??=[]).push(b.id)}return Object.entries(map).filter(([,ids])=>ids.length>=2).map(([name,ids])=>({name,ids})).sort((a,b)=>b.ids.length-a.ids.length)}
export function overdue(c){return c.status!=='Closed'&&c.due<today}
export function csv(rows,fields){
 const quote=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
 return [fields.map(x=>quote(x[0])).join(','),...rows.map(r=>fields.map(([k,f])=>quote(f?f(r):r[k])).join(','))].join('\r\n');
}
