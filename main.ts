import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,D='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),E=i=>({e:D[i]}),K=v=>v?.e,X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,A=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function W(s){
const N=v=>{if(typeof v=='number'||v===null)return v??0;if(K(v))return v;if(typeof v=='boolean')return+v;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m===null?E(1):m[2]==='%'?+m[1]/100:+m[1]},
T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(K(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(+v.toPrecision(15))},
L=v=>{if(typeof v=='boolean')return v;if(K(v))return v;if(v===null)return false;if(typeof v=='number')return!!v;let u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E(1)},
h=v=>K(v)?v:Math.trunc(v),g=x=>isFinite(x)?x:E(5),
y=v=>typeof v=='number'?0:typeof v=='string'?1:2,
z=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=[0,'',false][y(b)];else b=[0,'',false][y(a)]}let c=y(a),e=y(b);if(c!==e)return c<e?-1:1;if(c===1){let q=a.toLowerCase(),w=b.toLowerCase();return q<w?-1:q>w?1:0}return a<b?-1:a>b?1:0},
S=(a,b)=>a!==null&&b!==null&&!K(a)&&!K(b)&&y(a)===y(b),
V=(c,r)=>{let x=m[r*32+c];if(x===undefined)return null;if(!x.f)return x.v;if(x.c)return E(6);if(x.v===undefined)x.v=x.t()??0;return x.v},
b=(o,a,B)=>{if(o==='&'){let s=T(a),t=T(B);return K(s)?s:K(t)?t:s+t}if(/[=<>]/.test(o)){if(K(a))return a;if(K(B))return B;let q=z(a,B);return o==='='?q===0:o==='<>'?q!==0:o==='<'?q<0:o==='>'?q>0:o==='<='?q<=0:q>=0}let x=N(a);if(K(x))return x;let y=N(B);if(K(y))return y;if(o==='^'){if(x===0)return y?y<0?E(0):0:E(5);let p=x**y;return p!==p?E(5):g(p)}if(o==='/')return y===0?E(0):g(x/y);return g(o==='+'?x+y:o==='-'?x-y:x*y)},
G=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o},
u=a=>{let o=[];for(let x of a){let q=x.q;if(q){for(let v of G(q)){if(K(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(x());if(K(v))return v;o.push(v)}}return o},
k=(v,l,t)=>{let p=-1,j=-1;for(let x of l){j++;if(!S(x,v))continue;let o=z(x,v);if(t===0){if(o===0)return j}else if(t===1?o<=0:o>=0)p=j;else break}return p},
H=(l,h,f)=>(a,...x)=>a.length<l||a.length>h?E(1):f(a,...x),
v=H(1,2,(a,l)=>{let t=T(a[0]());if(K(t))return t;let n=a.length===2?h(N(a[1]())):1;if(K(n))return n;if(n<0)return E(1);return l?t.slice(0,n):n===0?'':t.slice(-n)}),
p=H(1,1,(a,i)=>{let n=N(a[0]());if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(5);return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[i]}),
F={
SUM:a=>{let x=u(a);if(K(x))return x;return g(x.reduce((p,q)=>p+q,0))},
AVERAGE:a=>{let x=u(a);if(K(x))return x;if(x.length===0)return E(0);return g(x.reduce((p,q)=>p+q,0)/x.length)},
MIN:a=>{let x=u(a);if(K(x))return x;return x.length?Math.min(...x):0},
MAX:a=>{let x=u(a);if(K(x))return x;return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let x of a){let q=x.q;if(q){for(let v of G(q))if(typeof v=='number')n++}else{let v=x();if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!K(N(v))))n++}}return n},
IF:H(2,3,a=>{let c=L(a[0]());if(K(c))return c;return c?a[1]():a.length===3?a[2]():false}),
VLOOKUP:H(3,4,a=>{let v=a[0]();if(K(v))return v;if(v===null)return E(4);let q=a[1].q;if(!q)return E(1);let n=h(N(a[2]()));if(K(n))return n;let o=a.length===4?L(a[3]()):true;if(K(o))return o;if(n<1)return E(1);if(n>q[2]-q[0]+1)return E(2);let j=k(v,G([q[0],q[1],q[0],q[3]]),o?1:0);if(j<0)return E(4);return V(q[0]+n-1,q[1]+j)}),
INDEX:H(2,3,a=>{let q=a[0].q;if(!q)return E(1);let r=h(N(a[1]()));if(K(r))return r;let n=1;if(a.length===3){n=h(N(a[2]()));if(K(n))return n}else if(q[1]===q[3]&&q[2]>q[0]){n=r;r=1}if(r<1||n<1)return E(1);if(r>q[3]-q[1]+1||n>q[2]-q[0]+1)return E(2);return V(q[0]+n-1,q[1]+r-1)}),
MATCH:H(2,3,a=>{let v=a[0]();if(K(v))return v;if(v===null)return E(4);let q=a[1].q;if(!q)return E(1);let t=1;if(a.length===3){t=h(N(a[2]()));if(K(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(4);let j=k(v,G(q),t);return j<0?E(4):j+1}),
CONCAT:a=>{let s='';for(let x of a){let q=x.q;for(let v of q?G(q):[x()]){let t=T(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>v(a,1),RIGHT:a=>v(a,0),
LEN:H(1,1,a=>{let t=T(a[0]());return K(t)?t:t.length}),
DATE:H(3,3,a=>{let o=a.map(x=>h(N(x()))),e=o.find(K);if(e)return e;let[y,m,n]=o;if(y<1900||y>9999)return E(5);let mo=y*12+(m-1),yy=Math.floor(mo/12);if(yy<1900)return E(5);let s=Date.UTC(yy,mo-yy*12,1)/864e5+(n-1)+25569;if(!(s>=61&&s<=2958465))return E(5);return s}),
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)},
J=src=>{
let t=[],mm,i=0,p=0,r
for(;p<src.length;){
if(!src.slice(p).trim())break
X.lastIndex=p;mm=X.exec(src);if(!mm)throw 0;p=X.lastIndex
let k=1;for(;mm[k]===undefined;k++);
t.push([k,k<2?+mm[1]:k<3?mm[2].slice(1,-1).replace(/""/g,'"'):k<4?mm[3].replace(/\$/g,''):k<5?mm[4].toUpperCase():mm[5]])
}
const o=v=>t[i]&&t[i][0]===5&&t[i][1]===v,
e=v=>{if(!o(v))throw 0;i++},
B=(n,x)=>()=>{let a=n();for(;t[i]&&t[i][0]===5&&x.includes(t[i][1]);){let q=t[i++][1],l=a,r=n();a=()=>b(q,l(),r())}return a},
P=()=>{
let g=t[i++]
if(!g)throw 0
if(g[0]<3)return()=>g[1]
if(g[0]===3){
let[v,w]=g[1].split(':'),[c,r]=A(v)
if(w===undefined){d.push(r*32+c);let fn=()=>V(c,r);fn.q=[c,r,c,r];return fn}
let[e,q]=A(w),c1=Math.min(c,e),r1=Math.min(r,q),c2=Math.max(c,e),r2=Math.max(r,q)
for(let n=r1;n<=r2;n++)for(let o=c1;o<=c2;o++)d.push(n*32+o)
let fn=()=>E(1);fn.q=[c1,r1,c2,r2];return fn
}
if(g[0]===4){
if(o('(')){i++;let a=[];if(!o(')')){a.push(cm());for(;o(',');){i++;a.push(cm())}}e(')');let fn=F[g[1]];return fn?()=>fn(a):()=>E(3)}
return()=>g[1]==='TRUE'?true:g[1]==='FALSE'?false:E(3)
}
let a=cm();e(')');return a
},
U=()=>{if(o('-')||o('+')){let q=t[i++][1],a=U();return q==='+'?a:()=>{let x=N(a());return K(x)?x:-x}}return P()},
Q=()=>{let a=U();for(;o('%');){i++;let l=a;a=()=>{let x=N(l());return K(x)?x:x/100}}return a},
pw=B(Q,'^'),mu=B(pw,'*/'),ad=B(mu,'+-'),ct=B(ad,'&'),cm=B(ct,'=<><><=>=')
r=cm();if(t[i])throw 0;return r
},
fmt=v=>K(v)?v.e:typeof v=='string'?'"'+v+'"':typeof v=='number'?String(v):v?'TRUE':'FALSE'
let m={},R=[],d=[]
for(let line of s.split('\n')){
if(!line)continue
let[ref,v]=line.split('\t')
let[c,r]=A(ref),x={}
if(v[0]==='='){d=[];x.f=1;x.t=J(v.slice(1));x.d=d;R.push(ref)}
else x.v=v[0]==="'"?v.slice(1):v==='TRUE'||v==='FALSE'?v==='TRUE':v!==''&&+v==v?+v:v
m[r*32+c]=x
}
for(let k in m){k=+k;let x=m[k];if(!x.f)continue;let seen=new Set(),st=[...x.d];for(;st.length;){let w=st.pop();if(w===k){x.c=1;break}if(seen.has(w)||!m[w]?.f)continue;seen.add(w);st.push(...m[w].d)}}
return R.map(r=>r+'\t'+fmt(V(...A(r)))+'\n').join('')
}
for(let id of fs.readdirSync(I)){let p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
