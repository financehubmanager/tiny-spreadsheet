import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const R=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
 const ts=[];let m,i=0;R.lastIndex=0;
 while(R.lastIndex<src.length&&(m=R.exec(src)))ts.push(m);
 const op=v=>ts[i]?.[5]===v;
 const prim=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1)];
  if(t[3]){const s=t[3].replaceAll('$','').split(':'),a=at(s[0]),b=at(s[1]||s[0]);return['g',a.concat(b),s.length<2]}
  if(t[4]){const w=t[4].toUpperCase();
   if(!op('('))return['l',w==='TRUE'];
   const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(1));i++;return['f',w,a]}
  const e=ex(1);i++;return e};
 const un=()=>(op('-')?['n',ts[i++][5],un()]:prim());
 const pr=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
 const P={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
 const ex=d=>{let a=pr();while(ts[i]?.[5]&&P[ts[i][5][0]]>=d){const o=ts[i++][5],p=P[o[0]];a=['b',o,a,ex(p+1)]}return a};
 return ex(1)}
const E0=Date.UTC(1899,11,30);
const err=c=>({e:c});
const NT=/^\s*(\d+(?:\.\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:v.e?v:typeof v=='boolean'?(v?1:0):(m=>m?+m[1]/(m[2]?100:1):err('#VALUE!'))(NT.exec(v));
const T=v=>typeof v=='string'?v:v==null?'':v.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v&&v.e?v:v==null?false:typeof v=='number'?v!==0:v==='TRUE'?true:v==='FALSE'?false:err('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cm=(a,b)=>{
 if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;
 if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;
 const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
 if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}
 return a<b?-1:a>b?1:0};
const fin=x=>Number.isFinite(x)?x:err('#NUM!');
function bin(o,a,b){
 if(o==='&'){const s=T(a);if(s.e)return s;const t=T(b);return t.e?t:s+t}
 if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(a&&a.e)return a;if(b&&b.e)return b;const c=cm(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
 const x=N(a);if(x.e)return x;const y=N(b);if(y.e)return y;
 if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);
 if(o==='/')return y===0?err('#DIV/0!'):fin(x/y);
 if(x===0&&y===0)return err('#NUM!');if(x===0&&y<0)return err('#DIV/0!');
 const p=Math.pow(x,y);return Number.isNaN(p)?err('#NUM!'):fin(p)}
const wh=v=>v&&v.e?v:Math.trunc(v);
const ct=(a,l,h)=>a.length>=l&&a.length<=h?0:err('#VALUE!');
const q=n=>n[0]==='g'?n[1]:null;
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||(x&&x.e)||(v&&v.e)||rk(x)!==rk(v))continue;const o=cm(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
function wb(text){
 const cells={};
 for(const line of text.split('\n')){if(!line)continue;
  const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,f:ref};
  if(s[0]==='=')x.a=parse(s.slice(1));
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:String(+s)===s?+s:s;
  cells[r*32+c]=x}
 const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return err('#CIRC!');if(x.v==null)x.v=ev(x.a)??0;return x.v};
 const cof=r=>{const o=[];for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)o.push(get(x,y));return o};
 const nums=a=>{const o=[];for(const n of a){const r=q(n);if(r){for(const v of cof(r)){if(v&&v.e)return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(v.e)return v;o.push(v)}}return o};
 const A=a=>wh(N(ev(a)));
 function side(a,l){const z=ct(a,1,2);if(z)return z;const t=T(ev(a[0]));if(t.e)return t;const n=a.length===2?A(a[1]):1;if(n.e)return n;return l?t.slice(0,n):t.slice(-n)}
 function part(a,k){const z=ct(a,1,1);if(z)return z;let n=N(ev(a[0]));if(n.e)return n;n=Math.floor(n);const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
 const F={
 SUM:a=>{const x=nums(a);return x.e?x:fin(x.reduce((s,y)=>s+y,0))},
 AVERAGE:a=>{const x=nums(a);if(x.e)return x;return x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):err('#DIV/0!')},
 MIN:a=>{const x=nums(a);return x.e?x:x.length?Math.min(...x):0},
 MAX:a=>{const x=nums(a);return x.e?x:x.length?Math.max(...x):0},
 COUNT:a=>{let n=0;for(const x of a){const r=q(x);if(r)for(const v of cof(r))n+=typeof v=='number';else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!N(v).e}}return n},
 IF:a=>{const z=ct(a,2,3);if(z)return z;const c=B(ev(a[0]));if(c&&c.e)return c;return c?ev(a[1]):ev(a[2])},
 VLOOKUP:a=>{const z=ct(a,3,4);if(z)return z;const v=ev(a[0]);if(v&&v.e)return v;if(v==null)return err('#N/A');const r=q(a[1]);if(!r)return err('#VALUE!');const c=A(a[2]);if(c.e)return c;const p=a.length===4?B(ev(a[3])):true;if(p&&p.e)return p;if(c<1)return err('#VALUE!');if(c>r[2]-r[0]+1)return err('#REF!');const k=lk(v,cof([r[0],r[1],r[0],r[3]]),p?1:0);return k<0?err('#N/A'):get(r[0]+c-1,r[1]+k)},
 INDEX:a=>{const z=ct(a,2,3);if(z)return z;const r=q(a[0]);if(!r)return err('#VALUE!');let w=A(a[1]);if(w.e)return w;let c=1;if(a.length===3){c=A(a[2]);if(c.e)return c}if(w<1||c<1)return err('#VALUE!');if(w>r[3]-r[1]+1||c>r[2]-r[0]+1)return err('#REF!');return get(r[0]+c-1,r[1]+w-1)},
 MATCH:a=>{const z=ct(a,2,3);if(z)return z;const v=ev(a[0]);if(v&&v.e)return v;if(v==null)return err('#N/A');const r=q(a[1]);if(!r)return err('#VALUE!');let t=1;if(a.length===3){t=A(a[2]);if(t.e)return t;t=Math.sign(t)}if(r[1]!==r[3]&&r[0]!==r[2])return err('#N/A');const k=lk(v,cof(r),t);return k<0?err('#N/A'):k+1},
 CONCAT:a=>{let s='';for(const n of a){const r=q(n);for(const v of r?cof(r):[ev(n)]){const t=T(v);if(t.e)return t;s+=t}}return s},
 LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
 LEN:a=>{const z=ct(a,1,1);if(z)return z;const t=T(ev(a[0]));return t.e?t:t.length},
 DATE:a=>{const z=ct(a,3,3);if(z)return z;const p=a.map(A);for(const x of p)if(x.e)return x;const[y,m,d]=p;if(y<1900||y>9999)return err('#NUM!');const mo=y*12+m-1,yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,1)-E0)/864e5+d-1;return s},
 YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
 function ev(n){const k=n[0];
  if(k==='l')return n[1];
  if(k==='g')return n[2]?get(n[1][0],n[1][1]):err('#VALUE!');
  if(k==='n'){const x=N(ev(n[2]));return x.e?x:-x}
  if(k==='p'){const x=N(ev(n[1]));return x.e?x:x/100}
  if(k==='f'){const f=F[n[1]];return f?f(n[2]):err('#NAME?')}
  return bin(n[1],ev(n[2]),ev(n[3]))}
 const fs=Object.values(cells).filter(x=>x.a),circ=new Set();
 const rs=f=>{const o=[];const w=n=>{if(n[0]==='g')o.push(n[1]);else for(const a of n[0]==='f'?n[2]:n[0]==='p'?[n[1]]:[n[2],n[3]])if(a)w(a)};w(f.a);return o};
 const cyc=(f,t,s=new Set([t]))=>{const R=rs(f);for(const g of fs.filter(g=>R.some(r=>g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3]))){if(g===t)return 1;if(!s.has(g)){s.add(g);if(cyc(g,t,s))return 1}}return 0};
 for(const f of fs)if(cyc(f,f))circ.add(f);
 const fmt=v=>v==null?'0':v.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v);
 return fs.map(x=>x.f+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort()){
 const p=O+'/'+id;mkdirSync(p,{recursive:true});
 writeFileSync(p+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
