import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor,U=Math.trunc;
const A='#VALUE!',B='#DIV/0!',D='#REF!',NA='#N/A',H='#CIRC!',Z='#NAME?',NC='#NUM!';
const EP=-25569;
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tok(s){const o=[],G=[,v=>['l',+v],v=>['l',v.slice(1,-1).replaceAll('""','"')],v=>['r',v.replaceAll('$','')],v=>['w',v.toUpperCase()],v=>['o',v]];let a=0,m;while(a<s.length){if(!s.slice(a).trim())break;X.lastIndex=a;if(!(m=X.exec(s)))throw 0;a=X.lastIndex;for(let g=1;g<6;g++)if(m[g]!==undefined)o.push(G[g](m[g])),g=9}return o}
function parse(s){const t=tok(s);let i=0;const op=v=>t[i]?.[0]==='o'&&t[i][1]===v;
const bin=(n,ops)=>()=>{let a=n();while(t[i]?.[0]==='o'&&ops.includes(t[i][1])){const o=t[i++][1];a=['b',o,a,n()]}return a};
const prim=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]==='l')return x;
if(x[0]==='r'){const[p,q]=x[1].split(':');const a=at(p);if(q===undefined)return['c',a[0],a[1]];const b=at(q);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[0]==='w'){if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(','))i++,a.push(cmp())}if(!op(')'))throw 0;i++;return['f',x[1],a]}if(x[1]==='TRUE'||x[1]==='FALSE')return['l',x[1]==='TRUE'];return['m',x[1]]}
if(x[1]==='('){const e=cmp();if(!op(')'))throw 0;i++;return e}throw 0};
const un=()=>{let a;if(op('-')||op('+'))a=['n',t[i++][1],un()];else a=prim();while(op('%'))a=['p',a],i++;return a};
const pw=bin(un,'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'=<><><=>=');
const e=cmp();if(i<t.length)throw 0;return e}
const ER={};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const f=x=>{if(!isFinite(x))throw NC;return x};
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);if(!m)throw A;return m[2]?+m[1]/100:+m[1]};
const T=v=>{if(typeof v==='string')return v;if(v===null)return '';if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)))};
const J=v=>{if(typeof v==='boolean')return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw A};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ord=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let CS,CC;
const V=(c,r)=>{const x=CS.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(CC.has(x))throw H;if(x.d){if(x.d<0)throw x.v;return x.v}try{const v=E(x.a);x.v=v===null?0:v;x.d=1}catch(e){x.v=e;x.d=-1;throw e}return x.v};
const S=(c,r)=>{try{return V(c,r)}catch(e){return ER}};
const Q=n=>n[0]==='g'?{c1:n[1],r1:n[2],c2:n[3],r2:n[4]}:n[0]==='c'?{c1:n[1],r1:n[2],c2:n[1],r2:n[2]}:null;
const C=(q,s)=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(s?S(c,r):V(c,r));return o};
const M=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of C(q))if(typeof v==='number')o.push(v)}else o.push(N(E(n)))}return o};
const L=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x===ER||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)z=k;else break}return z};
const nm=(n,a,b)=>{const k=n[0];if(k==='c')a.push(n);else if(k==='g')b.push(n);else if(k==='b'){nm(n[2],a,b);nm(n[3],a,b)}else if(k==='n')nm(n[2],a,b);else if(k==='p')nm(n[1],a,b);else if(k==='f')for(const x of n[2])nm(x,a,b)};
const ar=(a,l,h)=>{if(a.length<l||a.length>h)throw A};
function wb(text){const cells=new Map(),fr=[];
for(const line of text.split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),[c,r]=at(ref),x={c,r};
if(s[0]==='='){x.a=parse(s.slice(1));fr.push(ref)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(r*32+c,x)}
const Fs=[...cells.values()].filter(x=>x.a),deps=new Map();
for(const z of Fs){const a=[],b=[];nm(z.a,a,b);const o=[];
for(const s of a){const g=cells.get(s[2]*32+s[1]);if(g&&g.a)o.push(g)}
for(const q of b)for(const g of Fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.push(g);
deps.set(z,o)}
const circ=new Set();
for(const z of Fs){const st=[...deps.get(z)],sn=new Set(st);while(st.length){const w=st.pop();if(w===z){circ.add(z);break}for(const u of deps.get(w))if(!sn.has(u)){sn.add(u);st.push(u)}}}
CS=cells;CC=circ;
return fr.map(ref=>{const[c,r]=at(ref);try{return ref+'\t'+fmt(V(c,r))+'\n'}catch(e){return ref+'\t'+e+'\n'}}).join('')}
const F={
SUM:a=>f(M(a).reduce((s,y)=>s+y,0)),
AVERAGE:a=>{const x=M(a);if(!x.length)throw B;return f(x.reduce((s,y)=>s+y,0)/x.length)},
MIN:a=>{const x=M(a);return x.reduce((m,y)=>y<m?y:m,x.length?x[0]:0)},
MAX:a=>{const x=M(a);return x.reduce((m,y)=>y>m?y:m,x.length?x[0]:0)},
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of C(q,1))if(typeof v==='number')n++;continue}let v;try{v=E(x)}catch(e){continue}if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'){try{N(v);n++}catch(e){}}}return n},
IF:a=>{ar(a,2,3);return J(E(a[0]))?E(a[1]):a.length===3?E(a[2]):false},
VLOOKUP:a=>{ar(a,3,4);const v=E(a[0]);if(v===null)throw NA;const q=Q(a[1]);if(!q)throw A;const col=U(N(E(a[2])));const ap=a.length===4?J(E(a[3])):true;if(col<1)throw A;if(col>q.c2-q.c1+1)throw D;const k=L(v,C({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2},1),ap?1:0);if(k<0)throw NA;return V(q.c1+col-1,q.r1+k)},
INDEX:a=>{ar(a,2,3);const q=Q(a[0]);if(!q)throw A;let row=U(N(E(a[1])));let col=1;if(a.length===3)col=U(N(E(a[2])));else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}if(row<1||col<1)throw A;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)throw D;return V(q.c1+col-1,q.r1+row-1)},
MATCH:a=>{ar(a,2,3);const v=E(a[0]);if(v===null)throw NA;const q=Q(a[1]);if(!q)throw A;let t=1;if(a.length===3)t=Math.sign(U(N(E(a[2]))));if(q.r1!==q.r2&&q.c1!==q.c2)throw NA;const k=L(v,C(q,1),t);if(k<0)throw NA;return k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);if(q){for(const v of C(q))s+=T(v)}else s+=T(E(n))}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{ar(a,1,1);return T(E(a[0])).length},
DATE:a=>{ar(a,3,3);const[y,m,d]=a.map(x=>U(N(E(x))));if(y<1900||y>9999)throw NC;const mo=y*12+(m-1),yy=fl(mo/12),s=Date.UTC(yy,mo-yy*12,d)/864e5-EP;if(s<61||s>2958465)throw NC;return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){ar(a,1,2);const t=T(E(a[0]));const n=a.length===2?U(N(E(a[1]))):1;if(n<0)throw A;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){ar(a,1,1);const n=fl(N(E(a[0])));if(n<61||n>2958465)throw NC;const t=new Date((n+EP)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function E(n){const k=n[0];
if(k==='l')return n[1];
if(k==='c')return V(n[1],n[2]);
if(k==='g')throw A;
if(k==='m')throw Z;
if(k==='n'){if(n[1]==='+')return E(n[2]);const x=N(E(n[2]));return x===0?0:-x}
if(k==='p')return N(E(n[1]))/100;
if(k==='f'){const g=F[n[1]];if(!g)throw Z;return g(n[2])}
return bin(n[1],E(n[2]),E(n[3]))}
function bin(op,a,b){
if(op==='&')return T(a)+T(b);
if('<>=<><=>='.includes(op)){const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=N(a),y=N(b);
if(op==='+')return f(x+y);if(op==='-')return f(x-y);if(op==='*')return f(x*y);
if(op==='/'){if(y===0)throw B;return f(x/y)}
if(x===0&&y===0)throw NC;if(x===0&&y<0)throw B;const p=Math.pow(x,y);if(Number.isNaN(p))throw NC;return f(p)}
const fmt=v=>typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):String(v===0?0:v);
for(const id of d(I).sort()){k(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',wb(r(I+'/'+id+'/workbook.txt','utf8')))}
