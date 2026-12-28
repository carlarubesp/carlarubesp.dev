/* ---------- Todo junto, de lejos a cerca ---------- */
const VERDE=[];
/* Los de delante no son más altos que su distancia al agua, para no taparla */
const delante=(x,y,p)=>VERDE.push([x,y,lim(y*PI-34,20,52),p]);
PARADAS.slice(0,-1).forEach(({k},i)=>{
 for(let j=0;j<13;j++)VERDE.push([X[k]+375+azar(i,j)*520,-104-azar(i,j+30)*230,44+azar(i,j+60)*34,azar(i,j+90)<.4]);
 for(let j=0;j<14;j++)delante(X[k]-240+j*92+azar(i,j+7)*60,118+azar(i,j+8)*84,azar(i,j+12)<.4);
});
for(const [x,y,h] of [[-212,-118,50],[-190,-92,42],[-232,-88,40],[-604,84,54],[-548,74,46],[-530,102,48],[-580,112,52]])VERDE.push([x,y,h,1]);
for(const [x,y] of [[-470,138],[-420,152],[-372,146],[-316,140]])delante(x,y,x%4==0);
VERDE.sort((a,b)=>a[1]-b[1]);
/* Los árboles encogen al acercarse a un texto, para no pisarlo */
const planta=([x,y,h,p])=>{const z=y+curva(x);let u=1;{const sx=v.ax+(x-v.x)*v.k,top=v.y+(z*PI-h)*v.k,l=lim((sx-columna+10)/70),r=lim((sx-columna-600)/80);u=mez(mez(top>lista+6?1:0,top>bajo+6?1:0,l),1,r);if(y>0&&Math.abs(sx-raiz.clientWidth/2)<150)u*=lim((piso-v.y-z*PI*v.k)/12)}if(u>.4)(p?pino:copa)(x,z,h*u)};
/* Hasta dónde sube cada escena por encima de la línea del suelo */
const SUELO=.755, ALTURA={invernadero:198,aparcar:192,barco:168,discriminacion:226,otros:196,contacto:168};
function dibuja(){
 if(v.s>.5)return mapa();
 mundo();if(v.x-v.ax/v.k<-120)sierra();relieve();
 for(const p of VERDE)if(p[1]<-215&&cerca(p[0],50))planta(p);
 arena();rio();olas();
 for(const o of ondas){const e=(performance.now()-o.t)/900;if(e<1)for(const d of [0,.22])if(e>d)aro(o.x,o.y,4+(e-d)*46,texto,.7*(1-e),1.2,(4+(e-d)*46)*PI)}
 if(ondas.length&&performance.now()-ondas[0].t>900)ondas.shift();
 if(cerca(PEÑA,120))cascada();
 for(const p of VERDE)if(p[1]<0&&p[1]>=-215&&cerca(p[0],50))planta(p);
 if(cerca(X.invernadero,300))invernadero(X.invernadero);
 if(cerca(X.aparcar,360))aparcar();
 if(cerca(X.barco,420))muelle(X.barco);
 if(cerca(X.discriminacion,460))juzgado(X.discriminacion+20);
 if(cerca(X.otros,300))recreativa(X.otros);
 if(cerca(X.contacto,800)){playa(X.contacto);faro(X.contacto)}
 nave();
 for(const p of VERDE)if(p[1]>0&&cerca(p[0],50)&&p[0]<FIN-60)planta(p);
}


/* ---------- Cámara ---------- */
let abierta='', fija='', desde=0, activa=-1;
const salto=()=>innerHeight*.85, enRio=()=>abierta=='rio';
const avance=()=>{const n=PARADAS.length-1,p=lim(scrollY/salto(),0,n),i=Math.min(n-1,p|0);return i+suave(.12,.88,p-i)};
function apunta(){
 columna=$('#contenido').getBoundingClientRect().left;lista=$('#puntos').getBoundingClientRect().bottom;
 piso=H-62;meta.y=H*SUELO;meta.k=escala;meta.ax=W<700?W*.5:mez(columna,W,.46);
 /* Sobre mí no lleva río, solo el relieve de fondo */
 meta.s=enRio()?0:1;if(enRio())meta.x=avance()*TRAMO;
}
function pinta(){
 pantalla();c.clearRect(0,0,W,H);
 dibuja();
}
let antes=0;
function cuadro(ahora){
 const dt=Math.min(.05,(ahora-antes)/1000||0);antes=ahora;apunta();
 if(voy)brillo=voy=='der'?1:-1;
 if(quieto.matches){Object.assign(v,meta);agua=voy?1:0}
 else{
  t+=dt;agua+=((voy?1:0)-agua)*(1-Math.exp(-dt*9));
  if(viaje){
   const u=lim((ahora-viaje.t)/viaje.d),e=u<.5?4*u**3:1-(2-2*u)**3/2;
   for(const k in v)v[k]=mez(viaje.de[k],meta[k],e);if(u>=1)viaje=null;
  }else{const e=1-Math.exp(-dt*7);for(const k in v)v[k]+=(meta[k]-v[k])*e}
 }
 pinta();
}
function bucle(a){if(!document.hidden&&!quieto.matches)cuadro(a);requestAnimationFrame(bucle)}
const repinta=()=>{if(quieto.matches)cuadro(performance.now())};
function mide(){
 W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);lienzo.width=W*D;lienzo.height=H*D;
 const cab=$('.arriba').offsetHeight;raiz.style.setProperty('--cabecera',cab+'px');
 escala=lim(Math.min(W/680,H/700),.4,1.35);
 if(enRio()){
  $('.curso').style.height=`calc(100vh - var(--cabecera) + ${salto()*(PARADAS.length-1)}px)`;
  /* La escala es la misma en todo el río y sale del texto que más ocupa, para que nada lo pise */
  $$('.parada').forEach((s,i)=>{const b=cab+s.offsetTop+s.offsetHeight;s.dataset.bajo=b;escala=Math.min(escala,(H*SUELO-b-14)/ALTURA[PARADAS[i].k])});
  escala=Math.max(.4,escala);
 }
 repinta();
}

/* ---------- Textos que se escriben: los títulos letra a letra, lo demás palabra a palabra. En el río, solo la primera vez ---------- */
const vistos=new Set();
function parte(el,letras,n){
 for(const h of [...el.childNodes]){
  if(h.nodeType==1){
   if(letras&&h.tagName=='A'){h.setAttribute('aria-label',h.textContent);n=parte(h,1,n)}
   else if(h.matches('a,.falta,img')){h.classList.add('llega');h.style.setProperty('--i',n);n+=2}
   else n=parte(h,letras,n);
   continue;
  }
  if(h.nodeType!=3||!h.data.trim())continue;
  const trozo=document.createDocumentFragment();
  for(const p of h.data.split(/(\s+)/)){
   if(!p.trim()){if(p)trozo.append(' ');continue}
   const s=document.createElement('span');s.className='pal';
   if(letras){s.setAttribute('aria-hidden','true');for(const q of p){const l=document.createElement('span');l.className='llega';l.textContent=q;l.style.setProperty('--i',n++);s.append(l)}}
   else{s.classList.add('llega');s.textContent=p;s.style.setProperty('--i',n++)}
   trozo.append(s);
  }
  h.replaceWith(trozo);
 }
 return n;
}
/* La primera vez se escribe con calma; al volver a la página, en la mitad de tiempo */
let prisa=false, soloIdioma=false;
/* Escribe un elemento y devuelve cuándo puede empezar el siguiente, en milisegundos */
function escribe(el,espera=0){
 if(quieto.matches||el.dataset.escrito)return espera;
 el.dataset.escrito=1;
 const letras=/^H[12]$/.test(el.tagName), ritmo=(letras?11:7)*(prisa?.45:1);if(prisa)el.style.setProperty('--dura','.25s');
 el.style.setProperty('--espera',espera+'ms');el.style.setProperty('--ritmo',ritmo+'ms');
 if(letras&&!el.querySelector('a'))el.setAttribute('aria-label',el.textContent);
 const n=parte(el,letras,0);
 el.classList.add('escrito');
 return espera+n*ritmo*.8+20;
}
const ojo=new IntersectionObserver(L=>{let e=ojo.pronto?0:ojo.espera;for(const x of L)if(x.isIntersecting){ojo.unobserve(x.target);x.target.classList.remove('calla');e=escribe(x.target,e)}},{rootMargin:'0px'});

/* ---------- Pestañas, puntos y paradas ---------- */
const actual=(lista,sirve)=>{for(const a of $$(lista))sirve(a)?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')};
const enlaces=(tab)=>PARADAS.filter(p=>p.tab==tab).map(p=>`<a href="${p.hash}">${p.nombre}</a>`).join('');
/* Las paradas vecinas */
const sigue=()=>PARADAS[activa+1]?.hash, atras=()=>PARADAS[activa-1]?.hash;
function parada(i){
 const p=PARADAS[i], antes=PARADAS[activa];
 $$('.parada').forEach((s,j)=>{
  s.classList.toggle('va',j==i);s.inert=j!=i;
  if(j!=i)return;
  bajo=+s.dataset.bajo;if(vistos.has(p.k))return;vistos.add(p.k);
  let e=120;for(const x of s.querySelectorAll('h2,p,.otros li,.datos li>span'))e=escribe(x,e);
 });
 if(p.tab!=antes?.tab){$('#puntos').innerHTML=p.tab=='contacto'?'':enlaces(p.tab);actual('#pestanas a',a=>a.hash=='#'+p.tab)}
 activa=i;actual('#puntos a',a=>a.hash==p.hash);
 $('.pista').hidden=p.tab=='contacto';mira();
 if(location.hash!=p.hash)history.replaceState(null,'',p.hash);
}
/* El borde de abajo se difumina mientras quede página, y la flecha invita a bajar hasta que se baja */
function velo(tope){const z=$('.velo').classList;z.toggle('fin',enRio()||tope<24||scrollY>tope-24);z.toggle('leido',scrollY>40);const q=$('#contenido').getBoundingClientRect();$('.baja').style.left=q.left+q.width/2+'px'}
function marca(){
 repinta();
 if(enRio()){velo(0);const i=Math.round(avance());if(i!=activa)parada(i);return}
 if(performance.now()-desde>400)fija='';
 const tope=raiz.scrollHeight-innerHeight;velo(tope);
 const s=$$('main section'), linea=140+(innerHeight-140)*(tope>0?scrollY/tope:0);
 if(!s.length)return;
 let id=s[0].id;for(const x of s)if(x.getBoundingClientRect().top<=linea)id=x.id;
 actual('#puntos a',a=>a.hash=='#'+abierta+'/'+(fija||id));
}
function ruta(){
 const [r,p]=location.hash.slice(1).split('/');
 let i=PARADAS.findIndex(q=>q.tab==r&&q.k==p);if(i<0)i=PARADAS.findIndex(q=>q.tab==r);
 const pag=i>=0?'rio':PAG[r]?r:'sobre', g=PAG[pag], primera=!abierta, de={...v}, x0=v.x;
 if(pag!=abierta){
  abierta=pag;activa=-1;voy='';document.body.dataset.voy='';document.body.className=pag;ojo.disconnect();
  $('#contenido').className=pag=='rio'?'proy':'';
  if(pag=='rio'){
   $('#puntos').innerHTML='';
   $('#contenido').innerHTML=`<div class="curso"><div class="vista"><h1 class="oculto">${di('Proyectos y contacto','Projects and contact')}</h1>${PARADAS.map(q=>`<section class="parada" data-k="${q.k}">${q.html}</section>`).join('')}<p class="pista"><a href="mailto:${MIO.correo}">Gmail</a>${web(LI,'LinkedIn')}${web(GH,'GitHub')}</p></div></div>`;
  }else{
   $('#puntos').innerHTML=g.puntos.map(([k,n])=>`<a href="#${pag}/${k}">${n}</a>`).join('');
   $('#contenido').innerHTML=g.alto+g.puntos.filter(q=>q[2]).map(([k,n,h])=>`<section id="${k}"><h2>${n}</h2>${h}</section>`).join('')+PIE;
   const f=$('.foto');if(f)f.src='img/photo.svg';
  }
  actual('#pestanas a',a=>a.hash=='#'+pag);
  mide();
  prisa=false;
  if(soloIdioma&&pag!='rio'&&!quieto.matches)$('#contenido').animate([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'});
  else if(pag!='rio'&&!quieto.matches){
   prisa=vistos.has(pag);vistos.add(pag);let e=prisa?40:120;for(const x of $$('.portada h1,.portada .entrada,.portada .texto p,.portada .datos li>span'))e=escribe(x,e);
   ojo.espera=e;ojo.pronto=false;setTimeout(()=>ojo.pronto=true,300);
   for(const x of $$('main section:not(.portada) :is(h2,p,li>span)')){if(x.querySelector('p'))continue;x.classList.add('calla');ojo.observe(x)}
  }
 }
 if(pag=='rio')scrollTo(0,i*salto());
 else{const s=p&&document.getElementById(p);if(s)s.scrollIntoView();else scrollTo(0,0);fija=s?p:'';desde=performance.now()}
 apunta();
 const lejos=Math.abs(meta.x-x0);
 if(primera)Object.assign(v,meta);
 /* Entre páginas distintas o paradas lejanas se cambia directamente; el río solo se recorre entre paradas vecinas */
 else if(v.s!=meta.s||lejos>TRAMO*1.9){
  viaje=null;Object.assign(v,meta);
  if(!quieto.matches){if(!meta.s&&lejos>60)v.x-=Math.sign(meta.x-x0)*70;lienzo.getAnimations().forEach(a=>a.cancel());lienzo.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'})}
 }
 else if(lejos>60)viaje={t:performance.now(),de,d:1000+lejos/TRAMO*150};
 marca();
}
/* Lo que no cambia de una página a otra, en el idioma elegido */
function marco(){
 raiz.lang=di('es','en');
 $('#pestanas').innerHTML=PEST.map(([k,n])=>`<a href="#${k}">${n}</a>`).join('');
 $('#pestanas').setAttribute('aria-label',di('Pestañas','Tabs'));$('#puntos').setAttribute('aria-label',di('En esta página','On this page'));$('.baja').setAttribute('aria-label',di('Seguir bajando','Keep scrolling'));
 const b=$('.idioma');b.textContent=di('English','Español');b.lang=di('en','es');
}
function cambiaIdioma(){const y=scrollY;EN=!EN;guardado.idioma=di('es','en');guarda();history.replaceState(null,'',location.pathname+location.hash);textos();marco();abierta='';soloIdioma=true;ruta();soloIdioma=false;if(!enRio())scrollTo(0,y)}
marco();
history.scrollRestoration='manual';
addEventListener('hashchange',ruta);
addEventListener('scroll',marca,{passive:true});
addEventListener('wheel',()=>{if(enRio())viaje=null},{passive:true});
addEventListener('resize',()=>{const i=activa;mide();if(enRio()&&i>=0)scrollTo(0,i*salto());marca()});

/* ---------- Dedo, ratón y teclado. Los extremos del río llevan a la parada de al lado ---------- */
let agarre=null, arrastrado=false, raton=null;
const suelta=()=>{arrastrado=!!agarre?.movido;agarre=null;document.body.classList.remove('arrastra')};
/* Dice si un punto cae en el agua de un extremo, y en cuál */
function enAgua({x,y,en}){
 if(!enRio()||en.closest?.('a,button,header'))return '';
 const b=Math.max(84,W*.12),l=x<b?'izq':x>raiz.clientWidth-b?'der':'';
 if(!l||!(l=='der'?sigue():atras()))return '';
 const m=(x-v.ax)/v.k+v.x, q=((y-v.y)/v.k-7.5)/PI-curva(m);
 return m>NACE&&q>-medio(m)-abre(m,-1)-8&&q<medio(m)+abre(m,1)+8?l:'';
}
/* La punta empuja hacia su lado y vuelve, y en el agua queda una onda */
const ondas=[];
function empuja(x,y,l){
 ondas.push({x:(x-v.ax)/v.k+v.x,y:(y-v.y)/v.k,t:performance.now()});
 if(quieto.matches)return;
 const q=$('.toque'),e=l=='der'?1:-1,m=d=>({transform:`scaleX(${e}) translateX(${d}px)`});
 q.hidden=false;q.style.translate=`${x}px ${y}px`;document.body.dataset.pulsa='';q.getAnimations().forEach(a=>a.cancel());
 q.animate([{...m(0),easing:'cubic-bezier(.2,.7,.3,1)'},{...m(11),offset:.38,easing:'cubic-bezier(.4,0,.3,1)'},{...m(-2),offset:.78},m(0)],{duration:400}).onfinish=()=>{q.hidden=true;delete document.body.dataset.pulsa};
}
function mira(){voy=raton&&!agarre?.movido?enAgua(raton):'';document.body.dataset.voy=voy;repinta()}
const donde=e=>({x:e.clientX,y:e.clientY,en:e.target});
addEventListener('pointermove',e=>{
 raton=e.pointerType=='touch'?null:donde(e);
 if(!$('.toque').hidden)$('.toque').style.translate=`${e.clientX}px ${e.clientY}px`;
 if(!agarre)return mira();
 if(!e.buttons)return suelta();
 const d=e.clientX-agarre.x;if(Math.abs(d)>5&&!agarre.movido){agarre.movido=true;mira()}
 if(agarre.movido){viaje=null;scrollTo(0,agarre.y-d*(salto()/(TRAMO*v.k))*1.6);document.body.classList.add('arrastra')}
});
addEventListener('pointerdown',e=>{arrastrado=false;if(e.pointerType!='touch'){raton=donde(e);mira()}if(!e.button&&enRio()&&!e.target.closest('a,button,header'))agarre={x:e.clientX,y:scrollY}});
addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(a){if(a.getAttribute('href')==location.hash){e.preventDefault();ruta()}return}
 if(e.target.closest('.idioma'))return cambiaIdioma();
 if(e.target.closest('.baja')&&!quieto.matches)$('.baja svg').animate([0,9,-2,0].map(d=>({transform:`rotate(90deg) translateX(${d}px)`})),{duration:400,easing:'ease-out'});
 if(e.target.closest('.baja'))return scrollBy({top:innerHeight*.7,behavior:quieto.matches?'auto':'smooth'});
 const l=arrastrado||String(getSelection())?'':enAgua(donde(e));if(l){empuja(e.clientX,e.clientY,l);location.hash=l=='der'?sigue():atras()}
});
addEventListener('keydown',e=>{
 if(!enRio()||e.ctrlKey||e.altKey||e.metaKey||!/^Arrow(Left|Right)$/.test(e.key))return;
 e.preventDefault();location.hash=PARADAS[lim(activa+(e.key=='ArrowRight'?1:-1),0,PARADAS.length-1)].hash;
});
quieto.addEventListener('change',repinta);

addEventListener('DOMContentLoaded',()=>{ruta();requestAnimationFrame(bucle);document.fonts.ready.then(()=>{const i=activa;mide();if(enRio()&&i>=0)scrollTo(0,i*salto())})});
