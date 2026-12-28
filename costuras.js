// Remates donde se juntan las zonas: avinguda del Mar (y = 1640) y entrada al Mareny (x = 3480).
// Se crea con la carretera y el Mareny ya cargados: toma de ellos la altura del suelo.
(()=>{
const YS=1640,XE=3480;
let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const rd=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),q=t=>t*t*(3-2*t),f=q(x-i),g=q(y-j),m=(a,b,t)=>a+(b-a)*t;return m(m(hs(i,j),hs(i+1,j),f),m(hs(i,j+1),hs(i+1,j+1),f),g)};
const sua=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const dentro=(P,x,y)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,e]=P[j];if(b>y!==e>y&&x<(c-a)*(y-b)/(e-b)+a)d=!d}return d};

async function crea({es,pausa=()=>{}}){
  const T=window.__comun.three,G=new T.Group;G.name='costuras';
  const col=h=>new T.Color(h),mez=(a,b,t)=>a.clone().lerp(b,t);
  // altura del suelo de las zonas en un punto
  const suelos=[];es?.traverse(o=>{if(o.isMesh&&/^tray-suelo/.test(o.name))suelos.push(o)});
  const rc=new T.Raycaster,ab=new T.Vector3(0,-1,0);rc.layers.enableAll();
  const alt=(x,y)=>{if(y<=YS)return -.13;rc.set(new T.Vector3(x,3,-y),ab);let m=-9;for(const o of suelos)for(const h of rc.intersectObject(o,false))m=Math.max(m,h.point.y);return m<-.3?-.13:m};
  // grano fino para que los parches no queden lisos
  const cv=document.createElement('canvas');cv.width=cv.height=128;{const g=cv.getContext('2d'),d=g.createImageData(128,128);for(let i=0;i<128*128;i++){const v=205+az()*50;d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0)}
  const gr=new T.CanvasTexture(cv);gr.wrapS=gr.wrapT=T.RepeatWrapping;gr.colorSpace=T.SRGBColorSpace;gr.anisotropy=4;
  const mSuelo=new T.MeshStandardMaterial({map:gr,vertexColors:true,transparent:true,roughness:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const mPint=new T.MeshStandardMaterial({vertexColors:true,roughness:.75,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
  const mObra=new T.MeshStandardMaterial({map:gr,vertexColors:true,roughness:.92});
  const mMata=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide});
  const malla=(p,n,c,k,m,nom,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,k));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(p.length/3*2).fill(0),2));const o=new T.Mesh(g,m);o.name=nom;o.receiveShadow=true;G.add(o);return o};
  // rejilla de suelo: f(x,y) da color y opacidad
  const S={p:[],n:[],c:[],u:[]};
  const rejilla=async(x0,x1,y0,y1,px,py,f,z)=>{const nx=Math.round((x1-x0)/px),ny=Math.round((y1-y0)/py),V=[];for(let j=0;j<=ny;j++,await pausa())for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,y=y0+(y1-y0)*j/ny,[c,a]=f(x,y);V.push([x,z===undefined&&a>0?alt(x,y)+.006:z??-.13,-y,c.r,c.g,c.b,a])}
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,q=[a,a+1,a+nx+2,a,a+nx+2,a+nx+1];if(q.every(k=>V[k][6]<=0))continue;for(const k of q){const v=V[k];S.p.push(v[0],v[1],v[2]);S.n.push(0,1,0);S.c.push(v[3],v[4],v[5],v[6]);S.u.push(v[0]/1.6,v[2]/1.6)}}};
  const asfP=col(0x776f67),asfC=col(0x5a5350),asfM=col(0x615c5a),verde=col(0x59603a),tierra=col(0x7a6c55),pol=col(0x9a8f80);

  // --- Avinguda del Mar, y = 1640: el asfalto de Sueca se funde con el de la carretera y tapa la cuña de tierra
  // junta con los campos: una linde de tierra y hierba en vez de la franja lisa; sobre el camino se aclara y se funde
  const camino=col(0x94856f);
  await rejilla(-450,372,1636.5,1642.5,1.5,.5,(x,y)=>{if(x>369.6&&y<1640)return[tierra,0];const b=rd(x*.35,y*.6),v=sua(.4,.7,rd(x*.12+9,y*.25)*.6+b*.4)*(1-sua(362,368,x)),k=sua(341,346,x);return[mez(mez(tierra,verde,v),camino,k*sua(1639.5,1641.8,y)),sua(1636.6+b*2,1638.6+b*1.4,y)*(1-k*sua(1641.9,1642.5,y))]},-.122);
  const asf=[[369.4,1638],[371,1643.1],[372.8,1647.5],[384,1643.4],[393.2,1643.6],[399.6,1647.8],[407.9,1648],[403.9,1640],[403,1638]];
  const cunya=[[369.4,1639.9],[370.8,1643.2],[379.5,1639.9]];
  await rejilla(369,409,1640,1648,.5,.5,(x,y)=>{if(!dentro(asf,x,y)&&!dentro(cunya,x,y))return[asfP,0];const t=sua(YS,YS+7,y+rd(x*.4,y*.4)*2-1),c=mez(asfP,asfC,t);return[c,x<381&&y<1644?1:1-t]});
  // --- Entrada al Mareny, x = 3480: la calzada pasa de 9,5 a 7,5 m en 16 m, en vez de a escuadra
  const dx=.951,dy=.309,L=16;
  const bordeSur=x=>{const k=sua(XE,XE+L,x),a=4887.55+(x-XE)*dy/dx,b=4889.95+(x-XE)*.315;return a+(b-a)*k};
  await rejilla(XE-.5,XE+L+1,4886,4897,.5,.25,(x,y)=>{const s=bordeSur(x),n=4890.3+(x-XE)*.315;return[asfM,y>s-.01?(1-sua(n,n+.6,y))*(1-sua(XE+L-1,XE+L+1,x)):0]},-.124);
  const o=malla(S.p,S.n,S.c,4,mSuelo,'costuras-suelo',S.u);o.renderOrder=2001;

  // --- pintura: línea de borde que acompaña al estrechamiento
  {const p=[],n=[],c=[],b=col(0xc9c5bb);for(let i=0;i<32;i++){const a=XE-.2+i*(L+.2)/32,d=XE-.2+(i+1)*(L+.2)/32,A=bordeSur(a)+.5,D=bordeSur(d)+.5;for(const[x,y]of[[a,A-.07],[d,D-.07],[d,D+.07],[a,A-.07],[d,D+.07],[a,A+.07]]){p.push(x,-.116,-y);n.push(0,1,0);c.push(b.r,b.g,b.b)}}malla(p,n,c,3,mPint,'costuras-pintura').renderOrder=2002}

  // --- obra: pretil hasta el final del estrechamiento y compuerta donde cambia el nivel del agua
  const O={p:[],n:[],c:[],u:[]};
  const prisma=(a,b,g,z0,z1,h)=>{const c=col(h),l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],w=[-u[1]*g/2,u[0]*g/2],B=[[a[0]-w[0],a[1]-w[1]],[b[0]-w[0],b[1]-w[1]],[b[0]+w[0],b[1]+w[1]],[a[0]+w[0],a[1]+w[1]]];
    const cara=(q,n)=>{for(const k of[0,1,2,0,2,3]){const v=q[k];O.p.push(v[0],v[2],-v[1]);O.n.push(n[0],n[2],-n[1]);O.c.push(c.r,c.g,c.b);O.u.push((v[0]+v[2])/1.3,(v[1]+v[2])/1.3)}};
    cara(B.map(v=>[...v,z1]),[0,0,1]);for(let i=0;i<4;i++){const P=B[i],Q=B[(i+1)%4],d=Math.hypot(Q[0]-P[0],Q[1]-P[1]);cara([[...P,z0],[...Q,z0],[...Q,z1],[...P,z1]],[(Q[1]-P[1])/d,-(Q[0]-P[0])/d,0])}};
  const hor=0xa39a8b,hie=0x4a5450;
  for(let i=0;i<8;i++){const a=XE+i*L/8,b=a+L/8+.02;prisma([a,bordeSur(a)-.2],[b,bordeSur(b)-.2],.34,-.9,.02,hor)}
  prisma([XE+L,bordeSur(XE+L)-.2],[XE+L+.5,bordeSur(XE+L+.5)-.2],.5,-.9,.3,hor);
  prisma([XE,4877.6],[XE,4887.35],1.5,-1.2,-.02,hor);                       // pasarela de la compuerta
  prisma([XE,4887.15],[XE+3.4,4888.2],1.3,-1.2,-.03,hor);                    // tapa el pretil antiguo
  for(const y of[4879.4,4882.4,4885.4])prisma([XE-.15,y],[XE+.15,y],.3,-.05,1.5,hor);
  prisma([XE-.17,4882.4],[XE+.17,4882.4],6.3,1.45,1.7,hor);
  for(const y of[4880.9,4883.9]){prisma([XE-.04,y],[XE+.04,y],2.7,-.05,.75,hie);prisma([XE-.04,y],[XE+.04,y],.08,.7,2.15,hie);prisma([XE-.05,y],[XE+.05,y],.6,2.1,2.17,hie)}
  malla(O.p,O.n,O.c,3,mObra,'costuras-obra',O.u).castShadow=true;

  // --- matas en las dos juntas
  const H={p:[],n:[],c:[]};
  const mata=(x,y,z,h)=>{for(let i=0;i<9;i++){const a=az()*6.28,r=az()*.16,l=h*(.6+az()*.6),t=.25+az()*.5,cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r,w=.018,c=mez(verde,col(0x9a8a4e),az()*.8),f=.6+az()*.5;
    for(const[px,py,pz,s]of[[cx-Math.sin(a)*w,cy+Math.cos(a)*w,z,.6],[cx+Math.sin(a)*w,cy-Math.cos(a)*w,z,.6],[cx+Math.cos(a)*l*t,cy+Math.sin(a)*l*t,z+l,1]]){H.p.push(px,pz,-py);H.n.push(0,1,0);H.c.push(c.r*f*s,c.g*f*s,c.b*f*s)}}};
  for(let i=0;i<900;i++){const x=369-Math.pow(az(),1.6)*330;mata(x,YS+az()*2.6-1.1,-.14,.18+az()*.4)}
  for(let i=0;i<160;i++){const y=4898.8+az()*14;mata(XE+(az()-.5)*2.4,y,-.14,.15+az()*.3)}
  for(let i=0;i<200;i++){const y=4877-az()*45;mata(XE+(az()-.5)*2,y,-.16,.2+az()*.4)}
  malla(H.p,H.n,H.c,3,mMata,'costuras-matas');

  return{G,col:{seg:[],circ:[]},borde:()=>9,donde:()=>null,IR:[]}}
window.__costuras={crea};
})();
