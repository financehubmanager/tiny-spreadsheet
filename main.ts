import*as f from'node:fs';
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
let R=/(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w+)|([<>=]{1,2}|[-+*/^&%(),]))/y;
let at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let parse=src=>{
 let ts=[],m,i=0;R.lastIndex=0;
 while(m=R.exec(src))ts.push(m);
 let op=v=>ts[i]?.[5]===v;
 let prim=()=>{
  let t=ts[i++];
  if(t[1]||t[2])return t[1]||t[2];
  if(t[3]){let p=t[3].replaceAll('$','').split(':'),a=at(p[0]);return p[1]?`G(${a},${at(p[1])})`:`V(${a})`}
  if(t[4]){let w=t[4];
   if(!op('('))return w==='TRUE'?'!0':w==='FALSE'?'!1':`Q('#NAME?')`;
   let a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(1));i++;
   return w==='IF'?`(B(${a[0]})?${a[1]}:${a[2]})`:F[w]?`F.${w}([${a}])`:`Q('#NAME?')`}
  let s=ex(1);i++;return`(${s})`};
 let pr=()=>{let a=op('-')?(i++,`-N(${pr()})`):prim();for(;op('%');i++)a=`N(${a})/100`;return a};
 let P='=<>&+-*/^',L='111233445';
 let ex=d=>{let a=pr(),o,p;while((o=ts[i]?.[5])&&(p=+L[P.indexOf(o[0])])>=d){i++;let b=ex(p+1);a='+*-'.includes(o)?`N(${a})${o}N(${b})`:o==='&'?`T(${a})+T(${b})`:o==='/'?`N(${a})/(N(${b})||Q('#DIV/0!'))`:o==='^'?`P(N(${a}),N(${b}))`:`C(${a},${b})${o==='='?'==0':o==='<>'?'!=0':o+'0'}`}return a};
 return ex(1)};
let Q=c=>{throw c};
let N=v=>typeof v=='number'?v:v==null?0:v.e?Q(v.e):typeof v=='boolean'?+v:(s=>{let n=+s.replace('%','');return s&&n==n?n/(s.includes('%')?100:1):Q('#VALUE!')})(v.trim());
let T=v=>typeof v=='string'?v:v==null?'':v.e?Q(v.e):v===!0?'TRUE':v===!1?'FALSE':''+(+v.toPrecision(15));
let B=v=>v===!0||v===!1?v:v==null?!1:v.e?Q(v.e):typeof v=='number'?v!==0:v==='FALSE'?!1:Q('#VALUE!');
let rk=v=>v===+v?0:v?.toLowerCase?1:2;
let C=(a,b)=>{if(a?.e)Q(a.e);if(b?.e)Q(b.e);a??=[0,'',!1][rk(b)];b??=[0,'',!1][rk(a)];let x=rk(a),y=rk(b);return x!==y?x-y:x===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a-b};
let P=(x,y)=>{if(!x&&y<=0)Q(y?'#DIV/0!':'#NUM!');let p=x**y;if(p!=p|!isFinite(p))Q('#NUM!');return p};
let lk=(v,l,t,s=1)=>{let f=-1;for(let k=0;k<l.length;k+=s){let x=l[k];if(x==null||x.e||rk(x)!==rk(v))continue;let o=C(x,v);if(!t){if(!o)return k}else if(o<=0)f=k;else break}return f};
let U=a=>{let o=[];for(let x of a)for(let v of x?.q?x:[N(x)]){if(v?.e)Q(v.e);v===+v&&o.push(v)}return o};
let A=a=>~~N(a);
let S=a=>U(a).reduce((s,x)=>s+x,0);
let E=(a,h)=>{let x=U(a);return x.length?Math[h](...x):0};
let side=(a,l)=>{let t=T(a[0]),n=A(a[1]??1);return l?t.slice(0,n):t.slice(-n)};
let part=(a,k)=>{let d=new Date((~~N(a[0])-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
let cells,Y;
let V=(c,r)=>{let x=cells[r*32+c];if(!x)return null;if(!x.j||x.v!=null)return x.v;if(Y.has(x))return{e:'#CIRC!'};Y.add(x);try{x.v=eval(x.j)??0}catch(e){x.v={e:''+e}}Y.delete(x);return x.v};
let G=(a,b,c,d)=>{let o=[];for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)o.push(V(x,y));return o.q=[a,b,c,d],o};
let F={
 SUM:a=>S(a),
 AVERAGE:a=>{let x=U(a);return x.length?S(a)/x.length:Q('#DIV/0!')},
 MIN:a=>E(a,'min'),MAX:a=>E(a,'max'),
 COUNT:a=>{let n=0;for(let x of a){if(x?.q)for(let v of x)n+=v===+v;else if(x!=null){try{N(x);n++}catch{}}}return n},
 VLOOKUP:a=>{let v=a[0];if(v?.e)Q(v.e);if(v==null)Q('#N/A');let t=a[1],W=t.q[2]-t.q[0]+1,c=A(a[2]),p=B(a[3]??!0);if(c<1)Q('#VALUE!');if(c>W)Q('#REF!');let k=lk(v,t,p?1:0,W);if(k<0)Q('#N/A');return t[k+c-1]},
 INDEX:a=>{let t=a[0],W=t.q[2]-t.q[0]+1,H=t.q[3]-t.q[1]+1,w=A(a[1]),c=A(a[2]??1);if(w<1||c<1)Q('#VALUE!');if(w>H||c>W)Q('#REF!');return t[(w-1)*W+c-1]},
 MATCH:a=>{let v=a[0];if(v?.e)Q(v.e);if(v==null)Q('#N/A');let r=a[1],t=A(a[2]??1),k=lk(v,r,t);if(k<0)Q('#N/A');return k+1},
 CONCAT:a=>{let s='';for(let x of a)for(let v of x?.q?x:[x])s+=T(v);return s},
 LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
 LEN:a=>T(a[0]).length,
 DATE:a=>{let[y,m,d]=a.map(A);if(y<1900|y>9999)Q('#NUM!');return Date.UTC(y,m-1,d)/864e5+25569},
 YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
let wb=text=>{
 cells={};Y=new Set();let fs=[];
 for(let line of text.split('\n').slice(0,-1)){
  let[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,f:ref};
  if(s[0]==='='){x.j=parse(s.slice(1));if(new RegExp('\\$?'+ref[0]+'\\$?'+ref.slice(1)+'(?![0-9])').test(s))x.v={e:'#CIRC!'};fs.push(x)}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:s&&+s==s?+s:s;
  cells[r*32+c]=x}
 return fs.map(x=>{let v=V(x.c,x.r);return x.f+'\t'+(v.e?v.e:typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':''+v)+'\n'}).join('')};
f.readdirSync(I).map(id=>{
 let p=O+'/'+id;f.mkdirSync(p,{recursive:!0});
 f.writeFileSync(p+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
