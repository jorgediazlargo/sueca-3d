// Camí del Cavall: de l'avinguda del Mar a la Muntanyeta dels Sants, 2,3 km entre arrozales hasta donde empieza el suelo de la Muntanyeta.
// Trazado: OpenStreetMap (vía 209650678 y el enlace 209650675). El firme, las cunetas, la altura y los bancales que hay a los lados son inventados.
(()=>{
const LIM=3913; // aquí empieza el suelo propio de la Muntanyeta
const R0=[[371,1641.4],[371.4,1649.8],[351.5,1717.9],[313.6,1828],[301.7,1865.5],[290.6,1905],[264.1,1994.5],[263,2001.9],[263.7,2007.9],[267.3,2013.1],[272.7,2018],[281.3,2023.2],[289,2031.3],[293.2,2038.2],[293.9,2046.9],[290.7,2059.7],[279.6,2087.4],[231.8,2204.9],[185.4,2320.7],[87.5,2665.6],[83.8,2701.3],[73.9,2797.3],[62.3,2859.7],[28.8,3034.1],[-14.4,3255.4],[-35.5,3341.5],[-104.8,3600.8],[-170,3922]];
// altura de la calzada a lo largo (metros desde el arranque): sigue el terreno del principio y luego va 60 cm por encima del arrozal
const Z=[[0,-.112],[8,-.112],[20,-.15],[46,-.18],[90,-.5],[116,-.66],[150,-.6],[186,-.35],[214,-.06],[234,-.03],[256,-.24],[280,-.3],[302,-.7],[360,-.95],[402,-1.03],[432,-1.15]];
const sua=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},li=(a,b,t)=>a+(b-a)*t;
// esquinas redondeadas (dos pasadas de Chaikin) y un punto cada 4 m
const cha=P=>{const o=[P[0]];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.min(.25,9/l);if(i)o.push([li(a[0],b[0],t),li(a[1],b[1],t)]);if(i<P.length-2)o.push([li(b[0],a[0],t),li(b[1],a[1],t)])}o.push(P[P.length-1]);return o};
const E=[];{const P=cha(cha(R0));let s=0,sig=0;for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(sig<=s+l){const t=(sig-s)/l;E.push({x:li(a[0],b[0],t),y:li(a[1],b[1],t),s:sig});sig+=4}s+=l}const u=P[P.length-1];E.push({x:u[0],y:u[1],s})}
const SF=E[E.length-1].s;
const campoZ=y=>li(-1.72,-.44,sua(3440,3900,y));
const zS=(s,y)=>{for(let i=1;i<Z.length;i++)if(s<Z[i][0])return li(Z[i-1][1],Z[i][1],sua(Z[i-1][0],Z[i][0],s));return li(-1.15,-.395,sua(3440,3900,y))+.03*sua(3896,3908,y)};
E.forEach((e,i)=>{const a=E[Math.max(0,i-1)],b=E[Math.min(E.length-1,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y);e.u=(b.x-a.x)/l;e.v=(b.y-a.y)/l;e.z=zS(e.s,e.y);e.hw=li(2.1,2.5,sua(3700,3900,e.y))});
// tramo más cercano; el camino no vuelve nunca atrás en y salvo unos metros, así que basta mirar cerca
const T0=new Int16Array(Math.ceil((3960-1600)/8));{for(let k=0;k<T0.length;k++){const y=1600+k*8+4;let m=1e9;E.forEach((e,i)=>{const d=Math.abs(e.y-y);if(d<m){m=d;T0[k]=i}})}}
function eje(x,y){if(y<1600||y>3950)return null;const c=T0[Math.max(0,Math.min(T0.length-1,(y-1600)/8|0))];let m=1e9,r=null;for(let i=Math.max(1,c-14);i<=Math.min(E.length-1,c+14);i++){const a=E[i-1],b=E[i],u=b.x-a.x,v=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*u+(y-a.y)*v)/(u*u+v*v))),d=Math.hypot(x-a.x-u*t,y-a.y-v*t);if(d<m){m=d;r={d,z:li(a.z,b.z,t),hw:li(a.hw,b.hw,t),s:li(a.s,b.s,t),x:a.x+u*t,y:a.y+v*t}}}return r}
const ARC=1.6; // arcén pisable
function borde(x,y){const e=eje(x,y);if(!e||e.d>40)return 9;return y<1639?9:e.d-e.hw-ARC}
function pisa(x,y){if(y<1640||y>=LIM)return null;const e=eje(x,y);if(!e||e.d>e.hw+ARC+.6)return null;return{y:e.z-(e.d>e.hw?.05*Math.min(1,(e.d-e.hw)/1.2):0),m:e.d>e.hw?'arena':'asfalto'}}
// 0 lejos del camino, 1 en su mitad norte: con esto se abre la niebla y aparece la Muntanyeta a lo lejos
function cerca(x,y){if(y<2300||y>LIM+300||x>1200)return 0;const e=eje(x,Math.min(y,3949));return sua(2350,3250,y)*(1-sua(180,420,e?e.d:1e9))}

// bancales: los mismos que pinta la Muntanyeta a lo lejos. En el sur están segados y encharcados y, hacia el norte, van saliendo verdes uno a uno
const PAR=`float cavH(vec2 c){return fract(dot(c,vec2(.754877,.569840))+.31);}
vec4 cavP(vec2 w){vec2 g=mat2(.94,.34,-.34,.94)*w/vec2(150.,92.);float o=step(.5,fract(floor(g.x)*.5))*.4;g.y+=o;vec2 c=floor(g),b=abs(fract(g)-.5);vec2 m=vec2((c.x+.5)*150.,(c.y+.5-o)*92.);float yc=-.34*m.x+.94*m.y;
 return vec4(step(cavH(c),smoothstep(2650.,3700.,yc)),max((b.x-.5)*150.,(b.y-.5)*92.),cavH(c.yx+3.),0.);}`;
const parcela=(x,y)=>{const f=v=>v-Math.floor(v),gx=(.94*x-.34*y)/150;let gy=(.34*x+.94*y)/92;/* mat2 va por columnas */const o=f(Math.floor(gx)*.5)>=.5?.4:0;gy+=o;const cx=Math.floor(gx),cy=Math.floor(gy),bx=Math.abs(f(gx)-.5),by=Math.abs(f(gy)-.5),yc=-.34*(cx+.5)*150+.94*(cy+.5-o)*92;return{v:f(cx*.754877+cy*.56984+.31)<=sua(2650,3700,yc),l:Math.max((bx-.5)*150,(by-.5)*92)}};
const RU=`float cavh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float cavr(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cavh(i),cavh(i+vec2(1,0)),f.x),mix(cavh(i+vec2(0,1)),cavh(i+vec2(1,1)),f.x),f.y);}`;
// borde oeste de los campos que ya trae la carretera del Mareny
const OE='(190.+(w.y-2250.)*.485)';

function crea({es,movil}){
  const T=window.__comun.three,G=new T.Group;G.name='cavall';
  const mat=(clave,cab,color,rug,op={})=>{const m=new T.MeshStandardMaterial({roughness:.95,envMapIntensity:.7,...op});m.customProgramCacheKey=()=>'cavall-'+clave;m.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 vCa;varying vec2 vCu;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCa=(modelMatrix*vec4(position,1.)).xyz;vCu=uv;');
    s.fragmentShader='varying vec3 vCa;varying vec2 vCu;float ruC=.95;\n'+s.fragmentShader.replace('#include <common>','#include <common>\n'+RU+PAR+cab).replace('#include <color_fragment>','#include <color_fragment>\n{vec2 w=vec2(vCa.x,-vCa.z);'+color+'}').replace('#include <roughnessmap_fragment>','float roughnessFactor=ruC;')};return m};
  const malla=(p,uv,ix,m,nom)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,m);o.name=nom;o.receiveShadow=true;G.add(o);return o};
  // color común de verde y barro, también para el talud
  const CAMPO=`vec3 cavC(vec2 w,out float ru){vec4 q=cavP(w);float f=max(fwidth(w.x)+fwidth(w.y),.003),ce=1.-smoothstep(.05,.6,f),n1=cavr(w*.05),n2=cavr(w*.6),n3=cavr(w*7.);
   vec3 v=mix(vec3(.080,.165,.028),vec3(.140,.195,.052),q.z)*(.80+.30*n1+.16*n2)*mix(1.,.62+.7*n3,ce);
   float ag=smoothstep(.50,.62,cavr(w*.013+q.z*9.)*.7+n2*.12+n1*.24);
   vec2 g=mat2(.94,.34,-.34,.94)*w;float ma=ce*smoothstep(.34,.10,length(fract(g*vec2(3.4,3.4)+.2*n2)-.5))*step(.25,cavh(floor(g*3.4)));
   vec3 b=mix(vec3(.205,.160,.102),vec3(.235,.200,.110),n1)*(.74+.34*n2);b=mix(b,vec3(.095,.082,.066),ag*.75);b=mix(b,vec3(.42,.34,.20),ma*.55);
   ru=mix(mix(.95,.22,ag*(1.-ma)),1.,q.x);vec3 k=mix(b,v,q.x);float li=smoothstep(-1.5,-.7,q.y);ru=mix(ru,.95,li);return mix(k,vec3(.215,.195,.095)*(.7+.5*n2),li*.85);}`;
  // --- arrozales
  const YS=[2235,2345,2700,3100,3440,3520,3600,3680,3760,3840,3900,LIM+.4],p=[],uv=[],ix=[];
  const banda=(x0,x1,Y)=>{const n=p.length/3;Y.forEach(y=>{for(const x of[x0,x1]){p.push(x,campoZ(Math.min(y,LIM)),-y);uv.push(0,0)}});for(let i=0;i<Y.length-1;i++){const a=n+i*2;ix.push(a,a+1,a+3,a,a+3,a+2)}};
  banda(-2600,1100,YS);banda(-108.4,1300,[LIM+.4,4250]);
  const campos=malla(p,uv,ix,mat('campos',CAMPO,`float al=smoothstep(2240.,2330.,w.y+18.*cavr(w*.08))*(1.-smoothstep(-40.,0.,w.x-${OE}+14.*cavr(w*.06)));if(al<.01)discard;diffuseColor=vec4(cavC(w,ruC),al);`,null,{transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),'cavall-campos');campos.renderOrder=2003;campos.frustumCulled=false;
  // --- calzada, arcenes y taludes: u = metros a la derecha del eje, v = metros a lo largo
  const SEC=[-6.4,-3.5,-2.6,0,2.6,3.5,6.4],P=[],U=[],X=[];
  E.forEach((e,i)=>{const nx=e.v,ny=-e.u,k=e.hw/2.1;SEC.forEach((d,j)=>{const w=Math.sign(d)*(Math.abs(d)>3?Math.abs(d)+e.hw-2.1:Math.abs(d)*k),b=Math.abs(d)>6?Math.min(e.z-.35,campoZ(e.y)-.12)-(e.s<720?.9:0):Math.abs(d)>3?e.z-.07:Math.abs(d)>2?e.z-.03:e.z;P.push(e.x+nx*w,b,-(e.y+ny*w));U.push(w/k,e.s)});if(i)for(let j=0;j<SEC.length-1;j++){const a=(i-1)*SEC.length+j,c=i*SEC.length+j;X.push(a,a+1,c+1,a,c+1,c)}});
  const cam=malla(P,U,X,mat('camino',CAMPO,`float a=abs(vCu.x),n1=cavr(w*.35),n2=cavr(w*2.1),n3=cavr(w*13.),f=max(fwidth(w.x)+fwidth(w.y),.003),ce=1.-smoothstep(.04,.3,f);
   float no=smoothstep(3300.,3880.,w.y);
   // firme gris gastado, con rodadas más claras, parches y grietas; al llegar a la Muntanyeta toma el tono rosado de allí
   vec3 as=mix(vec3(.235,.225,.212),vec3(.262,.226,.208),no)*(.86+.16*n1+.10*n2)*mix(1.,.80+.40*n3,ce*.8);
   as*=1.+.10*smoothstep(.5,0.,abs(a-.95));vec2 pc=floor(vec2(vCu.x/2.1+4.,vCu.y/7.)),pf=fract(vec2(vCu.x/2.1+4.,vCu.y/7.));float pa=step(.90,cavh(pc+7.))*step(.12,pf.x)*step(pf.x,.80)*step(.2,pf.y)*step(pf.y,.35+.6*cavh(pc));as=mix(as,as*vec3(.66,.66,.67),pa*.8*(1.-no));as*=mix(1.,.72+.56*cavh(floor(w*70.)),1.-smoothstep(.006,.05,f));
   float gr=smoothstep(.012,.0,abs(cavr(vec2(vCu.x*1.1,vCu.y*.5)+.35*n2)-.5))*(1.-smoothstep(.01,.08,f));as*=1.-.38*gr*smoothstep(.55,.75,n1);
   float bo=2.1+.32*(n2-.5)+.18*(cavr(w*6.)-.5),fi=1.-smoothstep(bo-.10,bo+.10,a);
   vec3 ti=mix(vec3(.33,.265,.175),vec3(.40,.330,.225),n1)*(.78+.30*n2+.18*n3*ce),hi=mix(vec3(.150,.165,.058),vec3(.225,.205,.095),n2)*(.62+.75*n3);
   float ye=smoothstep(2.7,3.7,a+1.5*(n2-.5)+.8*(n1-.5));vec3 k=mix(ti,hi,ye);float rz;vec3 ca=cavC(w,rz);k=mix(k,ca,smoothstep(5.2,6.3,a)*step(2330.,w.y));
   k=mix(k,as,fi);ruC=mix(.96,.86,fi);diffuseColor.rgb=k;float ini=smoothstep(0.,5.,vCu.y);diffuseColor.a=ini*(1.-smoothstep(3915.,3921.,w.y+2.*(n2-.5)));`,null,{transparent:true}),'cavall-camino');cam.renderOrder=2004;cam.frustumCulled=false;
  cam.geometry.computeVertexNormals();

  // --- matas del arcén y arroz de los bancales verdes, por trozos de 60 m
  let sem=11;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
  const mata=(n,alto,abre,anc,c0,c1)=>{const p=[],c=[],nn=[];for(let i=0;i<n;i++){const a=az()*6.283,r=abre*(.3+.7*az()),h=alto*(.6+.4*az()),bx=Math.cos(a)*r*.35,by=Math.sin(a)*r*.35,tx=Math.cos(a)*r,ty=Math.sin(a)*r,ox=-Math.sin(a)*anc,oy=Math.cos(a)*anc;p.push(bx-ox,0,by-oy,bx+ox,0,by+oy,tx,h,ty);c.push(...c0,...c0,...c1);for(let k=0;k<3;k++)nn.push(Math.cos(a)*.25,.95,Math.sin(a)*.25)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
  const mv=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.9});
  const gM=mata(movil?7:12,.42,.26,.012,[.19,.18,.07],[.44,.40,.18]),gA=mata(movil?8:14,.60,.34,.013,[.10,.19,.03],[.27,.42,.09]);
  const trozos=[],M4=new T.Matrix4,q=new T.Quaternion,eY=new T.Vector3(0,1,0),v3=new T.Vector3,sc=new T.Vector3;
  const inst=(g,L,nom)=>{if(!L.length)return;const o=new T.InstancedMesh(g,mv,L.length);L.forEach(([x,z,y,s],i)=>{q.setFromAxisAngle(eY,az()*6.28);M4.compose(v3.set(x,z,-y),q,sc.set(s,s*(.8+.4*az()),s));o.setMatrixAt(i,M4)});o.computeBoundingSphere();o.name=nom;o.receiveShadow=true;o.visible=false;o.userData.filtro=f=>f.intersectsSphere(o.boundingSphere);G.add(o);trozos.push(o)};
  const den=movil?.45:1;for(let i=8;i<E.length-1;i+=15){const m=[],a=[];for(let k=i;k<Math.min(i+15,E.length-1);k++){const e=E[k],nx=e.v,ny=-e.u;
      for(let j=0;j<11*den;j++){const l=az()<.5?-1:1,d=e.hw+.75+az()*az()*3.2,t=az()*4,x=e.x+nx*l*d+e.u*t,y=e.y+ny*l*d+e.v*t;if(d>e.hw+1.5&&e.s<720)continue;const h=d-e.hw<1.4?e.z-.07:li(e.z-.07,campoZ(e.y)-.1,(d-e.hw-1.4)/2.9);m.push([x,h-.03,y,.55+az()*.75])}
      if(e.y>2500&&e.y<LIM-3)for(let j=0;j<(movil?260:380)*den;j++){const l=az()<.5?-1:1,d=e.hw+4.4+az()*(movil?8:12),t=az()*4,x=e.x+nx*l*d+e.u*t,y=e.y+ny*l*d+e.v*t,c=parcela(x,y);if(c.v&&c.l<-1.6&&y<LIM-1)a.push([x,campoZ(y)-.02,y,.8+az()*.5])}}
    inst(gM,m,'cavall-matas');inst(gA,a,'cavall-arroz')}

  // --- la Muntanyeta a lo lejos: se retoca lo que ya pinta ella para que case con los bancales de aquí
  let U2=null;const engancha=mun=>{if(U2||!mun)return;const ca=mun.G.getObjectByName('campos'),le=mun.G.getObjectByName('lejos');if(!ca||!le)return;U2={cavA:{value:1},cavT:{value:0}};
    for(const[o,cerc]of[[ca,1],[le,0]]){const m=o.material,a=m.fragmentShader;let s=a.replace('k=mix(k,vec3(.13,.11,.07),li*.6)','k=mix(mix(vec3(.098,.082,.052),vec3(.112,.098,.054),n)*(.80+.34*ru(w*.05)),k,cavP(w).x);k=mix(k,vec3(.13,.11,.07),li*.6)').replace('vec3 campo(',PAR+'uniform float cavA,cavT;\nvec3 campo(');
      const c=s.lastIndexOf('gl_FragColor'),f=s.lastIndexOf('}');let ex='gl_FragColor.a=cavA;';if(cerc){s=s.slice(0,c)+`if(cavT>-.5&&w.y>2235.&&w.y<${LIM}.4&&w.x>-2600.&&w.x<${OE}-20.)discard;if(cavT>-.5&&w.x>-108.4&&w.y>=${LIM}.4&&w.y<4250.&&w.x<${OE}-20.)discard;if(cavT>.5&&(w.y<2235.||w.x>=${OE}-20.))discard;`+s.slice(c,f)+ex+'}'}else s=s.slice(0,f)+ex+'}';
      if(s===a)console.warn('cavall: la Muntanyeta ha cambiado');m.fragmentShader=s;m.uniforms.cavA=U2.cavA;m.uniforms.cavT=U2.cavT;m.transparent=true;m.needsUpdate=true}};
  const col={seg:[],circ:[]};
  return{G,col,borde,alza:pisa,cerca,siempre:true,
    donde:(x,y)=>borde(x,y)<.5&&y>1645&&y<LIM?'Camí del Cavall<small>Trazado real; firme, cunetas y bancales inventados</small>':null,
    // una vez por fotograma: k = cuánto se ve ya la Muntanyeta desde la zona de la carretera
    mira({cam,zona,mun,aire}){engancha(mun);const x=cam.position.x,y=-cam.position.z,k=zona==='muntanyeta'?1:cerca(x,y);if(U2){U2.cavA.value=aire?1:sua(.25,.9,k);U2.cavT.value=aire?-1:zona==='muntanyeta'?0:1}
      campos.visible=!aire; // en el mapa bastan los campos de siempre y el camino
      for(const o of trozos){const c=o.boundingSphere.center,d=Math.hypot(c.x-x,-c.z-y);o.visible=!aire&&d<(o.name==='cavall-matas'?170:movil?95:135)}},eje,E,SF};
}
window.__cavall={crea};
})();
