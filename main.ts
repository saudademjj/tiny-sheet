import{readdirSync as D,readFileSync as R,mkdirSync as M,writeFileSync as W}from'fs'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
const[DV,VA,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}))
const Z=-2209161600000,X=2958465
const ty=v=>typeof v
const rk=v=>'nsb'.indexOf(ty(v)[0])
const fin=x=>isFinite(x)?x:NU
const N=(v,m)=>ty(v)=='number'?v:v===null?0:v.e?v:ty(v)=='boolean'?+v:(m=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?m[5]?m[1]/100:+m[1]:VA
const S=v=>ty(v)=='string'?v:v===null?'':v.e?v:ty(v)=='boolean'?(v+'').toUpperCase():String(+v.toPrecision(15))
const Bo=v=>ty(v)=='boolean'||v?.e?v:v===null?!1:ty(v)=='number'?v!=0:(v=v.toUpperCase())=='TRUE'||(v=='FALSE'?!1:VA)
const Wh=v=>(v=N(v)).e?v:Math.trunc(v)
const Or=(a,b)=>{if(a===null)a=b===null?0:[0,'',!1][rk(b)];if(b===null)b=[0,'',!1][rk(a)];const p=rk(a),q=rk(b);if(p-q)return p-q;if(p==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const Lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(rk(x)==rk(v)){const o=Or(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}k++}return f}
let C,F,T,i,dps
const ch=(c,r)=>String.fromCharCode(64+c)+r
const V=n=>{const x=C[n];return x?x.f?x.z?CI:x.v??=x.f()??0:x.v:null}
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(ch(c,r)));return o}
const ns=a=>{const o=[];for(const f of a)if(f.q){for(const v of cs(f.q)){if(v?.e)return v;ty(v)=='number'&&o.push(v)}}else{const v=N(f());if(v.e)return v;o.push(v)}return o}
const cnt=(a,l,h)=>a.length<l||a.length>h
const sm=a=>a.reduce((s,x)=>s+x,0)
const sd=(a,l)=>{if(cnt(a,1,2))return VA;const t=S(a[0]());if(t.e)return t;const n=a[1]?Wh(a[1]()):1;if(n.e)return n;return n<0?VA:l?t.slice(0,n):n?t.slice(-n):''}
const pt=(a,k)=>{if(cnt(a,1,1))return VA;let n=N(a[0]());if(n.e)return n;n=Math.floor(n);if(n<61||n>X)return NU;const d=new Date(Z+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={
SUM:a=>(a=ns(a)).e?a:fin(sm(a)),
AVERAGE:a=>(a=ns(a)).e?a:a.length?fin(sm(a)/a.length):DV,
MIN:a=>(a=ns(a)).e?a:a.length?Math.min(...a):0,
MAX:a=>(a=ns(a)).e?a:a.length?Math.max(...a):0,
COUNT:a=>{let n=0;for(const f of a)if(f.q)for(const v of cs(f.q))n+=ty(v)=='number';else{const v=f();n+=ty(v)=='number'||ty(v)=='boolean'||ty(v)=='string'&&!N(v).e}return n},
IF:a=>{if(cnt(a,2,3))return VA;const c=Bo(a[0]());return c.e?c:c?a[1]():a[2]?a[2]():!1},
VLOOKUP:a=>{if(cnt(a,3,4))return VA;const v=a[0]();if(v?.e)return v;if(v===null)return NA;const q=a[1].q;if(!q)return VA;const c=Wh(a[2]());if(c.e)return c;const x=a[3]?Bo(a[3]()):!0;if(x.e)return x;if(c<1)return VA;if(c>q[2]-q[0]+1)return RF;const k=Lk(v,cs([q[0],q[1],q[0],q[3]]),x?1:0);return k<0?NA:V(ch(q[0]+c-1,q[1]+k))},
INDEX:a=>{if(cnt(a,2,3))return VA;const q=a[0].q;if(!q)return VA;let r=Wh(a[1]()),c=1;if(r.e)return r;if(a[2]){c=Wh(a[2]());if(c.e)return c}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return VA;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return V(ch(q[0]+c-1,q[1]+r-1))},
MATCH:a=>{if(cnt(a,2,3))return VA;const v=a[0]();if(v?.e)return v;if(v===null)return NA;const q=a[1].q;if(!q)return VA;let t=1;if(a[2]){t=Wh(a[2]());if(t.e)return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=Lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const f of a)for(const v of f.q?cs(f.q):[f()]){const t=S(v);if(t.e)return t;s+=t}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>cnt(a,1,1)?VA:(a=S(a[0]())).e?a:a.length,
DATE:a=>{if(cnt(a,3,3))return VA;const p=[];for(const f of a){const x=Wh(f());if(x.e)return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=(Date.UTC(y,m-1,d)-Z)/864e5;return s!=s?isFinite(m)?NU:s:s<61||s>X?NU:s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)}
const bi=(o,a,b)=>{if(o=='&'){a=S(a);if(a.e)return a;b=S(b);return b.e?b:a+b}
if('=<>'.includes(o[0])){if(a?.e)return a;if(b?.e)return b;const c=Or(a,b);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
a=N(a);if(a.e)return a;b=N(b);if(b.e)return b
return o=='+'?fin(a+b):o=='-'?fin(a-b):o=='*'?fin(a*b):o=='/'?b?fin(a/b):DV:!a&&!b?NU:!a&&b<0?DV:(a=a**b)!=a?NU:fin(a)}
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g
const op=()=>T[i]?.[5]
const mk=(o,l,r)=>()=>bi(o,l(),r())
const lv=(nx,os)=>()=>{let a=nx(),o;while(os.includes(o=op()))i++,a=mk(o,a,nx());return a}
const pr=()=>{const m=T[i++];let v,f
if(m[1]){v=+m[1];return()=>v}
if(m[2]){v=m[2].slice(1,-1).replaceAll('""','"');return()=>v}
if(m[3]){const[p,q=p]=m[3].replaceAll('$','').split(':'),a=p.charCodeAt(0)-64,b=+p.slice(1),c=q.charCodeAt(0)-64,d=+q.slice(1)
f=m[3].includes(':')?()=>VA:()=>V(p);dps.push(f.q=[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)]);return f}
if(m[4]){v=m[4].toUpperCase();if(op()=='('){i++;const a=[];if(op()!=')'){a.push(cm());while(op()==',')i++,a.push(cm())}i++;f=FN[v];return f?()=>f(a):()=>NM}
return v=='TRUE'?()=>!0:v=='FALSE'?()=>!1:()=>NM}
f=cm();i++;return f}
const un=()=>{const o=op();if(o=='-'||o=='+'){i++;const a=un();return o=='+'?()=>a():()=>{const x=N(a());return x.e?x:x?-x:0}}return pr()}
const pc=()=>{let a=un();while(op()=='%'){i++;const b=a;a=()=>{const x=N(b());return x.e?x:x/100}}return a}
const pw=lv(pc,'^'),ml=lv(pw,'*/'),ad=lv(ml,'+-'),ct=lv(ad,'&'),cm=lv(ct,'<>=<=')
for(const id of D(I)){C={};F=[]
for(const l of R(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue
const[n,s]=l.split('\t'),x=C[n]={c:n.charCodeAt(0)-64,r:+n.slice(1),n}
if(s[0]=='='){T=[...s.slice(1).matchAll(RE)];i=0;dps=x.d=[];x.f=cm();F.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
for(const x of F)x.N=F.filter(z=>x.d.some(q=>z.c>=q[0]&&z.c<=q[2]&&z.r>=q[1]&&z.r<=q[3]))
for(const x of F){const st=[...x.N],sn=new Set;while(st.length){const y=st.pop();if(y==x){x.z=1;break}sn.has(y)||(sn.add(y),st.push(...y.N))}}
M(O+'/'+id,{recursive:!0})
W(O+'/'+id+'/values.txt',F.map(x=>{const v=V(x.n);return x.n+'\t'+(v.e||(ty(v)=='string'?JSON.stringify(v):ty(v)=='boolean'?(v+'').toUpperCase():String(v)))+'\n'}).join(''))}
