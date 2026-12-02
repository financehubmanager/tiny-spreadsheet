import*as f from'node:fs';
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
let R=/(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let parse=src=>{
 let ts=[],m,i=0;R.lastIndex=0;
 while(m=R.exec(src))ts.push(m);
 let op=v=>ts[i]?.[5]===v;
 let prim=()=>{
  let t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1)];
  if(t[3]){let c=t[3].match(/[A-Z]/g).map(x=>x.charCodeAt(0)-64),r=t[3].match(/\d+/g).map(Number);return r.length<2?['r',c[0],r[0]]:[c[0],r[0],c[1],r[1]]}
  if(t[4]){let w=t[4];
   if(!op('('))return['l',w==='TRUE'];
   let a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(1));i++;return['f',w,a]}
  let e=ex(1);i++;return e};
 let pr=()=>{let a=op('-')?(i++,['n',pr()]):prim();for(;op('%');i++)a=['p',a];return a};
 let P='=<>&+-*/^',L='111233445';
 let ex=d=>{let a=pr(),o,p;while((o=ts[i]?.[5])&&(p=+L[P.indexOf(o[0])])>=d){i++;a=['b',o,a,ex(p+1)]}return a};
 return ex(1)};
let H=v=>{throw v.e?v:{e:v}};
let NT=/^\s*(\d+)\s*(%?)\s*$/;
let N=v=>typeof v=='number'?v:v==null?0:v.e?H(v):typeof v=='boolean'?+v:(m=>m?m[1]/(m[2]?100:1):H('#VALUE!'))(NT.exec(v));
let T=v=>typeof v=='string'?v:v==null?'':v.e?H(v):v===!0?'TRUE':v===!1?'FALSE':''+(+v.toPrecision(15));
let B=v=>v===!0||v===!1?v:v&&v.e?H(v):v==null?!1:typeof v=='number'?v!==0:v==='FALSE'?!1:H('#VALUE!');
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let cm=(a,b)=>{a??=[0,'',!1][rk(b)];b??=[0,'',!1][rk(a)];let x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a-b};
let fin=x=>isFinite(x)?x:H('#NUM!');
let bin=(o,a,b)=>{
 if(o==='&')return T(a)+T(b);
 if('=<>'.includes(o[0])){if(a?.e)throw a;if(b?.e)throw b;let c=cm(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
 let x=N(a),y=N(b);
 if(o==='/')return y?fin(x/y):H('#DIV/0!');
 if(o==='^'){if(!x&&!y)H('#NUM!');let p=x**y;return p!==p?H('#NUM!'):fin(p)}
 return fin(o==='+'?x+y:o==='-'?x-y:x*y)};
let q=n=>typeof n[0]=='number'&&n;
let lk=(v,l,t)=>{let f=-1;for(let k in l){let x=l[k];if(x==null||x.e||rk(x)!==rk(v))continue;let o=cm(x,v);if(!t){if(!o)return+k}else if(o<=0)f=+k;else break}return f};
let wb=text=>{
 let cells={},fs=[];
 for(let line of text.split('\n').slice(0,-1)){
  let[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,f:ref};
  if(s[0]==='='){x.a=parse(s.slice(1));if(new RegExp('\\$?'+ref[0]+'\\$?'+ref.slice(1)+'(?![0-9])').test(s))x.v={e:'#CIRC!'};fs.push(x)}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:s&&+s==s?+s:s;
  cells[r*32+c]=x}
 let Y=new Set();
 let get=(c,r)=>{let x=cells[r*32+c];if(!x)return null;if(!x.a||x.v!=null)return x.v;if(Y.has(x))return{e:'#CIRC!'};Y.add(x);try{x.v=ev(x.a)??0}catch(e){x.v=e}Y.delete(x);return x.v};
 let cof=r=>{let o=[];for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)o.push(get(x,y));return o};
 let nums=a=>{let o=[];for(let n of a){let r=q(n);if(r){for(let v of cof(r)){if(v?.e)throw v;typeof v=='number'&&o.push(v)}}else o.push(N(ev(n)))}return o};
 let A=a=>~~N(ev(a));
 let side=(a,l)=>{let t=T(ev(a[0]));let n=a.length>1?A(a[1]):1;return l?t.slice(0,n):t.slice(-n)};
 let part=(a,k)=>{let n=N(ev(a[0]));let d=new Date(~~n*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 let G=(a,fn)=>fn(nums(a));
 let F={
 SUM:a=>G(a,x=>fin(x.reduce((s,y)=>s+y,0))),
 AVERAGE:a=>G(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):H('#DIV/0!')),
 MIN:a=>G(a,x=>x.length?Math.min(...x):0),
 MAX:a=>G(a,x=>x.length?Math.max(...x):0),
 COUNT:a=>{let n=0;for(let x of a){let r=q(x);if(r)for(let v of cof(r))n+=typeof v=='number';else{let v=ev(x);n+=typeof v=='number'||v===!0||v===!1||typeof v=='string'&&NT.test(v)}}return n},
 IF:a=>{let c=B(ev(a[0]));return c?ev(a[1]):ev(a[2])},
 VLOOKUP:a=>{let v=ev(a[0]);let r=q(a[1]);let c=A(a[2]);let p=a.length>3?B(ev(a[3])):!0;if(c<1)H('#VALUE!');if(c>r[2]-r[0]+1)H('#REF!');let k=lk(v,cof([r[0],r[1],r[0],r[3]]),p?1:0);if(k<0)H('#N/A');return get(r[0]+c-1,r[1]+k)},
 INDEX:a=>{let r=q(a[0]);let w=A(a[1]);let c=a.length>2?A(a[2]):1;if(w<1||c<1)H('#VALUE!');if(w>r[3]-r[1]+1||c>r[2]-r[0]+1)H('#REF!');return get(r[0]+c-1,r[1]+w-1)},
 MATCH:a=>{let v=ev(a[0]);let r=q(a[1]);let t=a.length>2?A(a[2]):1;if(r[3]-r[1]&&r[2]-r[0])H('#N/A');let k=lk(v,cof(r),t);if(k<0)H('#N/A');return k+1},
 CONCAT:a=>{let s='';for(let n of a){let r=q(n);for(let v of r?cof(r):[ev(n)])s+=T(v)}return s},
 LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
 LEN:a=>T(ev(a[0])).length,
 DATE:a=>{let p=a.map(A);if(p[0]<1900||p[0]>9999)H('#NUM!');return(Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5},
 YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
 let ev=n=>{let k=n[0];
  if(k==='l')return n[1];
  if(k==='r')return get(n[1],n[2]);
  if(k==='f')return(F[n[1]]||(_=>H('#NAME?')))(n[2]);
  if(k==='b')return bin(n[1],ev(n[2]),ev(n[3]));
  let x=N(ev(n[1]));return k==='n'?-x:x/100};
 return fs.map(x=>{let v=get(x.c,x.r);return x.f+'\t'+(v.e?v.e:typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':''+v)+'\n'}).join('')};
f.readdirSync(I).map(id=>{
 let p=O+'/'+id;f.mkdirSync(p,{recursive:!0});
 f.writeFileSync(p+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
