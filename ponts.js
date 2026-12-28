// Puentes sobre la vía: el de la Ronda de Joan Fuster, con sus rampas y sus pasarelas de peatones, y el del camino del norte. También la vía que pasa
// por debajo, que en el juego se acababa antes de llegar a ellos, y las pilas del puente de la CV-500, que caían encima de los carriles.
// Plantas: OpenStreetMap y ortofoto PNOA. Alturas del tablero y de las rampas: modelo de superficies del IGN (LiDAR, malla de 5 m).
// Lo que no se ve desde arriba (forma del tablero, pilas, barandillas, estribos, catenaria) es inventado.
(()=>{
const B0=-.13,{hypot,min,max,abs,floor,round,ceil}=Math,li=(a,b,t)=>a+(b-a)*t,lim=(a,b,x)=>max(a,min(b,x)),sua=(a,b,x)=>{x=lim(0,1,(x-a)/(b-a));return x*x*(3-2*x)};
// curva suave (cúbica monótona) por puntos [s,z]
const curva=P=>{const n=P.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));for(let i=0;i<n;i++)m.push(!i||i===n-1?0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return s=>{if(s<=P[0][0])return P[0][1];for(let i=0;i<n-1;i++)if(s<=P[i+1][0]){const h=P[i+1][0]-P[i][0],t=(s-P[i][0])/h,u=1-t;return P[i][1]*(1+2*t)*u*u+m[i]*h*t*u*u+P[i+1][1]*(1+2*u)*t*t-m[i+1]*h*t*t*u}return P[n-1][1]}};
const recta=P=>s=>{if(s<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(s<=P[i][0])return li(P[i-1][1],P[i][1],(s-P[i-1][0])/(P[i][0]-P[i-1][0]));return P[P.length-1][1]};
// eje con las esquinas redondeadas. en(s): punto, tangente (u,v); la derecha es (v,-u). cerca(x,y): metros a lo largo y a la derecha
function eje(R,corte=9){let P=R;for(let k=0;k<3;k++){const o=[P[0]];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],l=hypot(b[0]-a[0],b[1]-a[1]),t=min(.25,corte/l);if(i)o.push([li(a[0],b[0],t),li(a[1],b[1],t)]);if(i<P.length-2)o.push([li(b[0],a[0],t),li(b[1],a[1],t)])}o.push(P[P.length-1]);P=o}
  const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const n=P.length,L=S[n-1],X=P.map(p=>p[0]),Y=P.map(p=>p[1]),caja=[min(...X)-24,max(...X)+24,min(...Y)-24,max(...Y)+24];
  const T=P.map((_,i)=>{const a=P[max(0,i-1)],b=P[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]});
  const en=s=>{let i=1;while(i<n-1&&S[i]<s)i++;const t=(s-S[i-1])/(S[i]-S[i-1]),q=lim(0,1,t),u=li(T[i-1][0],T[i][0],q),v=li(T[i-1][1],T[i][1],q),l=hypot(u,v);return{x:li(X[i-1],X[i],t),y:li(Y[i-1],Y[i],t),u:u/l,v:v/l}};
  const cerca=(x,y)=>{if(x<caja[0]||x>caja[1]||y<caja[2]||y>caja[3])return null;let m=1e9,r=null;for(let i=1;i<n;i++){const u=X[i]-X[i-1],v=Y[i]-Y[i-1],l=S[i]-S[i-1];let t=((x-X[i-1])*u+(y-Y[i-1])*v)/l/l;t=lim(i===1?-9:0,i===n-1?9:1,t);const a=x-X[i-1]-u*t,b=y-Y[i-1]-v*t,d=a*a+b*b;if(d<m){m=d;r={s:S[i-1]+t*l,o:(a*v-b*u)/l}}}return r};
  return{en,cerca,L,P}}

// --- Ronda de Joan Fuster: s desde el sur, como en la tira de la ortofoto con que se midió. z = modelo de superficies menos 5,2 m (suelo de alrededor)
const JF=eje([[504,-30],[513.4,.2],[524.1,30.8],[529.3,44.1],[569.2,125],[627.9,242.5],[654.3,296],[664,316]],4);
const jz=curva([[30,0],[40,.2],[50,.6],[60,1.1],[70,1.7],[80,2.35],[90,3],[100,3.75],[110,4.5],[120,5.25],[130,6],[140,6.75],[150,7.45],[160,8.05],[170,8.6],[180,9.05],[190,9.3],[200,9.35],[210,9.15],[220,8.65],[230,7.95],[240,7.1],[250,6.35],[260,5.7],[270,5.05],[280,4.35],[290,3.5],[300,2.8],[310,2.15],[320,1.45],[330,.85],[340,.42],[350,.1],[356,0]]);
const jL=recta([[30,-3.45],[50,-3.8],[104,-3.8],[126,-3.3],[356,-3.3]]),jR=recta([[30,3.45],[60,3.1],[104,3.2],[135,3.7],[356,3.75]]);
const J0=30,J1=356,EA=98,EB=288; // principio y final de las rampas; estribos
const WI=-3.7,WO=-5.65,WF=-5.75,ZO=-7.65,ZF=-7.75; // andén de peatones: cara interior, borde y canto; y los de la rampa que vuelve por fuera
const ZS=4.45,SA=127.9,SB=130.6,SD=172.4,NA=280,NB=282.7,NC=239.6; // rellano del sur y su altura, donde la rampa sur llega al tablero; rellano del norte y final de su rampa
const zNor=jz(281.3)+.12,zAnd=s=>s<SB?ZS:s<SD?li(ZS,jz(SD)+.12,(s-SB)/(SD-SB)):s>NA?zNor:jz(s)+.12,zRS=s=>s<SB?ZS:li(ZS,0,(s-SB)/(SD-SB)),zRN=s=>s>NA?zNor:zNor*(s-NC)/(NA-NC);
// --- camino del norte. z = modelo de superficies menos 6 m; en lo alto, 40 cm más de lo medido para que quepa la catenaria
const CM=eje([[-795.8,1061.1],[-790.2,1083.7],[-757,1153.6],[-739.8,1185.5],[-718.9,1228.4],[-715.1,1242.4],[-716,1257.6],[-721,1269.4]],7);
const cz=curva([[0,0],[9,.3],[19,.9],[29,1.75],[37,2.5],[47,3.3],[59,4.25],[69,5.05],[79,5.75],[89,6.3],[98,6.7],[108,6.9],[128,6.9],[137,6.6],[146,6.05],[155,5.45],[164,4.85],[174,4.1],[184,3.2],[194,2.3],[204,1.5],[213,.8],[221,.3],[CM.L-1,0]]);
const C0=0,C1=CM.L-1,CA=106,CB=131.5,CW=2.6;
const PEN=1.4; // talud: metros en horizontal por metro de alto

// --- la vía, entre las dos líneas de OpenStreetMap. Empalma con el final de la que ya trae la estación (u=420 y u=-216)
const uv=(u,d)=>[108.3+.8545*u+.5194*d,444.6-.5194*u+.8545*d];
// curva en ese entre dos puntos con su dirección
const ese=(a,ta,b,tb,n)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),r=[];for(let i=0;i<=n;i++){const t=i/n,q=t*t,c=q*t,h=[2*c-3*q+1,(c-2*q+t)*l,3*q-2*c,(c-q)*l];r.push([0,1].map(j=>h[0]*a[j]+h[1]*ta[j]+h[2]*b[j]+h[3]*tb[j]))}return r};
const VE=eje([uv(420,-3.7),uv(436,-3.7),[551.7,172.6],[692,88],[732.8,63.2],[966.8,-79.7]],14),VO=eje([...ese(uv(-216,-3.7),[-.8545,.5194],[-139,616.6],[-.744,.668],14),[-163,638.2],[-305.6,769],[-426.7,879.3],[-627,1060.9],[-713.9,1138],[-796.9,1214.5],[-910.9,1319.9],[-1047.4,1445]],14);
const vJ=VE.cerca(...Object.values(JF.en(200)).slice(0,2)).s,vC=VO.cerca(...Object.values(CM.en(118)).slice(0,2)).s;
const BA=.3,GAL=.87,VT=[-2,2];

async function crea({M,es,J,movil,pausa=()=>{}}){
  const T=window.__comun.three,G=new T.Group;G.name='ponts';const col={seg:[],circ:[]},PASO=movil?4.5:3;
  const alt=es.getObjectByName('pueblo-altas'),pin=es.getObjectByName('pueblo-pintura');
  // --- acumulador con el material de los puentes del pueblo. kd: 0 hierba, 1 asfalto (con metros al borde), 2 hormigón, 3 metal
  const nuevo=()=>({p:[],n:[],k:[],u:[],i:[]});
  const cara=(A,P,N,K)=>{const b=A.p.length/3;for(let j=0;j<P.length;j++){const q=P[j],k=K[j]||K[0];A.p.push(q[0],q[2],-q[1]);A.n.push(N[0],N[2],-N[1]);A.k.push(k[0],k[1]);A.u.push(q[3]??q[0],q[4]??q[1])}
    const[a,c,d]=P,e=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],g=(e[1]*f[2]-e[2]*f[1])*N[0]+(e[2]*f[0]-e[0]*f[2])*N[1]+(e[0]*f[1]-e[1]*f[0])*N[2];for(let j=1;j<P.length-1;j++)g<0?A.i.push(b,b+j+1,b+j):A.i.push(b,b+j,b+j+1)};
  const malla=(A,m,nom,som=true)=>{if(!A.i.length)return null;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(A.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(A.n,3));g.setAttribute('kd',new T.Float32BufferAttribute(A.k,2));g.setAttribute('uv',new T.Float32BufferAttribute(A.u,2));const c=new Float32Array(A.p.length).fill(1);if(A.c)for(let i=0;i<c.length;i++)c[i]=A.c[i%3];g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(A.i);g.computeBoundingSphere();const o=new T.Mesh(g,m);o.name=nom;o.castShadow=som;o.receiveShadow=true;G.add(o);return o};
  const pun=(E,s,o,z)=>{const q=E.en(s);return[q.x+q.v*o,q.y-q.u*o,B0+z]};
  const cortes=(a,b,p=PASO)=>{const n=max(1,ceil((b-a)/p-.01)),r=[];for(let i=0;i<=n;i++)r.push(li(a,b,i/n));return r};
  // lleva una sección cerrada [o,z] (en sentido contrario al reloj mirando hacia delante) a lo largo del eje. K[j]: tipo de la cara j, o [tipo,valor en j,valor en j+1], o null si no se ve
  const barrido=(A,E,a,b,sec,K,{tapas=3,paso=PASO}={})=>{const S=cortes(a,b,paso),W=S.map(s=>{const q=E.en(s);return{q,z:sec(s)}}),n=W[0].z.length,P=(w,j)=>{const[o,z]=w.z[j%n];return[w.q.x+w.q.v*o,w.q.y-w.q.u*o,B0+z]};
    for(let i=1;i<W.length;i++){const v=W[i-1],w=W[i];for(let j=0;j<n;j++){const k=K[j%K.length];if(k===null)continue;const p=v.z[j],r=v.z[(j+1)%n],p2=w.z[j],r2=w.z[(j+1)%n];if(hypot(p[0]-r[0],p[1]-r[1])+hypot(p2[0]-r2[0],p2[1]-r2[1])<.004)continue;let no=r[1]-p[1]+r2[1]-p2[1],nz=p[0]-r[0]+p2[0]-r2[0];const l=hypot(no,nz)||1;no/=l;nz/=l;
        const N=[v.q.v*no,-v.q.u*no,nz],k0=k.length?[k[0],k[1]]:[k,0],k1=k.length?[k[0],k[2]]:[k,0];cara(A,[P(v,j),P(w,j),P(w,j+1),P(v,j+1)],N,[k0,k0,k1,k1])}}
    for(const[t,w,g]of[[1,W[0],-1],[2,W[W.length-1],1]])if(tapas&t){const L=[];for(let j=0;j<n;j++)L.push(P(w,j));cara(A,L,[w.q.u*g,w.q.v*g,0],[[2,0]])}};
  const barra=(A,a,b,r,k=3)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d);let e=abs(d[2])>.9*l?[1,0,0]:[0,0,1];const cr=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],un=v=>{const m=hypot(...v);return v.map(c=>c/m)};const f=un(cr(d,e)),g=un(cr(d,f)),n=movil||r<.02?3:5;
    for(let i=0;i<n;i++){const t=6.2832*i/n,h=6.2832*(i+1)/n,m=(t+h)/2,D=x=>f.map((c,j)=>(c*Math.cos(x)+g[j]*Math.sin(x))),p=D(t).map(c=>c*r),q=D(h).map(c=>c*r),S=(z,w)=>z.map((c,j)=>c+w[j]);cara(A,[S(a,p),S(b,p),S(b,q),S(a,q)],D(m),[[k,0]])}};
  // caja recta entre dos puntos, de ancho w y entre dos alturas
  const cajon=(A,x,y,u,v,la,an,z0,z1,k=2)=>{const P=(a,b,z)=>[x+u*a*la/2+v*b*an/2,y+v*a*la/2-u*b*an/2,z];for(const[a,b,a2,b2,N]of[[-1,-1,1,-1,[-v,u,0]],[1,1,-1,1,[v,-u,0]],[1,-1,1,1,[u,v,0]],[-1,1,-1,-1,[-u,-v,0]]])cara(A,[P(a,b,z0),P(a2,b2,z0),P(a2,b2,z1),P(a,b,z1)],N,[[k,0]]);cara(A,[P(-1,-1,z1),P(1,-1,z1),P(1,1,z1),P(-1,1,z1)],[0,0,1],[[k,0]]);if(z0>0)cara(A,[P(-1,-1,z0),P(1,-1,z0),P(1,1,z0),P(-1,1,z0)],[0,0,-1],[[k,0]])};
  const pila=(A,E,s,o,h,r=.42)=>{const q=E.en(s),x=q.x+q.v*o,y=q.y-q.u*o,n=movil?8:14;for(let i=0;i<n;i++){const a=6.2832*i/n,b=6.2832*(i+1)/n,m=(a+b)/2,p=(t,z)=>[x+r*Math.cos(t),y+r*Math.sin(t),z];cara(A,[p(a,-.3),p(b,-.3),p(b,B0+h),p(a,B0+h)],[Math.cos(m),Math.sin(m),0],[[2,0]])}col.circ.push([x,y,r])};
  // barandilla de tubo a lo largo de una línea (o, z del suelo)
  const barandilla=(A,E,a,b,o,z,H=1.1,d=movil?.34:.15)=>{const S=cortes(a,b,3);for(const h of[H,.12])for(let i=1;i<S.length;i++)barra(A,pun(E,S[i-1],o(S[i-1]),z(S[i-1])+h),pun(E,S[i],o(S[i]),z(S[i])+h),h===H?.03:.016);const n=max(1,round((b-a)/d)),m=round(1.8/d);for(let i=0;i<=n;i++){const s=li(a,b,i/n),p=i%m===0||i===n;barra(A,pun(E,s,o(s),z(s)+(p?0:.12)),pun(E,s,o(s),z(s)+H),p?.028:.009)}};
  const travesera=(A,E,s,a,b,z,H=1.1,d=movil?.34:.15)=>{const P=(o,h)=>pun(E,s,o,z+h),n=max(1,round((b-a)/d));for(const h of[H,.12])barra(A,P(a,h),P(b,h),h===H?.03:.016);for(let i=0;i<=n;i++)barra(A,P(li(a,b,i/n),i===0||i===n?0:.12),P(li(a,b,i/n),H),i===0||i===n?.028:.009)};
  // choques: una línea a lo largo que solo cuenta yendo a la altura de ese suelo
  const S=(p,q,a)=>{const s=[p[0],p[1],q[0],q[1]];if(a)s.alt=a;col.seg.push(s)};
  const linea=(E,a,b,o,z,de=-1,a2=1.2)=>{const L=cortes(a,b,4);for(let i=1;i<L.length;i++){const h=z?[z(L[i-1]),z(L[i])]:null;S(pun(E,L[i-1],o(L[i-1]),0),pun(E,L[i],o(L[i]),0),h?[min(...h)+de,max(...h)+a2]:[-1.2,.75])}};
  const cruza=(E,s,a,b,z)=>S(pun(E,s,a,0),pun(E,s,b,0),z===undefined?[-1.2,.75]:[z-1,z+1.2]);

  // ================= Ronda de Joan Fuster
  const A=nuevo(),PL=nuevo(),HP=.8,EP=.32; // pretil: alto y grueso
  const eL=s=>jL(s)-EP,eR=s=>jR(s)+EP,crece=s=>HP*min(1,max(.02,(s-J0)/7),max(.02,(J1-s)/7));
  // PL: lo que se pisa, en malla aparte que no da sombra (en el móvil se la daba a sí misma, a rayas)
  const calzada=(a,b)=>barrido(PL,JF,a,b,s=>{const z=jz(s)+.02,l=jL(s),r=jR(s),c=(l+r)/2;return[[r,z],[c,z],[l,z]]},[[1,.05,3.5],[1,3.5,.05],null],{tapas:0});
  calzada(J0,J1);
  const pretil=(a,b,lado)=>{const f=lado<0?s=>[jL(s)-EP,jL(s)]:s=>[jR(s),jR(s)+EP];barrido(A,JF,a,b,s=>{const[x,y]=f(s),z=jz(s),h=z+crece(s);return[[x,z-.05],[y,z-.05],[y-(lado<0?.06:0),h],[x+(lado<0?0:.06),h]]},[null,2,2,2]);
    // pasamanos de tubo encima
    const o=s=>(f(s)[0]+f(s)[1])/2,z=s=>jz(s)+crece(s),L=cortes(max(a,J0+8),min(b,J1-8),3);for(let i=1;i<L.length;i++)barra(A,pun(JF,L[i-1],o(L[i-1]),z(L[i-1])+.26),pun(JF,L[i],o(L[i]),z(L[i])+.26),.032);for(const s of L)barra(A,pun(JF,s,o(s),z(s)),pun(JF,s,o(s),z(s)+.26),.024);
    linea(JF,a,b,lado<0?jL:jR,jz)};
  pretil(J0,J1,-1);pretil(J0,J1,1);
  // rampas: muro a los dos lados en el sur; en el norte, muro hacia la calle y talud hacia la huerta
  const muroL=(a,b)=>barrido(A,JF,a,b,s=>[[eL(s),-.3],[jL(s),-.3],[jL(s),jz(s)-.05],[eL(s),jz(s)-.05]],[null,null,null,2]);
  muroL(J0,EA);muroL(EB,J1);barrido(A,JF,J0,EA,s=>[[jR(s),-.3],[eR(s),-.3],[eR(s),jz(s)-.05],[jR(s),jz(s)-.05]],[null,2,null,null]);
  // canto corrido que remata los muros
  for(const[a,b,f]of[[J0+7,EA,eL],[EB,J1-7,eL],[J0+7,EA,eR]]){const g=f===eL?-1:1;barrido(A,JF,a,b,s=>{const x=f(s),y=x+.07*g,z=jz(s);return[[min(x,y),z-.28],[max(x,y),z-.28],[max(x,y),z+.02],[min(x,y),z+.02]]},[2,2,2,2])}
  const taludJ=s=>PEN*jz(s);barrido(A,JF,EB,J1,s=>[[eR(s)-.02,-.25],[eR(s)+taludJ(s)+.02,-.05],[eR(s)-.02,jz(s)-.04]],[null,0,null],{tapas:1});
  linea(JF,J0,EA,eL);linea(JF,J0,EA,eR);linea(JF,EB,J1,eL);
  // estribos y sus muros en vuelta
  for(const[s,g]of[[EA,1],[EB,-1]]){const z=jz(s)-.05,P=(o,h)=>pun(JF,s+g*.02,o,h),q=JF.en(s);cara(A,[P(eL(s),-.3),P(eR(s),-.3),P(eR(s),z),P(eL(s),z)],[q.u*g,q.v*g,0],[[2,0]]);cruza(JF,s,eL(s),eR(s))}
  // tablero: losa aligerada con voladizos; a la izquierda lleva el andén de peatones
  const CAN=1.05,W0=-2.9,W1=2.5,bL=s=>s<SD||s>NB?eL(s):WF;
  const secc=s=>{const z=jz(s),l=bL(s),r=eR(s),t=s>=SD&&s<=NB;return[[l,z-.36],[W0,z-.6],[W0+.35,z-CAN],[W1-.35,z-CAN],[W1,z-.6],[r,z-.36],[r,z],[l,z]]},KT=[2,2,2,2,2,2,null,2];
  barrido(A,JF,EA,SD,secc,KT);barrido(A,JF,SD,NB,s=>secc(lim(SD,NB,s)),KT);barrido(A,JF,NB,EB,s=>secc(max(NB+.01,s)),KT);
  // imposta: tira más clara que vuela 6 cm
  barrido(A,JF,EA,EB,s=>{const x=eR(s),z=jz(s);return[[x,z-.42],[x+.07,z-.42],[x+.07,z+.05],[x,z+.05]]},[2,2,2,null]);
  // juntas de dilatación en los estribos y sobre dos pilas
  const PJ=[[115,1],[132.5,1],[150,1],[168,1],[191,1],[217,1],[235,1],[253,1],[271,1]];
  for(const s of[EA,150,191,235,EB])barrido(A,JF,s-.13,s+.13,s=>[[jL(s),jz(s)+.02],[jR(s),jz(s)+.02],[jR(s),jz(s)+.034],[jL(s),jz(s)+.034]],[null,null,3,null],{tapas:0});
  // pilas: dos fustes y un dintel. Quedan fuera de la avenida (s 176-187) y de las vías (s 194-213)
  for(const[s]of PJ){const z=jz(s)-CAN,q=JF.en(s),c=-.2;for(const o of[c-1.75,c+1.75])pila(A,JF,s,o,z-.55);cajon(A,q.x+q.v*c,q.y-q.u*c,q.u,q.v,1.05,5,B0+z-.6,B0+z+.02)}
  await pausa();
  // --- peatones. Andén sobre el tablero y rampa de subida del sur, pegada a él
  const plano=(a,b,o0,o1,z)=>barrido(PL,JF,a,b,s=>{const h=z(s);return[[o1,h],[o0,h]]},[2,null],{tapas:0});
  const losaP=(a,b,o0,o1,z,sol)=>{barrido(A,JF,a,b,s=>{const h=z(s),g=sol(s)?h+.3:.3;return[[o0,h-g],[o1,h-g],[o1,h],[o0,h]]},[2,2,null,2]);plano(a,b,o0,o1,z)};
  const hueco=()=>false,macizo=()=>true,cot=2.3; // por debajo de 2,3 m la rampa va maciza
  losaP(SA,SB,ZF,WI+.1,()=>ZS,hueco);losaP(SB,SD,WF,WI+.1,zAnd,hueco);
  barrido(A,JF,SD,NB,s=>{const h=zAnd(s);return[[WF,jz(s)-.02],[WI+.1,jz(s)-.02],[WI+.1,h],[WF,h]]},[null,2,null,2]);plano(SD,NB,WF,WI+.1,zAnd);
  const sS=SB+(SD-SB)*(1-cot/ZS),sN=NC+(NA-NC)*cot/zNor;
  losaP(SB,sS,ZF,WF-.02,zRS,hueco);losaP(sS,SD,ZF,WF-.02,zRS,macizo);
  losaP(NA,NB,ZF,WF,()=>zNor,hueco);losaP(sN,NA,ZF,WF-.02,zRN,hueco);losaP(NC,sN,ZF,WF-.02,zRN,macizo);
  for(const[s,o,z]of[[SA+.7,-5.7,ZS],[140,-6.75,zRS(140)],[142,-4.7,zAnd(142)],[158,-4.75,zAnd(158)],[NB-.7,-6.75,zNor],[270,-6.75,zRN(270)]])pila(A,JF,s,o,z-.28,.24);
  const c0=o=>()=>o;
  // barandillas: borde de fuera, entre las dos rampas y contra el tablero
  barandilla(A,JF,SA,SD,c0(ZO),zRS);barandilla(A,JF,SB,SD,c0(WF),zAnd);barandilla(A,JF,SB,SD-1,c0(WF-.1),zRS);barandilla(A,JF,SA,SB,c0(WI),()=>ZS);barandilla(A,JF,SB,SD,c0(WI),zAnd);travesera(A,JF,SA+.05,ZO,WI,ZS);
  barandilla(A,JF,SD,NA,c0(WF+.05),zAnd);barandilla(A,JF,NC,NB,c0(ZO),zRN);barandilla(A,JF,NC+1,NA,c0(WF-.1),zRN);travesera(A,JF,NB-.05,ZO,WI,zNor);
  linea(JF,SA,SD,c0(ZO),zRS);linea(JF,SB,SD,c0(WF-.1),zRS);linea(JF,SB,NA,c0(WO),zAnd);linea(JF,SA,NB,c0(WI),zAnd);cruza(JF,SA+.05,ZO,WI,ZS);cruza(JF,NB-.05,ZO,WI,zNor);
  linea(JF,NC,NB,c0(ZO),zRN);linea(JF,NC,NA,c0(WF-.1),zRN);
  // desde la calle, contra lo macizo de las rampas
  for(const[a,b]of[[sS-1,SD],[NC,sN+1]]){linea(JF,a,b,c0(ZF));linea(JF,a,b,c0(WF))}cruza(JF,sS-1,ZF,WF);cruza(JF,sN+1,ZF,WF);
  await pausa();
  // malla alta sobre la vía, a los dos lados
  const MA=nuevo(),malE=(A,E,a,b,o,z,H,g)=>{const n=ceil((b-a)/2.4);for(let i=0;i<=n;i++){const s=li(a,b,i/n);barra(A,pun(E,s,o(s),z(s)-.1),pun(E,s,o(s),z(s)+H),.03);if(i<n){const t=li(a,b,(i+1)/n),P=(x,h)=>[...pun(E,x,o(x),z(x)+h),x-a,h];for(const h of[0,H])barra(A,pun(E,s,o(s),z(s)+h),pun(E,t,o(t),z(t)+h),.02);const q=E.en(s);cara(MA,[P(s,0),P(t,0),P(t,H),P(s,H)],[q.v*g,-q.u*g,0],[[3,0]])}}};
  malE(A,JF,188,217,s=>jR(s)+EP/2,s=>jz(s)+HP,1.9,1);malE(A,JF,188,217,c0(WF+.05),s=>zAnd(s)+.1,2.1,-1);

  await pausa();
  // ================= camino del norte
  const D=nuevo(),cPas=PASO;
  barrido(PL,CM,C0,C1,s=>{const z=cz(s)+.02;return[[CW,z],[0,z],[-CW,z]]},[[1,-.25,2.35],[1,2.35,-.25],null],{tapas:0});
  for(const[a,b,t]of[[C0,CA,2],[CB,C1,1]])barrido(D,CM,a,b,s=>{const z=cz(s),w=PEN*z;return[[-CW-w-.02,-.1],[CW+w+.02,-.1],[CW,z],[-CW,z]]},[null,0,null,0],{tapas:t});
  barrido(D,CM,CA,CB,s=>{const z=cz(s);return[[-CW-.3,z-.32],[-1.9,z-.4],[-1.9,z-.78],[1.9,z-.78],[1.9,z-.4],[CW+.3,z-.32],[CW+.3,z],[-CW-.3,z]]},[2,2,2,2,2,2,null,2]);
  for(const g of[-1,1]){const o=g*(CW+.1);barrido(D,CM,CA-1,CB+1,s=>{const z=cz(s);return[[o-.17,z],[o+.17,z],[o+.17,z+.45],[o-.17,z+.45]]},[2,2,2,2]);barandilla(D,CM,CA-1,CB+1,c0(o),s=>cz(s)+.42,.65,movil?.5:.24);malE(D,CM,110,126,c0(o),s=>cz(s)+.45,1.7,g);
    // bionda en las rampas
    for(const[a,b]of[[24,CA-1],[CB+1,204]]){barrido(D,CM,a,b,s=>{const z=cz(s),w=g*(CW-.06);return[[w-.025,z+.44],[w+.025,z+.44],[w+.025,z+.75],[w-.025,z+.75]]},[3,3,3,3]);const n=round((b-a)/3);for(let i=0;i<=n;i++){const s=li(a,b,i/n);barra(D,pun(CM,s,g*(CW+.02),cz(s)-.1),pun(CM,s,g*(CW+.02),cz(s)+.72),.045)}linea(CM,a,b,c0(g*(CW-.08)),cz)}
    linea(CM,CA-1,CB+1,c0(g*(CW-.07)),cz)}
  cruza(CM,CA,-CW-9.6,CW+9.6);cruza(CM,CB,-CW-9.6,CW+9.6);

  await pausa();
  // ================= suelo que tapa la calle a ras que se pintaba debajo: tierra y hierba
  const tapa=(A,E,a,b,o0,o1,h=.16)=>barrido(A,E,a,b,s=>{const k=min(1,(s-a)/1.5+.01,(b-s)/1.5+.01)*h;return[[o0-1.4,-.05],[o1+1.4,-.05],[o1,k],[o0,k]]},[null,0,0,0],{tapas:0,paso:2});
  const TA=nuevo();TA.c=[.64,.67,.68];const TAP=[[JF,188.5,EB,-8.3,5],[CM,CA,CB,-4,4]];for(const[E,a,b,o0,o1]of TAP)tapa(TA,E,a,b,o0,o1);malla(TA,M.albero,'ponts-terra',false);
  // acera desde el pie de la rampa norte hasta la calle de al lado
  barrido(A,JF,236.6,239.7,()=>[[-13.6,-.02],[WI-2,-.02],[WI-2,.17],[-13.6,.17]],[null,2,2,2]);

  // ================= pintura de la calzada
  const PI=nuevo(),raya=(E,a,b,o,w,z)=>{const L=cortes(a,b,PASO);for(let i=1;i<L.length;i++){const p=(s,d)=>pun(E,s,o(s)+d,z(s)+.045);cara(PI,[p(L[i-1],-w/2),p(L[i],-w/2),p(L[i],w/2),p(L[i-1],w/2)],[0,0,1],[[0,0]])}};
  raya(JF,J0+1,J1-1,s=>jL(s)+.3,.11,jz);raya(JF,J0+1,J1-1,s=>jR(s)-.3,.11,jz);raya(JF,J0+4,J1-4,s=>(jL(s)+jR(s))/2,.1,jz);

  await pausa();
  // ================= la vía
  const VI=[],hilos=[],trav=[],DV=movil?95:150,tv=(()=>{ // traviesa de hormigón: rebajada en el centro
    const A=nuevo(),q=(x0,x1,y0,y1,z0,z1)=>{const P=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];cara(A,P.map(p=>[...p,z1]),[0,0,1],[[2,0]]);P.forEach((p,i)=>{const r=P[(i+1)%4],n=[r[1]-p[1],p[0]-r[0]],l=hypot(...n);cara(A,[[...p,z0],[...r,z0],[...r,z1],[...p,z1]],[n[0]/l,n[1]/l,0],[[2,0]])})};q(-.12,.12,.42,1.3,.28,.352);q(-.12,.12,-1.3,-.42,.28,.352);q(-.11,.11,-.42,.42,.28,.322);
    const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(A.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(A.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(A.u,2));g.setAttribute('color',new T.BufferAttribute(new Float32Array(A.p.length).fill(1).map((_,i)=>[.42,.39,.34][i%3]),3));g.setIndex(A.i);return g})();
  const M4=new T.Matrix4,Q=new T.Quaternion,eY=new T.Vector3(0,1,0),v3=new T.Vector3,uno=new T.Vector3(1,1,1);
  const filtro=o=>{o.computeBoundingSphere?.();o.userData.filtro=f=>f.intersectsSphere(o.boundingSphere)};
  // las medidas de la vía de la estación están en alturas absolutas: aquí se les quita B0
  const abso=z=>z-B0;
  for(const E of[VE,VO])for(let a=0;a<E.L-.5;a+=90){const b=min(E.L,a+90),ba=nuevo(),ca=nuevo(),ac=nuevo();ca.c=[.21,.095,.045];ac.c=[.62,.60,.57];
      const y=abso(BA),uvs=(A,n)=>{};barrido(ba,E,a,b,s=>[[-5.2,-.02],[5.2,-.02],[4.4,y],[-4.4,y]],[null,0,0,0],{tapas:0,paso:5});
      for(const d of VT)for(const g of[-GAL,GAL]){const w=d+g,R=(A,o0,o1,z0,z1,K)=>barrido(A,E,a,b,()=>[[w+o0,abso(z0)],[w+o1,abso(z0)],[w+o1,abso(z1)],[w+o0,abso(z1)]],K,{tapas:0,paso:5});R(ca,-.07,.07,.35,.366,[null,2,2,2]);R(ca,-.036,.036,.366,.496,[null,2,2,2]);R(ac,-.033,.033,.49,.503,[null,null,2,null])}
      VI.push(malla(ba,M.balasto,'ponts-balasto'),malla(ca,M.metal,'ponts-carril',false),malla(ac,M.acero,'ponts-carril',false));
      const n=floor((b-a)/.6),o=new T.InstancedMesh(tv,M.piedra,n*2);for(let i=0;i<n;i++)for(let j=0;j<2;j++){const p=E.en(a+.3+i*.6),d=VT[j];Q.setFromAxisAngle(eY,Math.atan2(p.v,p.u));o.setMatrixAt(i*2+j,M4.compose(v3.set(p.x+p.v*d,0,-(p.y-p.u*d)),Q,uno))}o.name='ponts-traviesas';o.receiveShadow=true;o.visible=false;filtro(o);G.add(o);trav.push(o)}
  await pausa();
  // --- catenaria: postes a los dos lados donde la ortofoto enseña sus sombras. Bajo el puente del camino los hilos bajan medio metro
  const baja=(E,s)=>E===VO?1-sua(18,75,abs(s-vC)):0,PV=[[VE,[43,77,110,163,210,261,312,363,414,465,516]],[VO,[14,60,106,151,201,249,290,334,370,430,490,550,610,667,727,792,852,894,942,985,1032,1092,1152,1212,1262]]];
  const gp=nuevo(),HPO=7.6;{const u=(x0,x1,y0,y1,z0,z1,k)=>cajon(gp,(x0+x1)/2,(y0+y1)/2,1,0,x1-x0,y1-y0,z0,z1,k);u(-.32,.32,-.3,.3,-.3,.34);for(const s of[-1,1])u(s*.17-.03,s*.17+.03,-.1,.1,.3,HPO,3);const m=movil?7:13;for(let i=0;i<m;i++)barra(gp,[-.17,0,.5+i*(HPO-.7)/m],[.17,0,.5+(i+1)*(HPO-.7)/m],.018);
    // ménsula hacia la vía (+x)
    barra(gp,[.2,0,5.75],[3.1,0,6.98],.028);barra(gp,[.2,0,7.02],[3.1,0,6.98],.018);barra(gp,[.45,0,5.95],[3.3,0,5.82],.016)}
  const geoP=(()=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(gp.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(gp.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(gp.u,2));const c=[];for(let i=0;i<gp.k.length;i+=2)c.push(...gp.k[i]>2.5?[.33,.34,.33]:[.55,.53,.49]);g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(gp.i);return g})();
  for(const[E,L]of PV){for(let i=0;i<L.length;i+=6){const t=L.slice(i,i+6).filter(s=>s<E.L),o=new T.InstancedMesh(geoP,M.metal,t.length*2);t.forEach((s,j)=>{const p=E.en(s);for(const g of[0,1]){const d=g?5.15:-5.15,x=p.x+p.v*d,y=p.y-p.u*d;Q.setFromAxisAngle(eY,Math.atan2(g?p.u:-p.u,g?-p.v:p.v));o.setMatrixAt(j*2+g,M4.compose(v3.set(x,0,-y),Q,v3.clone().set(1,1-.09*baja(E,s),1)));col.circ.push([x,y,.32])}});o.name='ponts-postes';o.castShadow=o.receiveShadow=true;filtro(o);G.add(o)}
    // hilos: sustentador, contacto y péndolas
    const H=nuevo();H.c=[.05,.045,.04];const K=[0,...L.filter(s=>s<E.L),E.L],n=movil?4:8;for(const d of VT)for(let i=1;i<K.length;i++){const a=K[i-1],b=K[i],f=(b-a)/50,z=t=>{const s=li(a,b,t);return li(6.95-.95*f*f*4*t*(1-t),5.72,baja(E,s)*.9)},c=t=>5.8-.5*baja(E,li(a,b,t)),p=(t,h)=>pun(E,li(a,b,t),d,abso(h));for(let k=0;k<n;k++){const q=k/n,e=(k+1)/n;barra(H,p(q,z(q)),p(e,z(e)),.011);barra(H,p(q,c(q)),p(e,c(e)),.011);if(k&&!movil)barra(H,p(q,c(q)),p(q,z(q)),.006)}}
    const m=malla(H,M.hierro,'ponts-hilos',false);m.userData.E=E;hilos.push(m)}
  await pausa();
  // --- cierre de malla entre la avenida y la vía, a los dos lados del puente de Joan Fuster
  const VA=nuevo(),oV=c0(7.4);{const z=()=>abso(.02),H=1.6,a=3,b=330,n=round((b-a)/2.5);for(let i=0;i<n;i++){const s=li(a,b,i/n),t=li(a,b,(i+1)/n),q=VE.en(s),P=(x,h)=>[...pun(VE,x,7.4,z()+h),x,h];cara(MA,[P(s,.05),P(t,.05),P(t,H),P(s,H)],[q.v,-q.u,0],[[3,0]]);barra(VA,pun(VE,s,7.4,0),pun(VE,s,7.4,z()+H+.05),.03);barra(VA,pun(VE,s,7.4,z()+H),pun(VE,t,7.4,z()+H),.018)}for(let i=0;i<n;i+=2)S(pun(VE,li(a,b,i/n),7.4,0),pun(VE,li(a,b,min(n,i+2)/n),7.4,0))}
  malla(VA,alt.material,'ponts-valla',false);

  await pausa();
  malla(A,alt.material,'ponts-joanfuster');malla(PL,alt.material,'ponts-pla',false);malla(D,alt.material,'ponts-cami');const mp=malla(PI,pin.material,'ponts-pintura',false);mp.renderOrder=2002;malla(MA,M.torsion,'ponts-malla',false);

  await pausa();
  // ================= el puente de la CV-500: su pila caía en mitad de las vías. Se quita y se ponen dos, una a cada lado
  {const V=[{x:-295.8,y:760.1}],F=nuevo();let quit=0;es.traverse(o=>{if(!o.isMesh||o.name!=='pueblo-altas'||o.parent===G)return;const p=o.geometry.attributes.position,k=o.geometry.attributes.kd,a=p.array;if(o.userData.sinPila)return;for(let i=0;i<p.count;i+=4){let den=true,ab=false;for(let j=0;j<4;j++){const x=a[(i+j)*3],y=-a[(i+j)*3+2],z=a[(i+j)*3+1];if(k.getX(i+j)!==2||hypot(x-V[0].x,y-V[0].y)>5.2||z>8.2){den=false;break}if(z<8.1)ab=true}if(den&&ab){for(let j=0;j<4;j++)a[(i+j)*3+1]=-3;quit++}}if(quit){p.needsUpdate=true;o.userData.sinPila=quit}});
    const q={u:-.483,v:-.876},c=t=>[-285.93-19.74*t/40.8,777.96-35.72*t/40.8];for(const t of[8.2,30.6]){const[x,y]=c(t);for(const o of[-2.4,2.4]){const X=x+q.v*o,Y=y-q.u*o,n=movil?8:14;for(let i=0;i<n;i++){const a=6.2832*i/n,b=6.2832*(i+1)/n,m=(a+b)/2,p=(t,z)=>[X+.45*Math.cos(t),Y+.45*Math.sin(t),z];cara(F,[p(a,-.3),p(b,-.3),p(b,7.5),p(a,7.5)],[Math.cos(m),Math.sin(m),0],[[2,0]])}col.circ.push([X,Y,.45])}cajon(F,x,y,q.u,q.v,1.1,7.6,7.35,8.03)}
    malla(F,alt.material,'ponts-cv500')}

  await pausa();
  // ================= lo que había en medio: árboles y sus choques, y los choques de la pila quitada
  const estorba=(x,y)=>{let q=VE.cerca(x,y);if(q&&q.s>0&&q.s<VE.L&&abs(q.o)<6.2)return true;q=VO.cerca(x,y);if(q&&q.s>0&&q.s<VO.L&&abs(q.o)<6.2)return true;q=JF.cerca(x,y);if(q&&q.s>J0-2&&q.s<J1&&q.o>-8.6&&q.o<(q.s>EB?eR(q.s)+taludJ(q.s)+.6:5.2))return true;q=CM.cerca(x,y);return!!q&&q.s>4&&q.s<C1&&abs(q.o)<CW+PEN*cz(q.s)+.6};
  if(!movil||J){const B=window.__comun['./bosque.js'].bosque;let n=0;for(const i of B?.its||[])if(!i.fuera&&(i.x>420||i.x<-40)&&estorba(i.x,i.y)){i.fuera=1;n++;for(const k of['t','c','p'])if(i[k])for(let j=0;j<11;j++)i[k][j]=0}if(n)B.ux=1e9;
    for(const L of J.circ.values())for(let j=L.length;j--;){const c=L[j];if(!c.alt&&c[2]<.6&&estorba(c[0],c[1]))L.splice(j,1)}
    for(const L of J.segs.values())for(let j=L.length;j--;){const s=L[j],d=x=>hypot((s[0]+s[2])/2+295.8,(s[1]+s[3])/2-760.1);if(!s.alt&&d()<4.6&&hypot(s[2]-s[0],s[3]-s[1])<1.6)L.splice(j,1)}}

  // ================= por dónde se anda. Cada suelo: de a a b, entre l y r; h su altura, g su grueso, sol si por debajo es macizo; m lo que sobresale a los lados
  const macS=s=>s<EA||s>EB,SU=[
    {E:JF,a:J0,b:J1,l:jL,r:jR,h:jz,g:CAN,sol:macS,m:EP,t:'asfalto'},
    {E:JF,a:SA,b:NB,l:c0(WO),r:c0(WI),h:zAnd,g:.4,sol:hueco,m:.1,t:'acera'},
    {E:JF,a:SA,b:SD+.3,l:c0(ZO),r:c0(WF-.1),h:zRS,g:.32,sol:s=>s>sS-1,m:.1,t:'acera'},{E:JF,a:NC-.3,b:NB,l:c0(ZO),r:c0(WF-.1),h:zRN,g:.32,sol:s=>s<sN+1,m:.1,t:'acera'},
    // los dos rellanos, de lado a lado
    {E:JF,a:SA,b:SB,l:c0(ZO),r:c0(WI),h:()=>ZS,g:.32,sol:hueco,m:.1,t:'acera'},{E:JF,a:NA,b:NB,l:c0(ZO),r:c0(WI),h:()=>zNor,g:.4,sol:hueco,m:.1,t:'acera'},
    {E:JF,a:EB,b:J1,l:eR,r:s=>eR(s)+taludJ(s),h:(s,o)=>max(0,jz(s)-(o-eR(s))/PEN),g:0,sol:macizo,m:0,t:'hierba'},
    {E:CM,a:C0,b:C1,l:c0(-CW),r:c0(CW),h:cz,g:.8,sol:s=>s<CA||s>CB,m:.28,t:'asfalto'},
    ...[-1,1].flatMap(g=>[[C0,CA],[CB,C1]].map(([a,b])=>({E:CM,a,b,l:s=>g<0?-CW-PEN*cz(s):CW,r:s=>g<0?-CW:CW+PEN*cz(s),h:(s,o)=>max(0,cz(s)-(abs(o)-CW)/PEN),g:0,sol:macizo,m:0,t:'hierba'})))];
  let ux=1e9,uy=1e9,uq=null;const sitio=(x,y)=>{if(x!==ux||y!==uy){ux=x;uy=y;uq=[JF.cerca(x,y),CM.cerca(x,y)];if(!uq[0]&&!uq[1])uq=null}return uq};
  // qué suelo hay en (x,y) para quien va a z: el más alto al que se llega de un paso
  function busca(x,y,z){const q=sitio(x,y);if(!q)return undefined;let me=null,toca=false,tapado=false;for(const t of SU){const p=t.E===JF?q[0]:q[1];if(!p||p.s<t.a||p.s>t.b)continue;const l=t.l(p.s),r=t.r(p.s);if(p.o<l-t.m||p.o>r+t.m)continue;toca=true;const h=t.h(p.s,p.o);
      if(p.o>=l-.02&&p.o<=r+.02&&(z===undefined||h<=z+.55&&h>=z-.8)&&(!me||h>me.h))me={h,t};
      if(t.sol(p.s)?h>.55:h-t.g<(z||0)+1.85&&h>(z||0)-.8)tapado=true}
    return me||(toca?tapado?null:0:undefined)}
  function nivel(x,y,z){const r=busca(x,y,z);if(!r)return r===0?z>.8?null:0:r;return r.h}
  function alza(x,y,z){const r=busca(x,y,z);if(r)return{y:B0+r.h+.02,m:r.t.t};if(z>.8)return null;
    for(const[E,a,b,o0,o1]of TAP){const p=sitio(x,y)&&uq[E===JF?0:1];if(p&&p.s>a&&p.s<b&&p.o>o0&&p.o<o1)return{y:.03,m:'albero'}}
    for(const E of[VE,VO]){const p=E.cerca(x,y);if(p&&p.s>0&&p.s<E.L&&abs(p.o)<5.2)return{y:li(B0,BA,min(1,(5.2-abs(p.o))/.8)),m:'balasto'}}return null}
  return{G,col,siempre:false,borde:()=>9,nivel,alza,
    donde(x,y){const z=J.P.z||0;if(z<.4)return null;const q=sitio(x,y);if(!q)return null;const n=busca(x,y,z);if(!n)return null;return n.t.E===JF?'Pont de la Ronda de Joan Fuster<small>Trazado y alturas reales; estructura y barandillas inventadas</small>':'Pont del camí<small>Trazado y alturas reales; estructura inventada</small>'},
    mira({cam,aire}){const x=cam.position.x,y=-cam.position.z;for(const o of trav){const c=o.boundingSphere.center;o.visible=!aire&&hypot(c.x-x,-c.z-y)<DV}for(const o of hilos)o.visible=!aire&&o.userData.E.cerca(x,y)!==null||!aire&&hypot(x-o.userData.E.en(0).x,y-o.userData.E.en(0).y)<200},
    JF,CM,VE,VO,jz,cz,vJ,vC,SU,busca};
}
window.__ponts={crea};
})();
