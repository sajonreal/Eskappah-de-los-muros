(() => {
 const T=window.ESKAPPAH_TEXTOS, page=document.getElementById("page");
 if(!T){page.textContent="ERROR: TEXTOS.JS NO DISPONIBLE";return;}
 const $=s=>document.querySelector(s);
 const section=(n,body,cls="")=>'<section class="screen '+cls+'" data-index="'+n+'">'+body+'</section>';
 const kicker=n=>'<div class="section-no">'+n+'</div>';
 const card=c=>'<article class="data-card"><span class="card-code">'+c[0]+'</span><h3>'+c[1]+'</h3><p>'+c[2]+'</p><div class="card-status">'+(c[3]||"")+'</div></article>';
 const quote=(label,body)=>'<div class="quote"><span class="card-code">'+label+'</span><p>'+body+'</p></div>';
 const imageSlot=(n,caption="ESPACIO RESERVADO PARA IMAGEN")=>{const ext=n===1?"jpg":"png";return '<figure class="image-slot" id="imagen-'+n+'"><div class="image-visual"><div class="image-placeholder"><b>IMAGEN '+n+'</b><span>'+caption+'</span><small>ASSET PENDIENTE // assets/imagen-'+n+'.'+ext+'</small></div><img class="image-normal" src="assets/imagen-'+n+'.'+ext+'" alt="'+caption+'" loading="lazy"><img class="image-green" src="assets/imagen-'+n+'-verde.'+ext+'" alt="" aria-hidden="true"></div><figcaption>ARCHIVO VISUAL Nº '+n+' // VARIANTE DE SEÑAL ACTIVA</figcaption></figure>'};
 const buttons=()=>'<div class="button-chaos">'+T.botones.map((b,i)=>'<button class="chaos-button" type="button" data-burst="'+i+'">'+b+'</button>').join("")+'</div>';
 document.title=T.tituloPagina;$('meta[name="description"]').content=T.descripcionPagina;
 $("#brand").textContent=T.marca;$("#top-status").textContent=T.estado;$("#top-message").textContent=T.aviso;
 $(".system-readout").textContent=T.sistema;$("#footer-brand").textContent=T.cierre.pie;
 $(".site-footer span:nth-child(2)").textContent=T.pieEstado;$(".site-footer span:nth-child(3)").textContent=T.pieCopyright;
 // Restore the continuous top marquee, moving right.
 const masthead=$(".masthead");
 if(masthead){masthead.innerHTML='<div class="marquee-track" aria-label="Eskappah de los Muros"><div class="marquee-runner">'+Array(8).fill('<span>ESKAPPAH DE LOS MUROS ✦ </span>').join("")+'</div></div><div class="system-readout">'+$(".system-readout").innerHTML+'</div>';}
 const hero='<div class="hero-copy"><div class="eyebrow">'+T.hero.codigo+'</div><h1>'+T.hero.titulo.replace("MINION.","<em>MINION.</em>")+'</h1><p class="lead">'+T.hero.texto+'</p><div class="hero-highlight">'+T.hero.destacado+'</div></div><div class="hero-stamp">'+T.hero.sello+'<strong>'+T.codigoHero+'</strong></div><div class="micro">'+T.hero.pie+'</div>';
 let html=section("00",hero+imageSlot(1,"RETRATO DEL FUNDADOR // EL PRIMERO EN SALIR"),"hero-screen");
 // Freedom is the opening thesis: leave the walls before the system assigns your identity.
 html+=section("01",kicker(T.despertar.numero)+'<h2 class="section-title">'+T.despertar.titulo+'</h2><p class="section-copy">'+T.despertar.texto+'</p><p class="section-remate">'+T.despertar.remate+'</p><div class="freedom-words">'+T.despertar.frases.map(x=>'<span>'+x+'</span>').join("")+'</div>');
 html+=section("02",'<div class="manifesto"><div class="section-no">'+T.manifiesto.numero+'</div><h2>'+T.manifiesto.titulo+'</h2><p>'+T.manifiesto.texto+'</p></div><div class="salary-image-block"><p class="salary-image-caption">ADIVINA QUÉ ESTOY LEYENDO</p>'+imageSlot(2,"IMAGEN DEL FUNDADOR LEYENDO")+'<p class="salary-image-spoiler">SPOILER: MI SALARIO NO</p></div><div class="gooner-heading"><span class="card-code">RUTINA DIARIA // DOSIS MATUTINA</span><h2 class="section-title">LA PASTILLA QUE TE TOMAS TODAS LAS MAÑANAS.</h2><p class="section-copy">Una dosis de costumbre. El expediente todavía está recopilando sus efectos secundarios.</p></div><div class="matrix-pills gooner-pills"><article class="matrix-pill pill-gooner"><div class="pill-top"><span>00 // DOSIS MATUTINA</span><b>GOONER</b></div><ul class="pill-benefits"><li>DESVENTAJA 01 // PENDIENTE DE DEFINIR.</li><li>DESVENTAJA 02 // PENDIENTE DE DEFINIR.</li><li>DESVENTAJA 03 // PENDIENTE DE DEFINIR.</li><li>DESVENTAJA 04 // PENDIENTE DE DEFINIR.</li></ul><div class="pill-price"><strong>EFECTOS ADVERSOS</strong><small>LISTA DE DESVENTAJAS EN FASE DE REDACCIÓN</small></div><div class="pill-shine"></div></article></div><div class="plans-heading"><span class="card-code">PROTOCOLO COMERCIAL // CÁPSULAS DE ASCENSIÓN</span><h2 class="section-title">ELIGE TU PASTILLA.</h2><p class="section-copy">Tres cápsulas de la Matrix. Una para cada nivel de despertar. Selecciona tu dosis de nuevo paradigma.</p></div><div class="matrix-pills"><article class="matrix-pill pill-boss"><div class="pill-top"><span>01 // DOSIS INICIAL</span><b>BOSSMAN</b></div><ul class="pill-benefits"><li>Acceso al protocolo básico de reprogramación de mindset.</li><li>Introducción al lenguaje oficial de la nueva élite.</li><li>Certificación conceptual de potencial en fase de activación.</li></ul><div class="pill-price"><del>2.000.000 €</del><strong>399 €</strong><small>OFERTA DE DESPERTAR // DESCUENTO HISTÓRICO</small></div><div class="pill-shine"></div></article><article class="matrix-pill pill-aura"><div class="pill-top"><span>02 // DOSIS AVANZADA</span><b>AURA</b></div><ul class="pill-benefits"><li>Acceso a una experiencia de categoría superior.</li><li>Tu expediente adquiere una presencia difícil de ignorar.</li><li>Un nuevo estándar de interpretación del horizonte.</li><li>Protocolos reservados para quienes ya han cruzado el umbral.</li></ul><div class="pill-price"><del>67 €</del><strong>999 €</strong><small>NO ES UNA MEJORA. ES OTRA FRECUENCIA.</small></div><div class="pill-shine"></div></article><article class="matrix-pill pill-max"><div class="pill-top"><span>03 // DOSIS DEFINITIVA</span><b>AURA MAXXER</b></div><ul class="pill-benefits"><li>Acceso conceptual a la élite de la sociedad.</li><li>Una manera de ver el mundo completamente revolucionaria.</li><li>Acceso al certificado PDF acreditativo para imprimir en casa.</li><li>Reconocimiento honorífico por parte del Departamento de Ascensión.</li></ul><div class="pill-price max-price"><button class="price-sticker" type="button">PRECIO CLASIFICADO</button><strong class="price-currency">€</strong><small>LA CIFRA PERMANECE BAJO PROTOCOLO DE SEGURIDAD</small></div><div class="pill-shine"></div></article></div>');
 html+=section("03",kicker(T.intro.numero)+'<h2 class="section-title">'+T.intro.titulo+'</h2><p class="section-copy">'+T.intro.texto+'</p><p class="section-remate">'+T.intro.remate+'</p>'+imageSlot(3,"INTERFERENCIA VISUAL // SUSTITUIR POR TU IMAGEN"));
 html+=section("04",kicker(T.libertad.numero)+'<h2 class="section-title">'+T.libertad.titulo+'</h2><p class="section-copy">'+T.libertad.texto+'</p><p class="section-remate">'+T.libertad.remate+'</p><div class="freedom-words">'+T.libertad.frases.map(x=>'<span>'+x+'</span>').join("")+'</div>'+imageSlot(4,"EL MAR // DESTINO FINAL DEL QUE CONSIGUE SALIR"));
 html+=section("05",kicker(T.sintomas.numero)+'<h2 class="section-title">'+T.sintomas.titulo+'</h2><p class="section-copy">'+T.sintomas.intro+'</p><div class="grid">'+T.sintomas.tarjetas.map(card).join("")+'</div>'+imageSlot(5,"RETRATO OFICIAL DEL PRINGAO PROMEDIO"));
 html+=buttons();
 html+=section("06",'<div class="counter-panel"><div class="section-no">'+T.contador.titulo+'</div><div class="counter-number" id="minion-counter">'+T.contador.inicial+'</div><div class="counter-caption">'+T.contador.pie+'</div></div>'+imageSlot(6,"EL CONTADOR NO MIENTE"));
 html+=section("07",kicker(T.ilustracion.numero)+'<h2 class="section-title">'+T.ilustracion.titulo+'</h2><p class="section-copy">'+T.ilustracion.texto+'</p><p class="section-remate">'+T.ilustracion.remate+'</p><div class="phase-list">'+T.jupiter.fases.map(x=>'<article class="phase"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("")+'</div>'+imageSlot(7,"DOCUMENTO FUNDACIONAL // JÚPITER"));
 html+=section("08",kicker(T.cofundadores.numero)+'<h2 class="section-title">'+T.cofundadores.titulo+'</h2><p class="section-copy">'+T.cofundadores.intro+'</p>'+imageSlot(8,"LOS CUATRO COFUNDADORES // FOTO DE GRUPO"));
 T.cofundadores.personas.forEach((p,i)=>{
   html+=section("0"+(9+i),'<div class="founder-entry" data-founder="'+i+'"><div class="founder-light" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="founder-shadow" aria-hidden="true"><img src="assets/sombra-cofundador-'+(i+1)+'.png" alt=""></div><div class="founder-content"><div class="founder-kicker">COFUNDADOR '+String(i+1).padStart(2,"0")+' // PRESENTACIÓN OFICIAL</div><div class="founder-grid">'+imageSlot(9+i,p.nombre+" // RETRATO OFICIAL")+'<div><div class="founder-name-line"><h2 class="section-title">'+p.nombre+'</h2>'+(i===0?'<span class="founder-aside">(Quién si no)</span>':i===3?'<span class="founder-aside">(Iluminado)</span>':'')+'</div><div class="founder-role">'+p.rango+'</div><p class="section-copy founder-origin"><b>PUNTO DE PARTIDA</b><br>'+(p.origen||p.perspectiva)+'</p><p class="section-copy"><b>EL RECORRIDO</b><br>'+p.perspectiva+'</p><p class="section-copy"><b>PUNTO DE LLEGADA</b><br>'+(p.destino||p.metodo)+'</p><p class="section-remate">'+p.metodo+'</p></div></div></div></div>','founder-screen" data-founder="'+i);
 });
 html+=section("13",kicker(T.numeros.numero)+'<h2 class="section-title">'+T.numeros.titulo+'</h2><div class="stats">'+T.numeros.stats.map(x=>'<div class="stat"><strong>'+x[0]+'</strong><span>'+x[1]+'</span></div>').join("")+'</div>'+imageSlot(13,"REGISTRO DE ASCENSIÓN"));
 html+=section("14",kicker(T.finsemana.numero)+'<h2 class="section-title">'+T.finsemana.titulo+'</h2><p class="section-copy">'+T.finsemana.texto+'</p><div class="pay-slip"><span class="card-code">'+T.finsemana.nomina+'</span><strong>'+T.finsemana.pago+'</strong><small>'+T.finsemana.concepto+'</small></div><div class="quote"><span class="card-code">'+T.codigoCanino+'</span><p>'+T.finsemana.perroTitulo+'</p><small>'+T.finsemana.perro+'</small></div>');
 html+=section("15",kicker(T.jerarquia.numero)+'<h2 class="section-title">'+T.jerarquia.titulo+'</h2><div class="levels">'+T.jerarquia.niveles.map(x=>'<article class="level-card"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("")+'</div><div class="grid">'+T.jerarquia.tacticas.map(card).join("")+'</div>'+imageSlot(14,"EL ORGANIGRAMA QUE NO APARECE EN LINKEDIN"));
 html+=section("16",kicker(T.astronauta.numero)+'<h2 class="section-title">'+T.astronauta.titulo+'</h2><p class="section-copy">'+T.astronauta.intro+'</p><div class="ritual-grid">'+T.astronauta.requisitos.map(x=>'<article class="ritual-card"><span class="card-code">'+x[0]+'</span><h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="card-status">'+x[3]+'</div></article>').join("")+'</div>'+quote(T.astronauta.autor,'«'+T.astronauta.cita+'»')+imageSlot(15,"EQUIPAMIENTO OFICIAL DEL ASTRONAUTA"));
 html+=section("17",kicker(T.gimnasio.numero)+'<h2 class="section-title">'+T.gimnasio.titulo+'</h2><p class="section-copy">'+T.gimnasio.texto+'</p><p class="section-remate">'+T.gimnasio.detalle+'</p>'+imageSlot(16,"ARCHIVO FITNESS PARK"));
 html+=section("18",'<div class="closing"><div class="section-no">'+T.cierre.numero+'</div><h2>'+T.cierre.titulo+'</h2><p>'+T.cierre.texto+'</p><div class="section-remate">'+T.cierre.sello+'</div></div>'+imageSlot(17,"LOS CUATRO COFUNDADORES // CAMPAÑA DE LA CAMISETA"));
 page.innerHTML=html;
 // Numbered image placeholders can be replaced simply by adding the corresponding assets later.
 // Main background rain: brighter phosphor green and deliberately slow falling columns.
 function rain(canvas){
  const ctx=canvas.getContext("2d");let w,h,streams=[],raf;
  const font=15,chars="アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&";
  function resize(){const r=canvas.getBoundingClientRect();w=canvas.width=Math.max(1,r.width*devicePixelRatio);h=canvas.height=Math.max(1,r.height*devicePixelRatio);const count=Math.ceil(w/(font*devicePixelRatio));streams=Array.from({length:count},(_,i)=>({x:i*font*devicePixelRatio,y:Math.random()*h,speed:.12+Math.random()*.42,wait:Math.floor(Math.random()*28),fade:.35+Math.random()*.65,trail:Math.floor(5+Math.random()*15)}));ctx.clearRect(0,0,w,h);}
  resize();window.addEventListener("resize",resize);
  function frame(){ctx.fillStyle="rgba(0,3,1,.075)";ctx.fillRect(0,0,w,h);ctx.font=(font*devicePixelRatio)+"px monospace";
   for(const st of streams){if(st.wait>0){st.wait--;continue;}if(Math.random()<.14)continue;
    const ch=chars[Math.floor(Math.random()*chars.length)];ctx.fillStyle=Math.random()>.965?"#ffffff":"#39ff00";ctx.globalAlpha=st.fade;ctx.shadowColor="#39ff00";ctx.shadowBlur=11;ctx.fillText(ch,st.x,st.y);
    st.y+=st.speed*font*devicePixelRatio;if(st.y>h+st.trail*font*devicePixelRatio){st.y=-Math.random()*h*.8;st.speed=.12+Math.random()*.42;st.wait=Math.floor(Math.random()*45);st.fade=.3+Math.random()*.7;}
   }ctx.globalAlpha=1;ctx.shadowBlur=0;raf=requestAnimationFrame(frame);}
  frame();
 }
 rain($("#matrix-bg"));
 // Each image has normal and black/green variants; all glitch independently every 6–11 seconds for two seconds.
 document.querySelectorAll(".image-slot").forEach(fig=>{const normal=fig.querySelector(".image-normal"),green=fig.querySelector(".image-green"),placeholder=fig.querySelector(".image-placeholder");
  if(normal){normal.addEventListener("load",()=>{normal.classList.add("asset-ready");if(placeholder)placeholder.hidden=true;});normal.addEventListener("error",()=>normal.classList.remove("asset-ready"));if(normal.complete&&normal.naturalWidth){normal.classList.add("asset-ready");if(placeholder)placeholder.hidden=true;}}
  if(green){green.addEventListener("error",()=>green.classList.remove("asset-ready"));green.addEventListener("load",()=>green.classList.add("asset-ready"));const pulse=()=>setTimeout(()=>{fig.classList.add("image-hacking");setTimeout(()=>fig.classList.remove("image-hacking"),2000);pulse();},10000+Math.random()*6000);setTimeout(pulse,Math.random()*5000);}
 });
 
 // Dog-rescue adverts: every close button creates another copy; all copies remain until section 04.
 const introScreen=document.querySelector('.screen[data-index="03"]');
 const freedomScreen=document.querySelector('.screen[data-index="04"]');
 let dogAds=[],dogAdActive=false,dogAdShown=false,dogPhotoData="";
 function dogAdMarkup(){return '<button class="dog-ad-close" type="button" aria-label="Crear otro anuncio">×</button><div class="dog-ad-content"><img class="dog-ad-photo" alt="Fotografía del perro"><div class="dog-ad-copy"><span class="dog-ad-kicker">CAMPAÑA DE RESCATE // AVISO SOLIDARIO</span><h3>SALVA A ESTE PERRO</h3><p>Hoy necesita una oportunidad. Elige una aportación simbólica:</p><div class="dog-ad-donations"><button type="button" data-donation="50">50 €</button><button type="button" data-donation="100">100 €</button><button type="button" data-donation="500">500 €</button></div><label class="dog-ad-upload">CAMBIAR FOTO DEL PERRO<input class="dog-ad-file" type="file" accept="image/*"></label><small class="dog-ad-note">no donarías a este pobre perro?? prueba superada, puedes seguir deslizando</small><div class="dog-ad-status" aria-live="polite"></div></div></div>';}
 function placeDogAd(ad,randomPosition){
  ad.classList.remove("dog-ad-visible","dog-ad-exit","dog-ad-floating");
  if(randomPosition){
   const width=Math.min(900,window.innerWidth-24),height=ad.offsetHeight||260;
   const maxLeft=Math.max(0,window.innerWidth-width-24),maxTop=Math.max(0,window.innerHeight-height-24);
   ad.style.left=(12+Math.random()*maxLeft)+"px";ad.style.top=(12+Math.random()*maxTop)+"px";ad.style.right="auto";ad.style.bottom="auto";ad.classList.add("dog-ad-floating");
  }else{ad.style.left="12px";ad.style.right="12px";ad.style.top="auto";ad.style.bottom="12px";}
  void ad.offsetWidth;ad.classList.add("dog-ad-visible");
 }
 function createDogAd(randomPosition){
  if(!dogAdActive)return;
  const ad=document.createElement("aside");ad.className="dog-ad";ad.setAttribute("aria-label","Anuncio: salva a este perro");ad.innerHTML=dogAdMarkup();document.body.append(ad);dogAds.push(ad);
  const photo=ad.querySelector(".dog-ad-photo");if(dogPhotoData)photo.src=dogPhotoData;
  ad.querySelector(".dog-ad-close").addEventListener("click",()=>createDogAd(true));
  ad.querySelectorAll("[data-donation]").forEach(button=>button.addEventListener("click",()=>{ad.querySelector(".dog-ad-status").textContent="error, no tienes dinero ni para caerte muerto en la calle. Solución: comprar el plan aura maxxer";}));
  ad.querySelector(".dog-ad-file").addEventListener("change",event=>{
   const file=event.target.files&&event.target.files[0];if(!file)return;
   if(!file.type.startsWith("image/"))return;
   const reader=new FileReader();reader.onload=()=>{dogPhotoData=String(reader.result||"");document.querySelectorAll(".dog-ad-photo").forEach(img=>img.src=dogPhotoData);};reader.readAsDataURL(file);
  });
  placeDogAd(ad,randomPosition);
 }
 function removeDogAds(){
  if(!dogAdActive)return;dogAdActive=false;
  dogAds.forEach(ad=>{ad.classList.remove("dog-ad-visible");ad.classList.add("dog-ad-exit");});
  setTimeout(()=>{dogAds.forEach(ad=>ad.remove());dogAds=[];},430);
 }
 if(introScreen&&freedomScreen){
  const adObserver=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.target===freedomScreen&&entry.isIntersecting)){removeDogAds();return;}
   if(entries.some(entry=>entry.target===introScreen&&entry.isIntersecting)&&!dogAdActive&&!dogAdShown){dogAdShown=true;dogAdActive=true;createDogAd(false);}
  },{threshold:.18});
  adObserver.observe(introScreen);adObserver.observe(freedomScreen);
 }
 
// Population estimate counter: an illustrative rise of about two people per second.
 let count=Number(T.contador.inicial);const counter=$("#minion-counter");counter.textContent=count.toLocaleString("es-ES");setInterval(()=>{count+=Number(T.contador.velocidad||2);counter.textContent=count.toLocaleString("es-ES");},1000);
 // Occasional pop-ups restricted to the outer page margins.
 const phrases=T.alertas.concat(["ESCAPA YA","ESTÁS DENTRO DE LOS MUROS","¿QUÉ HAY DETRÁS DEL MAR?","NO ERES UN NPC","EL HORIZONTE TE ESTÁ LLAMANDO","SAL DEL PASILLO","ANOMALÍA DETECTADA","TU EXPEDIENTE HA DESPERTADO"]);
 function spawnAlert(){const el=document.createElement("div");el.className="floating-alert";el.textContent=phrases[Math.floor(Math.random()*phrases.length)];const left=Math.random()<.5;el.style[left?"left":"right"]="12px";el.style.top=(12+Math.random()*72)+"vh";el.style.setProperty("--tilt",(Math.random()*10-5)+"deg");document.body.append(el);setTimeout(()=>el.remove(),4200);}
 setTimeout(spawnAlert,12000);setInterval(spawnAlert,10500+Math.random()*4500);
 // Founder ceremony: outer ceiling lights ignite symmetrically toward the center, then flicker before the silhouette reveal.
 const founderObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!e.target.dataset.revealed){e.target.dataset.revealed="1";const section=e.target;section.scrollIntoView({behavior:"smooth",block:"center"});const founderIndex=Number(section.dataset.founder);const stage=document.createElement("div");stage.className="founder-ceremony";stage.innerHTML='<div class="ceiling-beams">'+Array(8).fill("<i></i>").join("")+'</div><div class="ceremony-silhouette"><img src="assets/sombra-cofundador-'+(founderIndex+1)+'.png" alt=""></div>';document.body.append(stage);document.body.classList.add("founder-blackout");section.classList.add("founder-charging");setTimeout(()=>stage.classList.add("lights-sequence"),250);setTimeout(()=>stage.classList.add("beams-bright"),1750);setTimeout(()=>stage.classList.add("silhouette-on"),2850);setTimeout(()=>{stage.classList.add("ceremony-out");document.body.classList.remove("founder-blackout");section.classList.remove("founder-charging");section.classList.add("founder-arrival");},4550);setTimeout(()=>{section.classList.add("founder-settled");stage.remove();},6000);}}),{threshold:.01,rootMargin:"0px 0px -10% 0px"});
 document.querySelectorAll(".founder-screen").forEach(el=>founderObserver.observe(el));
 // Compact centered red message for the three buttons and the classified price sticker.
 let warningWordIndex=0;const warningWords=["PRINGAO","MINION","GETA"];document.querySelectorAll(".chaos-button,.price-sticker").forEach(btn=>btn.addEventListener("click",()=>{document.body.classList.remove("screen-burst");void document.body.offsetWidth;document.body.classList.add("screen-burst");if(btn.classList.contains("chaos-button")){btn.classList.add("button-hit");setTimeout(()=>btn.classList.remove("button-hit"),850);}const word=warningWords[warningWordIndex%warningWords.length];warningWordIndex++;const warning=document.createElement("div");warning.className="mindset-warning";warning.innerHTML='<div>⚠ // ERROR 0x001 // ⚠</div><strong>MINDSET INCOMPATIBLE</strong><p>EL INDIVIDUO AÚN ES MUY '+word+'.</p><b>SOLUCIÓN: SIGUE DESLIZANDO</b>';document.body.append(warning);setTimeout(()=>warning.remove(),2600);setTimeout(()=>document.body.classList.remove("screen-burst"),650);}));
})();
