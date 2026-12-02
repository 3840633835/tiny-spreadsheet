import f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[V,N,U,H,F,Y,C]=['#VALUE!','#N/A','#NUM!','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(c=>({e:c}));
const E=v=>v?.e,Q=x=>isFinite(x)?x:U;
const A=v=>typeof v=='number'||typeof v=='boolean'?+v:v===null?0:E(v)?v:(m=/^\s*([+-]?[\d.eE+-]+)\s*(%?)\s*$/.exec(v))&&+m[1]===+m[1]?m[2]?+m[1]/100:+m[1]:V;
const B=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const G=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:({true:true,false:false}[v.toLowerCase()]??V);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>[0,'',false][R(v)];
const L=(a,b)=>{a??=z(b);b??=z(a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
let M,FF,m;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
const ts=[...s.matchAll(/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g)];let i=0;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a,t=ts[i];
if('+-'.includes(t[5])){i++;a=[3,t[5],ex(6)]}
else if(t[1]){a=[0,+t[1]];i++}
else if(t[2]){a=[0,t[2].slice(1,-1).replace(/""/g,'"')];i++}
else if(t[3]){const[x,y]=t[3].replace(/\$/g,'').split(':'),u=at(x),w=y?at(y):u;a=[1,u[0],u[1],w[0],w[1],y?0:1];i++}
else if(t[4]){const w=t[4].toUpperCase();i++;if(ts[i]?.[5]==='('){const b=[];for(i++;ts[i]?.[5]!==')';ts[i]?.[5]===','&&i++)b.push(ex(1));i++;a=[2,w,b]}else a=w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[5,w]}
else{i++;a=ex(1);i++}
for(;ts[i]?.[5]==='%';i++)a=[3,'%',a];
while(PR[ts[i]?.[5]]>=p){const o=ts[i++][5];a=[4,o,a,ex(PR[o]+1)]}
return a};
return ex(1)}
const h=(n,S)=>{const k=n[0];
if(k===1)S.push(...FF.filter(f=>f.c>=n[1]&&f.c<=n[3]&&f.r>=n[2]&&f.r<=n[4]));
if(k===4)h(n[2],S),h(n[3],S);
if(k===2)n[2].forEach(a=>h(a,S));
if(k===3)h(n[2],S)};
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f||x.C)return x.C?C:x.v;x.v??=u(x.a)??0;return x.v};
const D=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o};
const J=a=>{const o=[];for(const n of a)for(const v of n[0]===1?D(n):[A(u(n))])if(E(v))return v;else if(v===+v)o.push(v);return o};
const d=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x!==null&&!E(x)&&R(x)===R(v)){const o=L(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}k++}return f};
const W=(a,b,c)=>a.length>=b&&a.length<=c,Z=a=>{const v=A(u(a));return E(v)?v:Math.trunc(v)};
function j(a,l){if(!W(a,1,2))return V;const t=B(u(a[0]));if(E(t))return t;const n=a[1]?Z(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function S(a,k){if(!W(a,1,1))return V;let n=A(u(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const q=x=>x.reduce((a,b)=>a+b,0);
const y=(a,f)=>{const x=J(a);return E(x)?x:f(x)};
const X={
SUM:a=>y(a,x=>Q(q(x))),
AVERAGE:a=>y(a,x=>x.length?Q(q(x)/x.length):H),
MIN:a=>y(a,x=>x.length?Math.min(...x):0),
MAX:a=>y(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(x[0]===1){for(const v of D(x))if(v===+v)n++}else{const v=u(x);if(v!==null&&!E(A(v)))n++}}return n},
IF:a=>{if(!W(a,2,3))return V;const c=G(u(a[0]));return E(c)?c:c?u(a[1]):a[2]?u(a[2]):false},
VLOOKUP:a=>{if(!W(a,3,4))return V;const v=u(a[0]);if(E(v))return v;if(v===null)return N;const q=a[1];if(q[0]!==1)return V;const c=Z(a[2]);if(E(c))return c;const p=a[3]?G(u(a[3])):true;if(E(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return F;const k=d(v,D([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?N:g(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!W(a,2,3))return V;const q=a[0];if(q[0]!==1)return V;let r=Z(a[1]);if(E(r))return r;let c=a[2]?Z(a[2]):1;if(E(c))return c;if(!a[2]&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return F;return g(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!W(a,2,3))return V;const v=u(a[0]);if(E(v))return v;if(v===null)return N;const q=a[1];if(q[0]!==1)return V;let t=a[2]?Z(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return N;const k=d(v,D(q),t);return k<0?N:k+1},
CONCAT:a=>{let s='';for(const n of a){for(const v of n[0]===1?D(n):[u(n)]){const t=B(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>j(a,1),RIGHT:a=>j(a,0),
LEN:a=>{if(!W(a,1,1))return V;const t=B(u(a[0]));return E(t)?t:t.length},
DATE:a=>{if(!W(a,3,3))return V;const p=a.map(Z);for(const x of p)if(E(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:U},
YEAR:a=>S(a,0),MONTH:a=>S(a,1),DAY:a=>S(a,2)};
function u(n){const k=n[0];
if(k===0)return n[1];
if(k===1)return n[5]?g(n[1],n[2]):V;
if(k===5)return Y;
if(k===3){const o=n[1],v=u(n[2]);if(o==='+')return v;const x=A(v);return E(x)?x:o==='%'?x/100:-x}
if(k===2){const f=X[n[1]];return f===undefined?Y:f(n[2])}
const o=n[1],a=u(n[2]),b=u(n[3]),h=o[0];
if(h==='&'){const s=B(a);if(E(s))return s;const t=B(b);return E(t)?t:s+t}
if(h==='='||h==='<'||h==='>'){if(E(a))return a;if(E(b))return b;const r=L(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=A(a);if(E(x))return x;const y=A(b);if(E(y))return y;
if(o==='+')return Q(x+y);if(o==='-')return Q(x-y);if(o==='*')return Q(x*y);
if(o==='/')return y===0?H:Q(x/y);
if(x===0)return y===0?U:y<0?H:0;
return Q(x**y)}
const T=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):(v||0)+'';
function wb(t){
M=[];for(const[,ref,s]of t.matchAll(/([A-Z][1-9]\d*)\t(.*)/g)){const[c,r]=at(ref),x={c,r,k:ref};
if(s[0]==='='){x.a=P(s.slice(1));x.f=1}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x}
FF=M.filter(x=>x.f);
for(const f of FF)h(f.a,f.d=[]);
for(const f of FF){const seen=[f],st=[...f.d];while(st.length){const w=st.pop();if(w===f){f.C=1;break}if(seen.includes(w))continue;seen.push(w);st.push(...w.d)}}
return FF.map(x=>x.k+'\t'+T(g(x.c,x.r))+'\n').join('')}
for(const id of f.readdirSync(I)){const p=O+'/'+id;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));f.chmodSync(p+'/values.txt',0o644)}
