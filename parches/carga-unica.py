"""Carga única y piezas extra (poli.js, costuras.js) sobre app.js y m/app.js compilados.
Uso: python3 parche.py <carpeta de sueca-3d>. Parte siempre de la versión original (git show BASE:)."""
import sys,subprocess,hashlib,re,os
W=sys.argv[1]; BASE='a0889a2'
N={ # nombres minificados de cada versión
 'app.js':dict(pre='',zh='zh',so='so',Io='Io',es='L3',re='x5',cam='Y2',ho='ho',br='br',P='S2',qS='qS',Go='Go',S4='S4',M='vS',Qm='Qm',Q3='Q3',y5='y5',com='r2',V9='V9',w3='B3',lh='lh',f=('t','n'),IR='qh',J='jS'),
 'm/app.js':dict(pre='m/',zh='dv',so='so',Io='yo',es='t4',re='D3',cam='X2',ho='xo',br='$e',P='V2',Qm='Fl',Q3='E3',y5='N4',com='e2',V9='z8',w3='k3',lh='vv',f=('n','t'),IR='yv',J='jS'),
}
def uno(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:90]); return s.replace(a,b)
ver={}
for p in ('poli.js','costuras.js'):
    ruta=os.path.join(W,p)
    if os.path.exists(ruta): ver[p[:-3]]=hashlib.md5(open(ruta,'rb').read()).hexdigest()[:8]
for f,n in N.items():
    s=subprocess.run(['git','-C',W,'show',f'{BASE}:{f}'],capture_output=True,check=True).stdout.decode('utf8')
    if f=='m/app.js':
        # estos se leen del propio código: misma estructura, otros nombres
        m=re.search(r'\.add\(t\.G\),([\w$]+)\(t\.col\),([\w$]+)&&\(\2\.ins=null\),([\w$]+)\.fin=',s) or re.search(r'\.G\),([\w$]+)\([\w$]+\.col\),([\w$]+)&&\(\2\.ins=null\),([\w$]+)\.fin=',s)
        n['qS'],n['Go'],n['S4']=m.groups()
        n['M']=re.search(r'await fV\(\w+,\{M:([\w$]+),',s).group(1)
    n['Em']=re.search(r',poner:([\w$]+),IR:',s).group(1); n['VS']=re.search(r'updateProjectionMatrix\(\)\),([\w$]+)\(\)\},listo:!0',s).group(1)
    a,b=n['f']; z,so=n['zh'],n['so']
    # 1. pisable: también las piezas extra
    s=uno(s,f'var {z}=({a},{b})=>{{if({so}(',f'var __ex=[],{z}=({a},{b})=>{{let r=__zh({a},{b});if({so}({a},{b})!=="muntanyeta")for(let e of __ex)r=Math.min(r,e.borde({a},{b}));return r}},__zh=({a},{b})=>{{if({so}(')
    # 2. rótulo del sitio
    s=uno(s,f'else if({n["V9"]}){a}={n["V9"]}.donde(',f'else if(__ex.some(e=>{a}=e.donde?.({n["P"]}.x,{n["P"]}.y)||""));else if({n["V9"]}){a}={n["V9"]}.donde(')
    # 3. visibles con Sueca o con la carretera
    s=uno(s,f'{n["w3"]}.G.visible=i.sueca;',f'{n["w3"]}.G.visible=i.sueca;for(let o of __ex)o.G.visible={a}!=="muntanyeta";')
    # sitios nuevos en «Ir a» y en el mapa
    if 'poli' in ver:
        k='["Carretera del Mareny",0,0,0,"trayecto",0]'
        s=uno(s,k,'["Estadi Antonio Puchades",652,1583,-1.1],["Piscina d\\u2019estiu",465,1652,-2.2],["Pistes del poliesportiu",583,1640,-1.5],'+k)
    # 4. todo antes de «Empezar», y un dibujo de cada zona para dejarla ya en la gráfica
    carga=f'''await (async()=>{{{n["Qm"]}("resto");let car={n["Q3"]}("#car");car.textContent="Trayendo la carretera, el Mareny y la Muntanyeta\\u2026";
let mini={'!!window.__minimo' if n['pre'] else 'false'};await {n["ho"]}("trayecto");if(!mini){{await {n["ho"]}("mareny");await {n["ho"]}("muntanyeta")}}
for(let [k,v] of {repr([[k,v] for k,v in ver.items() if k[0]!='#'])})try{{await new Promise((r,e)=>{{let i=document.createElement("script");i.src=k+".js?v="+v;i.onload=r;i.onerror=()=>e(Error("no se ha podido cargar "+k));document.head.append(i)}});let x=await window["__"+k].crea({{M:{n["M"]},ani:{n["re"]}.capabilities.getMaxAnisotropy(),es:{n["es"]}}});x.G.traverse(r=>{{r.isMesh&&(r.matrixAutoUpdate=!1,r.updateMatrix())}});{n["es"]}.add(x.G);x.col&&{n["qS"]}(x.col);__ex.push(x)}}catch(e){{console.error(e)}}
{n["Go"]}&&({n["Go"]}.ins=null);{n["S4"]}.fin={n["S4"]}.baj=null;
try{{let o={{...{n["P"]}}},L=[];for(let [z,x,y,w] of mini?[]:[["sueca",430,1560,-.8],["trayecto",500,1801,-.5],["mareny",3811,4973,3.3],["mareny",4504,4892,-1.15],["muntanyeta",-668,4268,-.55]]){{{n["Em"]}(x,y,w,.06);let g=z==="sueca"?null:{n["br"]}(z)?.G;for(let G of [g,...__ex.map(e=>e.G)])G?.traverse(m=>{{if(m.isMesh&&m.frustumCulled){{m.frustumCulled=!1;L.push(m)}}}});{n["VS"]}(.016);L.forEach(m=>m.frustumCulled=!0);L=[];await new Promise(r=>setTimeout(r))}}{n["Em"]}(o.x,o.y,o.yaw,o.pit);{n["VS"]}(.016)}}catch(e){{console.error(e)}}
{n["lh"]}="";{n["Io"]}({n["y5"]})}})(),'''.replace('\n','')
    # 5. el mapa busca el encuadre desde arriba: si empieza bajo y hay sitios lejos (el polideportivo),
    #    alguno queda detrás de la cámara, el ajuste diverge y no se ve nada
    s,c=re.subn(r'=this\.ext\?\{x:([\w$]+)\.reduce\([^{}]*,d:1800\}:\{x:60,y:170,d:400\}',
        r'=(L=>{let X=L.map(p=>p[0]),Y=L.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);return{x:(x0+x1)/2,y:(y0+y1)/2,d:Math.max(400,2*Math.hypot(x1-x0,y1-y0))}})(\1)',s)
    assert c==1,c
    # la cadena de comas previa admite `await`, porque ya está dentro de una función async
    k=f'{n["Qm"]}(""),{n["Q3"]}("#car").remove()'
    s=uno(s,k,carga+k)
    open(os.path.join(W,f),'w',encoding='utf8').write(s)
    ver['#'+f]=hashlib.md5(s.encode()).hexdigest()[:8]
h=subprocess.run(['git','-C',W,'show',f'{BASE}:index.html'],capture_output=True,check=True).stdout.decode()
h=uno(h,'m/app.js?v=0945c532','m/app.js?v='+ver['#m/app.js']); h=uno(h,"'app.js?v=8ceb3bd3'","'app.js?v="+ver['#app.js']+"'")
open(os.path.join(W,'index.html'),'w').write(h); print(ver)
