// El coche que se conduce. Tecla F o el botón del coche: aparece donde estás y te lo llevas por cualquier calle, carretera o camino; al bajar se queda aparcado.
// Usa el mismo modelo que los coches aparcados. Cómo anda (aceleración, giro, frenos) está puesto a ojo.
(()=>{
const lim=(a,b,x)=>Math.max(a,Math.min(b,x)),li=(a,b,t)=>a+(b-a)*t,vuelta=a=>{a=(a+Math.PI)%(2*Math.PI);return(a<0?a+2*Math.PI:a)-Math.PI};
const RAD=.88,EJES=[1.25,0,-1.25],BAT=2.6,LAR=3;
function crea({M,J}){ // J: lo que presta el juego
  const T=window.__comun.three,G=new T.Group;G.name='coche';const{P,man}=J;
  const caja=new T.Group;caja.visible=false;G.add(caja);
  {const O=window.__comun['./obra.js'].Obra,C=window.__comun['./coches.js'],o=new O;C.modelo(o,1,0);C.contacto(o,1);const g=o.malla(M),bl=new T.Color(.40,.022,.02),I=new T.Matrix4;
    // malla de una sola copia: así el color de la pintura entra igual que en los aparcados
    for(const m of[...g.children])if(m.isMesh){const i=new T.InstancedMesh(m.geometry,m.material,1);i.setMatrixAt(0,I);i.setColorAt(0,m.name==='sombracoche'?new T.Color(1,1,1):bl);i.name=m.name;i.castShadow=false;i.receiveShadow=true;i.frustumCulled=false;i.userData.filtro=()=>true;/* el juego descarta las copias por su posición y ésta se mueve con el grupo */caja.add(i)}}
  // Sombra al sol. El mapa de sombras sólo se rehace cada tantos metros (rehacerlo a cada cuadro frenaría la partida) y el coche va por delante, así que la suya se dibuja aparte: el contorno de la carrocería proyectado en el suelo, y sólo donde da el sol
  const PRO=[],SOM=(()=>{const O=window.__comun['./obra.js'].Obra,C=window.__comun['./coches.js'],o=new O,ya=new Set;C.modelo(o,1,3);const p=[...o.c.values()][0].p;for(let i=0;i<p.length;i+=3){const k=[p[i],p[i+1],p[i+2]].map(v=>Math.round(v*16)).join();if(!ya.has(k)){ya.add(k);PRO.push([p[i],Math.max(0,p[i+1]),p[i+2]])}}
    const N=160,g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N*3).map((_,i)=>i%3===1?1:0),3));g.setAttribute('fu',new T.BufferAttribute(new Float32Array(N).map((_,i)=>i&1?0:1),1));g.setIndex(new T.BufferAttribute(new Uint16Array(N*6),1).setUsage(T.DynamicDrawUsage));
    const m=new T.ShadowMaterial({transparent:true,blending:T.MultiplyBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});m.onBeforeCompile=s=>{s.vertexShader='attribute float fu;varying float vFu;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvFu=fu;');s.fragmentShader='varying float vFu;\n'+s.fragmentShader.replace(/gl_FragColor = [^;]*;/,'gl_FragColor=vec4(mix(vec3(1.),vec3(.25,.30,.40),getShadowMask()*smoothstep(0.,1.,vFu)),1.);')};
    const q=new T.Mesh(g,m);q.name='sombracoche';q.receiveShadow=true;q.castShadow=false;q.frustumCulled=false;caja.add(q);return q})(),_d=new T.Vector3,_q=new T.Quaternion;
  function sombra(){const d=_d.copy(window.__comun['./mat.js'].U.solW.value);SOM.visible=d.y>.02;if(!SOM.visible)return;d.applyQuaternion(_q.copy(caja.quaternion).invert());const y=Math.max(.12,d.y),a=d.x/y,b=d.z/y,L=PRO.map(p=>[p[0]-a*p[1],p[2]-b*p[1]]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
    const cr=(o,p,q)=>(p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]),me=L=>{const r=[];for(const p of L){while(r.length>1&&cr(r[r.length-2],r[r.length-1],p)<=1e-4)r.pop();r.push(p)}r.pop();return r},H=[...me(L),...me(L.reverse())],n=Math.min(79,H.length),P=SOM.geometry.attributes.position,X=SOM.geometry.index;
    for(let i=0;i<n;i++){const p=H[i],u=H[(i+n-1)%n],v=H[(i+1)%n];let x=v[1]-u[1],z=u[0]-v[0];const l=Math.hypot(x,z)||1;x/=l;z/=l;P.setXYZ(i*2,p[0]-x*.05,.02,p[1]-z*.05);P.setXYZ(i*2+1,p[0]+x*.05,.02,p[1]+z*.05)}
    let k=0;for(let i=0;i<n;i++){const j=(i+1)%n;for(const q of[i*2,j*2,i*2+1,i*2+1,j*2,j*2+1])X.setX(k++,q)}for(let i=1;i<n-1;i++)for(const q of[0,i*2+2,i*2])X.setX(k++,q);SOM.geometry.setDrawRange(0,k);P.needsUpdate=X.needsUpdate=true}
  // estado: rum es el rumbo con el criterio del juego (0 = norte, crece hacia la izquierda)
  const A={x:0,y:0,niv:0,rum:0,v:0,z:0,cab:0,ala:0,vol:0,hay:false};let on=false,quieto=9,ant=0,camD=6.2,camB=0,son=null,choque=0,obs=null;
  const adel=()=>[-Math.sin(A.rum),Math.cos(A.rum)];
  // --- choques: tres círculos a lo largo del coche contra paredes, objetos y el límite de lo pisable
  const lista=(m,x,y)=>m.get(Math.floor(x/LAR)*4096+Math.floor(y/LAR));
  function empuja(x,y){let ex=0,ey=0;const vis=new Set;for(const[ox,oy]of[[0,0],[RAD,0],[-RAD,0],[0,RAD],[0,-RAD]]){
      for(const s of lista(J.segs,x+ox,y+oy)||[]){if(vis.has(s)||J.salta(s,A.niv))continue;vis.add(s);const u=s[2]-s[0],v=s[3]-s[1],t=lim(0,1,((x-s[0])*u+(y-s[1])*v)/(u*u+v*v||1)),a=x-s[0]-u*t,b=y-s[1]-v*t,d=Math.hypot(a,b);if(d<RAD&&d>1e-6){const k=(RAD-d)/d;if(Math.abs(a*k)>Math.abs(ex))ex=a*k;if(Math.abs(b*k)>Math.abs(ey))ey=b*k}}
      for(const c of lista(J.circ,x+ox,y+oy)||[]){if(vis.has(c)||c===obs||J.salta(c,A.niv))continue;vis.add(c);const a=x-c[0],b=y-c[1],d=Math.hypot(a,b),r=c[2]+RAD-.06;if(d<r&&d>1e-6){const k=(r-d)/d;if(Math.abs(a*k)>Math.abs(ex))ex=a*k;if(Math.abs(b*k)>Math.abs(ey))ey=b*k}}}
    // los que van andando y lo que haya dejado tirado el bazooka (src/trafico.js)
    for(const c of J.trafico?.discos(x,y,A.niv)||[]){const a=x-c[0],b=y-c[1],d=Math.hypot(a,b),r=c[2]+RAD-.04;if(d<r&&d>1e-6){const k=(r-d)/d;if(Math.abs(a*k)>Math.abs(ex))ex=a*k;if(Math.abs(b*k)>Math.abs(ey))ey=b*k}}
    return ex||ey?[ex,ey]:null}
  // en el borde de lo pisable (cuneta, acera de una casa) empuja hacia dentro
  function orilla(x,y){const b=J.borde(x,y);if(b<-.12)return null;const h=.45,g=J.borde(x+h,y)-J.borde(x-h,y),k=J.borde(x,y+h)-J.borde(x,y-h),l=Math.hypot(g,k);if(l<1e-4)return null;const m=Math.min(.14,b+.13);return[-g/l*m,-k/l*m]}
  const cabe=(x,y,rum)=>{const u=-Math.sin(rum),v=Math.cos(rum);return EJES.every(k=>{const a=x+u*k,b=y+v*k,e=empuja(a,b);return J.borde(a,b)<=0&&(!e||Math.hypot(...e)<.06)})};
  function mueve(dx,dy,dr){const x0=A.x,y0=A.y,r0=A.rum;const rum0=r0+dr;let x=x0+dx,y=y0+dy,rum=rum0,toc=0;
    for(let n=0;n<5;n++){let hay=false;const u=-Math.sin(rum),v=Math.cos(rum);for(const k of EJES){const a=x+u*k,b=y+v*k,c=orilla(a,b);if(c){x+=c[0];y+=c[1];rum+=lim(-.03,.03,(v*c[0]-u*c[1])*-k*.25);toc+=.004}const e=empuja(a,b);if(!e)continue;const l=Math.hypot(...e);if(l<.004)continue;hay=true;toc+=l;x+=e[0]*.8;y+=e[1]*.8;/* el empujón también gira el coche */rum+=lim(-.05,.05,(v*e[0]-u*e[1])*-k*.25)}if(!hay)break}
    const m0=malo(x0,y0,r0);
    if(vale(malo(x,y,rum),m0)&&alcanza(x,y)){A.x=x;A.y=y;A.rum=rum;return toc}
    // los empujones no han servido (encajado entre dos cosas): el movimiento a secas, si no lo mete más
    if(vale(malo(x0+dx,y0+dy,rum0),m0)&&alcanza(x0+dx,y0+dy)){A.x=x0+dx;A.y=y0+dy;A.rum=rum0;return toc}
    if(vale(malo(x0+dx,y0+dy,r0),m0)&&alcanza(x0+dx,y0+dy)){A.x=x0+dx;A.y=y0+dy;return toc}
    return 9}
  // cuánto invade: metros fuera de lo pisable más metros dentro de paredes y objetos, en el peor de los tres círculos
  const malo=(x,y,rum)=>{const u=-Math.sin(rum),v=Math.cos(rum);let m=0;for(const k of EJES){const a=x+u*k,b=y+v*k,e=empuja(a,b);m=Math.max(m,Math.max(0,Math.min(2,J.borde(a,b)))*.5+(e?Math.hypot(...e):0))}return m};
  const vale=(m,m0)=>m<.25||m<m0+1e-4&&m0<1.5;
  // a qué altura queda en (x,y) viniendo de la que lleva; null si no se puede pasar (borde de un puente, muro de un túnel)
  const alcanza=(x,y)=>{const z=J.niv(x,y,A.niv);if(z===null)return false;if(Math.abs(z)>1)for(const l of[.8,-.8])if(J.niv(x+Math.cos(A.rum)*l,y+Math.sin(A.rum)*l,z)===null)return false;A.niv=z;return true};
  const cabeAprox=(x,y,rum)=>{const u=-Math.sin(rum),v=Math.cos(rum);return EJES.every(k=>{const e=empuja(x+u*k,y+v*k);return!e||Math.hypot(...e)<.25})};
  // en el límite de lo pisable el coche resbala a lo largo en vez de clavarse
  function resbala(dx,dy){const l=Math.hypot(dx,dy);if(l<1e-5)return false;for(const a of[.12,-.12,.3,-.3,.6,-.6]){const c=Math.cos(a),s=Math.sin(a);if(mueve((dx*c-dy*s)*.8,(dx*s+dy*c)*.8,a*.35)<9)return true}return false}
  function altura(){const u=-Math.sin(A.rum),v=Math.cos(A.rum),n=(a,b)=>J.pisa(a,b,J.niv(a,b,A.niv)??A.niv).y,d=n(A.x+u*1.3,A.y+v*1.3),t=n(A.x-u*1.3,A.y-v*1.3),i=n(A.x-v*.7,A.y+u*.7),r=n(A.x+v*.7,A.y-u*.7);return[(d+t+i+r)/4,Math.atan2(d-t,2.6),Math.atan2(r-i,1.4)]}
  function pinta(){caja.position.set(A.x,A.z,-A.y);caja.rotation.set(0,A.rum+Math.PI/2,0,'YZX');caja.rotation.z=A.cab;caja.rotation.x=-A.ala;sombra();caja.updateMatrixWorld(true)}
  window.__cocheEst=J.coche=A; // para las pruebas y para el tráfico
  // --- botón y velocímetro
  const css=document.createElement('style');css.textContent=`#bcoche,#kmh{display:none}.jugando #bcoche{display:flex;align-items:center;gap:8px;position:fixed;right:18px;bottom:18px;height:44px;padding:0 14px;border:0;border-radius:22px;background:#1a141090;color:#fbf6ea;font:600 14px "Avenir Next",Avenir,"Segoe UI",sans-serif;z-index:2;cursor:pointer}
#bcoche svg{width:24px;height:24px;fill:none;stroke:#fbf6ea;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}.jugando.tactil #bcoche{right:max(12px,env(safe-area-inset-right));top:calc(max(12px,env(safe-area-inset-top)) + 58px);bottom:auto;width:48px;height:48px;padding:0;justify-content:center;border-radius:50%}.jugando.tactil #bcoche span,.jugando.tactil #bcoche kbd{display:none}
.conduce #bcoche{background:#f2c14e!important;color:#1a1410}.conduce #bcoche svg{stroke:#1a1410}.jugando.conduce #kmh{display:block;position:fixed;left:50%;bottom:max(20px,calc(env(safe-area-inset-bottom) + 14px));transform:translateX(-50%);font:600 26px "Avenir Next",Avenir,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 1px 4px #000c;pointer-events:none}#kmh small{font-size:14px;font-weight:600;margin-left:4px}.conduce #mira,.conduce #pcorre{display:none!important}body.foto #bcoche,body.foto #kmh{display:none!important}`;document.head.append(css);
  const bt=document.createElement('button');bt.id='bcoche';bt.setAttribute('aria-label','Coger el coche');bt.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 16.5v-4l2.2-5.2A1.6 1.6 0 0 1 7.700 6.300h8.600a1.600 1.600 0 0 1 1.500 1L20 12.500v4zM4 12.500h16M6 16.500v2M18 16.500v2M7.200 14.600h.01M16.800 14.600h.01"/></svg><span>Coche</span><kbd>F</kbd>';document.body.append(bt);
  const km=document.createElement('div');km.id='kmh';document.body.append(km);const tx=bt.querySelector('span');
  bt.addEventListener('click',e=>{e.stopPropagation();bt.blur();cambia()});
  addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&man.activo&&!(e.metaKey||e.ctrlKey||e.altKey))cambia()});
  const rot=()=>{A.on=on;document.body.classList.toggle('conduce',on);tx.textContent=on?'Bajar':'Coche';bt.setAttribute('aria-label',on?'Bajar del coche':'Coger el coche')};
  const quita=()=>{if(!obs)return;for(const o of obs.trio)for(const L of J.circ.values()){const i=L.indexOf(o);if(i>=0)L.splice(i,1)}obs=null};
  const deja=()=>{const[u,v]=adel(),t=[-1.3,0,1.3].map(k=>{const c=[A.x+u*k,A.y+v*k,.8];if(Math.abs(A.niv)>.5)c.alt=[A.niv-1.2,A.niv+1.8];return c});obs={trio:t};J.anade({seg:[],circ:t})};
  function cambia(){on?baja():sube()}
  function sube(){if(on)return true;if(J.dentro()||P.pz!=null||P.sp!=null){man.aviso('Aquí no cabe el coche');return false}
    quita();let mejor=null;
    // si el coche está al lado, te subes a él; si no, aparece aquí mirando hacia donde miras o a lo largo de la calle
    if(A.hay&&Math.hypot(A.x-P.x,A.y-P.y)<5&&cabeAprox(A.x,A.y,A.rum))mejor=[A.x,A.y,A.rum];
    else busca:for(let r=0;r<=9;r+=.75)for(let k=0;k<(r?12:1);k++){const a=P.yaw+k*Math.PI/6,x=P.x-Math.sin(a)*r,y=P.y+Math.cos(a)*r;if(J.borde(x,y)>0)continue;for(let g=0;g<12;g++){const rum=P.yaw+(g%2?-1:1)*Math.ceil(g/2)*Math.PI/12;if(cabe(x,y,rum)&&cabe(x-Math.sin(rum)*2.5,y+Math.cos(rum)*2.5,rum)){mejor=[x,y,rum];break busca}}}
    if(!mejor){if(A.hay)deja();man.aviso('Aquí no cabe el coche');return false}
    if(Math.hypot(A.x-mejor[0],A.y-mejor[1])>.01||!A.hay)A.niv=J.niv(mejor[0],mejor[1],P.z||0)??(P.z||0);[A.x,A.y,A.rum]=mejor;A.v=A.vol=0;A.hay=on=true;[A.z,A.cab,A.ala]=altura();caja.visible=true;man.fijo&&man.fija(false);man.salto=false;quieto=9;P.x=A.x;P.y=A.y;P.yaw=A.rum;P.pit=-.06;P.z=A.niv;ant=P.yaw;camD=6.2;rot();pinta();motor();
    if(!cambia.v){cambia.v=1;man.aviso(man.tactil?'Palanca: acelerar, frenar y girar':'W acelera · S frena · A y D giran · F baja')}return true}
  function baja(ya){if(!on)return;on=false;A.v=0;rot();calla();man.fijo&&man.fija(false);man.salto=false;if(ya){deja();return}const[u,v]=adel();
    for(const[l,k]of[[-1.55,0],[1.55,0],[-1.55,-1.5],[1.55,-1.5],[0,-3],[0,3]]){const x=A.x+v*l+u*k,y=A.y-u*l+v*k,e=empujaP(x,y);if(J.borde(x,y)<=0&&!e){P.x=x;P.y=y;break}}
    P.yaw=A.rum;P.pit=0;P.z=J.niv(P.x,P.y,A.niv)??A.niv;deja()}
  const empujaP=(x,y)=>(lista(J.segs,x,y)||[]).some(s=>{const u=s[2]-s[0],v=s[3]-s[1],t=lim(0,1,((x-s[0])*u+(y-s[1])*v)/(u*u+v*v||1));return Math.hypot(x-s[0]-u*t,y-s[1]-v*t)<.36})||(lista(J.circ,x,y)||[]).some(c=>Math.hypot(x-c[0],y-c[1])<c[2]+.3);
  // --- motor: dos osciladores filtrados; sube con la velocidad y cambia de marcha
  function motor(){const c=J.son.c;if(!c||!J.son.m)return;if(!son){const a=c.createOscillator(),b=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();a.type='sawtooth';b.type='triangle';f.type='lowpass';f.frequency.value=260;g.gain.value=0;a.connect(f);b.connect(f);f.connect(g);g.connect(J.son.m);a.start();b.start();son={a,b,f,g}}}
  // golpe de chapa: uno sordo y dos agudos detrás
  const pum=k=>{const{c,m,on}=J.son;if(!c||!m||on===false)return;const t=c.currentTime,g=(d,f,q,v,l,ty)=>J.son.golpe(t+d,f,q,v*k,l,ty,[m]);g(0,260,.6,.9,.3,'lowpass');g(.012,1700+Math.random()*500,1.4,.3,.16,'bandpass');g(.07,3100,1.8,.12,.22,'bandpass')};
  function calla(){son&&J.son.c&&son.g.gain.setTargetAtTime(0,J.son.c.currentTime,.15)}
  function suena(gas){if(!son)return motor();const t=J.son.c.currentTime,v=Math.abs(A.v),m=v<5?0:v<10?1:v<16?2:3,r=[v/5,(v-2)/8,(v-5)/11,(v-8)/17][m],hz=34+58*lim(0,1.1,r);son.a.frequency.setTargetAtTime(hz,t,.07);son.b.frequency.setTargetAtTime(hz*.5,t,.07);son.f.frequency.setTargetAtTime(170+260*gas+9*v,t,.1);son.g.gain.setTargetAtTime(.028+.035*gas+.0012*v,t,.1)}

  return{G,siempre:true,borde:()=>9,
    get on(){return on},coche:A,sube,baja,
    paso(t){const e=man.paso(t,Math.abs(A.v)),k=man.k,ma=k.Space?1:0;man.salto=false;let gas=0,fr=0;const f=e.v?e.f*Math.min(1,man.mov?e.v/3.3:1):0,gi=e.v?e.l:0;
      // en curva con W+D el mando reparte la fuerza entre los dos ejes: al coche le llega entera
      const F=man.mov?f:Math.sign(Math.abs(f)>.1?f:0),L=man.mov?lim(-1,1,gi*1.15):Math.sign(Math.abs(gi)>.1?gi:0);
      const z=J.zona(A.x,A.y),VM=z==='sueca'&&A.y<1560||z==='mareny'?14:25;
      if(F>0)A.v<-.3?fr=1:gas=F;else if(F<0)A.v>.3?fr=-F:gas=F;
      const ac=gas>0?(A.v<VM*gas?5.2*(1-.72*A.v/25)*gas:0):gas<0?(A.v>-4.5?-3.2*-gas:0):0;A.v+=ac*t;
      const roz=(gas&&Math.abs(A.v)<=VM*Math.abs(gas)+.2?0:1.1+.05*Math.abs(A.v))+9.5*fr+9*ma;if(roz)A.v-=Math.sign(A.v)*Math.min(Math.abs(A.v),roz*t);
      const mx=li(.64,.05,Math.min(1,Math.abs(A.v)/25)**.75);A.vol+=(L*mx-A.vol)*(1-Math.exp(-t*(L?5:8)));
      const dr=-A.v/BAT*Math.tan(A.vol)*t,n=Math.max(1,Math.ceil(Math.abs(A.v)*t/.3));let toc=0;const x0=A.x,y0=A.y;
      let gol=0;for(let i=0;i<n;i++){gol=Math.max(gol,J.trafico?.topa(A)||0);const[u,v]=adel(),dx=u*A.v*t/n,dy=v*A.v*t/n,c=mueve(dx,dy,dr/n);if(c===9){if(resbala(dx,dy))toc=Math.max(toc,.02);else{toc=9;break}}else toc=Math.max(toc,c)}
      if(gol>1.2&&choque<=0){pum(Math.min(1,gol/11));choque=.5}
      if(toc===9){if(Math.abs(A.v)>2.5&&choque<=0){pum(Math.min(1,Math.abs(A.v)/12));choque=.6}A.v*=-.12;if(Math.abs(A.v)<.4)A.v=0}else if(toc>.003)A.v*=Math.exp(-t*(2+Math.min(8,toc*60)));choque-=t;
      const[h,c,a]=altura(),s=1-Math.exp(-t*10);A.z+=(h-A.z)*s;A.cab+=(c+lim(-.02,.02,ac*.003-fr*.018*Math.sign(A.v))-A.cab)*s;A.ala+=(a+lim(-.03,.03,A.vol*A.v*A.v*.002)-A.ala)*s;
      // la vista vuelve detrás del coche si no se toca el ratón (o el dedo) durante un momento
      const mira=Math.abs(vuelta(P.yaw-ant))>1e-4||man.mir;quieto=mira?0:quieto+t;
      P.x=A.x;P.y=A.y;P.z=A.niv;P.yaw+=dr;if(quieto>1.1&&Math.abs(A.v)>.5){P.yaw+=vuelta(A.rum-P.yaw)*(1-Math.exp(-t*2.6));P.pit+=(-.06-P.pit)*(1-Math.exp(-t*1.5))}
      ant=P.yaw;pinta();suena(Math.abs(gas));const V=Math.round(Math.abs(A.v)*3.6);if(V!==km.v){km.v=V;km.innerHTML=V+'<small>km/h</small>'}
      return{v:Math.hypot(A.x-x0,A.y-y0)/Math.max(t,.001),z:A.z,m:J.pisa(A.x,A.y,A.niv).m}},
    // cámara detrás y por encima; si hay una pared detrás, se acerca
    camara(c,fov){const y=P.yaw,p=lim(-.9,.35,P.pit),u=-Math.sin(y),v=Math.cos(y),q=6.2+Math.min(1.6,Math.abs(A.v)*.07);let d=q;for(let s=1.6;s<=q;s+=.4){const x=A.x-u*s,w=A.y-v*s;if((lista(J.segs,x,w)||[]).some(g=>{if(J.salta(g,A.niv))return false;const a=g[2]-g[0],b=g[3]-g[1],t=lim(0,1,((x-g[0])*a+(w-g[1])*b)/(a*a+b*b||1));return Math.hypot(x-g[0]-a*t,w-g[1]-b*t)<.35&&!(g[4]<1.6)})){d=Math.max(2.2,s-.5);break}}
      camD+=(d-camD)*(d<camD?.35:.06);const el=lim(.14,1.1,.26-p*.9),r=camD;let yc=A.z+1.15+r*Math.sin(el);
      // en un túnel (tunels.js da la altura del techo) baja para no salirse por arriba ni quedar detrás del dintel
      if(window.__techo){let t=1e3;for(let s=0;s<=r+.6;s+=.7)t=Math.min(t,window.__techo(A.x-u*s,A.y-v*s,A.niv)??1e3);const b=Math.max(0,yc-t+.32);camB+=(b-camB)*(b>camB?.3:.05);if(camB<.002)camB=0;yc-=camB}
      c.position.set(A.x-u*r*Math.cos(el),yc,-(A.y-v*r*Math.cos(el)));c.rotation.set(-el*.62+Math.max(0,p)*.8+camB*.1,y,0);const f=fov+Math.min(7,Math.abs(A.v)*.28);if(Math.abs(c.fov-f)>.05){c.fov=f;c.updateProjectionMatrix()}},
  };
}
window.__coche={crea};
})();
