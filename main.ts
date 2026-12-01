import{readdirSync as a,readFileSync as b,mkdirSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',Y='#VALUE!',J='#N/A',Q='#NUM!',H='#DIV/0!',U=Date.UTC(1899,11,30);
let M,s,i,cy,Eg,fc;
const Z=x=>({e:x}),p=Math.pow,f=Math.floor,u=Math.trunc;
const w=v=>{v=N(v);return v&&v.e?v:u(v)};
const N=v=>{if(v===undefined)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v&&v.e)return v;let t=v.trim(),g=0;if(t.endsWith('%')){t=t.slice(0,-1);g=1}if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t))return Z(Y);return g?+t/100:+t};
const T=v=>v===undefined?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':v&&v.e?v:String(Number(v.toPrecision(15)));
const h=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v===undefined?false:v&&v.e?v:(v=v.toLowerCase())=='true'?1:v=='false'?0:Z(Y);
const q=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const P=(x,y)=>{if(x===undefined)x=typeof y=='number'?0:typeof y=='string'?'':y===undefined?0:false;if(y===undefined)y=typeof x=='number'?0:typeof x=='string'?'':false;let m=q(x),n=q(y);if(m!=n)return m-n;if(m==1){x=x.toLowerCase();y=y.toLowerCase()}return x<y?-1:x>y?1:0};
const S=()=>{while(s[i]==' ')i++};
const R=()=>{if(s[i]=='$')i++;let w=s[i];i++;if(s[i]=='$')i++;let t='';while(s[i]>='0'&&s[i]<='9')t+=s[i++];return t?w.toUpperCase()+t:null};
const B=(q,o)=>{let l=q();for(;;){S();let z=o.find(x=>s.startsWith(x,i));if(!z)return l;i+=z.length;l=[6,z,l,q()]}};
const Cm=()=>B(Cc,['<=','>=','<>','=','<','>']),Cc=()=>B(Ad,['&']),Ad=()=>B(Mu,['+','-']),Mu=()=>B(Pw,['*','/']),Pw=()=>B(Pc,['^']);
const Pc=()=>{let n=Sg();for(;;){S();if(s[i]!='%')return n;i++;n=[7,n]}};
const Sg=()=>{S();let x=s[i];if(x=='-'||x=='+'){i++;return[5,x,Sg()]}return Pr()};
const Pr=()=>{S();let x=s[i];
if(x=='"'){i++;let o='';for(;i<s.length;i++){if(s[i]=='"'){if(s[i+1]=='"'){o+='"';i++}else{i++;break}}else o+=s[i]}return[1,o]}
if(x>='0'&&x<='9'||x=='.'){let t=i;while(s[i]>='0'&&s[i]<='9')i++;if(s[i]=='.'){i++;while(s[i]>='0'&&s[i]<='9')i++}return[0,+s.slice(t,i)]}
if(x=='('){i++;let e=Cm();S();if(s[i]==')')i++;return e}
let k=i;if(s[k]=='$')k++;let w=s[k];
if(w>='A'&&w<='Z'||w>='a'&&w<='z'){let m=k+1;if(s[m]=='$')m++;if(s[m]>='0'&&s[m]<='9'){let r=R();S();if(s[i]==':'){i++;return[4,r,R()]}return[3,r]}let v='';while(s[i]>='A'&&s[i]<='Z'||s[i]>='a'&&s[i]<='z')v+=s[i++];let u=v.toUpperCase();S();if(s[i]=='('){i++;let g=[];S();if(s[i]!=')')for(;;){g.push(Cm());S();if(s[i]==','){i++;continue}break}S();if(s[i]==')')i++;return[8,u,...g]}if(u=='TRUE')return[2,true];if(u=='FALSE')return[2,false];return[9]}
return[9]};
const E=n=>{let t=n[0];if(t<3)return n[1];if(t==9)return Z('#NAME?');if(t==3)return G(n[1]);if(t==4)return Z(Y);if(t==5){let v=E(n[2]);if(n[1]=='+')return v;v=N(v);return v&&v.e?v:v==0?0:-v}if(t==7){let v=N(E(n[1]));return v&&v.e?v:v/100}if(t==8)return F(n[1],n.slice(2));let o=n[1],a=E(n[2]);if(a&&a.e)return a;let b=E(n[3]);if(b&&b.e)return b;if(o=='&')return T(a)+T(b);if(o[0]=='<'||o[0]=='>'||o[0]=='='){let x=P(a,b);return{'=':!x,'<>':!!x,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}a=N(a);if(a&&a.e)return a;b=N(b);if(b&&b.e)return b;if(o=='/'){if(b==0)return Z(H)}else if(o=='^'){if(a==0&&b==0)return Z(Q);if(a==0&&b<0)return Z(H)}let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:p(a,b);return isFinite(r)?r:Z(Q)};
const G=r=>{let x=M.get(r);if(x===undefined)return undefined;if(typeof x!='object')return x;if(x.d)return x.v;if(cy.has(r))x.v=Z('#CIRC!');else x.v=E(x.a);x.d=1;return x.v};
const Rg=(x,y)=>{let a=x.charCodeAt(0),b=y.charCodeAt(0),c=+x.slice(1),d=+y.slice(1),e=Math.min(a,b),g=Math.max(a,b),h=Math.min(c,d),k=Math.max(c,d),o=[];for(let r=h;r<=k;r++)for(let q=e;q<=g;q++)o.push(String.fromCharCode(q)+r);return[g-e+1,k-h+1,o]};
const Dm=n=>n[0]==3?[1,1,[n[1]]]:n[0]==4?Rg(n[1],n[2]):null;
const X=n=>n[0]==3?[n[1]]:n[0]==4?Rg(n[1],n[2])[2]:null;
const S1=(g,m)=>{let s=0,n=0,l=1/0,o=-1/0,v2=v=>{s+=v;n++;if(v<l)l=v;if(v>o)o=v};for(let a of g){let x=X(a);if(x){for(let r of x){let v=G(r);if(v&&v.e)return v;if(typeof v=='number')v2(v)}}else{let v=E(a);if(v&&v.e)return v;v=N(v);if(v&&v.e)return v;v2(v)}}if(m<2&&!isFinite(s))return Z(Q);if(m==0)return s;if(m==1)return n?s/n:Z(H);if(m==2)return n?l:0;return n?o:0};
const Ct=g=>{let n=0;for(let a of g){let x=X(a);if(x){for(let r of x)if(typeof G(r)=='number')n++}else{let v=E(a);if(v&&v.e)continue;if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!N(v).e)n++}}return n};
const Cn=g=>{let o='';for(let a of g){let x=X(a);if(x){for(let r of x){let v=G(r);if(v&&v.e)return v;o+=T(v)}}else{let v=E(a);if(v&&v.e)return v;o+=T(v)}}return o};
const Lk=(v,x,t)=>{let r=-1;for(let k=0;k<x.length;k++){let c=x[k];if(c===undefined||c&&c.e||typeof c!=typeof v)continue;let d=P(c,v);if(t==0?d==0:t==1?d<=0:d>=0){r=k;if(!t)return k}else if(t)break;}return r};
const Vl=g=>{let v=E(g[0]);if(v&&v.e)return v;if(v===undefined)return Z(J);let d=Dm(g[1]);if(!d)return Z(Y);let c=w(E(g[2]));if(c&&c.e)return c;let q=g[3]?E(g[3]):true;if(q&&q.e)return q;q=h(q);if(q&&q.e)return q;if(c<1)return Z(Y);if(c>d[0])return Z('#REF!');let x=d[2].filter((_,k)=>!(k%d[0])).map(G);let k=Lk(v,x,q?1:0);if(k<0)return Z(J);return G(d[2][k*d[0]+c-1])};
const Ix=g=>{let d=Dm(g[0]);if(!d)return Z(Y);let r,y;if(g.length==2){let x=w(E(g[1]));if(x&&x.e)return x;if(d[1]==1&&d[0]>1){y=x;r=1}else{r=x;y=1}}else{r=w(E(g[1]));if(r&&r.e)return r;y=w(E(g[2]));if(y&&y.e)return y}if(r<1||y<1)return Z(Y);if(r>d[1]||y>d[0])return Z('#REF!');return G(d[2][(r-1)*d[0]+y-1])};
const Mt=g=>{let v=E(g[0]);if(v&&v.e)return v;if(v===undefined)return Z(J);let d=Dm(g[1]);if(!d)return Z(Y);let t=g[2]?w(E(g[2])):1;if(t&&t.e)return t;t=t>0?1:t<0?-1:0;if(d[0]>1&&d[1]>1)return Z(J);let k=Lk(v,d[2].map(G),t);return k<0?Z(J):k+1};
const If=g=>{let x=h(E(g[0]));if(x&&x.e)return x;return x?E(g[1]):g[2]?E(g[2]):false};
const Lr=(g,r)=>{let t=E(g[0]);if(t&&t.e)return t;t=T(t);let n=g[1]?w(E(g[1])):1;if(n&&n.e)return n;if(n<0)return Z(Y);return r?n?t.slice(t.length-n):'':t.slice(0,n)};
const Dt=g=>{let y=w(E(g[0]));if(y&&y.e)return y;let m=w(E(g[1]));if(m&&m.e)return m;let n=w(E(g[2]));if(n&&n.e)return n;if(y<1900||y>9999)return Z(Q);let s=f((Date.UTC(y,m-1,n)-U)/864e5);return s>=61&&s<=2958465?s:Z(Q)};
const Yd=(g,k)=>{let v=w(E(g[0]));if(v&&v.e)return v;if(!(v>=61&&v<=2958465))return Z(Q);let d=new Date(U+v*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()};
const Ln=g=>{let t=E(g[0]);return t&&t.e?t:T(t).length};
const W={SUM:[1,999,S1,0],AVERAGE:[1,999,S1,1],MIN:[1,999,S1,2],MAX:[1,999,S1,3],COUNT:[1,999,Ct],CONCAT:[1,999,Cn],IF:[2,3,If],VLOOKUP:[3,4,Vl],INDEX:[2,3,Ix],MATCH:[2,3,Mt],LEFT:[1,2,Lr,0],RIGHT:[1,2,Lr,1],LEN:[1,1,Ln],DATE:[3,3,Dt],YEAR:[1,1,Yd,0],MONTH:[1,1,Yd,1],DAY:[1,1,Yd,2]};
const F=(n,g)=>{let w=W[n];return w&&g.length>=w[0]&&g.length<=w[1]?w[2](g,w[3]):Z(w?Y:'#NAME?')};
const Wk=(n,o)=>{if(n[0]==3){if(fc.has(n[1]))o.add(n[1]);return}if(n[0]==4){for(let r of Rg(n[1],n[2])[2])if(fc.has(r))o.add(r);return}for(let k=1;k<n.length;k++)if(Array.isArray(n[k]))Wk(n[k],o)};
const Ed=x=>{let o=Eg.get(x);if(!o){o=new Set;Wk(M.get(x).a,o);Eg.set(x,o)}return o};
const Rc=(x,t)=>{let v=new Set([x]),q=[x];while(q.length){let y=q.pop();for(let z of Ed(y)){if(z==t)return true;if(!v.has(z)){v.add(z);q.push(z)}}}return false};
const Fm=v=>v===undefined?'0':v&&v.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':String(v);
for(let id of a(I).sort()){let ls=b(I+'/'+id+'/workbook.txt','utf8').split('\n');M=new Map;let fm=[];for(let l of ls){if(!l)continue;let t=l.indexOf('\t'),r=l.slice(0,t),x=l.slice(t+1);if(x[0]=='='){s=x.slice(1);i=0;M.set(r,{a:Cm()});fm.push(r)}else if(x[0]=="'")M.set(r,x.slice(1));else if(x=='TRUE'||x=='FALSE')M.set(r,x=='TRUE');else if(/^-?\d+(\.\d+)?$/.test(x))M.set(r,+x);else M.set(r,x)}fc=new Set(fm);Eg=new Map;cy=new Set;for(let r of fm)if(Rc(r,r))cy.add(r);let o='';for(let r of fm)o+=r+'\t'+Fm(G(r))+'\n';c(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',o)}
