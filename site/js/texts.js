/* =====================================================================
   1. LO QUE TE FALTA
   Escribe entre las comillas invertidas ` `. Mientras esté vacío, en la
   página sale marcado como «Falta»; al escribir, la marca desaparece.
   Para separar párrafos, deja una línea en blanco.
   Los que acaban en _en son los mismos textos en inglés.
   ===================================================================== */
const MIO={

/* Sobre mí: qué te gusta de lo que haces o cómo trabajas */
quien:`Me encanta liderar equipos y construir sistemas autónomos que sean útiles para la gente.`,
quien_en:`I love leading teams and building autonomous systems that are useful to people.`,

/* Contacto: una frase con lo que buscas ahora */
busco:`Me interesa todo tipo de proyectos, así que no tengas miedo y escríbeme.`,
busco_en:`I’m interested in all kinds of projects, so don’t be shy and write to me.`,

/* Contacto: el correo */
correo:`carlarubesp@gmail.com`

};

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], raiz=document.documentElement;
/* El idioma elegido se recuerda en este navegador */
const guardado=(()=>{try{return JSON.parse(localStorage.getItem('carla-portfolio'))||{}}catch{return{}}})();
const guarda=()=>{try{localStorage.setItem('carla-portfolio',JSON.stringify(guardado))}catch{}};
/* Un enlace puede elegir el idioma: /?lang=en */
let EN=(new URLSearchParams(location.search).get('lang')||guardado.idioma)=='en';
/* Cada texto va dos veces: di(`en español`,`in English`) */
const di=(es,en)=>EN?en:es;
const datos=f=>`<ul class="datos">${f.map(([a,b])=>`<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
const F=t=>`<span class="falta">${t}</span>`;
const frase=(k,falta)=>MIO[EN?k+'_en':k].trim()||F(falta);
const parrafos=(k,falta)=>frase(k,falta).split(/\n\s*\n/).map(x=>`<p>${x}</p>`).join('');
const web=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const repo=r=>'https://github.com/carlarubesp/'+r;
const LI='https://www.linkedin.com/in/carlarubesp/', GH='https://github.com/carlarubesp';

/* =====================================================================
   2. EL RESTO DE TEXTOS
   Cambia solo lo que hay entre comillas invertidas ` `: primero el texto
   en español y después el inglés. Lo que va entre comillas simples ' ' son
   nombres internos: déjalos como están.
   Etiquetas: <p> es un párrafo, <strong> negrita y <br> un salto de línea.
   ===================================================================== */
let PEST, PROY, OTROS, PAG, PIE, PARADAS;
function textos(){

PEST=[['sobre',di(`Sobre mí`,`About me`)],['proyectos',di(`Proyectos`,`Projects`)],['contacto',di(`Contacto`,`Contact`)]];

/* Proyectos principales. El orden es el de la lista. Cada uno lleva, en este orden:
   nombre, nombre corto para la lista de la izquierda, campo y año, descripción (la de LinkedIn),
   repositorio de GitHub y texto de ese enlace */
PROY=[
 ['invernadero',di(`Invernadero autónomo`,`Autonomous greenhouse`),di(`Invernadero autónomo`,`Autonomous greenhouse`),
  di(`IoT, DevOps, 2026`,`IoT, DevOps, 2026`),
  di(`Un invernadero autónomo simulado que funciona con arquitectura MAPE-K y vigila seis métricas para mantener vivas las plantas (usando Python, MQTT, FastAPI y Docker).`,
     `A simulated autonomous greenhouse that runs on a MAPE-K architecture and watches six metrics to keep its plants alive (using Python, MQTT, FastAPI and Docker).`),
  'autonomous-greenhouse',di(`Código en GitHub`,`Code on GitHub`)],
 ['aparcar',di(`Aparcamiento con lógica fuzzy`,`Parking with fuzzy logic`),di(`Lógica fuzzy`,`Fuzzy logic`),
  di(`Soft computing, Control, 2026`,`Soft computing, Control, 2026`),
  di(`Controladores neuro-fuzzy que aparcan marcha atrás un coche simulado y frenan ante un obstáculo.`,
     `Neuro-fuzzy controllers that reverse a simulated car into its parking spot and brake when there is an obstacle.`),
  'xfuzzy-control-vehiculo',di(`Código y memoria en GitHub`,`Code and report on GitHub`)],
 ['barco',di(`Gemelo digital ASV`,`ASV digital twin`),di(`Gemelo digital ASV`,`ASV digital twin`),
  di(`Robótica, Simulación, en curso`,`Robotics, Simulation, in progress`),
  di(`Mi TFG en la Escuela Técnica Superior de Ingeniería Informática de Sevilla, en progreso. Estoy creando un gemelo digital del dron de superficie BlueBoat, usando Gazebo y ROS 2, para la detección de basura flotante y vertidos de combustible en ríos, lagos y puertos.`,
     `My final-year project at the School of Computer Engineering in Seville, in progress. I am building a digital twin of the BlueBoat surface drone, using Gazebo and ROS 2, to detect floating litter and fuel spills in rivers, lakes and ports.`),
  'gemelo-digital-asv',di(`Código en GitHub`,`Code on GitHub`)],
 ['discriminacion',di(`Discriminación y legislación de la IA`,`AI discrimination and legislation`),di(`Discriminación de la IA`,`AI discrimination`),
  di(`Gobernanza de IA, Derecho, 2026`,`AI governance, Law, 2026`),
  di(`Un ensayo sobre la discriminación algorítmica, el RGPD y el AI Act.`,
     `An essay on algorithmic discrimination, the GDPR and the AI Act.`),
  'eu-algorithmic-discrimination',di(`Ensayo en GitHub`,`Essay on GitHub`)]];

/* Lo que va después de los cuatro principales. Lo demás se ve en GitHub */
OTROS=[
 ['patrimonio-digital-videojuegos',di(`Pérdida del patrimonio digital`,`The loss of digital heritage`),
  di(`Trabajo sobre los videojuegos que desaparecen y la ética de copiarlos, con encuesta propia de 133 respuestas.`,`A paper on disappearing video games and the ethics of copying them, with my own survey of 133 answers.`)],
 ['scrim-discord-bot',di(`Bot de Discord para mi equipo de esports`,`Discord bot for my esports team`),
  di(`Programa los entrenamientos, avisa a quien juega y guarda los resultados.`,`It schedules practice matches, notifies the players and stores the results.`)]];

const nOtros=di(`Otros trabajos`,`Other work`);
const fila=([k,n,corto,campo,d,rep,ver])=>[k,corto,`<p class="campo">${campo}</p><h2>${n}</h2><p>${d}</p><p class="enlaces">${web(repo(rep),ver)}</p>`];
const otros=['otros',nOtros,`<h2>${nOtros}</h2><ul class="otros">${OTROS.map(([r,n,d])=>`<li>${web(repo(r),n)}<span>${d}</span></li>`).join('')}</ul><p>${di(`El resto está en`,`The rest is on`)} ${web(GH,di(`mi GitHub`,`my GitHub`))}.</p>`];

PAG={
 sobre:{alto:`<section class="portada conFoto" id="quien"><div class="texto"><h1>${di(`Hola, soy Carla`,`Hi, I’m Carla`)}</h1><p class="entrada">${di(`Construyo sistemas que leen datos del mundo real y reaccionan a ellos.`,`I build systems that read real-world data and react to it.`)}</p>
   <p>${di(`Soy estudiante de último curso de Ingeniería del Software en la ETSII de Sevilla. Estoy centrada principalmente en IoT, DevOps y gestión de proyectos, con ganas de avanzar hacia datos y cloud.`,`I’m a final-year Software Engineering student at the ETSII in Seville. I focus mainly on IoT, DevOps and project management, and I want to move towards data and cloud.`)}</p>
   ${parrafos('quien',di(`un párrafo tuyo: qué te gusta de lo que haces o cómo trabajas`,`a paragraph of yours: what you like about your work or how you work`))}</div><img class="foto" alt="${di(`Carla habla desde el atril en InnoSoft Days XIV`,`Carla speaking at the lectern at InnoSoft Days XIV`)}" width="480" height="600"></section>`,
  puntos:[
  ['quien',di(`Quién soy`,`Who I am`)],
  ['intereses',di(`Qué me interesa`,`What interests me`),`<p>${di(`IoT, DevOps, cloud, ingeniería de datos, gestión de proyectos y gobernanza de IA.`,`IoT, DevOps, cloud, data engineering, project management and AI governance.`)}</p>`],
  ['experiencia',di(`Experiencia`,`Experience`),datos([[di(`Sept. – dic. 2026`,`Sept – Dec 2026`),`<p><strong>${di(`Presidenta de InnoSoft Days XIV`,`President of InnoSoft Days XIV`)}</strong><br>${di(`Tres días de jornadas de tecnología en la ETSII de Sevilla, organizadas por y para estudiantes.`,`Three days of technology talks and activities at the ETSII in Seville, organised by and for students.`)}</p>
   <p>${di(`Dirigí la coordinación general de unos 93 estudiantes en cinco comités: Programa, Comunicación, Igualdad y Sostenibilidad, Logística y Finanzas. Trabajé mano a mano con el vicepresidente y el secretario general.`,`I led the overall coordination of about 93 students in five committees: Programme, Communication, Equality and Sustainability, Logistics, and Finance. I worked side by side with the vice president and the general secretary.`)}</p>
   <p>${di(`Resolví problemas de última hora antes y durante las jornadas y di el discurso de apertura con mis compañeros. Ahora escribimos una guía de lecciones aprendidas para las próximas ediciones.`,`I solved last-minute problems before and during the event and gave the opening speech with my teammates. We are now writing a lessons-learned guide for future editions.`)}</p>`]])],
  ['educacion',di(`Educación`,`Education`),datos([[`2023 – 2027`,`<strong>${di(`Grado en Ingeniería Informática, Ingeniería del Software`,`Bachelor’s degree in Software Engineering`)}</strong><br>${di(`Universidad de Sevilla. Termino en junio de 2027.`,`University of Seville. I finish in June 2027.`)}`],[`2025 – 2026`,`<strong>${di(`Erasmus de un año, con asignaturas de máster en Computer Science`,`One-year Erasmus, with master’s courses in Computer Science`)}</strong><br>${di(`Università degli Studi dell’Aquila, Italia.`,`Università degli Studi dell’Aquila, Italy.`)}`]])],
  ['idiomas',di(`Idiomas`,`Languages`),datos([[di(`Español`,`Spanish`),di(`Nativo`,`Native`)],[di(`Inglés`,`English`),di(`Competencia profesional completa (C1)`,`Full professional proficiency (C1)`)]])],
  ['fuera',di(`Fuera del ordenador`,`Away from the keyboard`),`<p>${di(`Juego mucho a videojuegos. Mis favoritos son Celeste, Blue Prince y Zelda: Tears of the Kingdom.`,`I play a lot of video games. My favourites are Celeste, Blue Prince and Zelda: Tears of the Kingdom.`)}</p>
   <p>${di(`También soy segunda entrenadora de equipos amateur de Valorant, en Game Changers.`,`I’m also an assistant coach for amateur Valorant teams, in Game Changers.`)}</p>
   <p>${di(`Siempre tengo un libro a medias, pero mi favorito será siempre El nombre del viento, de Patrick Rothfuss.`,`I always have a book on the go, but my favourite will always be The Name of the Wind, by Patrick Rothfuss.`)}</p>`]]},
 proyectos:{puntos:[...PROY.map(fila),otros]},
 contacto:{puntos:[['contacto',di(`Contacto`,`Contact`),`<h2>${di(`Contacto`,`Contact`)}</h2><p>${frase('busco',di(`una frase tuya con lo que buscas ahora`,`a sentence of yours about what you are looking for`))}</p>${datos([[`Gmail`,`<a href="mailto:${MIO.correo}">${MIO.correo}</a>`],[`LinkedIn`,web(LI,'carlarubesp')],[`GitHub`,web(GH,'carlarubesp')],[`CV`,web(di(`cv/carla-rubio-cv-es.pdf`,`cv/carla-rubio-cv-en.pdf`),di(`Ver mi CV`,`View my CV`))]])}`]]}};

PIE=`<footer class="pie"><a href="mailto:${MIO.correo}">Gmail</a>${web(LI,'LinkedIn')}${web(GH,'GitHub')}<p class="credito">${di(`El fondo es el relieve real de L’Aquila, donde hice el Erasmus. Datos: Mapzen, EU-DEM (Copernicus, Unión Europea).`,`The background is the real terrain of L’Aquila, where I did my Erasmus. Data: Mapzen, EU-DEM (Copernicus, European Union).`)}</p></footer>`;
/* El río: Proyectos y Contacto son paradas de un mismo camino */
PARADAS=['proyectos','contacto'].flatMap(tab=>PAG[tab].puntos.map(([k,nombre,html],n)=>({tab,k,nombre,html,hash:'#'+tab+(n?'/'+k:'')})));
}
textos();
