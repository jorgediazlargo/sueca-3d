"""Carga única (ordenador) o por zonas (móvil) y piezas extra (poli.js, costuras.js, cavall.js, tunels.js, ponts.js, coche.js; ponts.json, tramos elevados) sobre app.js y m/app.js compilados.
Uso: python3 parche.py <carpeta de sueca-3d>. Parte siempre de la versión original (git show BASE:)."""
import sys,subprocess,hashlib,re,os,json
W=sys.argv[1]; BASE='a0889a2'
N={ # nombres minificados de cada versión
 'app.js':dict(pre='',zh='zh',so='so',Io='Io',es='L3',re='x5',cam='Y2',ho='ho',br='br',P='S2',qS='qS',Go='Go',S4='S4',M='vS',Qm='Qm',Q3='Q3',y5='y5',com='r2',V9='V9',w3='B3',lh='lh',f=('t','n'),IR='qh',J='jS'),
 'm/app.js':dict(pre='m/',zh='dv',so='so',Io='yo',es='t4',re='D3',cam='X2',ho='xo',br='$e',P='V2',Qm='Fl',Q3='E3',y5='N4',com='e2',V9='z8',w3='k3',lh='vv',f=('n','t'),IR='yv',J='jS'),
}
def uno(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:90]); return s.replace(a,b)
def una(s,r,f):
    s,c=re.subn(r,f,s); assert c==1,(c,r[:90]); return s
def movil(s,n,ver):
    """En el teléfono no cabe todo a la vez: Safari cierra la página. Se carga Sueca con sus piezas; la carretera, el Mareny y la Muntanyeta, al acercarse
    o al elegirlas en «Ir a». Y las fotos de los materiales van en ASTC (parches/astc.py), que la gráfica lee sin descomprimir."""
    A=json.load(open(os.path.join(W,'parches/astc.json')))
    # las que además se leen desde el programa necesitan también el JPG
    LEE='estuco estuco_n ladrillo ladrillo_n cara cara_n losacara losacara_n sillar sillar_n chapa chapa_n'.split()
    A={k:v+([1] if k.rsplit('-',1)[0] in LEE else []) for k,v in A.items()}
    # sólo datos: se leen y no se dibujan, así que no se suben a la gráfica
    SOLO=[f for f in os.listdir(os.path.join(W,'m')) if re.match(r'(trayecto_campos|muntanyeta_alt)-\w+\.png$',f)]; assert len(SOLO)==2,SOLO
    m=re.search(r'function [\w$]+\(\)\{let ([\w$]+)=([\w$]+)\.prototype\.load;\2\.prototype\.load=function\(\.\.\.([\w$]+)\)\{let ([\w$]+)=\1\.apply\(this,\3\);return ([\w$]+)\.push\(\[\4,performance\.now\(\)\]\),\4\}\}',s); assert m
    f,L,a,t,P=m.groups(); Tx=re.search(re.escape(L)+r'=class extends [\w$]+\{constructor\(\w\)\{super\(\w\)\}load\(t,e,r,i\)\{let a=new ([\w$]+),',s)[1]
    v=m[0].replace(f'let {t}={f}.apply',f'let AS=__astc(this,{a},{f},{Tx});if(AS){{__txs.push(AS);{P}.push([AS,performance.now()]);return AS}}let {t}={f}.apply').replace(f'return {P}.push([{t},performance.now()]),{t}',f'__txs.push({t});return __solo.has({a}[0].split("/").pop())||{P}.push([{t},performance.now()]),{t}')
    s=uno(s,m[0],v)
    js=f'''var __AS={json.dumps(A,separators=(",",":"))},__solo=new Set({json.dumps(SOLO)}),__hay,__astc=(yo,[u,ok,pr,ko],orig,Tx)=>{{let q=__AS[u.split("/").pop()];if(!q)return;__hay??=!!{n["re"]}.getContext().getExtension("WEBGL_compressed_texture_astc");if(!__hay)return;
let [f,w,h,b,lee]=q,t=new Tx;(async()=>{{let img=lee?new Promise((s,n)=>orig.call(yo,u,x=>s(x.image),void 0,n)):{{width:w,height:h,complete:!0}},r=await fetch("m/"+f);if(!r.ok)throw Error(f);
let d=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),M=[];for(let i=0,k=0;k<d.length;i++){{let W=Math.max(1,w>>i),H=Math.max(1,h>>i),l=16*Math.ceil(W/b)*Math.ceil(H/b);M.push({{data:d.subarray(k,k+l),width:W,height:H}});k+=l}}
t.image=await img;t.mipmaps=M;t.format={{4:37808,5:37810,6:37812,8:37815}}[b];t.isCompressedTexture=!0;t.generateMipmaps=!1;t.onUpdate=()=>{{t.onUpdate=null;for(let m of M)m.data=null}};t.clone=function(){{let c=Tx.prototype.clone.call(this);c.isCompressedTexture=!0;return c}}}})().then(()=>{{t.needsUpdate=!0;ok?.(t)}},()=>orig.call(yo,u,x=>{{t.image=x.image;t.needsUpdate=!0;ok?.(t)}},pr,ko));return t}};'''.replace('\n','')
    s=uno(s,'var __ex=[],',js+'var __ex=[],')
    V=[[k,v] for k,v in ver.items() if k[0]!='#']
    pon=f'''var __pieza=async L=>{{for(let [k,v] of {json.dumps(V)})if(L.includes(k)&&!__ex.some(e=>e.k$===k))try{{await new Promise((r,e)=>{{let i=document.createElement("script");i.src=k+".js?v="+v;i.onload=r;i.onerror=()=>e(Error("no se ha podido cargar "+k));document.head.append(i)}});let x=await window["__"+k].crea(window.__exa);x.k$=k;x.orden={json.dumps([k for k,_ in V])}.indexOf(k);x.G.traverse(r=>{{r.isMesh&&(r.matrixAutoUpdate=!1,r.updateMatrix())}});{n["es"]}.add(x.G);x.col&&!__col.has(k)&&(__col.add(k),{n["qS"]}(x.col));__ex.push(x);__ex.sort((a,b)=>a.orden-b.orden)}}catch(e){{console.error(e)}}{n["Go"]}&&({n["Go"]}.ins=null);{n["S4"]}.fin={n["S4"]}.baj=null;{n["lh"]}="";{n["Io"]}({n["y5"]})}};'''
    s=uno(s,'var __ex=[],',pon+'var __ex=[],')
    # costuras y el Camí del Cavall van con la carretera
    s=una(s,rf'{re.escape(n["Io"])}\({re.escape(n["y5"])}\),!0\}}catch\(',lambda m:f'{n["Io"]}({n["y5"]}),n==="trayecto"&&await __pieza(["costuras","cavall"]),!0}}catch(')
    s=uno(s,'!!o.siempre;for(let o of','!!o.siempre,'+n["f"][0]+'!=="muntanyeta"&&["costuras","cavall"].includes(o.k$)&&(o.G.visible&&=!!'+n["br"]+'("trayecto"));for(let o of')
    exa=re.search(r'window\.__exa=(\{.*?\})\);x\.G',n['carga'])[1]
    # soltar las zonas que quedan atrás: mallas, texturas y rótulos del mapa. Al volver se cargan otra vez
    k=re.escape;Es,Re,P,Zk,Io,Ma,Br=n['es'],n['re'],n['P'],n['y5'],n['Io'],'',n['br']
    m=re.search(r'window\.__sueca=\{.*?quita\(([\w$]+)\)\{let ([\w$]+)=[\w$]+\(\1\);\2&&\(.*?,([\w$]+)\[\1\]=null,\1==="mareny"\?([\w$]+)=null:\1==="muntanyeta"\?([\w$]+)=null:([\w$]+)=null,([\w$]+)=',s); assert m
    ZP,mar,mun,tra,cor=m[3],m[4],m[5],m[6],m[7]
    mapa=re.search(r'"Ermita dels Sants de la Pedra",0,0,0,"muntanyeta",1\]\],([\w$]+)=null',s)[1]
    ZLm=re.search(r'"trayecto"&&'+k(P)+r'\.x>([\w$]+)-1500&&',s)[1]
    js=f'''var __txs=[],__mk={{}},__bos,__ids={{}},__col=new Set,__sob={{}},__tx=(G,S,Q)=>{{let M=m=>{{if(!m||Q.has(m))return;Q.add(m);for(let v of[...Object.values(m),...Object.values({Re}.properties.get(m).uniforms||{{}}).map(u=>u?.value)].flat())v?.isTexture&&S.add(v)}};if(G.traverse)G.traverse(o=>[o.material,o.customDepthMaterial].flat().forEach(M));else G.forEach(M)}},
__tira=k=>{{let z={Br}(k);if(!z)return;let A=new Set,Am=new Set,B=new Set,Bm=new Set,fue=[z.G];if(k==="mareny")for(let q of {cor})q[2]===k&&fue.push(q[0]);if(k==="trayecto")for(let e of __ex.filter(e=>["costuras","cavall"].includes(e.k$))){{fue.push(e.G);__ex.splice(__ex.indexOf(e),1);delete window["__"+e.k$]}}for(let q of __mk[k])delete {n["M"]}[q];for(let o of fue){{{Es}.remove(o);__tx(o,A,Am)}}__tx({Es},B,Bm);__tx(Object.values({n["M"]}).filter(m=>m?.isMaterial),B,Bm);
for(let o of fue)o.traverse(o=>{{o.geometry?.dispose();(o.isInstancedMesh||o.isBatchedMesh)&&o.dispose()}});for(let m of Am)Bm.has(m)||m.dispose();let[i,j]=__ids[k];for(let t of A)!B.has(t)&&t.id>i&&t.dispose();__txs=__txs.filter(t=>t.id<i||t.id>j||B.has(t)||t.dispose());
{ZP}[k]=null;if(k==="mareny"){mar}=null;else if(k==="muntanyeta"){mun}=null;else {tra}=null;{cor}={cor}.filter(q=>q[0]!==z.sur&&q[0]!==z.este&&!fue.includes(q[0]));let f={mapa}.Z[k];if(f){{for(let q of[...f.sit,...f.calles])q.e.remove();delete {mapa}.Z[k]}}delete window["__"+k];{n["Go"]}&&({n["Go"]}.ins=null);{n["S4"]}.fin={n["S4"]}.baj=null;{n["lh"]}="";{Io}({Zk});console.log("zona suelta",k)}},
__sobra=()=>{{let{{x,y}}={P},k={Zk};return{{trayecto:k==="sueca"?y<600:k==="mareny"?x>{ZLm}+1100:k==="muntanyeta"&&y>4200,mareny:k==="sueca"||k==="muntanyeta"||k==="trayecto"&&x<{ZLm}-2300,muntanyeta:k==="sueca"||k==="mareny"||k==="trayecto"&&(y<2200||x>900)}}}},
__limpia=ya=>{{if({mapa}?.arriba&&!ya||Object.keys({ZP}).some(k=>{ZP}[k]&&k!==ya&&!{Br}(k)))return;let s=__sobra(),h=performance.now();for(let k in s){{if(!s[k]||!{Br}(k)||k==={Zk}||k===ya||k==={mapa}?.z){{__sob[k]=0;continue}}__sob[k]||=h;if(ya||h-__sob[k]>5e3)__tira(k)}}}};'''.replace('\n','')
    s=uno(s,'var __ex=[],',js+'var __ex=[],')
    # el arbolado «actual» lo deja apuntado cada zona al crearse: se devuelve el de Sueca, que si no la zona soltada seguiría en memoria
    bos=re.search(r'bosque:\(\)=>([\w$]+)\}\)',s)[1]
    # al pedir una zona se sueltan antes las que sobran; y cada textura nueva se apunta a la zona que la crea
    s=una(s,r'([\w$]+)=n=>'+k(ZP)+r'\[n\]\?\?=\(async\(\)=>\{try\{let t=await ([\w$]+)\(n,(\{M:[^{}]*\})\);',lambda m:f'{m[1]}=n=>{ZP}[n]??=(async()=>{{try{{__limpia(n);let i$=new {Tx}().id;__bos??={bos};let K$=new Set(Object.keys({n["M"]})),t=await {m[2]}(n,{m[3]});__ids[n]=[i$,new {Tx}().id];__mk[n]=Object.keys({n["M"]}).filter(q=>!K$.has(q));{bos}=__bos;')
    # lo que sólo se hace la primera vez: cortar el suelo de Sueca por la frontera y apuntar los choques
    s=una(s,r'n==="trayecto"\)\{for\(let e of ([\w$]+\([\w$]+\.G\))\)',lambda m:f'n==="trayecto"){{for(let e of __col.has(n)?[]:{m[1]})')
    s=una(s,k(mar)+r'&&([\w$]+)\('+k(mar)+r'\),',lambda m:f'{mar}&&!{mar}.cor$&&({mar}.cor$=1,{m[1]}({mar})),')
    s=una(s,r'n==="mareny"&&'+k(tra)+r'&&([\w$]+)\(t\)',lambda m:f'n==="mareny"&&{tra}&&(t.cor$=1,{m[1]}(t))')
    s=una(s,k(n['qS'])+r'\(t\.col\),',lambda m:f'__col.has(n)||(__col.add(n),{n["qS"]}(t.col)),')
    # la Muntanyeta también se pide al acercarse por el camino, y la carretera al volver
    s=una(s,k(Zk)+r'==="trayecto"&&'+k(P)+r'\.x>'+k(ZLm)+r'-1500&&([\w$]+)\("mareny"\)\)',lambda m:f'{m[0][:-1]},({Zk}==="trayecto"&&{P}.x<700&&{P}.y>2700)&&{m[1]}("muntanyeta"),{Zk}==="muntanyeta"&&{P}.y<4120&&{m[1]}("trayecto"),__limpia())')
    com=re.search(r'window\.__comun=\{[^{}]*\}',s)[0]
    return f'await (async()=>{{{n["Qm"]}("piezas");{n["Q3"]}("#car").textContent="Montando los puentes y el polideportivo\u2026";{com};window.__exa={exa};await __pieza(["poli","tunels","ponts","coche"])}})(),',s
ver={}
for p in ('poli.js','costuras.js','cavall.js','tunels.js','ponts.js','coche.js'):
    ruta=os.path.join(W,p)
    if os.path.exists(ruta): ver[p[:-3]]=hashlib.md5(open(ruta,'rb').read()).hexdigest()[:8]
for f,n in N.items():
    s=subprocess.run(['git','-C',W,'show',f'{BASE}:{f}'],capture_output=True,check=True).stdout.decode('utf8')
    # los datos embebidos (base64) se apartan mientras se busca en el código: va mucho más rápido y no se tocan por error
    datos=[]
    def aparta(m): datos.append(m[0]); return f'@@{len(datos)-1}@@'
    s=re.sub(r'[A-Za-z0-9+/=]{400,}',aparta,s)
    if f=='m/app.js':
        # estos se leen del propio código: misma estructura, otros nombres
        m=re.search(r'\.add\(t\.G\),([\w$]+)\(t\.col\),([\w$]+)&&\(\2\.ins=null\),([\w$]+)\.fin=',s) or re.search(r'\.G\),([\w$]+)\([\w$]+\.col\),([\w$]+)&&\(\2\.ins=null\),([\w$]+)\.fin=',s)
        n['qS'],n['Go'],n['S4']=m.groups()
        n['M']=re.search(r'await fV\(\w+,\{M:([\w$]+),',s).group(1)
    n['Em']=re.search(r',poner:([\w$]+),IR:',s).group(1); n['VS']=re.search(r'updateProjectionMatrix\(\)\),([\w$]+)\(\)\},listo:!0',s).group(1)
    a,b=n['f']; z,so=n['zh'],n['so']
    # 1. pisable: también las piezas extra
    s=uno(s,f'var {z}=({a},{b})=>{{if({so}(',f'var __ex=[],{z}=({a},{b})=>{{let r=__zh({a},{b}),m={so}({a},{b})==="muntanyeta";for(let e of __ex)if(!m||e.siempre)r=Math.min(r,e.borde({a},{b}));return r}},__zh=({a},{b})=>{{if({so}(')
    # 2. rótulo del sitio
    s=uno(s,f'else if({n["V9"]}){a}={n["V9"]}.donde(',f'else if(__ex.some(e=>{a}=e.donde?.({n["P"]}.x,{n["P"]}.y)||""));else if({n["V9"]}){a}={n["V9"]}.donde(')
    # 3. visibles con Sueca o con la carretera
    s=uno(s,f'{n["w3"]}.G.visible=i.sueca;',f'{n["w3"]}.G.visible=i.sueca;for(let o of __ex)o.G.visible={a}!=="muntanyeta"||!!o.siempre;')
    # 3b. Camí del Cavall: la zona de la Muntanyeta empieza donde empieza su suelo, y se ve ya desde la mitad del camino
    if 'cavall' in ver:
        s=uno(s,f'{a}<0&&{b}>3800?"muntanyeta"',f'{a}<0&&{b}>3913?"muntanyeta"')
        s=una(s,r',muntanyeta:!!([\w$]+)&&([\w$]+)==="muntanyeta"\}',lambda m:f',muntanyeta:!!{m[1]}&&({m[2]}==="muntanyeta"||{m[2]}==="trayecto"&&__cerca(@IOX@,@IOY@)>0)}}')
        x,y=re.search(rf'function {re.escape(n["Io"])}\([\w$]+,([\w$]+)={re.escape(n["P"])}\.x,([\w$]+)={re.escape(n["P"])}\.y',s).groups(); s=uno(uno(s,'@IOX@',x),'@IOY@',y)
        s=uno(s,'var __ex=[],','var __ex=[],__cerca=(x,y)=>{let k=0;for(let e of __ex)e.cerca&&(k=Math.max(k,e.cerca(x,y)));return k},__nie=(f,z,c)=>{let k=z==="trayecto"?__cerca(c.x,-c.z):0;return k?[f[0]+(220-f[0])*k,f[1]*Math.pow(3600/f[1],k)]:f},')
        V=re.escape(n['V9'])
        s=una(s,rf'=({V}\?\.niebla\|\|\[90\+70\*[\w$]+,420\+1080\*[\w$]+\])',lambda m:f'=__nie({m[1]},{n["y5"]},{n["cam"]}.position)')
        s=una(s,rf'\*\({V}\?{V}\.expo:1\)',lambda m:f'*({n["V9"]}?{n["V9"]}.expo+({n["y5"]}==="trayecto"?.12*__cerca({n["P"]}.x,{n["P"]}.y):0):1)')
        # altura del suelo sobre el camino (la variable del bucle no puede ser `e`: en el móvil el tercer parámetro, z, se llama así)
        s=una(s,r'=\(([\w$]+),([\w$]+),([\w$]+)\)=>\(([\w$]+)\(so\(\1,\2\)\)\|\|\{pisa:([\w$]+)\}\)\.pisa\(\1,\2,\3\)',lambda m:f'=({m[1]},{m[2]},{m[3]})=>{{for(let ex$ of __ex){{let p=ex$.alza?.({m[1]},{m[2]});if(p)return p}}return({m[4]}(so({m[1]},{m[2]}))||{{pisa:{m[5]}}}).pisa({m[1]},{m[2]},{m[3]})}}')
        # lo que hay que poner al día en cada fotograma
        s=una(s,rf'({re.escape(n["cam"])}\.updateMatrixWorld\(\);let ([\w$]+)=!!([\w$]+)\?\.enAire,[^;]*;)',lambda m:m[1]+f'for(let e of __ex)e.mira?.({{cam:{n["cam"]},zona:{n["y5"]},mun:{n["br"]}("muntanyeta"),aire:{m[2]}}});')
    # 3bis. alturas: ir por encima o por debajo de algo. Una pieza extra puede dar `nivel(x,y,z)`: la altura a la que se queda quien
    #       está a z y pasa a (x,y); null si no se puede pasar; undefined si ahí no manda ella. z sin definir = se aparece ahí de golpe.
    #       Los choques con `alt`=[de,a] solo cuentan yendo a esa altura; los demás, entre -1,2 y 3 m.
    if 'cavall' in ver:
        s=una(s,r'let p=ex\$\.alza\?\.\(([\w$]+),([\w$]+)\);if\(p\)return p\}return\(([\w$]+)\(so\(\1,\2\)\)\|\|\{pisa:([\w$]+)\}\)\.pisa\(\1,\2,([\w$]+)\)',
              lambda m:m[0].replace(f'ex$.alza?.({m[1]},{m[2]})',f'ex$.alza?.({m[1]},{m[2]},{m[5]})'))
    m=re.search(r'function ([\w$]+)\(([\w$]+)\)\{for\(let ([\w$]+)=0;\3<4;\3\+\+\)\{let [\w$]+=!1;for\(let ([\w$]+) of [\w$]+\.get\([^{]*?\|\|\[\]\)\{.*?for\(let ([\w$]+) of [\w$]+\.get\([^{]*?\|\|\[\]\)\{',s); assert m
    v=m[0].replace(f'({m[2]}){{',f'({m[2]},Z){{',1); assert m[4]==m[5]
    v=re.sub(r'\|\|\[\]\)\{',lambda k:k[0]+f'if(__salta({m[4]},Z))continue;',v); s=uno(s,m[0],v); choca=m[1]
    m=re.search(rf'{re.escape(choca)}\(([\w$]+)\);let ([\w$]+)={re.escape(z)}\(\1\.x,\1\.y\);if\(\2>0&&\2>{re.escape(z)}\(([\w$]+)\.x,\3\.y\)\)\{{[\w$]+\(\);continue\}}if\(([\w$]+)\(\1\.x,\1\.y\)\|\|\3\.z\)\{{let [\w$]+=([\w$]+)\(',s); assert m
    o,t0,Ui,Da=m[1],m[3],m[4],m[5]
    s=uno(s,m[0],m[0].replace(f'{choca}({o});',f'{choca}({o},{t0}.z||0);').replace(f'if({Ui}(',f'let NV=__niv({o}.x,{o}.y,{t0}.z||0);if(NV===null)continue;if(NV!==void 0)({t0}.z=NV);else if({Ui}('))
    s=una(s,rf'z:(so\(([\w$]+),([\w$]+)\)==="sueca"&&{re.escape(Ui)}\(\2,\3\)\?{re.escape(Da)}\(\2,\3\):0)',lambda m:f'z:__niv({m[2]},{m[3]})??({m[1]})')
    s=uno(s,'var __ex=[],',f'var __ex=[],__niv=(x,y,z)=>{{for(let e of __ex){{let r=e.nivel?.(x,y,z);if(r!==void 0)return r}}}},__salta=(e,z)=>{{let r=e.alt;return r?z<r[0]||z>r[1]:z>3||z<-1.2}},__sube=(x,y,z)=>{{let r=__niv(x,y,z);if(r!==void 0)return r;if({Ui}(x,y)||z){{let c={Da}(x,y,z);return c===void 0?null:c}}return 0}},')
    # tramos elevados nuevos, con el mismo formato que los del pueblo: [1 puente | 0 terraplén, vía de tren, nº, [x,y,z,ancho,nx,ny,talud der.,z der.,talud izq.,z izq., …]]
    r=os.path.join(W,'parches/ponts.json')
    if os.path.exists(r):
        L=json.dumps(json.load(open(r))['alt'],separators=(',',':'))
        k=re.search(r'var ([\w$]+)=\{cl:\["motorway"',s); i=s.index('};var ',s.index('no:["Autovia A-38"',k.start())); s=s[:i+2]+f'{k[1]}.alt.push(...{L});'+s[i+2:]
    s=uno(s,'window.__sueca={get mar()','window.__sueca={ex:__ex,get mar()') # para el banco de pruebas
    # 3c. coche: mientras se conduce, él mueve al jugador y pone la cámara
    if 'coche' in ver:
        P=re.escape(n['P'])
        m=re.search(rf'function ([\w$]+)\(([\w$]+)\)\{{let\{{f:[\w$]+,l:[\w$]+,v:[\w$]+\}}=([\w$]+)\.paso\(\2,([\w$]+)\),.*?\b([\w$]+)\+=\(([\w$]+)\.y-\5\)\*\(1-Math\.exp\(-\2\*11\)\);.*?([\w$]+)\.tic\({P},\4,\6\.m\)\}}',s); assert m
        gs,t,man,vel,Oo,_,son=m.groups(); cuerpo=m[0]
        vx,vy=re.search(r'if\(([\w$]+)\+=\([\w$]+-\1\)\*[\w$]+,([\w$]+)\+=\([\w$]+-\2\)',cuerpo).groups()
        q=re.search(rf'{re.escape(Oo)}\+=.*',cuerpo) and re.search(r'\.salto=!1,([\w$]+)\|\|\(([\w$]+)=3\.3\)',cuerpo); salto,vs=q.groups()
        s=uno(s,f'function {gs}({t}){{let{{f:',f'function {gs}({t}){{let au=__ex.find(e=>e.on);if(au){{let r=au.paso({t});{vel}=r.v;{vx}={vy}={salto}={vs}=0;{Oo}=r.z;{son}.tic({n["P"]},0,r.m);return}}let{{f:')
        cam=re.escape(n['cam'])
        s=una(s,rf'(\}}let )([\w$]+)(=Math\.min\(1,Math\.max\(0,\({re.escape(vel)}-1\.6\)/\(3\.33-1\.6\)\)\),[\w$]+={re.escape("Xm") if not n["pre"] else "[$A-Za-z0-9_]+"}\|\|)',lambda m:f'}}if(__ex.some(e=>e.on&&(e.camara({n["cam"]},__fov()),!0)))return;let {m[2]}{m[3]}')
        fov=re.search(r'let [\w$]+=([\w$]+)\+\([\w$]+\?0:4\*[\w$]+\+3\*Math\.min',s)[1]
        s=uno(s,'var __ex=[],',f'var __ex=[],__fov=()=>{fov},')
        # al aparecer en otro sitio, se baja
        em=n['Em']; s=una(s,rf'function {re.escape(em)}\(([^)]*)\)\{{',lambda m:m[0]+'for(let e of __ex)e.on&&e.baja(!0);')
        segs,circ=re.search(rf'function {re.escape(n["qS"])}\([\w$]+\)\{{.*?=([\w$]+)\.get\([\w$]+\);.*?=([\w$]+)\.get\([\w$]+\);',s).groups()
        den=re.search(r'\}\),([\w$]+)&&\(\1\.dentro=!1\);let',s)[1]
        km=re.search(r'([\w$]+)=\([\w$]+,[\w$]+,[\w$]+\)=>\{for\(let ex\$ of __ex\)\{let p=ex\$\.alza',s)[1]
        juego=f',J:{{P:{n["P"]},man:{man},borde:{z},pisa:{km},zona:{so},segs:{segs},circ:{circ},niv:__sube,salta:__salta,anade:{n["qS"]},son:{son},dentro:()=>!!{den}?.dentro}},movil:{"!0" if n["pre"] else "!1"}'
    else: juego=''
    # sitios nuevos en «Ir a» y en el mapa
    if 'poli' in ver:
        k='["Carretera del Mareny",0,0,0,"trayecto",0]'
        s=uno(s,k,'["Estadi Antonio Puchades",652,1583,-1.1],["Piscina d\\u2019estiu",465,1652,-2.2],["Pistes del poliesportiu",583,1640,-1.5],'+('["Cam\\u00ed de la Muntanyeta",371.4,1652,.25],' if 'cavall' in ver else '')+k)
    # 4. todo antes de «Empezar», y un dibujo de cada zona para dejarla ya en la gráfica
    carga=f'''await (async()=>{{{n["Qm"]}("resto");let car={n["Q3"]}("#car");car.textContent="Trayendo la carretera, el Mareny y la Muntanyeta\\u2026";
let mini={'!!window.__minimo' if n['pre'] else 'false'};await {n["ho"]}("trayecto");if(!mini){{await {n["ho"]}("mareny");await {n["ho"]}("muntanyeta")}}
for(let [k,v] of {repr([[k,v] for k,v in ver.items() if k[0]!='#'])})try{{await new Promise((r,e)=>{{let i=document.createElement("script");i.src=k+".js?v="+v;i.onload=r;i.onerror=()=>e(Error("no se ha podido cargar "+k));document.head.append(i)}});let x=await window["__"+k].crea(window.__exa={{M:{n["M"]},ani:{n["re"]}.capabilities.getMaxAnisotropy(),es:{n["es"]}{juego}}});x.G.traverse(r=>{{r.isMesh&&(r.matrixAutoUpdate=!1,r.updateMatrix())}});{n["es"]}.add(x.G);x.col&&{n["qS"]}(x.col);__ex.push(x)}}catch(e){{console.error(e)}}
{n["Go"]}&&({n["Go"]}.ins=null);{n["S4"]}.fin={n["S4"]}.baj=null;
try{{let o={{...{n["P"]}}},L=[];for(let [z,x,y,w] of mini?[]:[["sueca",430,1560,-.8],["trayecto",500,1801,-.5],["trayecto",-14,3255,.2],["mareny",3811,4973,3.3],["mareny",4504,4892,-1.15],["muntanyeta",-668,4268,-.55]]){{{n["Em"]}(x,y,w,.06);let g=z==="sueca"?null:{n["br"]}(z)?.G;for(let G of [g,...__ex.map(e=>e.G)])G?.traverse(m=>{{if(m.isMesh&&m.frustumCulled){{m.frustumCulled=!1;L.push(m)}}}});{n["VS"]}(.016);L.forEach(m=>m.frustumCulled=!0);L=[];await new Promise(r=>setTimeout(r))}}{n["Em"]}(o.x,o.y,o.yaw,o.pit);{n["VS"]}(.016)}}catch(e){{console.error(e)}}
{n["lh"]}="";{n["Io"]}({n["y5"]})}})(),'''.replace('\n','')
    n['carga']=carga
    if n['pre']: carga,s=movil(s,n,ver)
    # 5. el mapa busca el encuadre desde arriba: si empieza bajo y hay sitios lejos (el polideportivo),
    #    alguno queda detrás de la cámara, el ajuste diverge y no se ve nada
    s,c=re.subn(r'=this\.ext\?\{x:([\w$]+)\.reduce\([^{}]*,d:1800\}:\{x:60,y:170,d:400\}',
        r'=(L=>{let X=L.map(p=>p[0]),Y=L.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);return{x:(x0+x1)/2,y:(y0+y1)/2,d:Math.max(400,2*Math.hypot(x1-x0,y1-y0))}})(\1)',s)
    assert c==1,c
    # la cadena de comas previa admite `await`, porque ya está dentro de una función async
    k=f'{n["Qm"]}(""),{n["Q3"]}("#car").remove()'
    s=uno(s,k,carga+k)
    s=re.sub(r'@@(\d+)@@',lambda m:datos[int(m[1])],s)
    open(os.path.join(W,f),'w',encoding='utf8').write(s)
    ver['#'+f]=hashlib.md5(s.encode()).hexdigest()[:8]
h=subprocess.run(['git','-C',W,'show',f'{BASE}:index.html'],capture_output=True,check=True).stdout.decode()
h=uno(h,"'sueca-arranque'","'sueca-arranque-2'") # los cierres de la versión anterior no cuentan
h=uno(h,'m/app.js?v=0945c532','m/app.js?v='+ver['#m/app.js']); h=uno(h,"'app.js?v=8ceb3bd3'","'app.js?v="+ver['#app.js']+"'")
if 'coche' in ver:
    h=uno(h,'<dd>Andar o correr</dd>','<dd>Andar o correr</dd><dt><kbd>F</kbd></dt><dd>Coger el coche o bajar. W acelera, S frena</dd>')
    h=uno(h,'<dt><b>Mapa redondo</b></dt>','<dt><b>Botón del coche</b></dt><dd>Cogerlo o bajar. La palanca acelera, frena y gira</dd><dt><b>Mapa redondo</b></dt>')
if 'cavall' in ver:
    h=uno(h,'5 km corriendo, o un salto desde «Ir a».','5 km corriendo, o en coche. También por el Camí del Cavall hasta la Muntanyeta dels Sants. O un salto desde «Ir a».')
open(os.path.join(W,'index.html'),'w').write(h); print(ver)
# el cielo, la oclusión y la versión del Mareny (PR 11): siempre después, porque aquí se parte de la app original
subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'cielo-mareny.py'),W],check=True)
