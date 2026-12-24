// Poliesportiu de Sueca: estadi Antonio Puchades, piscina descoberta, entorno de la coberta y caminos hasta el pueblo.
// Plantas: © colaboradores de OpenStreetMap (ODbL). Alzados, colores, vallas, gradas, torres y caminos peatonales: inventados.
(()=>{
// ---- plantas (metros desde EPSG:25830 732241, 4342684) ----
const ESTADI=[[528.1,1530.9],[527.2,1527.8],[620,1495.4],[646.1,1563.4],[768.7,1522.1],[776.2,1539.9],[790.9,1547.4],[801.1,1555],[807.6,1564.2],[811.9,1574.5],[815.9,1586.1],[857.3,1609.7],[785.6,1634],[615.1,1691.7],[537.8,1715.8],[531.7,1712.8],[529.3,1716.7],[500.9,1649.5],[486.8,1613.8],[485.4,1609.8],[485.8,1605.1],[489.8,1602.2],[545.8,1580.6]];
const PISCINA=[[465.9,1663.4],[457.3,1640.5],[452.1,1626.9],[450.7,1623.2],[484.9,1612.7],[486.8,1613.8],[500.9,1649.5],[498.7,1650.4]];
const VASO=[[473.2,1626.5],[477.7,1637.5],[477.6,1640.1],[475.8,1642.2],[474.2,1642.3],[472.2,1641.4],[470.4,1641.3],[468.9,1641.9],[468,1643.2],[467.6,1645.2],[468.2,1646.8],[469.8,1648.1],[471.2,1648.7],[471.4,1650],[472.8,1651.3],[475.1,1652.4],[477,1652.7],[480.1,1651.7],[485.1,1649.6],[495.1,1645.8],[485.7,1621.6]];
const PARKING=[[450.7,1623.2],[409.8,1635.9],[428.3,1674.7],[431.2,1680.3],[440.7,1698.3],[448.4,1708.2],[452.6,1712],[463.9,1717.8],[484.2,1709.9],[470.9,1674.8],[465.9,1663.4],[457.3,1640.5]];
const COBERTA=[[470.9,1674.8],[502.9,1663],[523.6,1715.1],[493.9,1726.3],[484.2,1709.9]];
const PASO=[[502.9,1663],[523.6,1715.1],[529.3,1716.7],[500.9,1649.5],[498.7,1650.4]];
const VEST=[[465.9,1663.4],[469.5,1671.9],[502.1,1658.6],[498.7,1650.4]],BAR=[[452.8,1627.8],[465.6,1622.8],[471.5,1634.5],[457.6,1639.8]];
const LLANO=[[768,1650],[790,1662],[842,1648],[872,1636],[906,1628],[906,1597],[858,1603],[850,1606],[785,1629]];
const DENTRO=[[695.3,1650.6],[779.2,1622.4],[785.6,1619.2],[791.3,1615.3],[796.5,1608.9],[799.7,1602.9],[802,1595.9],[802.7,1587.7],[802.4,1581],[800,1574],[796.9,1568.8],[792.2,1563],[787.8,1559.5],[780.4,1555.1],[772.7,1552.9],[763.7,1552.4],[754.9,1553.8],[669.1,1582.7],[661.9,1587.8],[656.2,1594],[652.7,1601.2],[649.9,1609.5],[649.8,1617.8],[650.6,1624.5],[652.9,1631.4],[656.6,1637.1],[661.9,1643.5],[668.5,1647.7],[676,1650.8],[686.1,1651.8]];
const FUERA=[[645.5,1583.2],[647.6,1589.6],[651.6,1588.7],[645.4,1599.1],[642.4,1611.8],[643.4,1624.9],[646.3,1633.9],[651.8,1642.6],[658.8,1649.5],[666.1,1654.5],[673.6,1657.5],[684.7,1659.5],[693.7,1658.6],[700.8,1656.6],[781.4,1630.1],[790.1,1625.6],[797.9,1619.1],[802.9,1612.4],[807.7,1602.6],[809.6,1592.7],[809.3,1582.9],[806.6,1571.2],[802.8,1563.3],[794.8,1555.4],[787.2,1549.8],[777,1546.1],[767.2,1545.1],[758.3,1545.3],[751.6,1546.7]];
const PISTAS=[["futbol",[[502.3,1606.1],[565.7,1581.1],[604.9,1679.7],[541.4,1704.7]]],["futbol",[[546.4,1582.3],[528.1,1530.9],[617.4,1499.3],[635.7,1550.8]]],["fronto",[[616,1586.5],[611.4,1573.4],[639.7,1563.7],[644.3,1576.8]]],["basquet",[[613.4,1603],[609.2,1590.8],[631.7,1583.2],[635.8,1595.4]]],["basquet",[[622.9,1632.5],[613.8,1606.1],[628.1,1601.2],[637.2,1627.6]]],["handbol",[[601.2,1636],[589.1,1601.5],[607.8,1595],[619.8,1629.5]]],["padel",[[618.6,1658.7],[611.6,1638.1],[621.4,1634.8],[628.5,1655.3]]],["padel",[[600,1642],[607.1,1662.6],[616.9,1659.3],[609.8,1638.6]]],["tennis",[[611.8,1680.3],[605.8,1663],[640.3,1651.3],[646.3,1668.6]]]];
const GRADA=[[659.7,1575],[655.9,1564],[747,1532.5],[750.8,1543.5]];
// caminos: [puntos, media anchura, tipo] — tipo "" = el firme ya está dibujado, solo se abre el paso
const CENDROSES=[[348.9,1520.9],[352.5,1519.8],[570.4,1450.9],[584.4,1447.7],[592.7,1448.4],[598.1,1454.1],[601.9,1465.7],[605.9,1473.7],[612.7,1476.7],[619.2,1476.9],[634.7,1469.9],[652.6,1461.2]];
const CAMINS=[[CENDROSES,3,""],[[[540.5,1460],[538,1482],[524.5,1505],[524,1528],[533,1540]],2,"solera"],[[[524.2,1520],[507,1568],[492.5,1596],[494,1622]],2,"solera"],[[[384,1597],[430,1586],[470,1590],[493,1595]],2,"solera"],[[[634,1470],[634,1494],[641.5,1526],[650,1547],[656.5,1560],[652,1580]],2,"solera"],[[[492,1733.5],[503.3,1729.9],[626.4,1691.9],[658.3,1684],[746.9,1655],[838.5,1620.3],[866,1614.8],[912,1609.4]],3.2,"terra"],[[[534,1722],[541,1709]],3,"terra"],[[[700,1672],[694,1662]],3,"terra"],[[[428,1684],[433,1677],[443,1671]],3.5,""],[[[404,1642],[418,1640]],3,""]];
const PUERTAS=[[528,1531,5],[492,1604,7],[494,1624,6],[652,1564,9],[646,1563,8],[538,1714,6],[697,1664,6],[514,1682,6],[461,1651,5]];
// ---- geometría plana ----
const area=P=>{let a=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]});return a/2};
const dseg=(x,y,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-u*t,y-a[1]-v*t)};
const caja=(P,m)=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]);return[Math.min(...X)-m,Math.max(...X)+m,Math.min(...Y)-m,Math.max(...Y)+m]};
const dpol=(x,y,P)=>{let d=1e9,s=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];d=Math.min(d,dseg(x,y,a,b));if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=!s}return s?-d:d};
const ZONAS=[[ESTADI,1.2],[PISCINA,.6],[PARKING,.8],[PASO,1.2],[LLANO,1]].map(([P,m])=>({P,m,c:caja(P,9)}));
const TRAMS=[];for(const[L,w]of CAMINS)for(let i=0;i<L.length-1;i++)TRAMS.push([L[i],L[i+1],w,caja([L[i],L[i+1]],9+w)]);
const en=(c,x,y)=>x>c[0]&&x<c[1]&&y>c[2]&&y<c[3];
function borde(x,y){let r=9;for(const z of ZONAS)if(en(z.c,x,y))r=Math.min(r,dpol(x,y,z.P)-z.m);for(const t of TRAMS)if(en(t[3],x,y))r=Math.min(r,dseg(x,y,t[0],t[1])-t[2]);return r}
function donde(x,y){
 const s="<small>Plano de OpenStreetMap; alzados inventados</small>";
 if(dpol(x,y,PISCINA)<0)return"Piscina d’estiu"+s;if(dpol(x,y,PARKING)<0||dpol(x,y,PASO)<1.2)return"Piscina Coberta Municipal Vicent Vera"+s;
 if(dpol(x,y,ESTADI)<1.2)return"Estadi Municipal Antonio Puchades"+s;
 if(borde(x,y)>0)return null;for(let i=0;i<CENDROSES.length-1;i++)if(dseg(x,y,CENDROSES[i],CENDROSES[i+1])<3.2)return"Camí del Guardadany de les Cendroses<small>Trazado de OpenStreetMap</small>";
 return y>1605&&x>500?"Camí de la Fillola del Saladar<small>Trazado de OpenStreetMap</small>":"Accés al poliesportiu<small>Camino inventado</small>"}

async function crea({M,ani=4}){
 const T=window.__comun.three,G=new T.Group,col={seg:[],circ:[]};G.name="poliesportiu";
 const C=new T.Color,rgb=c=>(C.setRGB(c[0]/255,c[1]/255,c[2]/255,T.SRGBColorSpace),[C.r,C.g,C.b]);
 const malla=()=>({p:[],n:[],c:[],u:[]});
 const tri=(m,a,b,c,n,k,uv)=>{m.p.push(...a,...b,...c);for(let i=0;i<3;i++){m.n.push(...n);m.c.push(...k)}m.u.push(...(uv||[a[0]/4,-a[2]/4,b[0]/4,-b[2]/4,c[0]/4,-c[2]/4]))};
 const suelo=malla(),pista=malla(),linea=malla(),solid=malla(),reja=malla(),aigua=malla(),UP=[0,1,0];
 const pol=(m,P,z,c,H=[])=>{const v=q=>q.map(p=>new T.Vector2(p[0],p[1])),k=rgb(c),all=[...P,...H.flat()],w=p=>[p[0],z,-p[1]];
  for(const f of T.ShapeUtils.triangulateShape(v(P),H.map(v))){let[a,b,d]=f.map(i=>all[i]);if((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<0)[b,d]=[d,b];tri(m,w(a),w(b),w(d),UP,k)}};
 const quad=(m,a,b,c,d,n,k,uv)=>{const h=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),i=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),j=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  uv||=[0,0,1,0,1,1,0,1];if(h*n[0]+i*n[1]+j*n[2]<0){[b,d]=[d,b];uv=[uv[0],uv[1],uv[6],uv[7],uv[4],uv[5],uv[2],uv[3]]}
  tri(m,a,b,c,n,k,[uv[0],uv[1],uv[2],uv[3],uv[4],uv[5]]);tri(m,a,c,d,n,k,[uv[0],uv[1],uv[4],uv[5],uv[6],uv[7]])};
 // prisma sobre un contorno
 const pris=(P,z0,z1,c,ct=c,choca)=>{if(area(P)<0)P=[...P].reverse();const k=rgb(c);P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[(b[1]-a[1])/l,0,(b[0]-a[0])/l];
   quad(solid,[a[0],z0,-a[1]],[b[0],z0,-b[1]],[b[0],z1,-b[1]],[a[0],z1,-a[1]],n,k);if(choca)col.seg.push([a[0],a[1],b[0],b[1]])});pol(solid,P,z1,ct)};
 const rect=(x,y,a,l,w)=>{const u=Math.cos(a),v=Math.sin(a);return[[-l,-w],[l,-w],[l,w],[-l,w]].map(([p,q])=>[x+(p*u-q*v)/2,y+(p*v+q*u)/2])};
 const caixa=(x,y,a,l,w,z0,z1,c,ch)=>pris(rect(x,y,a,l,w),z0,z1,c,c,ch);
 const tira=(m,a,b,w,z,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)return;const n=[-(b[1]-a[1])/l*w/2,(b[0]-a[0])/l*w/2];pol(m,[[a[0]+n[0],a[1]+n[1]],[a[0]-n[0],a[1]-n[1]],[b[0]-n[0],b[1]-n[1]],[b[0]+n[0],b[1]+n[1]]],z,c)};
 const cami=(m,L,w,z,c)=>{const I=[],D=[];L.forEach((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*w,(b[0]-a[0])/l*w];I.push([p[0]+n[0],p[1]+n[1]]);D.push([p[0]-n[0],p[1]-n[1]])});for(let i=0;i<L.length-1;i++)pol(m,[I[i],D[i],D[i+1],I[i+1]],z,c)};
 const tela=(a,b,h,z0=0)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,0,(b[0]-a[0])/l];quad(reja,[a[0],z0,-a[1]],[b[0],z0,-b[1]],[b[0],z0+h,-b[1]],[a[0],z0+h,-a[1]],n,[1,1,1],[0,0,l*2,0,l*2,h*2,0,h*2])};
 const Z=.02,Z2=.035,Z3=.05,BL=[236,236,230],GRIS=[150,154,156];

 // firmes
 const falda=P=>{const k=rgb([150,140,124]);if(area(P)<0)P=[...P].reverse();P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;quad(solid,[a[0],-.2,-a[1]],[b[0],-.2,-b[1]],[b[0],Z,-b[1]],[a[0],Z,-a[1]],[(b[1]-a[1])/l,0,(b[0]-a[0])/l],k)})};
 for(const[P,c]of[[ESTADI,[182,168,146]],[PISCINA,[118,134,82]],[PARKING,[122,120,118]],[PASO,[186,178,166]],[LLANO,[192,178,158]]]){pol(suelo,P,Z,c);falda(P)}
 for(const[L,w,t]of CAMINS)if(t)cami(pista,L,w,Z2-.005,t==="terra"?[194,180,160]:[188,182,172]);

 // pistas
 const poste=(x,y,h,r=.06,c=GRIS)=>{caixa(x,y,.4,r*2,r*2,0,h,c);col.circ.push([x,y,r+.05])};
 const marco=(P,larga=true)=>{let[a,b,,d]=P;let u=[b[0]-a[0],b[1]-a[1]],v=[d[0]-a[0],d[1]-a[1]];if(larga&&Math.hypot(...u)<Math.hypot(...v))[u,v]=[v,u];const L=Math.hypot(...u),W=Math.hypot(...v);u=u.map(k=>k/L);v=v.map(k=>k/W);const f=(p,q)=>[a[0]+u[0]*p+v[0]*q,a[1]+u[1]*p+v[1]*q];return{f,L,W,a:Math.atan2(u[1],u[0])}};
 const lin=(F,p,q,r,s,w=.1)=>tira(linea,F.f(p,q),F.f(r,s),w,Z3,BL);
 const cuadro=(F,p,q,r,s,w)=>{lin(F,p,q,r,q,w);lin(F,r,q,r,s,w);lin(F,r,s,p,s,w);lin(F,p,s,p,q,w)};
 const arco=(F,p,q,r,a,b,w=.1)=>{const n=Math.max(6,Math.ceil(Math.abs(b-a)*r/1.1));for(let i=0;i<n;i++){const s=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n;lin(F,p+Math.cos(s)*r,q+Math.sin(s)*r,p+Math.cos(t)*r,q+Math.sin(t)*r,w)}};
 const porta=(F,p,q,w,h,s)=>{const A=F.f(p,q-w/2),B=F.f(p,q+w/2),c=[240,240,238];poste(...A,h,.06,c);poste(...B,h,.06,c);caixa((A[0]+B[0])/2,(A[1]+B[1])/2,F.a+Math.PI/2,w,.12,h-.12,h,c);const A2=F.f(p+s*1.4,q-w/2),B2=F.f(p+s*1.4,q+w/2);tela(A2,B2,h);tela(A,A2,h);tela(B,B2,h);col.seg.push([...A2,...B2],[...A,...A2],[...B,...B2])};
 const campo=(F,m)=>{const{L,W}=F,l=L-2*m,c=W/2,g={...F,f:(p,q)=>F.f(p+m,q)};cuadro(g,0,m,l,W-m,.12);lin(g,l/2,m,l/2,W-m,.12);arco(g,l/2,c,9.15,0,Math.PI*2,.12);
  for(const s of[1,-1]){const x=p=>s>0?p:l-p;const A=Math.min(20.15,c-m-1);cuadro(g,x(0),c-A,x(16.5),c+A,.12);cuadro(g,x(0),c-9.16,x(5.5),c+9.16,.12);const t=Math.acos(5.5/9.15);arco(g,x(11),c,9.15,s>0?-t:Math.PI-t,s>0?t:Math.PI+t,.12);tira(linea,g.f(x(10.85),c),g.f(x(11.15),c),.3,Z3,BL);porta(g,x(0),c,7.32,2.44,-s)}};
 const franjas=(F,p0,p1,q0,q1,A,B,n)=>{for(let i=0;i<n;i++){const a=p0+(p1-p0)*i/n,b=p0+(p1-p0)*(i+1)/n;pol(pista,[F.f(a,q0),F.f(b,q0),F.f(b,q1),F.f(a,q1)],Z2,i%2?A:B)}};
 const cesta=(F,p,s)=>{const c=F.W/2,B=F.f(p-s*.9,c),R=F.f(p+s*.55,c),T0=F.f(p+s*.1,c);poste(...B,3.5,.1);caixa((B[0]+T0[0])/2,(B[1]+T0[1])/2,F.a,1,.12,3.3,3.45,GRIS);caixa(...T0,F.a,.06,1.8,2.9,3.95,BL);caixa(...R,F.a,.5,.45,3.03,3.07,[214,92,30])};
 const red=(F,p,q0,q1,h)=>{const A=F.f(p,q0),B=F.f(p,q1);poste(...A,h);poste(...B,h);tela(A,B,h);const a=F.f(p,(q0+q1)/2);caixa(...a,F.a+Math.PI/2,q1-q0,.05,h-.06,h,BL);col.seg.push([...A,...B])};
 for(const[t,P]of PISTAS){const F=marco(P),{L,W}=F;
  if(t==="futbol"){franjas(F,0,L,0,W,[82,116,54],[92,126,60],12);campo(F,3)}
  else{pol(pista,P,Z2,t==="padel"?[44,96,150]:t==="tennis"?[60,112,84]:t==="fronto"?[150,160,150]:t==="handbol"?[156,84,62]:[70,118,92]);
   if(t==="basquet"){cuadro(F,.8,.8,L-.8,W-.8,.06);lin(F,L/2,.8,L/2,W-.8,.06);arco(F,L/2,W/2,1.8,0,Math.PI*2,.06);for(const s of[1,-1]){const x=p=>s>0?p:L-p;cuadro(F,x(.8),W/2-2.45,x(6.6),W/2+2.45,.06);arco(F,x(6.6),W/2,1.8,s>0?-Math.PI/2:Math.PI/2,s>0?Math.PI/2:Math.PI*1.5,.06);arco(F,x(2.4),W/2,Math.min(6.7,W/2-1.2),s>0?-Math.PI/2:Math.PI/2,s>0?Math.PI/2:Math.PI*1.5,.06);cesta(F,x(2),s)}}
   if(t==="handbol"){cuadro(F,1,1,L-1,W-1,.08);lin(F,L/2,1,L/2,W-1,.08);for(const s of[1,-1]){const x=s>0?1:L-1;arco(F,x,W/2,6,s>0?-Math.PI/2:Math.PI/2,s>0?Math.PI/2:Math.PI*1.5,.08);porta(F,x,W/2,3,2,-s)}}
   if(t==="padel"){cuadro(F,.3,.3,L-.3,W-.3,.05);const m=L/2;for(const s of[-6.95,6.95])lin(F,m+s,.3,m+s,W-.3,.05);lin(F,m-6.95,W/2,m+6.95,W/2,.05);red(F,m,.1,W-.1,.92);
    // paredes: malla en los laterales, con hueco de paso en el centro
    const e=[F.f(0,0),F.f(L,0),F.f(L,W),F.f(0,W)];for(const[a,b]of[[e[0],e[3]],[e[1],e[2]]]){tela(a,b,3.6);col.seg.push([...a,...b])}for(const q of[0,W])for(const[a,b]of[[0,m-2],[m+2,L]]){const A=F.f(a,q),B=F.f(b,q);tela(A,B,3);col.seg.push([...A,...B])}for(const q of[0,W])for(const p of[0,L/4,m-2,m+2,L*3/4,L])caixa(...F.f(p,q),F.a,.09,.09,0,p===0||p===L?3.6:3,[52,66,76])}
   if(t==="tennis"){const m=L/2,c=W/2;cuadro(F,m-11.89,c-5.48,m+11.89,c+5.48,.06);for(const s of[-4.11,4.11])lin(F,m-11.89,c+s,m+11.89,c+s,.05);for(const s of[-6.4,6.4])lin(F,m+s,c-4.11,m+s,c+4.11,.05);lin(F,m-6.4,c,m+6.4,c,.05);red(F,m,c-6.2,c+6.2,1)}
   if(t==="fronto"){const V=[92,128,98],A=F.f(L+.2,W/2);caixa(...A,F.a,.4,W,0,8,V,true);caixa(...F.f(L*.6,-.2),F.a,L*.8,.4,0,6,V,true);for(const p of[.25,.5,.75])lin(F,L*p,0,L*p,W,.06);const B=F.f(L-.02,W/2);caixa(...B,F.a,.02,W,.9,1,[200,60,50])}}}
 // pista de atletismo y campo grande
 pol(pista,FUERA,Z2,[164,86,66],[DENTRO]);pol(pista,DENTRO,Z2,[88,120,58]);
 {const n=DENTRO.length,s=Math.sign(area(DENTRO)),N=DENTRO.map((p,i)=>{const a=DENTRO[(i+n-1)%n],b=DENTRO[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/l*s,-(b[0]-a[0])/l*s]});
  for(let k=0;k<=5;k++){const r=DENTRO.map((p,i)=>[p[0]+N[i][0]*(k*1.22+.1),p[1]+N[i][1]*(k*1.22+.1)]);r.forEach((p,i)=>tira(linea,p,r[(i+1)%n],.07,Z3,BL))}
  const a=Math.atan2(1622.4-1650.6,779.2-695.3),u=[Math.cos(a),Math.sin(a)],pr=DENTRO.map(p=>[p[0]*u[0]+p[1]*u[1],-p[0]*u[1]+p[1]*u[0]]),md=i=>(Math.min(...pr.map(q=>q[i]))+Math.max(...pr.map(q=>q[i])))/2,cx=md(0),cy=md(1),L=100,W=62;
  const F={L,W,a,f:(p,q)=>{const x=cx-L/2+p,y=cy-W/2+q;return[x*u[0]-y*u[1],x*u[1]+y*u[0]]}};franjas(F,1,L-1,1,W-1,[78,112,50],[90,124,58],14);campo(F,2);
  for(const p of[36,64]){const c=F.f(p,W+1.4);caixa(...c,a,6,.12,0,2.1,[70,110,150],true);caixa(...F.f(p,W+.8),a,6,1.5,2.1,2.18,[210,214,214]);caixa(...F.f(p,W+1),a,5.4,.4,.38,.46,[60,90,130])}
  // torres de luz
  for(const[p,q]of[[8,-12],[L-8,-12],[8,W+13],[L-8,W+13]]){const c=F.f(p,q);torre(...c,18,a+(q<0?0:Math.PI))}}
 function torre(x,y,h,a){caixa(x,y,.4,.34,.34,0,h,[160,164,166]);caixa(x,y,.4,1,1,0,.35,[160,156,150]);col.circ.push([x,y,.6]);caixa(x,y,a,3.4,.3,h-.2,h+1.4,[70,74,78]);const f=[-Math.sin(a)*.2,Math.cos(a)*.2];for(let i=-1;i<=1;i++)caixa(x+Math.cos(a)*i*1.05+f[0],y+Math.sin(a)*i*1.05+f[1],a,.8,.1,h,h+1.2,[226,230,232])}
 for(const[x,y]of[[499,1622],[534,1712],[571,1578],[608,1676]])torre(x,y,14,x<560?-1.2:1.95);
 // grada
 {const F=marco(GRADA),{L,W}=F,n=8;for(let i=0;i<n;i++){const q0=i*W/n;const f=n-i;// el lado de la pista es q pequeña (vértice 0)
   pris([F.f(0,q0),F.f(L,q0),F.f(L,q0+W/n),F.f(0,q0+W/n)],0,.42*(i+1),[186,182,174],[196,192,184]);if(f)for(let s=0;s<4;s++){const a=L*s/4+1,b=L*(s+1)/4-1;pris([F.f(a,q0+.35),F.f(b,q0+.35),F.f(b,q0+.75),F.f(a,q0+.75)],.42*(i+1),.42*(i+1)+.07,s%2?[222,224,222]:[46,88,146])}}
  const e=[F.f(0,0),F.f(L,0),F.f(L,W),F.f(0,W)];e.forEach((p,i)=>col.seg.push([...p,...e[(i+1)%4]]));const A=F.f(0,W),B=F.f(L,W);tela(A,B,1.1,.42*n)}
 // piscina
 {const v=VASO,s=Math.sign(area(v)),e=v.length;pol(aigua,v,Z3+.01,[58,150,176]);pol(pista,[[462.5,1640],[469,1625.5],[486,1616.3],[499.6,1648.2],[478,1657],[466,1652.5]],Z2,[206,196,180]);
  const r=v.map((p,i)=>{const a=v[(i+e-1)%e],b=v[(i+1)%e],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[p[0]+(b[1]-a[1])/l*s*.5,p[1]-(b[0]-a[0])/l*s*.5]});
  v.forEach((p,i)=>{const j=(i+1)%e;pris([p,v[j],r[j],r[i]],0,.14,[216,206,190]);col.seg.push([...p,...v[j]])});
  for(let i=1;i<5;i++){const t=i/5,a=[473.2+(485.7-473.2)*t,1626.5+(1621.6-1626.5)*t];tira(aigua,[a[0]+1,a[1]+2],[a[0]+6.5,a[1]+17],.22,Z3+.02,[24,70,104])}
  const edif=(P,h,c)=>{pris(P,0,h,c,[176,168,158],true);const k=area(P)<0?[...P].reverse():P;k.forEach((a,i)=>{const b=k[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l],g=Math.atan2(b[1]-a[1],b[0]-a[0]),m=Math.max(1,Math.floor(l/4));for(let j=0;j<m;j++){const t=(j+.5)/m,x=a[0]+(b[0]-a[0])*t+n[0]*.02,y=a[1]+(b[1]-a[1])*t+n[1]*.02;j%4===1||m===1?caixa(x,y,g,1.1,.06,.02,2.15,[62,96,128]):caixa(x,y,g,1.5,.06,1.5,2.2,[70,84,92])}caixa((a[0]+b[0])/2,(a[1]+b[1])/2,g,l+.3,.3,h,h+.3,[232,228,220])})};
  edif(VEST,3.2,[232,226,214]);edif(BAR,3.1,[236,232,222])}
 // plazas de aparcamiento
 for(const[a,b]of[[[417,1636.5],[437,1677]],[[437,1631],[466,1702]]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[u[1],-u[0]];for(let d=3;d<l-3;d+=2.5){const p=[a[0]+u[0]*d,a[1]+u[1]*d],q=[p[0]+n[0]*4.6,p[1]+n[1]*4.6];if(dpol(...p,PARKING)<-.3&&dpol(...q,PARKING)<-.3)tira(linea,p,q,.1,Z3,BL)}}
 // valla exterior, con pasos
 const cerca=(P,h)=>P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/3)),q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let j=0;j<n;j++){const A=q(j/n),B=q((j+1)/n),m=[(A[0]+B[0])/2,(A[1]+B[1])/2];if(PUERTAS.some(p=>Math.hypot(p[0]-m[0],p[1]-m[1])<p[2]/2+.8))continue;if(dpol(...m,GRADA)<1.5||dpol(...m,VEST)<.4||dpol(...m,BAR)<.4)continue;tela(A,B,h);caixa(...A,0,.07,.07,0,h,[96,112,104]);col.seg.push([...A,...B])}});
 cerca(ESTADI,2.2);cerca(PISCINA.slice(0,6).concat([[500.4,1649.7],[498.7,1650.4]]),2);
 // rótulo de la entrada
 {const c=document.createElement("canvas");c.width=512;c.height=96;const g=c.getContext("2d");g.fillStyle="#1f4f86";g.fillRect(0,0,512,96);g.fillStyle="#fff";g.textAlign="center";g.font="600 34px sans-serif";g.fillText("Estadi Municipal",256,40);g.fillText("Antonio Puchades",256,78);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ani;
  const m=new T.Mesh(new T.PlaneGeometry(4.2,.8),new T.MeshStandardMaterial({map:t,roughness:.6,side:T.DoubleSide}));m.position.set(491,2.6,-1601.6);m.rotation.y=-.35;m.name="poli-rotul";G.add(m);for(const s of[-2.05,2.05])poste(491+Math.cos(.35)*s,1601.6-Math.sin(.35)*s,3,.06)}

 // ---- mallas: seis, una por material ----
 const geo=(m)=>{const g=new T.BufferGeometry;for(const[k,a,n]of[["position",m.p,3],["normal",m.n,3],["uv",m.u,2],["color",m.c,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,n));return g};
 const N=128,cv=document.createElement("canvas");cv.width=cv.height=N;{const g=cv.getContext("2d"),d=g.createImageData(N,N);let s=7;const R=()=>(s=s*16807%2147483647)/2147483647,B=[...Array(256)].map(R),L=(x,y,p)=>{const f=N/p,i=Math.floor(x/f),j=Math.floor(y/f),u=x/f-i,v=y/f-j,b=(a,c)=>B[(a%p)*7+(c%p)*31&255];return(b(i,j)*(1-u)+b(i+1,j)*u)*(1-v)+(b(i,j+1)*(1-u)+b(i+1,j+1)*u)*v};for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=205+R()*34+(L(x,y,8)-.5)*34,k=(y*N+x)*4;d.data[k]=d.data[k+1]=d.data[k+2]=v;d.data[k+3]=255}g.putImageData(d,0,0)}
 const gra=new T.CanvasTexture(cv);gra.wrapS=gra.wrapT=T.RepeatWrapping;gra.anisotropy=ani;gra.colorSpace=T.SRGBColorSpace;
 const manchas=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\ndiffuseColor.rgb*=.62+.95*pow(texture2D(map,vMapUv*.061).r,1.6)*(.55+.6*texture2D(map,vMapUv*.017).r);")};return m};
 const pon=(m,mat,nom,ro,som)=>{const o=new T.Mesh(geo(m),mat);o.name=nom;o.receiveShadow=true;o.castShadow=!!som;if(ro)o.renderOrder=ro;G.add(o);return o};
 const plano=(k,o={})=>new T.MeshStandardMaterial({vertexColors:true,roughness:.95,polygonOffset:true,polygonOffsetFactor:-k,polygonOffsetUnits:-k*2,...o});
 pon(suelo,manchas(plano(3,{map:gra})),"poli-suelo",2003);
 pon(pista,manchas(plano(5,{map:gra})),"poli-pistas",2004);
 pon(linea,plano(7,{roughness:.8}),"poli-lineas",2005);
 pon(aigua,plano(8,{roughness:.12,metalness:.05}),"poli-aigua",2006);
 pon(solid,new T.MeshStandardMaterial({vertexColors:true,roughness:.85}),"poli-obra",0,true);
 const cr=document.createElement("canvas");cr.width=cr.height=64;{const g=cr.getContext("2d");g.strokeStyle="#7d8f86";g.lineWidth=3;for(let i=-64;i<128;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.moveTo(i+64,0);g.lineTo(i,64);g.stroke()}}
 const tr=new T.CanvasTexture(cr);tr.wrapS=tr.wrapT=T.RepeatWrapping;tr.colorSpace=T.SRGBColorSpace;tr.anisotropy=ani;
 const rj=pon(reja,new T.MeshStandardMaterial({map:tr,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.7}),"poli-reja",0);rj.renderOrder=3001;
 return{G,col,borde,donde,pisa:(x,y)=>({y:0,m:dpol(x,y,PARKING)<0?"asfalto":"losa"}),
  IR:[["Estadi Antonio Puchades",652,1583,-1.1],["Piscina d’estiu",465,1652,-2.2],["Pistes del poliesportiu",583,1640,-1.5]],
  calles:[["Estadi Municipal Antonio Puchades",726,1602],["Piscina d’estiu",481,1636]],CAJA:{x0:380,x1:915,y0:1445,y1:1745}}}
window.__poli={crea};
})();
