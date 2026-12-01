import{readFileSync as R,readdirSync as D,mkdirSync as K,writeFileSync as W}from"node:fs";
let m,M;
const V0="#VALUE!",D0="#DIV/0!",N0="#NUM!",NA="#N/A",RF="#REF!",CI="#CIRC!",NM="#NAME?",
X=c=>({e:c}),E=v=>v&&typeof v=="object"&&"e"in v,
N=v=>typeof v=="number"?v:v===null?0:E(v)?v:typeof v=="boolean"?v?1:0:(m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+))(%?)\s*$/.exec(v))?(m[2]?+m[1]/100:+m[1]):X(V0),
S=v=>typeof v=="string"?v:v===null?"":E(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":String(+v.toPrecision(15)),
B=v=>typeof v=="boolean"?v:E(v)?v:v===null?false:typeof v=="number"?v!==0:({"TRUE":true,"FALSE":false}[v.toUpperCase()]??X(V0)),
F2=x=>Number.isFinite(x)?x:X(N0),
K2=v=>typeof v=="number"?0:typeof v=="string"?1:2,
DN=(v,w)=>v===null?(w===null?null:typeof w=="number"?0:typeof w=="string"?"":false):v,
O=(a,b)=>{a=DN(a,b);b=DN(b,a);if(a===null)return 0;let x=K2(a),y=K2(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;},
TK=s=>{s=s.trim();let o=[],r=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,g,i=0;while(i<s.length){r.lastIndex=i;g=r.exec(s);i=r.lastIndex;o.push(g[1]?["n",+g[1]]:g[2]?["s",g[2].slice(1,-1).replaceAll('""','"')]:g[3]?["r",g[3].replaceAll("$","")]:g[4]?["w",g[4].toUpperCase()]:["o",g[5]]);}return o;},
cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],
P=s=>{let t=TK(s),i=0;
const io=v=>t[i]&&t[i][0]=="o"&&t[i][1]==v,bi=(nx,op)=>()=>{let a=nx();while(t[i]&&t[i][0]=="o"&&op.includes(t[i][1])){let o=t[i++][1];a=[Bi,o,a,nx()];}return a;},
pr=()=>{let k=t[i++],h=k[0],v=k[1];
if(h=="n"||h=="s")return v;
if(h=="r"){let p=v.split(":"),a=cc(p[0]);if(!p[1])return[V,a[0],a[1],a[0],a[1]];let b=cc(p[1]);return[Rg,a[0],a[1],b[0],b[1]];}
if(h=="w"){if(io("(")){i++;let g=[];while(!io(")")){g.push(cm());if(!io(","))break;i++;}i++;let fn=F[v];return fn?[fn,g]:X(NM);}return v=="TRUE"?true:v=="FALSE"?false:X(NM);}
if(v=="("){let e=cm();i++;return e;}throw 0;},
un=()=>{if(io("-")){i++;return[Bi,"-",0,un()];}if(io("+")){i++;return un();}return pr();},
pc=()=>{let a=un();while(io("%")){i++;a=[Bi,"/",a,100];}return a;},
pw=bi(pc,"^"),pd=bi(pw,"*/"),sm=bi(pd,"+-"),cn=bi(sm,"&"),cm=bi(cn,"<><=>=");
return cm();},
V=(c,r)=>{let x=M[r*32+c];if(!x)return null;if(!x.f||"v"in x)return x.v;if(x.s)return X(CI);x.s=1;let v=Ev(x.a);x.s=0;return x.v=v;},
G=n=>Array.isArray(n)&&(n[0]===V||n[0]===Rg?n.slice(1):null),
CO=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o;},
Ns=a=>{let o=[];for(let g of a){let q=G(g);for(let v of q?CO(q):[N(Ev(g))]){if(E(v))return v;if(typeof v=="number")o.push(v);}}return o;},
L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||E(x)||K2(x)!==K2(v))continue;let o=O(x,v);if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;},
W2=v=>E(v)?v:Math.trunc(v),
IA=(a,i)=>W2(N(Ev(a[i]))),
EP=Date.UTC(1899,11,30)/864e5,
SD=(a,l)=>{let t=S(Ev(a[0]));if(E(t))return t;let n=a.length==2?IA(a,1):1;if(E(n))return n;if(n<0)return X(V0);return l?t.slice(0,n):t.slice(t.length-n);},
PA=(a,k)=>{let n=N(Ev(a[0]));if(E(n))return n;n=n|0;if(n<61||n>2958465)return X(N0);let d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];},
RS=x=>x.reduce((q,v)=>q+v,0),
MM=(a,g)=>{let x=Ns(a);if(E(x))return x;let m=x.length?x[0]:0;for(let v of x)if(g(v,m))m=v;return m;},
F={
SUM:a=>{let x=Ns(a);return E(x)?x:F2(RS(x));},
AVERAGE:a=>{let x=Ns(a);if(E(x))return x;let s=RS(x);return x.length?F2(s/x.length):X(D0);},
MIN:a=>MM(a,(v,m)=>v<m),
MAX:a=>MM(a,(v,m)=>v>m),
COUNT:a=>{let n=0;for(let g of a){let q=G(g);if(q){for(let v of CO(q))if(typeof v=="number")n++;continue;}let v=Ev(g);if(typeof v=="number")n++;else if(typeof v=="boolean")n++;else if(typeof v=="string"&&!E(N(v)))n++;}return n;},
IF:a=>{let c=B(Ev(a[0]));if(E(c))return c;return c?Ev(a[1]):a.length==3?Ev(a[2]):false;},
VLOOKUP:a=>{let v=Ev(a[0]);if(E(v))return v;if(v===null)return X(NA);let q=G(a[1]),c=IA(a,2);if(E(c))return c;let p=a.length==4?B(Ev(a[3])):true;if(E(p))return p;if(c<1||c>q[2]-q[0]+1)return X(c<1?V0:RF);let k=L(v,CO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?X(NA):V(q[0]+c-1,q[1]+k);},
INDEX:a=>{let q=G(a[0]),r=IA(a,1);if(E(r))return r;let c=1;if(a.length==3){c=IA(a,2);if(E(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return X(V0);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return X(RF);return V(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{let v=Ev(a[0]);if(E(v))return v;if(v===null)return X(NA);let q=G(a[1]),t=1;if(a.length==3){t=IA(a,2);if(E(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return X(NA);let k=L(v,CO(q),t);return k<0?X(NA):k+1;},
CONCAT:a=>{let s="";for(let g of a){let q=G(g);for(let v of q?CO(q):[Ev(g)]){let t=S(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{let t=S(Ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{let p=a.map((_,i)=>IA(a,i));for(let x of p)if(E(x))return x;if(p[0]<1900||p[0]>9999)return X(N0);let s=Date.UTC(p[0],p[1]-1,p[2])/864e5-EP;return s<61||s>2958465?X(N0):s;},
YEAR:a=>PA(a,0),MONTH:a=>PA(a,1),DAY:a=>PA(a,2)},
Bi=(o,a,b)=>{a=Ev(a);b=Ev(b);if(E(a))return a;if(E(b))return b;
if(o=="&")return S(a)+S(b);
if("<><=>=".includes(o)){let d=O(a,b);return{"=":d===0,"<>":d!==0,"<":d<0,">":d>0,"<=":d<=0,">=":d>=0}[o];}
let x=N(a),y=N(b);if(E(x))return x;if(E(y))return y;
if(o=="+"||o=="-"||o=="*")return F2(o=="+"?x+y:o=="-"?x-y:x*y);
if(o=="/")return y===0?X(D0):F2(x/y);
if(!x)return y?y<0?X(D0):0:X(N0);
let p=x**y;return p!==p?X(N0):F2(p);},
Rg=()=>X(V0),
Ev=n=>Array.isArray(n)?n[0](...n.slice(1)):n,
FM=v=>E(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v===null?"0":String(v),
IN=process.env.MAKEFUN_INPUT_DIR||"/input",OU=process.env.MAKEFUN_OUTPUT_DIR||"/output";
for(let id of D(IN).sort()){
let txt=R(IN+"/"+id+"/workbook.txt","utf8");
M=[];let FL=[];
for(let ln of txt.split("\n")){if(!ln)continue;let q=ln.split("\t"),rf=q[0],ct=q[1],c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=ct[0]==="=";
let cl={ref:rf,c,r,f,a:f?P(ct.slice(1)):null};
if(!f)cl.v=ct[0]==="'"?ct.slice(1):({"TRUE":true,"FALSE":false}[ct]??(ct===""||isNaN(+ct)?ct:+ct));
M[r*32+c]=cl;if(f)FL.push(cl);}
let out="";for(let f of FL)out+=f.ref+"\t"+FM(V(f.c,f.r))+"\n";
K(OU+"/"+id,{recursive:true});W(OU+"/"+id+"/values.txt",out);}
