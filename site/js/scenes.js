/* ---------- Invernadero ---------- */
function invernadero(x){
 const y=sitio(x,.4,cuadro4(-113,-65,113,65)), T=pieza(x,y,.4), L=104, F=56, A=50, C=98, g=[[L,-F,0],[L,F,0],[L,F,A],[L,0,C],[L,-F,A]];
 polig(T,[[-L-9,-F-9],[L+9,-F-9],[L+9,F+9],[-L-9,F+9]],texto,{f:cara,a:.6});
 polig(T,[[-L,-F,0],[L,-F,0],[L,-F,A],[-L,-F,A]],acento,{f:cristal,a:.5,w:.9});polig(T,[[-L,-F,0],[-L,F,0],[-L,F,A],[-L,0,C],[-L,-F,A]],acento,{f:cara2,a:.5,w:.9});
 caja(T,-8,-32,0,172,24,15,{w:1});for(let i=0;i<7;i++){caja(T,-80+i*24,-32,15,11,11,8,{c:[cara,cara3,cara2],w:.8});mata(T,-80+i*24,-32,23,14+azar(i,4)*18,i)}
 for(let i=0;i<5;i++){caja(T,-66+i*33,0,0,14,14,11,{c:[cara,cara3,cara2],w:.8});mata(T,-66+i*33,0,11,48+azar(i,8)*14,i+9);for(let q=0;q<3;q++){const [a,b]=T(-66+i*33,0,26+q*13);bola(a+(q%2?5:-5),b,2.7,boya)}}
 caja(T,-8,34,0,172,24,15,{w:1});for(let i=0;i<7;i++){caja(T,-80+i*24,34,15,11,11,8,{c:[cara,cara3,cara2],w:.8});mata(T,-80+i*24,34,23,12+azar(i,5)*16,i+3)}
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){const e=(t*.9+azar(i,j))%1,[a,b]=T(-66+i*33+(j-1)*9,14,78-e*48);tz(pts([[a,b],[a,b+5]]),acento,{a:.9*(1-e),w:1.1})}hilo(T,[[-L,14,78],[L,14,78]],acento,{w:1.3});
 /* cristales de delante */
 polig(T,[[-L,F,0],[L,F,0],[L,F,A],[-L,F,A]],texto,{f:acento,fa:.07,w:1.3});polig(T,[[-L,F,A],[L,F,A],[L,0,C],[-L,0,C]],texto,{f:acento,fa:.12,w:1.3});polig(T,g,texto,{f:acento,fa:.1,w:1.3});
 for(let i=1;i<8;i++){const q=-L+i*L/4;hilo(T,[[q,F,0],[q,F,A],[q,0,C]],texto,{a:.42,w:.9})}hilo(T,[[-L,F,26],[L,F,26]],texto,{a:.3,w:.9});hilo(T,[[-L,F/2,(A+C)/2],[L,F/2,(A+C)/2]],texto,{a:.42,w:.9});
 for(const q of [-28,28])hilo(T,[[L,q,0],[L,q,A+(C-A)*.5]],texto,{a:.42,w:.9});polig(T,[[L,-13,0],[L,13,0],[L,13,40],[L,-13,40]],texto,{f:cara,fa:.7,w:1.1});
 polig(T,[[-26,F*.5,(A+C)/2],[26,F*.5,(A+C)/2],[26,18,C+8],[-26,18,C+8]],texto,{f:TECHO,fa:.85,w:1.2});
 {const [a,b]=T(L,0,68);c.save();c.translate(a,b);c.transform(.42,.24,0,1,0,0);tz(O(0,0,14),texto,{f:cara,w:1.1});c.rotate(t*2.4);for(let i=0;i<3;i++){c.rotate(2.0944);tz('M1,-1Q6,-8 11,-4Q12,1 5,3Z',texto,{f:cara3,w:.9})}c.restore()}
 /* depósito y armario de control: las sondas llegan a él */
 const D=pieza(x+146,Math.min(y+62,orilla(x+146)-36));tubo(D,0,0,0,20,38,{f:cara3,t:AGUA});hilo(T,[[L,F,A],[L+20,F-6,A-4],[L+34,F-16,38]],texto,{w:1.2});
 const K=pieza(x-118,Math.min(y+66,orilla(x-118)-30),.4);caja(K,0,0,0,24,14,34);{const P=[];for(let q=0;q<=10;q++)P.push(K(-8+q*1.6,7,20+4*Math.sin(q*.8+t*2)));tz(pts(P),boya,{w:1.2})}
 [[-80,34,30],[-32,34,30],[40,34,30],[0,0,60],[66,0,62],[64,-32,40]].forEach(([a,b,z],i)=>{const [p,q]=T(a,b,z),[m,n]=K(0,7,30);tz(pts([[p,q],[m,n]]),boya,{a:.35,w:1,d:[3,5],o:-t*18});pulso(p,q,i)});
}

/* ---------- Aparcamiento: escala y recorrido reales ---------- */
const SUBE=sitio(X.aparcar,0,cuadro4(-200,0,236,95)), plaza=(x,y)=>[X.aparcar-132+y*16,SUBE+x*17];
/* Una cara se ve si sus puntos, ya en pantalla, giran en sentido contrario al reloj */
const seVe=P=>P.reduce((s,[x,y],i)=>{const [e,f]=P[(i+1)%P.length];return s+x*f-e*y},0)<-.5;
function autoM(T,atras){
 for(const q of [-21,21]){const [a,b]=T(q,-14,5);bola(a,b,6,fondo)}
 alza(T,[[-33,-13],[-34,0],[-33,13],[28,14],[34,8],[35,0],[34,-8],[28,-14]],5,15,{w:1.2});
 const b=[[-25,-12],[-25,12],[15,12],[15,-12]],a=[[-18,-10],[-18,10],[4,10],[4,-10]];
 b.map((p,i)=>{const j=(i+1)%4;return[[...p,15],[...b[j],15],[...a[j],26],[...a[i],26]].map(q=>T(...q))}).filter(seVe).sort((p,q)=>p[0][1]+p[1][1]-q[0][1]-q[1][1]).forEach(P=>tz(pts(P,1),texto,{f:cristal,w:1.1}));polig(T,a.map(p=>[...p,26]),texto,{f:TECHO,w:1.2});
 hilo(T,[[-6,12,15],[-7,10,26]],texto,{w:1});
 for(const q of [-21,21]){const [e,f]=T(q,14,5.5);bola(e,f,6.2,fondo);aro(e,f,6.2,texto,1,1.2);bola(e,f,2,texto)}
 for(const q of [-10,10]){const [e,f]=T(35,q*.8,11);bola(e,f,1.8,texto);const [g,h]=T(-34,q,11);bola(g,h,2.1,atras?boya:gris)}
}
function aparcar(){
 const G=pieza(0,0), q=(a,b,z)=>[...plaza(a,b),z||0];
 polig(G,[q(-2.6,-4.2),q(5.6,-4.2),q(5.6,23),q(-2.6,23)],texto,{f:cara,a:.6});
 for(const b of [-1.2,6.6,14.4,22.2])hilo(G,[q(-1.5,b),q(1.5,b)],texto,{a:.55,w:1.3});hilo(G,[q(1.5,-1.2),q(1.5,22.2)],texto,{a:.3,w:1.1,d:[8,8]});hilo(G,[q(0,-1),q(0,21)],boya,{a:.75,w:1.2,d:[2,6]});
 /* caseta y muro */
 const [cx,cy]=plaza(1.2,-7.6),B=pieza(cx-18,cy,.0);caja(pieza(cx-18,cy,.35),0,0,0,54,46,44);caja(pieza(cx-18,cy,.35),0,0,44,62,54,6);{const T=pieza(cx-18,cy,.35);polig(T,[[-16,23,16],[8,23,16],[8,23,34],[-16,23,34]],texto,{f:boya,fa:.5,w:1});polig(T,[[27,-10,0],[27,8,0],[27,8,32],[27,-10,32]],texto,{f:cara,w:1})}
 const m=coche();
 for(let i=0;i<=m.i;i++){const a=MANIOBRA[i],b=i==m.i?[m.x,m.y]:MANIOBRA[i+1];if(a[3]>0&&i%2)continue;hilo(G,[q(a[0],a[1]),q(b[0],b[1])],texto,{a:(a[3]>0?.5:.95)*m.se,w:1.5})}
 /* farola detrás, coche delante */
 const [fx,fy]=plaza(-2.2,10);tz(pts([pr(fx,fy),pr(fx,fy,92),pr(fx+16,fy+14,96)]),texto,{w:1.5});{const [a,b]=pr(fx+16,fy+14,95);bola(a,b,3.6,boya);const [e,f]=pr(fx+16,fy+26);c.globalAlpha=.07;c.fillStyle=boya;c.beginPath();c.ellipse(e,f,64,64*PI,0,0,7);c.fill()}
 const T=pieza(...plaza(m.x,m.y),m.o);autoM(T,m.atras);
 if(m.atras)for(let i=0;i<3;i++){const e=(t*1.1+i/3)%1,P=[];for(let u=-.6;u<=.61;u+=.15)P.push(T(-34-Math.cos(u)*(6+e*26),Math.sin(u)*(6+e*26),8));tz(pts(P),boya,{a:.9*(1-e),w:1.2})}
 for(const b of [-3.4]){for(const a of [-1,1.1]){const [u,w]=plaza(a,b);tubo(pieza(u,w),0,0,0,4,15,{f:boya,t:boya})}}
 const [sx,sy]=plaza(4.8,22.6);tz(pts([pr(sx,sy),pr(sx,sy,58)]),texto,{w:1.5});const S=pieza(sx,sy,.3);caja(S,0,0,44,26,3,26);{const [a,b]=S(0,2,50);tz(pts([[a-4,b],[a-4,b-15]]),texto,{w:1.7});c.globalAlpha=1;c.strokeStyle=texto;c.lineWidth=1.7/esc;c.beginPath();c.arc(a-3,b-11,4,-1.57,1.57);c.stroke()}
}

/* ---------- Embarcadero ---------- */
function muelle(x){
 const g=Math.atan(pend(x+165)), T=pieza(x+165,sitio(x+165,g,cuadro4(-75,-46,75,58),7),g);
 caja(T,0,6,0,150,104,5,{c:[cara3,cara2,cara2]});for(let i=0;i<9;i++)hilo(T,[[-66+i*16.5,-46,5],[-66+i*16.5,58,5]],texto,{a:.18,w:.8});
 caja(T,-12,-22,5,74,40,36);alza(T,[[-55,-46],[-55,2],[31,2],[31,-46]],41,47);polig(T,[[-40,-2,14],[-8,-2,14],[-8,-2,32],[-40,-2,32]],texto,{f:boya,fa:.5,w:1});hilo(T,[[-24,-2,14],[-24,-2,32]],texto,{w:1});polig(T,[[4,-2,5],[20,-2,5],[20,-2,33],[4,-2,33]],texto,{f:cara,w:1});
 {const [a,b]=T(14,-30,47),e=b-58;tz(pts([[a,b],[a,e]]),texto,{w:1.4});bola(a,e,2.6,boya);for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.globalAlpha=.8*(1-q);c.strokeStyle=boya;c.lineWidth=1.1/esc;for(const l of [0,Math.PI]){c.beginPath();c.arc(a,e,4+q*22,l-.7,l+.7);c.stroke()}}}
 for(const [a,b,h] of [[46,26,14],[60,14,14],[50,14,14]])caja(T,a,b,5,12,11,h,{w:1});
}

/* ---------- Palacio de justicia ---------- */
function peon(x,y,col,a=1,z=0){if(a<=0)return;const [p,q]=pr(x,y,z);c.save();c.translate(p,q);tz('M-4.500,0Q-4.500,-11 0,-12Q4.500,-11 4.500,0Q0,2.500 -4.500,0Z',fondo,{f:col,fa:a,a,w:.8});bola(0,-15.500,3.6,col,a);c.restore()}
const FILA=Array.from({length:22},(_,i)=>({f:i/22,m:azar(i,3)<.42,d:azar(i,5)*16,p:azar(i,9)}));
function juzgado(x){
 const y=sitio(x,.36,cuadro4(-98,-70,98,78),48), T=pieza(x,y,.36);
 for(const [w,d,z] of [[196,148,0],[184,136,6],[172,124,12]])caja(T,0,4,z,w,d,6,{w:1.1});
 caja(T,0,-14,18,138,76,58,{w:1});
 for(const a of [-40,0,40])polig(T,[[a-9,24,18],[a+9,24,18],[a+9,24,56],[a-9,24,56]],texto,{f:boya,fa:.5,w:1});
 for(const b of [-18,14,46])tubo(T,72,b-6,18,5.5,58,{f:cara2});for(let i=0;i<6;i++)tubo(T,-70+i*28,48,18,5.5,58);
 caja(T,0,2,76,166,112,9,{c:[cara3,cara3,cara2]});
 polig(T,[[-83,58,85],[-83,-54,85],[0,-54,116],[0,58,116]],texto,{f:cara3,w:1.2});polig(T,[[83,58,85],[83,-54,85],[0,-54,116],[0,58,116]],texto,{f:TECHO,w:1.2});for(let i=1;i<6;i++){const b=58-i*18.6;hilo(T,[[83,b,85],[0,b,116]],texto,{a:.25,w:.8});hilo(T,[[-83,b,85],[0,b,116]],texto,{a:.25,w:.8})}polig(T,[[-83,58,85],[83,58,85],[0,58,116]],texto,{f:cara2,w:1.3});polig(T,[[-66,58,88],[66,58,88],[0,58,111]],texto,{a:.4,w:.8});
 {const [a,b]=T(0,58,116);c.save();c.translate(a,b);const g=.16+Math.sin(t*.6)*.03,K=Math.cos(g)*30,S=Math.sin(g)*30;tz('M0,0V-36M-8,0H8',texto,{w:1.5});tz(pts([[-K,-35-S],[K,-35+S]]),texto,{w:1.6});bola(0,-37,2.8,boya);for(const l of [-1,1]){c.save();c.translate(l*K,-35+l*S);tz('M-10,18L0,0L10,18',l>0?boya:texto,{w:1});tz('M-12,18H12Q8,26 0,26Q-8,26 -12,18Z',l>0?boya:texto,{f:cara,w:1.2});c.restore()}c.restore()}
 /* llegan mezclados; a casi todos los naranjas los desvían antes de la puerta */
 const ex=x-52, fila=(px,p)=>orilla(px)-13-p.d, [dx,dy]=[x-20*T.C-62*T.S,y-20*T.S+62*T.C];
 for(const p of [...FILA].map(p=>({...p,u:(p.f+t*.022)%1})).sort((a,b)=>b.d-a.d)){
  const fuera=p.m?p.p<.85:p.p<.06, u=p.u, n=lim(u*14)*lim((1-u)*14), col=p.m?boya:texto;
  if(u<.55){const px=mez(x-330,ex+p.p*22,u/.55);peon(px,fila(px,p),col,n)}
  else if(fuera){const px=mez(ex+p.p*22,x+300,(u-.55)/.45);peon(px,fila(px,p),col,n)}
  else{const q=(u-.55)/.28;if(q<1)peon(mez(ex+p.p*22,dx+p.p*14-7,q),mez(fila(ex+p.p*22,p),dy,q),col,1-suave(.8,1,q),18*suave(.35,.8,q))}
 }
 const F=pieza(x+172,y+20);tz(pts([F(0,0),F(0,0,112)]),texto,{w:1.6});{const [a,b]=F(0,0,110),A=[],B=[];for(let i=0;i<=8;i++){const h=Math.sin(i*.7-t*2.6)*2.6*i/8;A.push([a+i*6,b+h]);B.unshift([a+i*6,b+32+h])}tz(pts([...A,...B],1),texto,{f:TECHO,w:1.2});for(let i=0;i<12;i++)bola(a+24+Math.cos(i*.5236)*9.500,b+16+Math.sin(4*.7-t*2.6)*1.3+Math.sin(i*.5236)*9.500,1.3,boya)}
}

/* ---------- Otros trabajos: una consola que se pierde en su vitrina y el bot del equipo ---------- */
const CONSOLA=['1111111111','1222222221','1233333321','1233433321','1234443321','1233433321','1233333321','1222222221','1111111111','1151111141','1555111411','1151111111','1111111111','1111166661','1111111111'].map(l=>[...l].map(Number));
const PIXEL=[0,'#6d9dc0','#20394e','#0d1722','#e5a76b','#e4ebf1','#42698a'];
function vitrina(x){
 const T=pieza(x,sitio(x,.35,cuadro4(-58,-34,58,58),14),.35,1.2), q=3.5;
 caja(T,0,0,0,68,48,24);caja(T,0,0,24,76,56,4);polig(T,[[-17,24.2,7],[17,24.2,7],[17,24.2,18],[-17,24.2,18]],texto,{f:cara,a:.7,w:.9});for(const [z,l] of [[14.5,12],[10.5,7]])hilo(T,[[-12,24.4,z],[-12+l*2,24.4,z]],texto,{a:.6,w:.9});
 const lado=(P,a,fa)=>polig(T,P,texto,{f:acento,fa,a,w:1.1});
 lado([[-31,-21,28],[31,-21,28],[31,-21,104],[-31,-21,104]],.3,.04);lado([[-31,-21,28],[-31,21,28],[-31,21,104],[-31,-21,104]],.3,.04);
 /* la consola está hecha de píxeles: se van soltando por arriba y luego vuelven */
 const falta=.62+.34*Math.sin(t*.45), firme=PIXEL.map(()=>new Path2D()), canto=new Path2D(), sueltos=[];
 CONSOLA.forEach((l,j)=>l.forEach((n,i)=>{
  const e=lim((i/9*.55+(1-j/14)*.75+azar(i,j+70)*.35-1.55+falta)*2.4), a=-17.5+i*q, z=34+(14-j)*q;
  if(e>0){if(e<1)sueltos.push([n,a+e*(14+azar(i,j)*16),z+e*(10+azar(j,i)*22),1-e]);return}
  const cel=(p,b)=>[[a,b,z],[a+q,b,z],[a+q,b,z+q],[a,b,z+q]].forEach((r,k)=>{const [u,w]=T(...r);k?p.lineTo(u,w):p.moveTo(u,w)});cel(canto,-6);cel(firme[n],0);
 }));
 tz(canto,'#1a3246',{f:'#1a3246',w:.8});firme.forEach((p,n)=>n&&tz(p,PIXEL[n],{f:PIXEL[n],w:.6}));
 for(const [n,a,z,o] of sueltos)polig(T,[[a,4,z],[a+q,4,z],[a+q,4,z+q],[a,4,z+q]],0,{f:PIXEL[n==3||n==2?6:n],fa:o});
 lado([[31,-21,28],[31,21,28],[31,21,104],[31,-21,104]],.9,.07);lado([[-31,21,28],[31,21,28],[31,21,104],[-31,21,104]],.9,.05);lado([[-31,-21,104],[-31,21,104],[31,21,104],[31,-21,104]],.9,.14);
 hilo(T,[[-24,21,92],[-12,21,100]],texto,{a:.5,w:1.2});hilo(T,[[-25,21,82],[-5,21,96]],texto,{a:.3,w:1.2});
 /* el cordón del museo */
 const P=[-50,0,50];for(let i=0;i<2;i++){const C=[];for(let u=0;u<=1.01;u+=.1)C.push(T(mez(P[i],P[i+1],u),50,22-26*u*(1-u)));tz(pts(C),boya,{w:1.8})}
 for(const a of P){const [p,r]=T(a,50,0),[,s]=T(a,50,25);c.globalAlpha=1;c.beginPath();c.ellipse(p,r,5,2.8,0,0,7);c.fillStyle=cara3;c.fill();aro(p,r,5,texto,.9,1,2.8);tz(pts([[p,r],[p,s]]),texto,{w:1.7});bola(p,s,2.6,texto)}
}
function robot(x){
 const y=sitio(x,.35,cuadro4(-34,-26,34,26),30), T=pieza(x,y,.35,1.3), z=34+3*Math.sin(t*1.5), k=v.k;
 {const [a,b]=T(0,0,0),e=1-.08*Math.sin(t*1.5);c.globalAlpha=.75;c.fillStyle='#080f16';c.beginPath();c.ellipse(a,b,30*e,14*e,0,0,7);c.fill();for(let i=0;i<2;i++){const u=(t*.6+i/2)%1;aro(...T(0,0,(z-24)*(1-u)),15-u*5,boya,.7*(1-u)*Math.min(1,u*5),1.2,(15-u*5)*PI)}}
 const redondo=(w,d,q)=>[[-w,-d+q],[-w,d-q],[-w+q,d],[w-q,d],[w,d-q],[w,-d+q],[w-q,-d],[-w+q,-d]];
 alza(T,redondo(13,10,4),z-20,z-3,{w:1.1});{const [a,b]=T(0,10,z-11);bola(a,b,2.4,boya)}
 alza(T,redondo(5,9,3).map(([a,b])=>[a-29,b]),z+8,z+27,{c:[boya,'#c98d55','#a87443'],w:1});
 alza(T,redondo(26,19,8),z,z+36,{w:1.3});
 {const R=[];const m=(a,b)=>T(a,19.1,z+b);for(const [a,b] of [[-17,12],[-13,8],[13,8],[17,12],[17,25],[13,29],[-13,29],[-17,25]])R.push(m(a,b));tz(pts(R,1),texto,{f:fondo,w:1.1});
  const ojo=t%4.2<.14?.12:1;for(const a of [-7.5,7.5])tz(pts([m(a,20.5-3.4*ojo),m(a,20.5+3.4*ojo)]),boya,{w:4.6*k});tz(pts([m(-3.5,13.4),m(-1.2,12.2),m(1.2,12.2),m(3.5,13.4)]),boya,{w:1.6*k})}
 {const B=[];for(let u=0;u<=1.001;u+=.0625)B.push(T(-29*Math.cos(u*Math.PI),0,z+20+25*Math.sin(u*Math.PI)));tz(pts(B),texto,{w:6*k+1});tz(pts(B),cara3,{w:6*k-1.4})}
 alza(T,redondo(5,9,3).map(([a,b])=>[a+29,b]),z+8,z+27,{c:[boya,'#c98d55','#a87443'],w:1});
 {const Q=[T(-31,7,z+12),T(-30,20,z+5),T(-20,25,z+3),T(-10,25,z+4)],p=new Path2D();p.moveTo(...Q[0]);p.bezierCurveTo(...Q[1],...Q[2],...Q[3]);tz(p,texto,{w:1.7});bola(...Q[3],2.8,boya)}
 /* avisa de tres cosas: el entrenamiento, quién juega y los resultados */
 const n=(t/3.2|0)%3,u=t/3.2%1,a=lim(u*9)*lim((1-u)*9),[p,q]=T(24,0,z+46);c.save();c.translate(p+8,q-4);c.scale(.85+.15*a,.85+.15*a);
 const g=new Path2D();g.moveTo(-6,6);g.lineTo(5,-6);g.lineTo(5,-32);g.quadraticCurveTo(5,-39,12,-39);g.lineTo(51,-39);g.quadraticCurveTo(58,-39,58,-32);g.lineTo(58,-7);g.quadraticCurveTo(58,0,51,0);g.lineTo(11,0);g.closePath();tz(g,texto,{f:cara3,fa:a,a,w:1.2});c.translate(31.5,-19.5);
 if(n==0){tz('M-11,-8H11V11H-11ZM-11,-3H11M-6,-11V-6M6,-11V-6',texto,{a,w:1.4});for(const [i,j] of [[-6,2],[0,2],[6,2],[-6,7],[0,7]])bola(i,j,1.5,i==0&&j==7?boya:texto,a)}
 else if(n==1){tz('M-9,6Q-6,3 -6,-3Q-6,-10 0,-10Q6,-10 6,-3Q6,3 9,6Z',texto,{f:boya,fa:a,a,w:1.3});bola(0,9.5,2.3,boya,a)}
 else tz('M-6,-10H6V-3Q6,4 0,4Q-6,4 -6,-3ZM-6,-8H-11Q-11,-1 -5,0M6,-8H11Q11,-1 5,0M0,4V9M-6,10H6',texto,{a,w:1.4})
 c.restore();
}
function recreativa(x){vitrina(x-96);robot(x+112)}

/* ---------- La montaña donde nace el río: curvas de nivel recortadas y apiladas, como en una maqueta ---------- */
const PEÑA=NACE+POZA+6, CAPA=14, CAPAS=12;
/* Cada cumbre: dónde está, cuánto ocupa a lo ancho y a lo hondo, y cuánto sube */
const CUMBRES=[[-388,-268,204,192,186],[-652,-240,226,180,130],[-906,-222,214,158,102],[-246,-240,112,108,56]];
/* El arroyo baja en diagonal desde la ladera hasta la poza */
const cauce=u=>PEÑA-30*u+9*Math.sin(u*7.5);
function masa(x,y){
 const cx=NACE+POZA, seco=x<cx?Math.hypot(x-cx,y-curva(cx))-POZA-3:orilla(x)-3-y;if(seco<=0)return seco;
 let s=0;CUMBRES.forEach(([a,b,rx,ry,h],i)=>{const dx=(x-a)/rx,dy=(y-b)/ry,g=Math.atan2(dy,dx),r=Math.hypot(dx,dy)/(1+.1*Math.sin(3*g+i*2+.6)+.07*Math.sin(5*g+i)+.03*Math.sin(9*g+i*3));if(r<1)s+=(h*(1-r)**1.3)**4});
 s=s**.25;const u=lim((-95-y)/110);
 return Math.min(s*(1-.17*Math.exp(-(((x-cauce(u))/20)**2))),seco*1.7)-.5;
}
/* Contornos cerrados de un campo a la altura L */
function lazos(F,x0,y0,nx,ny,q,L){
 const m=nx+1,P=new Map(),U=new Map(),une=(a,b)=>{(U.get(a)||U.set(a,[]).get(a)).push(b);(U.get(b)||U.set(b,[]).get(b)).push(a)};
 const corte=(k,x,y,u,w,a,b)=>{if((a<L)==(b<L))return 0;if(!P.has(k)){const e=(L-a)/(b-a);P.set(k,[mez(x,u,e),mez(y,w,e)])}return k};
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const a=F[j*m+i],b=F[j*m+i+1],d=F[(j+1)*m+i+1],e=F[(j+1)*m+i],x=x0+i*q,y=y0+j*q;
  const K=[corte(`h${i},${j}`,x,y,x+q,y,a,b),corte(`v${i+1},${j}`,x+q,y,x+q,y+q,b,d),corte(`h${i},${j+1}`,x,y+q,x+q,y+q,e,d),corte(`v${i},${j}`,x,y,x,y+q,a,e)].filter(Boolean);
  if(K.length==2)une(K[0],K[1]);else if(K.length==4){const s=(a+b+d+e)/4<L==a<L;une(K[0],K[s?1:3]);une(K[2],K[s?3:1])}
 }
 const T=[],ya=new Set();
 for(const k of P.keys()){if(ya.has(k))continue;const l=[];let a=k;while(a&&!ya.has(a)){ya.add(a);l.push(P.get(a));a=U.get(a)?.find(z=>!ya.has(z))}
  if(l.length>5)T.push(l.flatMap((p,i)=>{const r=l[(i+1)%l.length];return[[mez(p[0],r[0],.25),mez(p[1],r[1],.25)],[mez(p[0],r[0],.75),mez(p[1],r[1],.75)]]}))}
 return T;
}
let PILA=null, SALTOS=null, PINOS=null;
function apila(){
 const q=9,x0=-1170,y0=-478,nx=121,ny=56,F=campo(masa,x0,y0,nx,ny,q);
 PILA=[];
 for(let n=1;n<=CAPAS;n++){
  const L=lazos(F,x0,y0,nx,ny,q,(n-.6)*CAPA),z0=(n-1)*CAPA,z1=n*CAPA,tapa=new Path2D(),luz=[new Path2D(),new Path2D(),new Path2D()];
  for(const l of L){
   l.forEach(([x,y],i)=>{const [a,b]=pr(x,y,z1);i?tapa.lineTo(a,b):tapa.moveTo(a,b)});tapa.closePath();
   l.forEach((p,i)=>{let r=l[(i+1)%l.length],a=p;if(r[0]<a[0])[a,r]=[r,a];const dx=r[0]-a[0],dy=r[1]-a[1],s=-dy/(Math.hypot(dx,dy)||1),w=luz[s<-.45?0:s>.4?2:1];
    const [e,f]=pr(...a,z0),[g,h]=pr(...r,z0),[,u]=pr(...a,z1),[,o]=pr(...r,z1);w.moveTo(e,f);w.lineTo(g,h);w.lineTo(g,o);w.lineTo(e,u);w.closePath()});
  }
  PILA.push({tapa,luz});
 }
 const borde=(x,h)=>{let y=20;while(y>-300&&masa(x,y)<h)y-=1;return y};
 /* Por dónde baja el agua: el borde de cada capa */
 SALTOS=[];for(let i=0;i<8;i++){const x=cauce(i/7);SALTOS.push([x,borde(x,(i+.4)*CAPA)])}
 /* Pinos pequeños en los escalones: dan la escala */
 PINOS=[];for(let i=0;i<90;i++){const n=1+Math.floor(azar(i,41)**1.4*7),x=-1060+azar(i,42)*870,y=borde(x,(n+.05)*CAPA);if(y<-299||masa(x,y-5)<masa(x,y)||SALTOS.some(([a,b])=>Math.abs(x-a)<20&&Math.abs(y-b)<26)||PINOS.some(([a,b])=>Math.hypot(a-x,b-y)<15))continue;PINOS.push([x,y,n*CAPA,11+azar(i,43)*6])}
 PINOS.sort((a,b)=>a[1]-b[1]);
}
/* Lo que la montaña tapa: ahí no se dibujan las curvas del suelo */
const tapado=(x,y)=>{if(x>-120||x<-1170)return false;for(let w=0;w<440;w+=12)if(masa(x,y+w)*PC>w*PI+1)return true;return false};
/* Si la cumbre chocara con el texto de encima, la montaña entera se encoge lo justo */
const PIE_SIERRA=-52;
function talla(){
 let u=1;for(const [a,b,,,h] of CUMBRES){const sx=meta.ax+(a-X.invernadero)*escala,cota=b*PI-h*PC,techo=(W>=700&&sx<columna-20?lista:+$('.parada').dataset.bajo||0)+16;if(sx>-60)u=Math.min(u,(H*SUELO+PIE_SIERRA*escala-techo)/((PIE_SIERRA-cota)*escala))}
 return lim(u,.45,1);
}
const encoge=()=>{const e=talla();c.translate(PEÑA,PIE_SIERRA);c.scale(e,e);c.translate(-PEÑA,-PIE_SIERRA)};
function sierra(){
 if(!PILA)apila();
 c.save();encoge();
 PILA.forEach(({tapa,luz},i)=>{const n=i>=CAPAS-3,T=n?['#8fa5b6','#6f8699','#566b7d']:[cara3,cara2,cara];luz.forEach((p,j)=>tz(p,T[j],{f:T[j],w:.6}));tz(tapa,texto,{f:n?'#cdd8e1':TECHO,fa:n?1:.7,a:n?.9:.5,w:.9})});
 for(const [x,y,z,h] of PINOS)if(cerca(x,20)){c.save();c.translate(0,-z*PC);pinito(x,y,h);c.restore()}
 c.restore();
}
/* Un pino visto de lejos, con menos trazos */
function pinito(x,y,h){const [a,b]=pr(x,y);tz(pts([[a,b],[a,b-h*.3]]),texto,{w:1,a:.8});tz(pts([[a-h*.27,b-h*.2],[a+h*.27,b-h*.2],[a,b-h]],1),hoja,{f:verde,w:.9})}
/* El agua baja de escalón en escalón hasta la poza */
function cascada(){
 if(!SALTOS)return;
 c.save();encoge();
 const ancho=i=>13-i*1.15, y0=curva(PEÑA)-POZA+5, n=SALTOS.length;
 const nudo=i=>i?SALTOS[i]:[PEÑA,y0];
 for(let i=n-2;i>=0;i--){
  const z=(i+1)*CAPA,zb=i?i*CAPA:-9,[xa,ya]=nudo(i+1),[xb,yb]=nudo(i),a=ancho(i+1),b=ancho(i),k=b+.8;
  tz(pts([pr(xa-a,ya,z),pr(xa+a,ya,z),pr(xb+b,yb,z),pr(xb-b,yb,z)],1),0,{f:AGUA});
  tz(pts([pr(xb-b,yb,z),pr(xb+b,yb,z),pr(xb+k,yb,zb),pr(xb-k,yb,zb)],1),0,{f:'#24506f'});
  for(const l of [-1,1])tz(pts([pr(xa+l*a,ya,z),pr(xb+l*b,yb,z),pr(xb+l*k,yb,zb)]),texto,{a:.7,w:1});
  for(let j=0;j<3;j++){const u=(j+.5)/3*2-1;tz(pts([pr(xa+u*a,ya,z),pr(xb+u*b,yb,z),pr(xb+u*k,yb,zb)]),acento,{a:.85,w:1.1,d:[7+azar(j,i)*7,5],o:-t*(36+azar(j,1)*18)-j*9-i*13})}
 }
 /* La charca de donde sale */
 {const [x,y]=nudo(n-1),[a,b]=pr(x,y-1,(n-1)*CAPA);c.globalAlpha=1;c.fillStyle=AGUA;c.beginPath();c.ellipse(a,b,13,6,0,0,7);c.fill();aro(a,b,13,texto,.8,1,6)}
 c.restore();
 const [p,q]=pr(PEÑA,y0+7,-9);
 for(let i=0;i<3;i++){const e=(t*.42+i/3)%1;aro(p,q,12+e*42,texto,.6*(1-e),1.1,(5+e*28)*PI)}
 for(let i=0;i<9;i++){const e=(t*1.1+azar(i,2))%1;bola(p-12+i*3+(i-4)*e*1.6,q-3-Math.sin(e*3.14)*(4+azar(i,3)*4),1.2,texto,.75*(1-e))}
}
/* ---------- La playa: donde el río llega al mar ---------- */
const ARENA='#312e2d';
function arena(){
 const x0=FIN-100,x1=v.x+(W-v.ax)/v.k+60;if(x1<x0)return;
 const A=[],B=[],E=[],G=[];
 for(let x=x0;;x+=18){const q=Math.min(x,x1),n=suave(x0,x0+230,q),m=suave(x0+90,x0+450,q),o=orilla(q),f=curva(q)+medio(q)+abre(q,1);
  A.push(pr(q,o-(118+12*Math.sin(q/61)+7*Math.sin(q/23))*n));B.unshift(pr(q,o+4));E.push(pr(q,f+(50+9*Math.sin(q/53+1)+5*Math.sin(q/19))*m));G.unshift(pr(q,f-4));if(q>=x1)break}
 tz(pts([...A,...B],1),0,{f:ARENA});tz(pts(A),boya,{a:.6,w:1.1});tz(pts([...E,...G],1),0,{f:ARENA});tz(pts(E),boya,{a:.6,w:1.1});
 for(let i=0;i<150;i++){const x=x0+90+i*9,e=azar(i,2);if(!cerca(x,4))continue;const n=suave(x0,x0+230,x),[a,b]=i%4?pr(x,orilla(x)-12-e*92*n):pr(x,curva(x)+medio(x)+abre(x,1)+10+e*26*suave(x0+90,x0+450,x));bola(a,b,.9,boya,.5)}
}
/* La espuma que llega y se va */
function olas(){
 const x0=FIN+70,x1=v.x+(W-v.ax)/v.k+60;if(x1<x0)return;
 for(const l of [-1,1])for(let i=0;i<2;i++){const e=(t*.13+i/2)%1,P=[];for(let x=x0;x<x1+16;x+=16){const d=26*(1-e)+4+3*Math.sin(x/27+i*2+t*.5),y=l<0?orilla(x)+d:curva(x)+medio(x)+abre(x,1)-d;P.push(pr(x,y,-7))}tz(pts(P),texto,{a:.55*Math.sin(e*Math.PI),w:1.2,d:[46,12,20,16],o:i*40})}
}
function sombrilla(x,y,col,g=0,s=1){
 const T=pieza(x,y,g,s),n=8,R=25,P=q=>[Math.cos(q/n*6.283)*R,Math.sin(q/n*6.283)*R,36];
 {const [a,b]=pr(x+8,y+7);c.globalAlpha=.28;c.fillStyle=fondo;c.beginPath();c.ellipse(a,b,23*s,23*PI*s,0,0,7);c.fill()}
 hilo(T,[[0,0,0],[0,0,48]],texto,{w:1.6});
 Array.from({length:n},(_,q)=>q).sort((a,b)=>Math.sin((a+.5)/n*6.283+g)-Math.sin((b+.5)/n*6.283+g)).forEach(q=>polig(T,[P(q),P(q+1),[0,0,52]],texto,{f:q%2?col:fondo,w:1}));
 const [a,b]=T(0,0,52);bola(a,b-1.5,1.8,texto);
}
function toalla(x,y,col,g){const T=pieza(x,y,g);polig(T,[[-17,-8],[17,-8],[17,8],[-17,8]],texto,{f:col,w:1});for(const q of [-11,11])hilo(T,[[q,-8],[q,8]],fondo,{w:1.6,a:.7})}
function palmera(x,y,h,l){
 const [a,b]=pr(x,y),m=Math.sin(t*.7+x)*1.6,p=a+l*h*.2+m,q=b-h,r=h*.36;
 const T=new Path2D();T.moveTo(a-2.6,b);T.quadraticCurveTo(a-l*4,b-h*.5,p-1.4,q);T.lineTo(p+1.4,q);T.quadraticCurveTo(a-l*4+5,b-h*.5,a+3.4,b);T.closePath();tz(T,texto,{f:cara3,w:1.1});
 for(const [g,k] of [[-2.75,.9],[-.4,.9],[-2.2,1],[-.95,1],[-1.57,.85],[2.75,.85],[.4,.85]]){const e=p+Math.cos(g)*r*k+m*.6,f=q+Math.sin(g)*r*k*.62+r*.34,u=p+Math.cos(g)*r*.55,w=q+Math.sin(g)*r*.8-r*.16,L=new Path2D();L.moveTo(p,q);L.quadraticCurveTo(u,w-3,e,f);L.quadraticCurveTo(u,w+r*.26,p,q);tz(L,hoja,{f:verde,w:1})}
 bola(p-2,q+2,2.2,boya);bola(p+2.4,q+2.6,2.2,boya);
}
function caseta(x,y,col){
 const T=pieza(x,y,.32),w=24,d=22,h=27;caja(T,0,0,0,w,d,h,{w:1});
 for(let i=0;i<3;i++)polig(T,[[-12+i*8.6,11,0],[-8.6+i*8.6,11,0],[-8.6+i*8.6,11,h],[-12+i*8.6,11,h]],0,{f:col,fa:.75});polig(T,[[-4,11,0],[4,11,0],[4,11,19],[-4,11,19]],texto,{f:fondo,w:.9});
 polig(T,[[12,-11,h],[12,11,h],[0,11,h+12],[0,-11,h+12]].map(([a,b,z])=>[a*1.14,b*1.12,z]),texto,{f:TECHO,w:1});polig(T,[[-12,-11,h],[-12,11,h],[0,11,h+12],[0,-11,h+12]].map(([a,b,z])=>[a*1.14,b*1.12,z]),texto,{f:cara3,w:1});polig(T,[[-12,11,h],[12,11,h],[0,11,h+12]].map(([a,b,z])=>[a*1.14,b*1.12,z]),texto,{f:cara2,w:1});
}
function playa(x){
 const y=(a,d)=>orilla(x+a)-d;
 palmera(x-94,y(-94,74),90,-1);palmera(x-68,y(-68,92),74,1);
 [[-34,acento],[4,boya],[42,acento]].forEach(([a,col])=>caseta(x+a,y(a,98),col));
 palmera(x+92,y(92,96),88,1);
 toalla(x-46,y(-46,22),acento,.2);sombrilla(x-74,y(-74,28),boya,.2);
 toalla(x+58,y(58,22),boya,-.25);sombrilla(x+84,y(84,34),acento,.5);
 peon(x-6,y(-6,34),texto);peon(x+18,y(18,20),boya);
 for(const [a,d,col] of [[318,34,boya],[392,48,acento],[470,30,boya],[610,40,acento]]){toalla(x+a+27,y(a+27,d-6),col==boya?acento:boya,.15);sombrilla(x+a,y(a,d),col,a)}
 palmera(x+286,y(286,92),84,-1);palmera(x+540,y(540,88),92,1);peon(x+356,y(356,20),texto);
}
function faro(x){
 const y=orilla(x+188)+10,T=pieza(x+188,y);alza(T,[[-66,-22],[-56,24],[-14,38],[36,30],[56,2],[44,-34],[-20,-42]],-9,2,{c:[cara3,cara2,cara2]});alza(T,[[-32,-12],[-24,16],[14,20],[32,2],[16,-22]],2,11,{c:[TECHO,cara3,cara2]});
 tubo(T,0,0,11,17,30,{r2:15.500});tubo(T,0,0,41,15.500,24,{r2:14,f:boya,t:TECHO});tubo(T,0,0,65,14,30,{r2:12.500});tubo(T,0,0,95,12.500,20,{r2:11.500,f:boya});tubo(T,0,0,115,17,4);tubo(T,0,0,119,8,17,{f:boya,t:boya});const [a,b]=T(0,0,136);tz(pts([[a-10,b],[a,b-13],[a+10,b]],1),texto,{f:cara3,w:1.2});
 const g=t*.6,l=560,P=q=>{const d=[Math.cos(g+q)*l,Math.sin(g+q)*l];return[a+d[0],b+8+d[1]*PI]};const luz=1-.75*lim(-Math.sin(g)*2),[e,f]=P(0),haz=q=>{const d=c.createLinearGradient(a,b+8,e,f);d.addColorStop(0,`rgba(229,167,107,${q*luz})`);d.addColorStop(1,'rgba(229,167,107,0)');return d};tz(pts([[a,b+8],P(-.06),P(.06)],1),0,{f:haz(.3)});tz(pts([P(-.06),[a,b+8],P(.06)]),haz(.6),{w:1});
}

/* ---------- El barco del TFG ---------- */
const DESVIO={invernadero:-150,aparcar:-120,barco:-60,discriminacion:-120,otros:-150,contacto:-190}, ESLORA=1.5;
function nave(){
 const n=PARADAS.length-1,p=lim(v.x/TRAMO,0,n),i=Math.min(n-1,p|0),x=v.x+mez(DESVIO[PARADAS[i].k],DESVIO[PARADAS[i+1].k],suave(0,1,p-i))/Math.max(1,.62/v.k);if(x<NACE+POZA+70)return;
 const y=curva(x), prox=suave(0,1,lim(1-Math.abs(v.x-X.barco)/700)), T=pieza(x,y,Math.atan(pend(x))+Math.sin(t*.8)*.03,ESLORA), z=-9/ESLORA+Math.sin(t*1.5)*.5;
 if(prox>.02){
  const mira=Math.sin(t*.7)*.5;for(let q=0;q<4;q++){const e=(t*.4+q/4)%1,P=[];for(let u=-.42;u<=.43;u+=.07)P.push(T(20+Math.cos(u+mira)*(22+e*130),Math.sin(u+mira)*(22+e*130)*.6,z));tz(pts(P),boya,{a:.85*(1-e)*prox,w:1.3})}
  for(let q=0;q<8;q++){const u=(q/8+t*.016)%1,bx=X.barco-420+u*860,d=(azar(q,4)*2-1)*42,[a,b]=ribera(bx,d),n=lim(u*12)*lim((1-u)*12)*prox,K=pieza(a,b,azar(q)*3+t*.2),w=bx-x,visto=suave(30,60,w)*(1-suave(300,360,w));c.globalAlpha=n;if(n<.05)continue;q%2?caja(K,0,0,-10,11,9,8,{w:1}):tubo(K,0,0,-10,5,11,{f:cara3});const [e,f]=pr(a,b,-6);if(visto>.02)aro(e,f,mez(26,15,visto),boya,visto*n,1.5,mez(26,15,visto)*PI)}
 }
 for(const l of [-1,1])for(let q=0;q<3;q++){const P=[];for(let u=0;u<=1;u+=.25){const [a,b]=ribera(x-(34+q*20+u*14)*ESLORA,l*(16+q*3+u*2)*ESLORA);P.push(pr(a,b,-9))}tz(pts(P),texto,{a:.7-q*.2,w:1.2})}
 const casco=q=>alza(T,[[-30,q-4.5],[-30,q+4.5],[17,q+4.5],[33,q],[17,q-4.5]],z,z+8,{c:[acento,TECHO,cara3],w:1.2});
 casco(-13);for(const a of [-19,11])caja(T,a,0,z+8,4,30,2.5,{w:.9});casco(13);caja(T,-4,0,z+9,27,15,8,{c:[TECHO,cara3,cara2],w:1.1});const [a,b]=T(-9,0,z+17),[e,f]=T(-9,0,z+34);tz(pts([[a,b],[e,f]]),texto,{w:1.5});bola(e,f,2.8,texto);{const [g,h]=T(5,0,z+18.500);bola(g,h,2.6,boya)}
}
