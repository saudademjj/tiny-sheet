f=require('fs');[D,V,R,M,A,U,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split` `.map(e=>({e}))
k=v=>'nsb'.indexOf((typeof v)[0])
N=v=>v?.e?v:v?.big?(v=/%$/.test(v)?v.slice(0,-1)/100:+v)==v?v:V:+v
S=v=>v?.e||(v??='').big?v:v.toFixed?''+ +v.toPrecision(15):v?'TRUE':'FALSE'
B=v=>v?.big?{TRUE:!0,FALSE:!1}[v.toUpperCase()]??V:v?.e?v:!!v
O=(a,b,p=k(a??b),q=k(b??a))=>p-q||(p==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))
L=(v,l,t,g=-1,o)=>(l.some((x,j)=>k(x)==k(v)&&(o=O(x,v),t?o>0||(g=j,0):!o&&(g=j,1))),g)
K=n=>n.charCodeAt()*100+ +n.slice(1)
P=([a,b],o=[],r=a%100,j)=>{for(;r<=b%100;r++)for(j=a-a%100;j<=b;j+=100)o.push(j+r);return o}
G=n=>(n=c[n])?.f?n.z?C:n.v??=n.f()??0:n?.v
J=q=>P(q).map(G)
Fl=(a,g=v=>v)=>a.flatMap(x=>x.q?J(x.q):[g(x())])
Q=a=>(a=Fl(a,N)).find(v=>v?.e)||a.filter(v=>!k(v))
Y=a=>a.reduce((s,x)=>s+x,0)
q=g=>a=>(a=Q(a)).e?a:g(a)
H=(a,i,s=a[0]())=>s.e?s:+new Date((s-25569)*864e5).toISOString().split(/\D/)[i]
F={SUM:q(Y),AVERAGE:q(a=>a.length?Y(a)/a.length:D),MIN:q(a=>Math.min(...a)),MAX:q(a=>Math.max(...a)),
COUNT:a=>Fl(a,N).filter(v=>!k(v)).length,
IF:(a,c=B(a[0]()))=>c.e?c:a[c?1:2](),
VLOOKUP:([v,t,c,p],[a,b]=t.q,j)=>(v=v())?.e?v:(c=c())>(b-a)/100+1?R:(j=L(v,J([a,a-a%100+b%100]),!p||p()))<0?A:G(a+c*100-100+j),
INDEX:([t,r,c],[a,b]=t.q)=>(r=r()).e?r:r<1?V:r>b%100-a%100+1?R:G(a+r-1+(c?c()-1:0)*100),
MATCH:([v,t,p])=>(v=v())?.e?v:(v=L(v,J(t.q),!p))<0?A:v+1,
CONCAT:a=>(a=Fl(a).map(S)).find(v=>v.e)||a.join``,
LEFT:([t,n])=>(t=S(t())).e?t:t.slice(0,n()),
RIGHT:([t,n])=>(t=S(t())).e?t:t.slice(-(n?n():1)),
LEN:([t])=>(t=S(t())).e?t:t.length,
DATE:([y,m,d])=>(y=y())<1900?U:Date.UTC(y,m()-1,d())/864e5+25569,
YEAR:a=>H(a,0),MONTH:a=>H(a,1),DAY:a=>H(a,2)}
Z=(o,a,b)=>o=='&'?(a=S(a)).e?a:(b=S(b)).e?b:a+b:o<'?'&o>';'?a?.e?a:b?.e?b:o.includes('<<=>>'[O(a,b)+2]):(a=N(a)).e?a:(b=N(b)).e?b:{'+':a+b,'-':a-b,'*':a*b,'/':b?a/b:D}[o]??(a||b?(a**=b)==a?a:U:U)
X=(o,l,r)=>()=>Z(o,l(),r())
I=v=>()=>v
E=(m=0,a=u(),o,p)=>{for(;(p='=<>&  +- */ ^'.indexOf((o=T[i])?.[0])/3)>=m;)i++,a=X(o,a,E(-~p));return a}
w=(b,s)=>(v=N(b()))=>v.e?v:s?v/100:-v
r=(t,[p,q=p]=t.replace(/\$/g,'').split`:`,a=K(p),g=()=>G(a))=>(d.push(...P(g.q=[a,K(q)])),g)
y=(t,a=[],g=F[t])=>{for(;T[i++]!=')';)a.push(E());return g?()=>g(a):()=>M}
u=(t=T[i++],a)=>{a=t=='-'?w(u()):t=='('?(a=E(),i++,a):t[0]=='"'?I(t.slice(1,-1)):t>-1?I(+t):/\d/.test(t)?r(t):T[i]=='('?y(t):I(t=='TRUE');for(;T[i]=='%';i++)a=w(a,1);return a}
W=(x,s,v,g)=>x.d.some(n=>(g=c[n])?.f&&(g==s||!v.has(g)&&v.add(g)&&W(g,s,v)))
for(id of f.readdirSync('/input')){c={};z=[]
for(l of(f.readFileSync(`/input/${id}/workbook.txt`)+'').split`\n`)if(l){[n,s]=l.split`\t`;x=c[K(n)]={n}
s[0]=='='?(T=s.slice(1).match(/"[^"]*"|[\w.$:]+|[<>][=>]?|./g),i=0,x.d=d=[],x.f=E(),z.push(x)):x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s!='FALSE'&&(s==+s?+s:s)}
for(x of z)x.z=W(x,x,new Set)
f.mkdirSync(o=`/output/${id}`);f.writeFileSync(o+'/values.txt',z.map(x=>`${x.n}\t${(v=G(K(x.n))).e||(v.big?`"${v}"`:v.toFixed?v:v?'TRUE':'FALSE')}\n`).join``)}
