// Los dos pasos por debajo de la vía del tren: avinguda de la Mar (CV-5002) y ronda de Bernat Alinyó.
// Trazado: OpenStreetMap. Muros, rampas y profundidades: LiDAR del IGN (2015) en el de la Mar y MDT de 5 m más ortofoto PNOA en el de la Ronda (lista en CREDITOS.md).
// El firme, la luz, los acabados y el interior de los tramos cubiertos son inventados.
(()=>{
const B0=-.13,sua=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},li=(a,b,t)=>a+(b-a)*t,mz=(p,q,t)=>[li(p[0],q[0],t),li(p[1],q[1],t)],dis=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
// --- planta. Cada paso es una lista de secciones con los puntos de sus bordes de izquierda a derecha según se va de sur a norte
const O=[59.55,448.11],pS=(s,w)=>[O[0]+.852*s+.523*w,O[1]-.523*s+.852*w];
const MAR=[...[46.5,41,36,24,12,0].map(s=>[pS(s,0),pS(s,4.75),pS(s,7.4)]),
  [[50.6,455.7],[54,459.1],[55.9,460.9]],[[44.9,463.2],[49.2,465.2],[51.6,466.3]],[[42.35,471.1],[47,472],[49.5,472.5]],[[41.8,481],[46.2,481],[48.6,481]],
  [[42.8,495.9],[46.4,493.6],[48.85,491.8]],[[43.7,503],[47.5,503],[50.2,503]],[[46.6,526],[50.65,526],[53.2,526]],[[48.1,535.6],[52.3,535.2],[54.9,535]],[[49.9,547.3],[54.35,546.6],[57,546.2]]];
const RON=[[[275.6,219],[285.3,217.6]],[[278,230.6],[288,231]],[[282.4,248.9],[291.3,250]],[[287.5,263.5],[295.8,263.5]],[[290.4,272],[298.4,271.6]],[[297.1,296.6],[305,293.7]],
  [[301.7,311.1],[308.9,308.9]],[[307,327.3],[314,324.5]],[[316.6,347.7],[323.4,344.3]],[[329.5,367.7],[335.8,364.6]],[[335.3,379.5],[341.8,376.8]],[[341.3,392.4],[348,389.6]],[[345.5,402],[352.2,398.6]],[[354.5,420],[361.3,416.4]],[[364,440],[371,436.6]],[[367.2,446.6],[374.3,443.2]]];
// curva suave por las secciones, con una cada «paso» metros. Devuelve además en qué punto cae cada sección dada
function curva(K,paso,recta){const n=K.length,m=K[0].length,cen=K.map(k=>mz(k[0],k[m-1],.5)),d=cen.map((c,i)=>i?dis(c,cen[i-1]):0),E=[],ini=[];
  for(let i=0;i<n;i++){ini.push(E.length);if(i===n-1){E.push(K[i].map(p=>[...p]));break}const N=Math.max(1,Math.round(d[i+1]/paso));for(let j=0;j<N;j++){const t=j/N,L=d[i+1];E.push(K[i].map((p,c)=>[0,1].map(e=>{const v=k=>K[k][c][e];if(recta)return li(v(i),v(i+1),t);
    const T=k=>k===0?(v(1)-v(0))/d[1]:k===n-1?(v(k)-v(k-1))/d[k]:((v(k)-v(k-1))/d[k]*d[k+1]+(v(k+1)-v(k))/d[k+1]*d[k])/(d[k]+d[k+1]),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*v(i)+(t3-2*t2+t)*L*T(i)+(3*t2-2*t3)*v(i+1)+(t3-t2)*L*T(i+1)})))}}
  return{E,ini}}
// perfil: tramos rectos con los cambios de rasante redondeados
const perfil=(Z,r=3)=>s=>{const f=x=>{if(x<=Z[0][0])return Z[0][1];for(let i=1;i<Z.length;i++)if(x<=Z[i][0])return li(Z[i-1][1],Z[i][1],(x-Z[i-1][0])/(Z[i][0]-Z[i-1][0]));return Z[Z.length-1][1]};let a=0;for(let k=-3;k<=3;k++)a+=f(s+k*r/3);return a/7};
const largo=(E,a,b)=>{const s=[0];for(let i=1;i<E.length;i++)s.push(s[i-1]+dis(mz(E[i-1][a],E[i-1][b],.5),mz(E[i][a],E[i][b],.5)));return s};
// --- andenes de peatones de la Ronda: rampa en zigzag a cada lado, al oeste de la calzada
const loc=(q,e,n)=>(s,w)=>[q[0]+e[0]*s+n[0]*w,q[1]+e[1]*s+n[1]*w],zS=loc([289.4,286.2],[-.258,-.966],[.966,-.258]),zN=loc([330.2,382.4],[.444,.896],[.896,-.444]);
const PEA=[[zS(12.7,2),[290.4,272.8]],[zS(0,2),[293.65,284.9]],[[294.5,297.4],[296.75,296.7]],[[299.2,311.9],[301.4,311.2]],[[304.6,328.3],[306.7,327.4]],[[314.3,348.8],[316.3,347.8]],[[326.35,369.4],[329.2,367.85]],[zN(0,2.1),[335.2,380]],[zN(12.2,2.1),[340.4,391]]];
// --- escaleras al paso de la Mar: al sur, pegada a la valla (en la realidad cae 1 m más hacia la vía); al norte, junto al balasto
const vS=(t,w)=>[51.6+.8545*t-.5194*w,466.83-.5194*t-.8545*w],vN=(t,w)=>[57.3-.857*t+.515*w,479.6+.515*t+.857*w];
const C=[]; // caminos bajo rasante: {n,tipo,E:[[izq,der]…],s,y,cub:[de,a] tramo cubierto,te: techo}
const camino=(n,tipo,E,y,cub,te,op={})=>{const s=largo(E,0,1);const c={n,tipo,E,s,y:s.map((v,i)=>typeof y==='function'?y(v,i):y[i]),cub,te,...op};c.L=s[s.length-1];C.push(c);return c};
const TEM=-.75,TER=-.62;let KM,KP;
{const{E,ini}=curva(MAR,2),s=largo(E,0,1),zc=perfil([[0,-.125],[3,-.125],[8,-.5],[46.5,-4],[52,-4.17],[92,-4.17],[97.3,-4.05],[143,-.42],[147.1,-.125]]),zp=perfil([[10.5,-.125],[13.5,-.125],[17,-.35],[46.5,-3.15],[52,-3.4],[92,-3.4],[97.3,-3.3],[125,-.3],[125.8,-.125]]);
  KM=ini;camino('mar','calz',E.map(e=>[e[0],e[1]]),s.map(zc),[ini[5],ini[10]],TEM);const a=ini[2],b=ini[12];camino('marp','peat',E.slice(a,b+1).map(e=>[e[1],e[2]]),s.slice(a,b+1).map(zp),[ini[5]-a,ini[10]-a],TEM);
  const es=(n,f,L,L2,w,yf)=>{const K=[];for(let i=0;i<=10;i++)K.push([f(L*i/10,0),f(L*i/10,w)]);for(let i=1;i<=3;i++)K.push([f(L+(L2-L)*i/3,0),f(L+(L2-L)*i/3,w)]);K.push([f(L2+1.6,0),f(L2+1.6,w)]);camino(n,'esc',K,v=>v<=L?-.115-2.835*v/L:v>L2+.1?yf-.035:li(-2.95,yf,(v-L)/(L2-L)),[10,14],TEM,{ne:18,le:L})};
  es('escn',vN,5.9,10.35,1.9,-3.4);es('escs',(t,w)=>vS(12.6-t,2.15-w),6.6,12.1,1.75,-3.4)}
{const{E,ini}=curva(RON,2),s=largo(E,0,1);camino('ron','calz',E,s.map(perfil([[0,-.125],[3,-.125],[10,-.5],[79.7,-4.95],[86,-5.15],[152,-5.15],[157.9,-5],[238,-.4],[242.3,-.125]])),[ini[5],ini[9]],TER);
  const p=curva(PEA,2);KP=p.ini;
  // el borde de fuera del andén va siempre a 30 cm del de la calzada: es el grueso del muro
  const pega=q=>{let m=1e9,r=q;for(let i=1;i<E.length;i++){const a=E[i-1][0],b=E[i][0],l=dis(a,b),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,t=Math.max(0,Math.min(l,(q[0]-a[0])*u+(q[1]-a[1])*v)),x=a[0]+u*t,y=a[1]+v*t,d=Math.hypot(q[0]-x,q[1]-y);if(d<m){m=d;r=[x-v*.3,y+u*.3]}}return r};for(const e of p.E)e[1]=pega(e[1]);
  const q=largo(p.E,0,1),L=q[q.length-1],m0=q[p.ini[2]],m1=q[p.ini[6]];camino('ronp','peat',p.E,q.map(perfil([[0,-1.35],[m0,-3.4],[m0+5,-3.5],[m1-5,-3.5],[m1,-3.4],[L,-1.35]],2)),[p.ini[2],p.ini[6]],TER);
  const re=(n,f,l,w,d,wd)=>{const K=[];for(let i=0;i<=6;i++)K.push([f(l*i/6,0),f(l*i/6,w)]);camino(n,'peat',K,perfil([[0,.006],[1.5,0],[l-1,-1.35],[l,-1.35]],1.5),null,TER);camino(n+'d','peat',[[f(l,0),pega(f(l,wd[0]))],[f(l+d,0),pega(f(l+d,wd[1]))]],[-1.35,-1.35],null,TER)};
  re('zs',zS,12.7,1.8,2,[4.35,4.35]);re('zn',zN,12.2,1.9,2,[5.05,5.05])}
// --- huecos: lo que hay que quitar del suelo. Polígonos convexos, 15 cm más anchos que el paso (los tapa la coronación del muro)
const H=[],hue=(P,q)=>{const x=P.map(p=>p[0]),y=P.map(p=>p[1]);H.push({P,b:[Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)],q})};
for(const c of C){const T=c.cub?[[0,c.cub[0]],[c.cub[1],c.E.length-1]]:[[0,c.E.length-1]],G=.15;for(let[a,b]of T){if(c.tipo==='esc'&&a)continue;const N=Math.max(1,Math.round((c.s[b]-c.s[a])/9)),I=[];for(let k=0;k<=N;k++){const v=c.s[a]+(c.s[b]-c.s[a])*k/N;let j=a;while(j<b&&c.s[j]<v-.8)j++;if(k===N)j=b;if(!I.includes(j))I.push(j)}
  const an=(i)=>{const[p,q]=c.E[i],l=dis(p,q),u=[(q[0]-p[0])/l*G,(q[1]-p[1])/l*G];return[[p[0]-u[0],p[1]-u[1]],[q[0]+u[0],q[1]+u[1]]]};for(let k=1;k<I.length;k++){const A=an(I[k-1]),B=an(I[k]);hue([A[0],A[1],B[1],B[0]],c.n)}}}
const enP=(P,x,y,m=0)=>{for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],l=dis(a,b)||1;if(((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/l<-m)return false}return true};
const hueco=(x,y,m=0)=>{for(const h of H)if(x>h.b[0]-m&&x<h.b[1]+m&&y>h.b[2]-m&&y<h.b[3]+m&&enP(h.P,x,y,m))return h;return null};
for(const h of H){let a=0;h.P.forEach((p,i)=>{const q=h.P[(i+1)%4];a+=p[0]*q[1]-q[0]*p[1]});if(a<0)h.P.reverse()}
const por={};for(const c of C)por[c.n]=c;
// --- qué hay bajo un punto: rejilla de 4 m con los cuadros de cada camino
const RJ=new Map,ck=(x,y)=>Math.floor(x/4)*4096+Math.floor(y/4);
for(const c of C)for(let i=1;i<c.E.length;i++){const P=[c.E[i-1][0],c.E[i-1][1],c.E[i][1],c.E[i][0]],x=P.map(p=>p[0]),y=P.map(p=>p[1]);let a=0;P.forEach((p,k)=>{const q=P[(k+1)%4];a+=p[0]*q[1]-q[0]*p[1]});const q={c,i,P:a<0?[...P].reverse():P};
  for(let X=Math.floor(Math.min(...x)/4);X<=Math.floor(Math.max(...x)/4);X++)for(let Y=Math.floor(Math.min(...y)/4);Y<=Math.floor(Math.max(...y)/4);Y++){const k=X*4096+Y;RJ.has(k)||RJ.set(k,[]);RJ.get(k).push(q)}}
const recta=(a,b,x,y)=>Math.abs((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/(dis(a,b)||1);
function bajo(x,y,m=.02){const r=[];for(const q of RJ.get(ck(x,y))||[]){if(!enP(q.P,x,y,m)||r.some(e=>e.c===q.c))continue;const{c,i}=q,a=recta(...c.E[i-1],x,y),b=recta(...c.E[i],x,y),t=a/(a+b||1);r.push({c,y:li(c.y[i-1],c.y[i],t),cub:!!c.cub&&i>c.cub[0]&&i<=c.cub[1],s:li(c.s[i-1],c.s[i],t)})}return r}
const ZO=[[35,415,110,555],[262,205,385,455]],zona=(x,y)=>ZO.some(z=>x>z[0]&&x<z[2]&&y>z[1]&&y<z[3]);
const HON=-1.2; // por debajo de esto se va por dentro
function elige(x,y,z){let m=null,d=1e9;for(const e of bajo(x,y)){if(e.cub&&!(z<HON))continue;const k=z===undefined?0:Math.abs(e.y-B0-z);if(k<d){d=k;m=e}}return m&&{...m,d}}
function nivel(x,y,z){if(!zona(x,y))return;const e=elige(x,y,z);if(e){if(z!==undefined&&e.d>.6)return null;return e.y-B0}
  if(z===undefined)return;if(z<-.5)return null;if((z<0||z>0&&z<.15)&&hueco(x,y,3))return 0}
function alza(x,y,z){if(!zona(x,y))return null;const e=elige(x,y,z);if(e&&(z===undefined||e.d<1.2))return{y:e.y,m:e.c.tipo==='calz'?'asfalto':'acera'};return z<-.5?{y:z+B0,m:'asfalto'}:null}
const borde=(x,y)=>zona(x,y)&&bajo(x,y).length?-1:9;
const donde=(x,y)=>{const h=zona(x,y)&&hueco(x,y);return h?h.q[0]==='r'||h.q[0]==='z'?'Ronda de Bernat Alinyó':'Avinguda de la Mar':null};
// techo que tiene encima quien va por dentro (lo mira la cámara del coche)
window.__techo=(x,y,z)=>{if(!(z<HON)||!zona(x,y))return;let t;for(const e of bajo(x,y,.3))if(e.cub)t=Math.min(t??9,e.c.te);return t};

// --- quita del suelo del pueblo lo que cae dentro de los huecos, cortando los triángulos por su borde
const HB=H.reduce((o,h)=>[Math.min(o[0],h.b[0]),Math.max(o[1],h.b[1]),Math.min(o[2],h.b[2]),Math.max(o[3],h.b[3])],[1e9,-1e9,1e9,-1e9]);
const area=D=>{let a=0;for(let i=0;i<D.length;i++){const p=D[i],q=D[(i+1)%D.length];a+=p.x*q.y-q.x*p.y}return D.length>2?Math.abs(a)/2:0};
// valor en bruto de un atributo, tal como está en la memoria: en el móvil los hay entrelazados y de coma flotante de 16 bits
const bruto=(q,j,k)=>q.data?q.data.array[j*q.data.stride+q.offset+k]:q.array[j*q.itemSize+k];
// el código de cada vértice se calcula al necesitarlo y se guarda por bloque: en el móvil cientos de mallas comparten uno de más de un millón de vértices, y cada una pinta solo su tramo del índice (drawRange)
let COD=new Map;
function recorta(m){const T=window.__comun.three,g0=m.userData.sinHueco||m.geometry,ix=g0.index?.array,p=g0.attributes.position;if(!(p?.data||p)?.array)return 0;const n0=g0.drawRange.start,n1=Math.min(ix?ix.length:p.count,n0+g0.drawRange.count),n=n1-n0,W=m.matrixWorld.elements,A=Object.values(g0.attributes),cen=[W[0]===1&&W[5]===1&&W[10]===1,W[12],W[13],W[14]];if(!cen[0]&&n>60)return 0;
  // descarte rápido, que la escena tiene millones de triángulos: primero la malla entera (si no comparte vértices con otras) y luego cada vértice, una sola vez.
  // 1 oeste · 2 este · 4 sur · 8 norte de los huecos; 16 demasiado alto o hondo para ser suelo
  const nu=p.count;if(nu<=n){if(!g0.boundingSphere)g0.computeBoundingSphere();const es=g0.boundingSphere.clone().applyMatrix4(m.matrixWorld),er=es.radius;if(es.center.x+er<HB[0]||es.center.x-er>HB[1]||-es.center.z+er<HB[2]||-es.center.z-er>HB[3])return 0}
  const cl=m.matrixWorld.elements.join();let ca=COD.get(p);if(!ca||ca.cl!==cl)COD.set(p,ca={cl,cod:new Uint8Array(nu)});const cod=ca.cod,vt=new T.Vector3;
  const co=j=>{if(cod[j])return cod[j];vt.fromBufferAttribute(p,j).applyMatrix4(m.matrixWorld);const x=vt.x,y=-vt.z,z=vt.y;return cod[j]=32|(x<HB[0]?1:x>HB[1]?2:0)|(y<HB[2]?4:y>HB[3]?8:0)|(z>.05||z<-4.6?16:0)}
  const pasa=(a,b,c)=>{a=co(a);b=co(b);c=co(c);return!(a&b&c&15)&&!((a|b|c)&16)};
  let hay=false;for(let i=n0;i<n1&&!hay;i+=3)hay=ix?pasa(ix[i],ix[i+1],ix[i+2]):pasa(i,i+1,i+2);if(!hay)return 0;
  const v=new T.Vector3,X=j=>{v.fromBufferAttribute(p,j).applyMatrix4(m.matrixWorld);return[v.x,-v.z,v.y]},I=[],nv=[];let nue=p.count,toca=0;
  const mete=(a,b,t)=>{nv.push(A.map(q=>{const r=[];for(let k=0;k<q.itemSize;k++)r.push(li(a.v(q,k),b.v(q,k),t));return r}));const id=nue++,d=nv[nv.length-1];return{x:li(a.x,b.x,t),y:li(a.y,b.y,t),id,v:(q,k)=>d[A.indexOf(q)][k]}};
  for(let i=n0;i<n1;i+=3){const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;if(!pasa(a,b,c)){I.push(a,b,c);continue}
    const J=[a,b,c],P=J.map(X);
    const bx=[Math.min(P[0][0],P[1][0],P[2][0]),Math.max(P[0][0],P[1][0],P[2][0]),Math.min(P[0][1],P[1][1],P[2][1]),Math.max(P[0][1],P[1][1],P[2][1])];let L=null,cor=false;
    for(const h of H){if(bx[0]>h.b[1]||bx[1]<h.b[0]||bx[2]>h.b[3]||bx[3]<h.b[2])continue;L=L||[J.map((j,k)=>({x:P[k][0],y:P[k][1],id:j,v:(q,c)=>bruto(q,j,c)}))];const S=[];
      for(const D0 of L){let D=D0;const F=[];for(let k=0;k<4&&D.length>2;k++){const a=h.P[k],b=h.P[(k+1)%4],l=dis(a,b),f=D.map(e=>((b[0]-a[0])*(e.y-a[1])-(b[1]-a[1])*(e.x-a[0]))/l),de=[],fu=[];
          D.forEach((e,r)=>{const o=(r+1)%D.length,fa=f[r],fb=f[o];if(fa>=0)de.push(e);if(fa<=0)fu.push(e);if(fa*fb<0){const w=mete(e,D[o],fa/(fa-fb));de.push(w);fu.push(w)}});if(fu.length>2)F.push(fu);D=de}
        if(area(D)>1e-5){toca++;cor=true;S.push(...F.filter(q=>area(q)>1e-7))}else S.push(D0)}
      L=S}
    if(cor){for(const D of L)for(let k=1;k<D.length-1;k++)I.push(D[0].id,D[k].id,D[k+1].id)}else I.push(...J)}
  if(!toca)return 0;const g=new T.BufferGeometry;Object.entries(g0.attributes).forEach(([k,q],c)=>{const f=q.data?.array||q.array,a=new f.constructor(nue*q.itemSize);if(q.data)for(let j=0;j<p.count;j++)for(let e=0;e<q.itemSize;e++)a[j*q.itemSize+e]=bruto(q,j,e);else a.set(f.subarray(0,p.count*q.itemSize));nv.forEach((d,j)=>{for(let e=0;e<q.itemSize;e++)a[(p.count+j)*q.itemSize+e]=d[c][e]});const r=new T.BufferAttribute(a,q.itemSize,q.normalized);r.gpuType=q.gpuType;if(q.isFloat16BufferAttribute||q.data?.isFloat16BufferAttribute)r.isFloat16BufferAttribute=true;g.setAttribute(k,r)});
  g.setIndex(new T.BufferAttribute(new Uint32Array(I),1));g0.boundingSphere||g0.computeBoundingSphere();g.boundingSphere=g0.boundingSphere.clone();m.userData.sinHueco=g0;m.geometry=g;return toca}

// --- sombreado: un solo material para toda la obra. e = (luz de fuera que llega, luz de las lámparas, acabado: 0 hormigón, 1 asfalto, 2 liso, 3 baldosa)
const RU=`float tuh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float tur(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(tuh(i),tuh(i+vec2(1,0)),f.x),mix(tuh(i+vec2(0,1)),tuh(i+vec2(1,1)),f.x),f.y);}
float tuj(float x,float w,float f){float d=abs(fract(x+.5)-.5);return(1.-smoothstep(w,w+f,d))*min(1.,2.*w/f+.12);}`;
const COL={hor:[.40,.385,.355],cor:[.56,.545,.51],asf:[.150,.142,.135],bla:[.62,.61,.58],bal:[.36,.335,.30],rail:[.30,.33,.33],rojo:[.50,.025,.03],luz:[1,.95,.86],tie:[.42,.33,.20],tec:[.34,.33,.31]};
async function crea({es,movil,J,pausa=()=>{}}){
  const T=window.__comun.three,G=new T.Group;G.name='tunels';const col={seg:[],circ:[]};
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,envMapIntensity:.8,side:T.FrontSide});mat.shadowSide=T.DoubleSide;mat.customProgramCacheKey=()=>'tunels';
  mat.onBeforeCompile=s=>{s.vertexShader='attribute vec3 e;varying vec3 vTe;varying vec2 vTu;varying vec3 vTw;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTe=e;vTu=uv;vTw=position;');
    s.fragmentShader='varying vec3 vTe;varying vec2 vTu;varying vec3 vTw;vec3 tuE;float tuR=.9;\n'+s.fragmentShader.replace('#include <common>','#include <common>\n'+RU).replace('#include <color_fragment>',`#include <color_fragment>
   {vec3 k=diffuseColor.rgb;vec2 u=vTu,w=vec2(vTw.x,-vTw.z);float f=max(fwidth(u.x)+fwidth(u.y),.0015),ce=1.-smoothstep(.01,.09,f),le=1.-smoothstep(.1,.6,f);
    if(vTe.z<.5){ // hormigón encofrado: juntas de los paneles, taladros, chorretones y grano
     float ju=max(tuj(u.x/2.4,.004,f/2.4),tuj(u.y/1.25,.006,f/1.25))*le;vec2 q=vec2(floor(u.x/2.4),floor(u.y/1.25)),h=(fract(vec2(u.x/1.2+.5,u.y/1.25+.5))-.5)*vec2(1.2,1.25);
     k*=.90+.16*(tuh(q+7.)-.5)+.22*(tur(u*vec2(.45,.7))-.3)+.12*(tur(u*vec2(5.,1.1))-.5)*le+.10*(tur(u*23.)-.5)*ce;k*=1.-.26*smoothstep(.55,.85,tur(vec2(u.x*2.3,u.y*.22+9.)))*le;k*=1.-.38*ju;k*=1.-.45*(1.-smoothstep(.013,.019+f,length(h)))*ce;}
    else if(vTe.z<1.5){k*=mix(1.,.55+.9*tuh(floor(w*85.)),(1.-smoothstep(.006,.04,f))*.55);k*=.86+.18*tur(w*.5)+.14*tur(w*3.1);tuR=.93;}
    else if(vTe.z<2.5){tuR=.6;}
    else{vec2 g=u/.4;float ju=max(tuj(g.x,.008,f/.4),tuj(g.y,.008,f/.4))*le;k*=(.90+.2*(tuh(floor(g+.5))-.5)*le+.16*(tur(w*.7)-.5)+.1*(tur(w*30.)-.5)*ce)*(1.-.4*ju);}
    tuE=k*vTe.y*vec3(1.,.95,.86);diffuseColor.rgb=k*vTe.x;}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=tuR;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=tuE;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectSpecular*=vTe.x;')};
  const mPin=new T.MeshStandardMaterial({roughness:.6,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  // --- caras
  const nuevo=()=>({p:[],n:[],u:[],c:[],e:[],i:[]});let B;const ob={mar:nuevo(),ron:nuevo()};
  // cuadro a-b-c-d (puntos [x,y,altura]) que mira hacia N; col y e, uno para todos o uno por esquina
  const cara=(P,N,U,k,E)=>{const b=B.p.length/3,[a,c,d]=[P[0],P[1],P[2]],e=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;let s=(n[0]*N[0]+n[1]*N[1]+n[2]*N[2])<0?-1:1;n=n.map(v=>v/l*s);
    P.forEach((q,i)=>{B.p.push(q[0],q[2],-q[1]);B.n.push(n[0],n[2],-n[1]);B.u.push(...U[i]);B.c.push(...k);B.e.push(...(Array.isArray(E[0])?E[i]:E))});for(let i=1;i<P.length-1;i++)s>0?B.i.push(b,b+i,b+i+1):B.i.push(b,b+i+1,b+i)};
  const caja=(a,b,g,z0,z1,k,E,cab=true)=>{const l=dis(a,b)||1,u=[(b[0]-a[0])/l,(b[1]-a[1])/l],w=[-u[1]*g/2,u[0]*g/2],za=Array.isArray(z0)?z0:[z0,z0],zb=Array.isArray(z1)?z1:[z1,z1],Q=[[a[0]-w[0],a[1]-w[1],0],[b[0]-w[0],b[1]-w[1],1],[b[0]+w[0],b[1]+w[1],1],[a[0]+w[0],a[1]+w[1],0]],P=(q,z)=>[q[0],q[1],z[q[2]]];
    const U=[[0,0],[l,0],[l,.3],[0,.3]];cara(Q.map(q=>P(q,zb)),[0,0,1],U,k,E);cara(Q.map(q=>P(q,za)),[0,0,-1],U,k,E);for(const[i,j,n]of[[0,1,[-w[0],-w[1],0]],[3,2,w.concat(0)],...(cab?[[0,3,[-u[0],-u[1],0]],[1,2,u.concat(0)]]:[])])cara([P(Q[i],za),P(Q[j],za),P(Q[j],zb),P(Q[i],zb)],n,U,k,E)};
  // luz a lo largo de un camino: fuera entera; dentro se apaga en 10 m y quedan las lámparas, una cada 6 m
  const luz=(c,s)=>{if(!c.cub)return[1,0];const a=c.s[c.cub[0]],b=c.s[c.cub[1]],d=c.tipo==='esc'?s-a:Math.min(s-a,b-s);if(d<0)return[1,0];const k=1-.93*sua(0,9,d);return[k,.62*sua(-1,7,d)*(c.tipo==='esc'?1:.80+.20*Math.cos(s/6*2*Math.PI))]};
  const at=(p,q,d)=>{const l=dis(p,q)||1;return[p[0]+(q[0]-p[0])*d/l,p[1]+(q[1]-p[1])*d/l]};
  // --- firmes y techos
  const TV={mar:[.32,0],marp:[0,.32],ron:[.15,.32],ronp:[.32,.15]}; // cuánto se mete el techo en cada muro
  const firme=c=>{const dob=c.n==='ron';let u0=0;for(let i=1;i<c.E.length;i++){const AL=(p,q,k)=>k?p.map((e,j)=>at(e,q[j],-.3)):p,A=AL(c.E[i-1],c.E[i],i===1&&!/d$|ronp/.test(c.n)),D=AL(c.E[i],c.E[i-1],i===c.E.length-1&&/^mar|^ron$/.test(c.n)),wa=dis(...A),wd=dis(...D),ya=c.y[i-1],yd=c.y[i],sa=c.s[i-1],sd=c.s[i],ea=luz(c,sa),ed=luz(c,sd);
      const banda=(f0,f1,k,t,h=0)=>{const x=(W,f)=>typeof f==='function'?f(W):f<0?W+f:f,hh=(s)=>h*Math.min(1,Math.min(s,c.L-s)/1.5),q=[[...at(...A,x(wa,f0)),ya+hh(sa)],[...at(...A,x(wa,f1)),ya+hh(sa)],[...at(...D,x(wd,f1)),yd+hh(sd)],[...at(...D,x(wd,f0)),yd+hh(sd)]];cara(q,[0,0,1],[[x(wa,f0),sa],[x(wa,f1),sa],[x(wd,f1),sd],[x(wd,f0),sd]],k,[[...ea,t],[...ea,t],[...ed,t],[...ed,t]])};
      if(c.tipo==='calz'){const bi=(s,f)=>{const x=(W,E)=>[...at(...E,s>0?f:W-f)];const n=[A[1][0]-A[0][0],A[1][1]-A[0][1],0].map(v=>v*s),h=t=>.12*Math.min(1,Math.min(t,c.L-t)/1.5),a=x(wa,A),d=x(wd,D);cara([[...a,ya-.02],[...d,yd-.02],[...d,yd+h(sd)],[...a,ya+h(sa)]],n,[[sa,0],[sd,0],[sd,.12],[sa,.12]],COL.cor,[[...ea,2],[...ed,2],[...ed,2],[...ea,2]])};
        banda(0,.3,COL.cor,2,.12);bi(1,.3);banda(.3,.52,COL.asf,1);banda(.52,.64,COL.bla,2);
        if(dob){const e0=W=>W/2-.06,e1=W=>W/2+.06;banda(.64,e0,COL.asf,1);banda(e0,e1,COL.bla,2);banda(e1,-.64,COL.asf,1)}else banda(.64,-.64,COL.asf,1);
        banda(-.64,-.52,COL.bla,2);banda(-.52,-.3,COL.asf,1);bi(-1,.3);banda(-.3,-1e-9,COL.cor,2,.12)}
      else if(c.tipo==='peat')banda(0,-1e-9,COL.bal,3);else if(sd>c.le+.01)banda(0,-1e-9,COL.bal,3);
      if(c.cub&&i>c.cub[0]&&i<=c.cub[1]){const t=c.te-(c.tipo==='esc'?.012:0),o=(E,W)=>[at(...E,-(TV[c.n]?.[0]??.32)),at(...E,W+(TV[c.n]?.[1]??.32))],[a0,a1]=o(A,wa),[d0,d1]=o(D,wd);cara([[...a0,t],[...a1,t],[...d1,t],[...d0,t]],[0,0,-1],[[0,sa],[wa,sa],[wd,sd],[0,sd]],COL.tec,[[...ea,0],[...ea,0],[...ed,0],[...ed,0]]);
        // el tablero, para que el sol no se cuele; color tierra porque en las juntas del suelo del pueblo se llega a ver
        cara([[...a0,t+.3],[...a1,t+.3],[...d1,t+.3],[...d0,t+.3]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]],COL.tie,[1,0,2])}}
    // al pie de la escalera, una losa bajo el umbral: las esquinas de la puerta no casan con el andén y se veía el cielo
    if(c.tipo==='esc'){const A=c.E[11],D=c.E[13],z=c.y[14]-.012,w=dis(...A)+4.4,e=[...luz(c,c.s[13]),3];cara([[...at(...A,-2.2),z],[...at(...A,w-2.2),z],[...at(...D,w-4.1),z],[...at(...D,-.3),z]],[0,0,1],[[0,0],[w,0],[w,3],[0,3]],COL.bal,e)}
    if(c.tipo==='esc'){const f=s=>{let i=1;while(i<c.E.length-1&&c.s[i]<s)i++;const t=(s-c.s[i-1])/(c.s[i]-c.s[i-1]);return[mz(c.E[i-1][0],c.E[i][0],t),mz(c.E[i-1][1],c.E[i][1],t)]},n=c.ne,h=2.835/n,l=c.le/n;for(let i=0;i<n;i++){const A=f(i*l),D=f((i+1)*l),z=-.115-h*(i+1),e=[...luz(c,i*l),3],w=dis(...A);cara([[...A[0],z],[...A[1],z],[...D[1],z],[...D[0],z]],[0,0,1],[[0,0],[w,0],[w,l],[0,l]],COL.bal,e);cara([[...A[0],z],[...A[1],z],[...A[1],z+h],[...A[0],z+h]],[D[0][0]-A[0][0],D[0][1]-A[0][1],0],[[0,0],[w,0],[w,h],[0,h]],COL.cor,[e[0]*.8,e[1],2]);
        const k=t=>mz(A[0],D[0],t),m=t=>mz(A[1],D[1],t),P=k(i?0:-.3),Q=m(i?0:-.3);cara([[...P,z+h+.004],[...Q,z+h+.004],[...m(.14),z+h+.004],[...k(.14),z+h+.004]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]],COL.hor,[e[0],e[1],2])}}};
  await pausa();
  // --- muros. L: puntos {x,y,b: pie, cub, e}; lado: +1 si el terreno queda a la izquierda del sentido de L, -1 a la derecha
  const PET=.5,BAR=.95;
  const enOtro=(x,y,c)=>bajo(x,y,-.05).some(q=>q.c!==c&&q.cub);
  function muro(L,lado,{c=null,te=0,esp=.3,solo=false,cota=0,rem=true,baranda=true,puerta=false}={}){
    const n=L.length,no=L.map((p,i)=>{let x=0,y=0;for(const[a,b]of[[L[i-1],p],[p,L[i+1]]])if(a&&b){const l=Math.hypot(b.x-a.x,b.y-a.y)||1;x-=(b.y-a.y)/l;y+=(b.x-a.x)/l}const l=Math.hypot(x,y)||1;const a=L[i-1]||L[i+1],q=L[i-1]?p:L[i+1],o=L[i-1]||p,m=Math.hypot(q.x-o.x,q.y-o.y)||1,k=Math.max(.5,(-(q.y-o.y)/m*x+(q.x-o.x)/m*y)/l);void a;return[x/l*lado/k,y/l*lado/k]}),s=[0];for(let i=1;i<n;i++)s.push(s[i-1]+Math.hypot(L[i].x-L[i-1].x,L[i].y-L[i-1].y));
    const P=(i,w)=>[L[i].x+no[i][0]*w,L[i].y+no[i][1]*w],top=cota+PET;
    for(let i=1;i<n;i++){const a=L[i-1],b=L[i],N=[-(no[i][0]),-(no[i][1]),0],cu=a.cub&&b.cub||b.cubA,t=cu?te:top;
      const tr=(f0,f1)=>{const q=f=>[li(a.x,b.x,f),li(a.y,b.y,f)],z=f=>li(a.b,b.b,f)-.05,v=f=>li(s[i-1],s[i],f),e=f=>[li(a.e[0],b.e[0],f),li(a.e[1],b.e[1],f),0];cara([[...q(f0),z(f0)],[...q(f1),z(f1)],[...q(f1),t],[...q(f0),t]],N,[[v(f0),z(f0)],[v(f1),z(f1)],[v(f1),t],[v(f0),t]],COL.hor,[e(f0),e(f1),e(f1),e(f0)])};
      if(puerta&&cu){const K=Math.ceil((s[i]-s[i-1])/.25);let ini=null;for(let k=0;k<K;k++){const f=(k+.5)/K,den=enOtro(li(a.x,b.x,f),li(a.y,b.y,f),c);if(!den&&ini===null)ini=k/K;if((den||k===K-1)&&ini!==null){const fi=den?k/K:1;tr(ini,fi);if(fi-ini>.05)col.seg.push(Object.assign([li(a.x,b.x,ini),li(a.y,b.y,ini),li(a.x,b.x,fi),li(a.y,b.y,fi)],{alt:[-9,-2]}));ini=null}}}else tr(0,1);
      if(!cu&&!solo){const U=[[s[i-1],0],[s[i],0],[s[i],esp],[s[i-1],esp]],E=[1,0,0];cara([[...P(i-1,esp),cota-.35],[...P(i,esp),cota-.35],[...P(i,esp),top],[...P(i-1,esp),top]],[no[i][0],no[i][1],0],[[s[i-1],0],[s[i],0],[s[i],.85],[s[i-1],.85]],COL.hor,E);
        // coronación, que vuela 4 cm por los dos lados
        const a0=P(i-1,-.04),a1=P(i-1,esp+.04),b0=P(i,-.04),b1=P(i,esp+.04),z=top,h=top+.08,E2=[1,0,2];cara([[...a0,h],[...a1,h],[...b1,h],[...b0,h]],[0,0,1],U,COL.cor,E2);cara([[...a0,z],[...b0,z],[...b0,h],[...a0,h]],N,U,COL.cor,E2);cara([[...a1,z],[...b1,z],[...b1,h],[...a1,h]],[no[i][0],no[i][1],0],U,COL.cor,E2);cara([[...a0,z],[...a1,z],[...b1,z],[...b0,z]],[0,0,-1],U,COL.cor,E2)}}
    if(!solo){const abi=i=>!(L[i].cub);
      if(rem)for(const i of[0,n-1])if(abi(i)||L[i].boca){const o=i?-1:1,d=[(L[i+o].x-L[i].x)*-1,(L[i+o].y-L[i].y)*-1,0];const pi=Math.min(-.35,L[i].b-.05);cara([[...P(i,0),pi],[...P(i,esp),pi],[...P(i,esp),top],[...P(i,0),top]],d,[[0,0],[esp,0],[esp,top-L[i].b],[0,top-L[i].b]],COL.hor,[...L[i].e,0]);cara([[...P(i,-.04),top],[...P(i,esp+.04),top],[...P(i,esp+.04),top+.08],[...P(i,-.04),top+.08]],d,[[0,0],[1,0],[1,1],[0,1]],COL.cor,[1,0,2])}
      if(baranda){const v=[];for(let i=0;i<n;i++)if(!L[i].cub||L[i].boca)v.push(i);pasam(v.map(i=>[...P(i,esp/2),top+.08]),BAR-PET-.08,[1,0])}}
    // choques: abajo, contra el muro; arriba, contra el pretil
    let k=0;while(k<n-1){let f=Math.min(n-1,k+(movil?3:2));const cu=!!(L[k].cub&&L[k+1].cub||L[k+1].cubA);for(let j=k+1;j<=f;j++)if(!!(L[j-1].cub&&L[j].cub||L[j].cubA)!==cu){f=j-1;break}for(let j=k+1;j<f;j++){const a=L[j-1],b=L[j],c=L[j+1];if((b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y)<.94*dis([a.x,a.y],[b.x,b.y])*dis([b.x,b.y],[c.x,c.y])){f=j;break}}f=Math.max(f,k+1);const S=[L[k].x,L[k].y,L[f].x,L[f].y];if(cu){if(!puerta)col.seg.push(Object.assign([...S],{alt:[-9,-2]}))}else{col.seg.push(Object.assign([...S],{alt:[-9,HON]}));const q=solo?0:esp*.5,A=P(k,q),D=P(f,q);col.seg.push(Object.assign([...A,...D,1],{alt:[HON,3]}))}k=f}}
  // pasamanos sobre una línea de puntos: tubo, barra intermedia y pies
  function pasam(Q,h,E,med=true){if(Q.length<2)return;let ac=9;for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],l=dis(a,b);if(l>6)continue;caja(a,b,.055,[a[2]+h-.05,b[2]+h-.05],[a[2]+h,b[2]+h],COL.rail,[...E,2],i===1||i===Q.length-1);if(med&&!movil)caja(a,b,.025,[a[2]+h*.5-.012,b[2]+h*.5-.012],[a[2]+h*.5+.012,b[2]+h*.5+.012],COL.rail,[...E,2],false);ac+=l;if(ac>=(movil?3.6:1.9)||i===1){ac=0;pie(a,b,a[2],h)}if(i===Q.length-1)pie(b,a,b[2],h)}
    function pie(a,b,z,h){const l=dis(a,b)||1,u=[(b[0]-a[0])/l*.02,(b[1]-a[1])/l*.02];caja([a[0]-u[0],a[1]-u[1]],[a[0]+u[0],a[1]+u[1]],.04,z-.01,z+h-.02,COL.rail,[...E,2],true)}}
  const pts=(c,l,a=0,b=c.E.length-1)=>{const r=[];for(let i=a;i<=b;i++){const cu=!!c.cub&&i>=c.cub[0]&&i<=c.cub[1];r.push({x:c.E[i][l][0],y:c.E[i][l][1],b:c.y[i],cub:cu,boca:cu&&(i===c.cub[0]||i===c.cub[1]),e:luz(c,c.s[i])})}return r};
  const piso=(c,x,y)=>{const q=bajo(x,y,.5).find(e=>e.c===c);return q?.y};
  // murete entre la calzada y el andén, más alto: cara a la calzada, tapa y barandilla
  function murete(L,lado,yp,esp,E0){const n=L.length,no=L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y)||1;return[-(b.y-a.y)/l*lado,(b.x-a.x)/l*lado]}),P=(i,w)=>[L[i].x+no[i][0]*w,L[i].y+no[i][1]*w];let s=0;const Q=[];
    for(let i=0;i<n;i++){Q.push([...P(i,esp*.5),yp[i]+.12]);if(!i)continue;const a=L[i-1],b=L[i],l=Math.hypot(b.x-a.x,b.y-a.y),ea=[...a.e,0],eb=[...b.e,0],ta=yp[i-1]+.12,tb=yp[i]+.12,N=[-no[i][0],-no[i][1],0],K=[ea,eb,eb,ea],K2=K.map(e=>[e[0],e[1],2]);
      cara([[a.x,a.y,a.b-.05],[b.x,b.y,b.b-.05],[b.x,b.y,tb],[a.x,a.y,ta]],N,[[s,a.b],[s+l,b.b],[s+l,tb],[s,ta]],COL.hor,K);cara([[a.x,a.y,ta],[b.x,b.y,tb],[...P(i,esp),tb],[...P(i-1,esp),ta]],[0,0,1],[[s,0],[s+l,0],[s+l,esp],[s,esp]],COL.cor,K2);cara([[...P(i-1,esp),ta-.17],[...P(i,esp),tb-.17],[...P(i,esp),tb],[...P(i-1,esp),ta]],[no[i][0],no[i][1],0],[[s,0],[s+l,0],[s+l,.2],[s,.2]],COL.cor,K2);s+=l;
      const tap=a.cub&&b.cub;col.seg.push(Object.assign([...P(i-1,esp/2),...P(i,esp/2)],{alt:[-9,tap?-2:HON]}));if(!tap)col.seg.push(Object.assign([...P(i-1,esp/2),...P(i,esp/2),1],{alt:[HON,3]}))}
    let k=0;while(k<n-1){const f=Math.min(n-1,k+4);pasam(Q.slice(k,f+1),.92,[(L[k].e[0]+L[f].e[0])/2,(L[k].e[1]+L[f].e[1])/2]);k=f}}
  // frente de la boca: viga sobre la entrada con pretil arriba. p y q, los dos lados; hacia dentro queda N
  function frente(p,q,te,N,raya){const l=dis(p,q),u=[(q[0]-p[0])/l,(q[1]-p[1])/l],e=.3,A=at(p,q,-e),D=at(p,q,l+e),n=[-u[1],u[0]],s=n[0]*N[0]+n[1]*N[1]>0?1:-1,g=.4,W=(r,w)=>[r[0]+n[0]*s*w,r[1]+n[1]*s*w],top=PET,L=l+2*e,O=[1,0,0],C2=[1,0,2];
    cara([[...A,te],[...D,te],[...D,top],[...A,top]],[-n[0]*s,-n[1]*s,0],[[0,te],[L,te],[L,top],[0,top]],COL.hor,O);cara([[...W(A,g),-.35],[...W(D,g),-.35],[...W(D,g),top],[...W(A,g),top]],[n[0]*s,n[1]*s,0],[[0,0],[L,0],[L,.85],[0,.85]],COL.hor,O);cara([[...A,te],[...D,te],[...W(D,g),te],[...W(A,g),te]],[0,0,-1],[[0,0],[L,0],[L,g],[0,g]],COL.hor,[.6,.1,0]);
    const m=at(W(A,g/2),W(D,g/2),-.04),o=at(W(D,g/2),W(A,g/2),-.04);caja(m,o,g+.08,top,top+.08,COL.cor,C2);const Q=[];for(let i=0;i<=Math.ceil(l/1.8);i++)Q.push([...at(W(A,g/2),W(D,g/2),L*i/Math.ceil(l/1.8)),top+.08]);pasam(Q,BAR-PET-.08,[1,0]);
    for(const w of[.05,g])col.seg.push(Object.assign([...W(A,w),...W(D,w),1],{alt:[HON,3]}));
    if(raya){const k=Math.round(raya[1]/.6),d=raya[1]/k;for(let i=0;i<k;i++){const a=at(p,q,raya[0]+i*d),b=at(p,q,raya[0]+(i+1)*d);cara([[...W(a,-.012),te],[...W(b,-.012),te],[...W(b,-.012),te+.24],[...W(a,-.012),te+.24]],[-n[0]*s,-n[1]*s,0],[[0,0],[1,0],[1,1],[0,1]],i%2?COL.bla:COL.rojo,C2)}
      const c=at(p,q,raya[0]+raya[1]/2);senal(W(c,-.03),[-n[0]*s,-n[1]*s],.26,.40,raya[2])}}
  // --- señales de gálibo: un solo lienzo para las dos
  const SE={p:[],n:[],u:[],i:[]};
  const senal=(p,N,z,r,alt)=>{const b=SE.p.length/3,t=[-N[1],N[0]],k=24;SE.p.push(p[0],z,-p[1]);SE.n.push(N[0],0,-N[1]);SE.u.push(alt==='3 m'?.25:.75,.5);for(let i=0;i<=k;i++){const a=i/k*2*Math.PI,c=Math.cos(a),s=Math.sin(a);SE.p.push(p[0]+t[0]*c*r,z+s*r,-(p[1]+t[1]*c*r));SE.n.push(N[0],0,-N[1]);SE.u.push((alt==='3 m'?.25:.75)+c*.248,.5+s*.496);if(i)SE.i.push(b,b+i,b+i+1)}};
  const poste=(x,y,N,alt)=>{B=alt==='3 m'?ob.mar:ob.ron;const u=[-N[1]*.03,N[0]*.03];caja([x-u[0],y-u[1]],[x+u[0],y+u[1]],.06,-.1,2.75,COL.rail,[1,0,2]);senal([x+N[0]*.05,y+N[1]*.05],N,2.4,.32,alt);col.circ.push([x,y,.06])};

  // ===== Avinguda de la Mar
  B=ob.mar;const{mar,marp,escn,escs,ron,ronp}=por,a0=KM[2],b0=KM[12];[mar,marp,escn,escs].forEach(firme);
  muro(pts(mar,0),1,{te:TEM});muro(pts(mar,1,0,a0),-1,{te:TEM});muro(pts(mar,1,b0),-1,{te:TEM});muro(pts(marp,1),-1,{te:TEM,c:marp,puerta:true});
  murete(pts(mar,1,a0,b0),-1,marp.y,.24);
  for(const c of[escn,escs]){for(const l of[0,1]){muro(pts(c,l,0,10),l?-1:1,{te:TEM,rem:true,c});muro(pts(c,l,10,14).map(p=>({...p,cub:true,cubA:true,boca:false})),l?-1:1,{te:TEM,c,puerta:true,baranda:false})}
    const E=c.E[10],F=c.E[11];frente(E[0],E[1],TEM,[F[0][0]-E[0][0],F[0][1]-E[0][1]])}
  {const i=KM[5],j=KM[10],E=mar.E[i],F=marp.E[i-a0],E2=mar.E[j],F2=marp.E[j-a0];frente(E[0],F[1],TEM,[-.852,.523],[.2,4.4,'3 m']);frente(E2[0],F2[1],TEM,[0,-1],[.2,3.9,'3 m'])}
  poste(...pS(47.5,-.75),[.852,-.523],'3 m');poste(48.6,548.2,[.14,.99],'3 m');
  // ===== Ronda de Bernat Alinyó
  B=ob.ron;[ron,ronp,por.zs,por.zsd,por.zn,por.znd].forEach(firme);
  muro(pts(ron,1),-1,{te:TER});
  const m0=ron.cub[0],m1=ron.cub[1];muro(pts(ron,0,0,m0).map((p,i)=>i===m0?{...p,cub:false}:p),1,{te:TER});muro(pts(ron,0,m1).map((p,i)=>i?p:{...p,cub:false}),1,{te:TER});
  {const L=pts(ron,0,m0,m1);murete(L,1,L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y);return piso(ronp,p.x-(b.y-a.y)/l*.6,p.y+(b.x-a.x)/l*.6)??-3.45}),.3)}
  // andén: a la izquierda, terreno; a la derecha, la espalda del muro de la calzada en lo descubierto
  const q0=KP[1],q1=KP[7],n0=ronp.E.length-1;muro(pts(ronp,0,q0,q1),1,{te:TER});muro(pts(ronp,0,0,q0),1,{solo:true});muro(pts(ronp,0,q1,n0),1,{solo:true});muro(pts(ronp,1,0,ronp.cub[0]).map(p=>({...p,cub:false})),-1,{solo:true});muro(pts(ronp,1,ronp.cub[1],n0).map(p=>({...p,cub:false})),-1,{solo:true});
  const lin=(f,Q)=>{const r=[];Q.forEach(([s,w,y],i)=>{if(i){const[a,b,c]=Q[i-1],k=Math.max(1,Math.round(Math.hypot(s-a,w-b)/2));for(let j=1;j<=k;j++){const p=f(li(a,s,j/k),li(b,w,j/k));r.push({x:p[0],y:p[1],b:li(c,y,j/k),e:[1,0]})}}else{const p=f(s,w);r.push({x:p[0],y:p[1],b:y,e:[1,0]})}});return r};
  for(const[f,l,d,w,W,la]of[[zS,12.7,2,1.8,4.35,-1],[zN,12.2,2,1.9,5.05,1]]){const y=s=>-1.35*Math.max(0,s)/l;muro(lin(f,[[0,0,-.1],[l,0,-1.4],[l+d,0,-1.4],[l+d,W+.25,-1.4]]),la,{});muro(lin(f,[[0,w,-.1],[l,w,-1.4]]),-la,{esp:.2});void y;
    {const[a,b]=por[la<0?'zsd':'znd'].E.map(e=>e[1]);muro([{x:a[0],y:a[1],b:-1.4,e:[1,0]},{x:b[0],y:b[1],b:-1.4,e:[1,0]}],-la,{solo:true})}}
  frente(ronp.E[ronp.cub[0]][0],ron.E[m0][1],TER,[.26,.96],[2.7,7.8,'4,5 m']);frente(ronp.E[ronp.cub[1]][0],ron.E[m1][1],TER,[-.44,-.9],[3.4,7,'4,5 m']);
  poste(286.3,216.8,[-.2,-.98],'4,5 m');poste(366.2,447.4,[.44,.9],'4,5 m');
  // --- lámparas en el techo
  for(const[c,b,F]of[[mar,ob.mar,[.5]],[marp,ob.mar,[.5]],[ron,ob.ron,[.27,.73]],[ronp,ob.ron,[.5]]]){B=b;const s0=c.s[c.cub[0]],s1=c.s[c.cub[1]];for(let s=Math.ceil((s0+2)/6)*6;s<s1-1;s+=6){let i=1;while(c.s[i]<s)i++;const t=(s-c.s[i-1])/(c.s[i]-c.s[i-1]);for(const f of F){const p=mz(mz(c.E[i-1][0],c.E[i-1][1],f),mz(c.E[i][0],c.E[i][1],f),t),q=mz(c.E[i-1][0],c.E[i-1][1],f),r=mz(c.E[i][0],c.E[i][1],f),l=dis(q,r),u=[(r[0]-q[0])/l*.65,(r[1]-q[1])/l*.65];caja([p[0]-u[0],p[1]-u[1]],[p[0]+u[0],p[1]+u[1]],.2,c.te-.09,c.te+.01,COL.luz,[1,3.2,2])}}}
  await pausa();
  // --- mallas
  for(const k in ob){const b=ob[k],g=new T.BufferGeometry;for(const[n,q,z]of[['position','p',3],['normal','n',3],['uv','u',2],['color','c',3],['e','e',3]])g.setAttribute(n,new T.Float32BufferAttribute(b[q],z));g.setIndex(b.i);const m=new T.Mesh(g,mat);m.name='tunels-'+k;m.castShadow=m.receiveShadow=true;G.add(m)}
  {const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');[['3 m',64],['4,5 m',192]].forEach(([t,cx])=>{x.fillStyle='#c8101c';x.beginPath();x.arc(cx,64,63,0,7);x.fill();x.fillStyle='#f4f2ec';x.beginPath();x.arc(cx,64,48,0,7);x.fill();x.fillStyle='#141414';x.font=`bold ${t.length>3?27:34}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,cx,66);for(const s of[-1,1]){x.beginPath();x.moveTo(cx-9,64+s*40);x.lineTo(cx+9,64+s*40);x.lineTo(cx,64+s*25);x.fill()}});
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;mPin.map=t;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(SE.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(SE.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(SE.u,2));g.setIndex(SE.i);const m=new T.Mesh(g,mPin);m.name='tunels-senals';m.receiveShadow=true;G.add(m)}

  // ===== el suelo de encima: huecos, coches aparcados que caen en ellos y sus choques
  let nr=0;const L=[];es.updateMatrixWorld?.();let ce=null;es.traverse(o=>{if(o.userData?.cerca?.coches)ce=o.userData.cerca;if(o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&!o.material.isShaderMaterial&&!/^(tunels|ponts|lote|desgaste|pueblo-aceras)/.test(o.name)&&o.geometry.attributes.position)L.push(o)});for(const o of L){nr+=recorta(o);await pausa()}COD=new Map;await pausa();
  // en una rampa que ya baja, un coche llano se quedaría en el aire
  const cae=(x,y,u,v)=>[-1.6,0,1.6].some(k=>nivel(x+u*k,y+v*k)<-.05);
  const fuera=[];if(ce?.coches?.V)for(const v of ce.coches.V){const d=v.x0??v[0],e=v.y0??v[1];if(zona(d,e)&&(cae(d,e,Math.cos(v[2]),Math.sin(v[2]))||[-2.1,-1.05,0,1.05,2.1].some(k=>hueco(d+Math.cos(v[2])*k,e+Math.sin(v[2])*k,1.05)))){fuera.push([d,e]);v.x0=d;v.y0=e;v[0]=v[1]=1e7}}
  if(ce)ce.ux=1e9;
  // los de la zona de la plaza y la estación son copias instanciadas que se rehacen al andar: las que caen en el hueco se mandan bajo tierra
  const niv=new Set;es.traverse(o=>{if(o.isInstancedMesh&&o.userData.niv&&/coche|sombra3/.test(o.name))niv.add(o.userData.niv)});
  const mal=(a,o)=>{const x=a[o+12],y=-a[o+14];if(!zona(x,y))return false;const l=Math.hypot(a[o],a[o+2])||1;if(!cae(x,y,a[o]/l,-a[o+2]/l)&&![-2.1,-1.05,0,1.05,2.1].some(k=>hueco(x+a[o]/l*k,y-a[o+2]/l*k,1.05)))return false;fuera.some(f=>Math.hypot(f[0]-x,f[1]-y)<.5)||fuera.push([x,y]);return true};
  for(const v of niv){for(let i=0;i<v.n;i++)if(mal(v.m,i*16))v.m[i*16+13]=-500;if(v.tun)continue;v.tun=true;const set=v.m.set;v.m.set=function(a,o=0){set.call(this,a,o);if(a.length===16&&mal(a,0))this[o+13]=-500}}
  await pausa();let nq=0;const limpia=(M,f)=>{for(const[k,l]of M||[]){const q=l.filter(f);if(q.length!==l.length){nq+=l.length-q.length;l.length=0;l.push(...q)}}};
  if(J){limpia(J.circ,c=>c.alt||!zona(c[0],c[1])||!(hueco(c[0],c[1],Math.min(.3,c[2]))||fuera.some(f=>Math.hypot(f[0]-c[0],f[1]-c[1])<1.7&&c[2]>.6&&c[2]<1.1)));limpia(J.segs,s=>s.alt||!zona(s[0],s[1])||![.1,.5,.9].some(t=>hueco(li(s[0],s[2],t),li(s[1],s[3],t),-.1)))}
  window.__tunelsInfo={nr,fuera,nq,tri:G.children.map(m=>m.geometry.index.count/3)};
  return{G,col,borde,alza,nivel,donde,IR:[]}}
window.__tunels={crea,plan:{C,H,bajo,nivel}};
})();
