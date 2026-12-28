/* El paisaje: el río, el relieve y la vegetación. Para cambiar textos, ve a texts.js */
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v, mez=(a,b,u)=>a+(b-a)*u, suave=(a,b,v)=>{v=lim((v-a)/(b-a));return v*v*(3-2*v)};
const azar=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7+13.7)*43758.5453;return s-Math.floor(s)};

const TRAMO=1250, X={};
PARADAS.forEach((p,i)=>X[p.k]=i*TRAMO);
let t=0;

/* ---------- Lápiz ---------- */
const lienzo=$('#rio'), c=lienzo.getContext('2d'), COL={};
let esc=1, W=1, H=1, D=1, columna=0, lista=0, bajo=0, escala=1, piso=0, agua=0, voy='', brillo=1;
const v={x:0,y:300,k:1,ax:600,s:0}, meta={...v}; let viaje=null;
for(const k of ['fondo','texto','suave','acento','hoja','boya','cara','cara2','cara3','cristal','verde'])COL[k]=getComputedStyle(raiz).getPropertyValue('--'+k).trim();
const {fondo,texto,suave:gris,acento,hoja,boya,cara,cara2,cara3,cristal,verde}=COL;
const caminos=new Map(), camino=d=>{let p=caminos.get(d);if(!p)caminos.set(d,p=new Path2D(d));return p};
/* tz: traza una forma. col es el color de la línea; f, el relleno; w, el grosor en píxeles; a, la opacidad */
function tz(d,col,o={}){
 const p=typeof d=='string'?camino(d):d;
 if(o.f){c.globalAlpha=o.fa??1;c.fillStyle=o.f;c.fill(p)}
 if(col){c.globalAlpha=o.a??1;c.strokeStyle=col;c.lineWidth=(o.w??1.2)/esc;c.setLineDash(o.d?o.d.map(q=>q/esc):[]);c.lineDashOffset=(o.o||0)/esc;c.stroke(p)}
}
const pts=(P,z)=>{const p=new Path2D();P.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));if(z)p.closePath();return p};
const bola=(x,y,r,col,a=1)=>{c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const aro=(x,y,r,col,a=1,w=1,ry=r)=>{c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w/esc;c.setLineDash([]);c.beginPath();c.ellipse(x,y,r,ry,0,0,7);c.stroke()};
const O=(x,y,r,ry=r)=>`M${x-r},${y}a${r},${ry} 0 1 0 ${2*r},0a${r},${ry} 0 1 0 ${-2*r},0Z`;
const mundo=()=>{esc=v.k;c.setTransform(D*v.k,0,0,D*v.k,D*(v.ax-v.k*v.x),D*v.y);c.lineCap=c.lineJoin='round'};
const pantalla=()=>{esc=1;c.setTransform(D,0,0,D,0,0);c.setLineDash([]);c.globalAlpha=1};
const cerca=(x,r)=>x+r>v.x-v.ax/v.k&&x-r<v.x+(W-v.ax)/v.k;
/* Datos reales: una de las simulaciones de aparcar, con [x, y, orientación, sentido] */
const MANIOBRA=[[4.0,2.99,0.0,-1],[4.0,2.8,2.0,-1],[3.97,2.49,7.3,-1],[3.91,2.13,14.1,-1],[3.79,1.77,21.1,-1],[3.63,1.41,27.5,-1],[3.43,1.06,33.1,-1],[3.19,0.74,37.5,-1],[2.94,0.43,40.7,-1],[2.68,0.13,42.7,-1],[2.4,-0.16,43.6,-1],[2.15,-0.42,44.2,1],[2.1,-0.48,45.0,1],[2.23,-0.34,41.5,1],[2.42,-0.09,35.0,1],[2.61,0.22,27.0,1],[2.76,0.58,18.3,1],[2.85,0.96,9.4,1],[2.89,1.35,1.1,1],[2.87,1.75,-3.6,1],[2.85,2.15,-4.2,1],[2.82,2.55,-2.4,1],[2.81,2.95,-0.4,1],[2.81,3.35,0.8,1],[2.82,3.75,1.0,1],[2.83,4.15,0.6,1],[2.83,4.55,0.1,1],[2.83,4.95,-0.2,1],[2.83,5.35,-0.3,1],[2.83,5.75,-0.2,1],[2.83,6.15,-0.0,1],[2.83,6.55,0.0,1],[2.83,6.95,0.1,1],[2.83,7.35,0.0,1],[2.83,7.75,0.0,1],[2.83,8.15,-0.0,1],[2.83,8.55,-0.0,1],[2.83,8.95,-0.0,1],[2.83,9.35,-0.0,1],[2.83,9.75,0.0,1],[2.83,10.15,0.0,1],[2.83,10.55,0.0,1],[2.83,10.95,0.0,1],[2.83,11.35,-0.0,1],[2.83,11.75,-0.0,1],[2.83,12.15,-0.0,1],[2.83,12.55,-0.0,1],[2.83,12.95,0.0,1],[2.83,13.35,0.0,1],[2.83,13.75,0.0,1],[2.83,14.15,0.0,1],[2.83,14.55,-0.0,1],[2.83,14.95,-0.0,1],[2.83,15.35,-0.0,1],[2.83,15.75,-0.0,1],[2.83,16.15,0.0,1],[2.83,16.55,0.0,1],[2.83,16.95,0.0,1],[2.83,17.35,0.0,1],[2.83,17.75,-0.0,1],[2.83,18.15,-0.0,1],[2.83,18.55,-0.0,1],[2.83,18.95,-0.0,1],[2.83,19.35,0.0,1],[2.83,19.75,0.0,1],[2.83,20.14,-0.2,-1],[2.82,20.3,-1.3,-1],[2.83,20.16,0.8,-1],[2.81,19.87,5.8,-1],[2.75,19.52,11.9,-1],[2.66,19.15,17.8,-1],[2.52,18.78,22.8,-1],[2.35,18.42,26.8,-1],[2.16,18.07,29.7,-1],[1.96,17.73,31.6,-1],[1.75,17.39,32.5,-1],[1.53,17.05,32.6,-1],[1.32,16.72,32.0,-1],[1.11,16.37,30.9,-1],[0.91,16.03,29.4,-1],[0.72,15.68,27.5,-1],[0.54,15.32,25.3,-1],[0.37,14.95,23.0,-1],[0.23,14.58,20.5,-1],[0.09,14.2,18.0,-1],[-0.02,13.82,15.5,-1],[-0.12,13.43,13.1,-1],[-0.2,13.04,10.7,-1],[-0.27,12.65,8.5,-1],[-0.32,12.25,6.4,-1],[-0.36,11.85,4.5,-1],[-0.38,11.45,2.8,-1],[-0.4,11.05,1.2,-1],[-0.4,10.65,-0.3,-1],[-0.39,10.25,-1.5,-1],[-0.38,9.85,-2.5,-1],[-0.36,9.46,-3.4,-1],[-0.33,9.06,-4.0,-1],[-0.3,8.66,-4.5,-1],[-0.27,8.26,-4.8,-1],[-0.24,7.86,-4.9,-1],[-0.2,7.46,-4.9,-1],[-0.17,7.06,-4.8,-1],[-0.14,6.66,-4.7,-1],[-0.1,6.27,-4.4,-1],[-0.08,5.87,-4.1,-1],[-0.05,5.47,-3.7,-1],[-0.02,5.07,-3.3,-1],[-0.0,4.67,-2.9,-1],[0.02,4.27,-2.4,-1],[0.03,3.87,-2.0,-1],[0.04,3.48,-1.6,-1],[0.05,3.27,-1.4,-1],[0.05,3.18,-1.3,-1],[0.05,3.14,-1.3,-1],[0.05,3.13,-1.3,-1],[0.05,3.12,-1.3,-1]];
function coche(){
 const n=MANIOBRA.length, q=quieto.matches?.7:(t/14)%1, u=lim(q/.8)*(n-1), i=Math.min(n-2,u|0), f=u-i, a=MANIOBRA[i], b=MANIOBRA[i+1];
 return{i,x:mez(a[0],b[0],f),y:mez(a[1],b[1],f),o:mez(a[2],b[2],f)*Math.PI/180,atras:a[3]<0&&q<.8,se:q>.95?1-(q-.95)/.05:lim(q*30)};
}

/* ==========================================================================
   LA MAQUETA: el río visto desde arriba, con piezas en 3D
   ========================================================================== */
const PI=.55, PC=.835, TECHO='#2a4761', AGUA='#142b40';
const pr=(x,y,z=0)=>[x,y*PI-z*PC];
/* Coloca una pieza en el suelo: x, y y giro. Devuelve la función que pasa sus puntos a la pantalla */
function pieza(x,y,g=0,s=1){const C=Math.cos(g),S=Math.sin(g),T=(a,b,z=0)=>pr(x+(a*C-b*S)*s,y+(a*S+b*C)*s,z*s);T.C=C;T.S=S;return T}
const polig=(T,P,col,o)=>tz(pts(P.map(p=>T(...p)),1),col,o), hilo=(T,P,col,o)=>tz(pts(P.map(p=>T(...p))),col,o);
/* Levanta un contorno (en sentido horario visto desde arriba) entre dos alturas y pinta solo lo que se ve */
function alza(T,P,z0,z1,o={}){
 const [arriba,frente,lado]=o.c||[TECHO,cara3,cara2], l=o.l||texto, w=o.w||1.1;
 P.forEach(([a,b],i)=>{const [e,f]=P[(i+1)%P.length],nx=b-f,ny=e-a,g=nx*T.S+ny*T.C;if(g<=.001)return;polig(T,[[a,b,z0],[e,f,z0],[e,f,z1],[a,b,z1]],l,{f:Math.abs(ny)>=Math.abs(nx)?frente:lado,fa:o.fa,w})});
 polig(T,P.map(([a,b])=>[a,b,z1]),l,{f:arriba,fa:o.fa,w});
}
const caja=(T,x,y,z,w,d,h,o)=>alza(T,[[x-w/2,y-d/2],[x-w/2,y+d/2],[x+w/2,y+d/2],[x+w/2,y-d/2]],z,z+h,o);
function tubo(T,x,y,z,r,h,o={}){const [a,b]=T(x,y,z),[,e]=T(x,y,z+h),q=o.r2??r;const F=new Path2D();F.moveTo(a-q,e);F.lineTo(a-r,b);F.ellipse(a,b,r,r*PI,0,Math.PI,0,true);F.lineTo(a+q,e);F.closePath();tz(F,0,{f:o.f||cara3});
 c.beginPath();c.ellipse(a,b,r,r*PI,0,0,Math.PI);c.globalAlpha=1;c.strokeStyle=o.l||texto;c.lineWidth=1.1/esc;c.setLineDash([]);c.stroke();
 tz(pts([[a-r,b],[a-q,e]]),o.l||texto,{w:1.1});tz(pts([[a+r,b],[a+q,e]]),o.l||texto,{w:1.1});c.beginPath();c.ellipse(a,e,q,q*PI,0,0,7);c.fillStyle=o.t||TECHO;c.fill();c.stroke()}
const pulso=(x,y,i,r=20)=>{bola(x,y,2.6,boya);const e=(t/3+i/6)%1;if(e<.7)aro(x,y,3+e*r,boya,.85*(1-e/.7),1,(3+e*r)*PI)};

/* ---------- El río: siempre igual de ancho, medido en perpendicular a la corriente ---------- */
const ANCHO=58, POZA=82, NACE=-428, FIN=X.contacto-130;
/* En cada parada el río se curva hacia abajo y deja sitio en la orilla */
const curva=x=>{x=Math.min(x,X.contacto);return 38*Math.cos(x*2*Math.PI/TRAMO)+7*Math.sin(x/171)}, pend=x=>(curva(x+2)-curva(x-2))/4;
/* Medio ancho: nace en una poza redonda y enseguida toma su ancho */
const medio=x=>{const u=x-NACE;return u<=0?0:u<POZA?POZA*Math.sqrt(1-(1-u/POZA)**2):mez(POZA,ANCHO,suave(POZA,POZA+120,u))};
/* Al final se abre a una cala: poco por la playa (l<0) y algo más por delante */
const abre=(x,l)=>l<0?20*suave(FIN,FIN+260,x):78*suave(FIN-40,FIN+420,x);
const ribera=(x,d)=>{const p=pend(x),n=Math.hypot(1,p),e=d*(medio(x)+abre(x,d))/ANCHO;return[x-e*p/n*(1-suave(FIN-260,FIN,x)),curva(x)+e/n]};
/* Borde de la orilla de atrás y sitio más cercano al agua en el que una pieza cabe entera sin mojarse */
const orilla=x=>curva(x)-(medio(x)+abre(x,-1))*Math.hypot(1,pend(x));
function sitio(x,g,P,m=14){const C=Math.cos(g),S=Math.sin(g);let y=1e9;P.forEach(([a,b],i)=>{const [e,f]=P[(i+1)%P.length];for(let u=0;u<1;u+=.1){const p=mez(a,e,u),q=mez(b,f,u);y=Math.min(y,orilla(x+p*C-q*S)-m-(p*S+q*C))}});return y}
const cuadro4=(a,b,e,f)=>[[a,b],[a,f],[e,f],[e,b]];
function franja(x0,x1,d,z){const P=[];for(let x=x0;;x+=x<NACE+POZA?3:16){const q=Math.min(x,x1),[a,b]=ribera(q,d);P.push(pr(a,b,z));if(q>=x1)break}return P}
function rio(){
 const x0=Math.max(NACE,v.x-v.ax/v.k-60), x1=v.x+(W-v.ax)/v.k+60;if(x1<=x0)return;
 const lejos=franja(x0,x1,-ANCHO,0), fondoL=franja(x0,x1,-ANCHO,-9), cercaL=franja(x0,x1,ANCHO,0), todo=pts([...fondoL,...[...cercaL].reverse()],1);
 tz(pts([...lejos,...[...fondoL].reverse()],1),0,{f:'#0a121b'});tz(todo,0,{f:AGUA});
 /* El extremo que se va a pulsar se aclara */
 if(agua>.01){const a=brillo>0?v.x+(W-v.ax)/v.k:v.x-v.ax/v.k,g=c.createLinearGradient(a,0,a-brillo*W*.34/v.k,0);g.addColorStop(0,'rgba(127,176,210,.34)');g.addColorStop(1,'rgba(127,176,210,0)');tz(todo,0,{f:g,fa:agua})}
 tz(pts(fondoL),acento,{a:.5,w:1});tz(pts(lejos),texto,{a:.95,w:1.3});tz(pts(cercaL),texto,{a:.95,w:1.3});
 const x2=Math.max(x0,NACE+POZA*.9);if(x1>x2)[-40,-23,-6,11,28,45].forEach((d,i)=>tz(pts(franja(x2,x1,d,-9)),acento,{a:Math.min(1,[.4,.6,.75,.75,.6,.4][i]),w:1.2,d:[34+azar(i)*40,60+azar(i,1)*70,14,48+azar(i,2)*50],o:(x2-NACE)*v.k-t*(26+azar(i,3)*12)*v.k-i*60}));
}
/* ---------- El relieve: curvas de nivel, como en un mapa ---------- */
/* Valores de la función f en una rejilla de nx por ny casillas de lado q */
function campo(f,x0,y0,nx,ny,q){const F=new Float32Array((nx+1)*(ny+1));for(let j=0,k=0;j<=ny;j++)for(let i=0;i<=nx;i++)F[k++]=f(x0+i*q,y0+j*q);return F}
/* Añade a p las curvas de F cada tantos metros; pon aplasta la y */
function niveles(p,F,x0,y0,nx,ny,q,cada,pon=1){
 const m=nx+1;
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const a=F[j*m+i]/cada,b=F[j*m+i+1]/cada,d=F[(j+1)*m+i+1]/cada,e=F[(j+1)*m+i]/cada,alto=Math.max(a,b,d,e);
  let n=Math.floor(Math.min(a,b,d,e))+1;if(n>alto)continue;
  const x=x0+i*q,y=y0+j*q;
  for(;n<=alto;n++){
   const P=[];
   if((a<n)!=(b<n))P.push(x+q*(n-a)/(b-a),y);
   if((b<n)!=(d<n))P.push(x+q,y+q*(n-b)/(d-b));
   if((e<n)!=(d<n))P.push(x+q*(n-e)/(d-e),y+q);
   if((a<n)!=(e<n))P.push(x,y+q*(n-a)/(e-a));
   for(let k=0;k+3<P.length;k+=4){p.moveTo(P[k],P[k+1]*pon);p.lineTo(P[k+2],P[k+3]*pon)}
  }
 }
}
/* L'Aquila: 36 por 28 km, con el Gran Sasso arriba y el valle del Aterno en medio. Devuelve metros de altura */
let AQ=null;
function metros(x,y){
 if(!AQ){AQ=RELIEVE;AQ.b=Uint8Array.from(atob(AQ.d),q=>q.charCodeAt(0));AQ.e=(AQ.max-AQ.min)/255}
 x=lim(x,0,AQ.an-1.001);y=lim(y,0,AQ.al-1.001);const i=x|0,j=y|0,u=x-i,w=y-j,k=j*AQ.an+i,b=AQ.b;
 return AQ.min+AQ.e*((b[k]*(1-u)+b[k+1]*u)*(1-w)+(b[k+AQ.an]*(1-u)+b[k+AQ.an+1]*u)*w);
}
/* Junto al río, el terreno sube desde la orilla; más lejos, es el de L'Aquila */
function altura(x,y){
 if(tapado(x,y))return NaN;
 const w=y-curva(x),l=w<0?-1:1,d=Math.max(0,x<NACE+POZA?Math.hypot(x-NACE-POZA,w)-POZA:Math.abs(w)-medio(x)-abre(x,l));
 return d*.62+suave(20,260,d)*(metros(8+(x+1700)/66,64+y/66)-1150)*.24;
}
const LOSAS=new Map();
function relieve(){
 const L=480,q=24,a=Math.floor((v.x-v.ax/v.k)/L),b=Math.floor((v.x+(W-v.ax)/v.k)/L);
 /* Se pierde hacia el texto, para no estorbar al leer */
 const arriba=Math.max(bajo,W<700?0:lista)-30,g=c.createLinearGradient(0,(arriba-v.y)/v.k,0,(arriba+130-v.y)/v.k);g.addColorStop(0,'rgba(127,176,210,0)');g.addColorStop(1,'rgba(127,176,210,.2)');
 for(let i=a;i<=b;i++){let p=LOSAS.get(i);if(!p){p=new Path2D();niveles(p,campo(altura,i*L,-744,L/q,70,q),i*L,-744,L/q,70,q,46,PI);LOSAS.set(i,p)}tz(p,g,{w:1,a:lim(v.k,.55,1)})}
}
/* En Sobre mí, el mapa ocupa todo el fondo y se abulta bajo el ratón */
let bulto=0, bx=0, by=0, hecho={};
function mapa(){
 const q=10, nx=Math.ceil(W/q), ny=Math.ceil(H/q), z=scrollY*.12, cada=125;
 const s=Math.max(W/158,(H+130)/124), x0=lim(108-W/s/2,0,160-W/s), clave=[W,H,z|0].join();
 if(hecho.k!=clave)hecho={k:clave,F:campo((x,y)=>metros(x0+x/s,(y+z)/s),0,0,nx,ny,q)};
 let F=hecho.F;
 if(!quieto.matches){
  bulto+=((raton&&raton.y>90?1:0)-bulto)*.06;if(raton){const e=bulto<.05?1:.09;bx+=(raton.x-bx)*e;by+=(raton.y-by)*e}
  if(bulto>.01){F=F.slice();const A=cada*2.7*bulto,R=2*92*92;for(let j=0,k=0;j<=ny;j++)for(let i=0;i<=nx;i++,k++){const d=(i*q-bx)**2+(j*q-by)**2;if(d<90000)F[k]+=A*Math.exp(-d/R)}}
 }
 const e=$('.arriba').offsetHeight-6, g=c.createLinearGradient(0,e,0,e+110);g.addColorStop(0,'rgba(127,176,210,0)');g.addColorStop(1,'rgba(127,176,210,.15)');
 const p=new Path2D();niveles(p,F,0,0,nx,ny,q,cada);tz(p,g,{w:1});
}

/* ---------- Vegetación ---------- */
function pino(x,y,h){const [a,b]=pr(x,y);tz(pts([[a,b],[a,b-h*.24]]),texto,{w:1.6});for(let i=0;i<3;i++){const r=h*(.27-.065*i),z=b-h*(.16+.22*i),q=h*(.44-.06*i);tz(pts([[a-r,z]]),0);const p=new Path2D();p.moveTo(a-r,z);p.quadraticCurveTo(a,z+r*.75,a+r,z);p.lineTo(a,z-q);p.closePath();tz(p,hoja,{f:verde,w:1.1});tz(pts([[a+r*.28,z+r*.3],[a,z-q]]),hoja,{a:.35,w:.8})}}
function copa(x,y,h){const [a,b]=pr(x,y),r=h*.27,z=b-h*.62;tz(pts([[a,b],[a,z]]),texto,{w:1.6});bola(a,z,r,verde);aro(a,z,r,hoja,1,1.1);c.beginPath();c.arc(a,z,r*.62,.25,1.35);c.globalAlpha=.6;c.stroke()}
function mata(T,x,y,z,h,s){const [a,b]=T(x,y,z),m=Math.sin(t*.9+s)*.05;c.save();c.translate(a,b);c.rotate(m);tz(pts([[0,0],[0,-h]]),hoja,{w:1.2});const n=Math.max(2,Math.round(h/7));for(let i=1;i<=n;i++)for(const l of [-1,1]){c.save();c.translate(0,-h*i/n);c.scale(l,1);c.rotate(-.35);tz('M0,0Q4,-6 12,-3Q7,3 0,0Z',hoja,{f:verde,w:.9});c.restore()}c.restore()}
