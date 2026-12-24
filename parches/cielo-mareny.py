#!/usr/bin/env python3
"""python3 parches/cielo-mareny.py <carpeta de la web>  →  corrige app.js y m/app.js (ya compilados) sin rehacerlos; se puede repetir.
1. Cielo: al cambiar la hora lejos de la plaza, la esfera del cielo estaba en la cámara (a más de 700 m del origen) y el entorno salía negro.
2. Oclusión: se apaga de 40 a 110 m; de más lejos la profundidad no da para tanto y ensuciaba la orilla de manchas.
3. Sant Pere: al pisar el umbral a pie, `dentro` aún es false y `fijo` no existe, así que la condición daba undefined en vez de false;
   mira() creía que había que volver a mostrar la calle, recorría una lista vacía y el error paraba el juego entero.
Son los mismos cambios que en web/src/main.js, web/src/post.js y web/src/santpere.js.
Después pone al día la versión (?v=, md5) de mareny.js en las dos app y la de las app en index.html: antes hay que copiar mareny/dist encima."""
import re,sys,pathlib,hashlib
W=pathlib.Path(sys.argv[1]);md5=lambda p:hashlib.md5(p.read_bytes()).hexdigest()[:8];h=(W/'index.html').read_text()
for f in ('app.js','m/app.js'):
    p=W/f;s=p.read_text();n=0
    i=s.index('.suelo.value=1,');t=s[i:i+80]
    if '.position.set(0,0,0)' not in t:
        m=re.match(r'\.suelo\.value=1,[\w$]+\.add\(([\w$]+)\)',t);assert m and s.count('.suelo.value=1,')==1,f+': no encuentro el cielo'
        s=s[:i+m.end()]+f',{m[1]}.position.set(0,0,0)'+s[i+m.end():];n+=1
    v='ao = pow(ao, scale);'
    if 'smoothstep(40., 110., -viewPos.z)' not in s:
        assert s.count(v)==1,f+': no encuentro la oclusión';s=s.replace(v,v+' ao = mix(ao, 1., smoothstep(40., 110., -viewPos.z));');n+=1
    v='(this.dentro||this.fijo)'
    if '!!'+v not in s:
        assert s.count(v)==1,f+': no encuentro la puerta de Sant Pere';s=s.replace(v,'!!'+v);n+=1
    s,k=re.subn(r'=\{mareny:"[0-9a-f]{8}",',lambda m:'={mareny:"'+md5(p.parent/'mareny.js')+'",',s);assert k==1,f+': no encuentro la versión del Mareny'
    p.write_text(s);h,k=re.subn("'"+re.escape(f)+r"\?v=[0-9a-f]{8}'",f"'{f}?v={md5(p)}'",h);assert k==1,'index.html: '+f
    print(f,n,'cambios')
(W/'index.html').write_text(h)
