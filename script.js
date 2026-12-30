(() => {
 const T=window.ESKAPPAH_TEXTOS, page=document.getElementById("page");
 if(!T){page.textContent="ERROR: TEXTOS.JS NO DISPONIBLE";return;}
 const $=s=>document.querySelector(s);
 const section=(n,body,cls="")=>'<section class="screen '+cls+'" data-index="'+n+'">'+body+'</section>';
 const kicker=n=>'<div class="section-no">'+n+'</div>';
 const card=c=>'<article class="data-card"><span class="card-code">'+c[0]+'</span><h3>'+c[1]+'</h3><p>'+c[2]+'</p><div class="card-status">'+(c[3]||"")+'</div></article>';
 const quote=(label,body)=>'<div class="quote"><span class="card-code">'+label+'</span><p>'+body+'</p></div>';
 const imageSlot=(n,caption=T.ui.imagenes.placeholder,extra="",founder=false)=>{const ext=({1:"jpg",2:"png",3:"png",4:"jpg",5:"jpg",6:"jpg",7:"png",8:"png",9:"png",10:"png",11:"jpg",12:"png"})[n]||"png";const hasGreen=[1,2,3,4,5,6,8,12].includes(n);const greenImage=hasGreen?'<img class="image-green" src="assets/imagen-'+n+'-verde.'+ext+'" alt="" aria-hidden="true">':"";const mask=n===11?'<svg class="rizzler-mask-defs" aria-hidden="true" width="0" height="0"><defs><mask id="rizzler-image-mask" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="white"/><rect x=".5" y=".3333333" width=".25" height=".6666667" fill="black"/></mask></defs></svg>':"";return '<figure class="image-slot'+(founder?' founder-photo':'')+'" id="imagen-'+n+'"><div class="image-visual">'+(founder?'':'<div class="image-placeholder"><b>IMAGEN '+n+'</b><span>'+caption+'</span><small>'+T.ui.imagenes.pendiente+' // assets/imagen-'+n+'.'+ext+'</small></div>')+'<img class="image-normal" src="assets/imagen-'+n+'.'+ext+'" alt="'+caption+'" loading="lazy">'+greenImage+mask+'</div>'+extra+(founder?'':'<figcaption>'+T.ui.imagenes.leyenda+' '+n+(hasGreen?' // '+T.ui.imagenes.variante:'')+'</figcaption>')+'</figure>'};
 const buttons=()=>'<div class="button-chaos">'+T.botones.map((b,i)=>'<button class="chaos-button" type="button" data-burst="'+i+'">'+b+'</button>').join("")+'</div>';
 document.title=T.tituloPagina;$('meta[name="description"]').content=T.descripcionPagina;
 $("#brand").textContent=T.marca;$("#top-status").textContent=T.estado;$("#top-message").textContent=T.aviso;
 $(".system-readout").textContent=T.sistema;$("#footer-brand").textContent=T.cierre.pie;
 $(".site-footer span:nth-child(2)").textContent=T.pieEstado;$(".site-footer span:nth-child(3)").textContent=T.pieCopyright;
 // Restore the continuous top marquee, moving right.
 const masthead=$(".masthead");
 if(masthead){masthead.innerHTML='<div class="marquee-track" aria-label="'+T.ui.cabecera.aria+'"><div class="marquee-runner">'+Array(8).fill('<span>'+T.ui.cabecera.marquesina+'</span>').join("")+'</div></div><div class="system-readout">'+$(".system-readout").innerHTML+'</div>';}
 const hero='<div class="hero-copy"><div class="eyebrow">'+T.hero.codigo+'</div><h1>'+T.hero.titulo.replace("MINION.","<em>MINION.</em>")+'</h1><p class="lead">'+T.hero.texto+'</p><div class="hero-highlight">'+T.hero.destacado+'</div></div><div class="hero-stamp">'+T.hero.sello+'<strong>'+T.codigoHero+'</strong></div><div class="micro">'+T.hero.pie+'</div>';
 let html=section("00",hero+imageSlot(1,T.ui.imagenes.retrato),"hero-screen");
 // Freedom is the opening thesis: leave the walls before the system assigns your identity.
 html+=section("01",kicker(T.despertar.numero)+'<h2 class="section-title">'+T.despertar.titulo+'</h2><p class="section-copy">'+T.despertar.texto+'</p><p class="section-remate">'+T.despertar.remate+'</p><div class="freedom-words">'+T.despertar.frases.map(x=>'<span>'+x+'</span>').join("")+'</div>');
 html+=section("02",'<div class="manifesto"><div class="section-no">'+T.manifiesto.numero+'</div><h2>'+T.manifiesto.titulo+'</h2><p>'+T.manifiesto.texto+'</p></div><div class="salary-image-block"><p class="salary-image-caption">'+T.ui.sueldo.titulo+'</p>'+imageSlot(2,T.ui.imagenes.leyendo)+'<p class="salary-image-spoiler">'+T.ui.sueldo.spoiler+'</p></div><div class="gooner-heading"><span class="card-code">'+T.ui.pastillas.gooner.codigo+'</span><h2 class="section-title">'+T.ui.pastillas.gooner.titulo+'</h2><p class="section-copy">'+T.ui.pastillas.gooner.descripcion+'</p></div><div class="matrix-pills gooner-pills"><article class="matrix-pill pill-gooner"><div class="pill-top"><span>'+T.ui.pastillas.gooner.numero+'</span><b>'+T.ui.pastillas.gooner.nombre+'</b></div><ul class="pill-benefits">'+T.ui.pastillas.gooner.desventajas.map(x=>'<li>'+x+'</li>').join("")+'</ul><div class="pill-price"><strong>'+T.ui.pastillas.gooner.precio+'</strong><small>'+T.ui.pastillas.gooner.nota+'</small></div><div class="pill-shine"></div></article></div><div class="plans-heading"><span class="card-code">'+T.ui.pastillas.planes.codigo+'</span><h2 class="section-title">'+T.ui.pastillas.planes.titulo+'</h2><p class="section-copy">'+T.ui.pastillas.planes.descripcion+'</p></div><div class="matrix-pills"><article class="matrix-pill pill-boss"><div class="pill-top"><span>'+T.ui.pastillas.planes.boss.numero+'</span><b>'+T.ui.pastillas.planes.boss.nombre+'</b></div><ul class="pill-benefits">'+T.ui.pastillas.planes.boss.ventajas.map(x=>'<li>'+x+'</li>').join("")+'</ul><div class="pill-price"><del>'+T.ui.pastillas.planes.boss.anterior+'</del><strong>'+T.ui.pastillas.planes.boss.precio+'</strong><small>'+T.ui.pastillas.planes.boss.nota+'</small></div><div class="pill-shine"></div></article><article class="matrix-pill pill-aura"><div class="pill-top"><span>'+T.ui.pastillas.planes.aura.numero+'</span><b>'+T.ui.pastillas.planes.aura.nombre+'</b></div><ul class="pill-benefits">'+T.ui.pastillas.planes.aura.ventajas.map(x=>'<li>'+x+'</li>').join("")+'</ul><div class="pill-price"><del>'+T.ui.pastillas.planes.aura.anterior+'</del><strong>'+T.ui.pastillas.planes.aura.precio+'</strong><small>'+T.ui.pastillas.planes.aura.nota+'</small></div><div class="pill-shine"></div></article><article class="matrix-pill pill-max"><div class="pill-top"><span>'+T.ui.pastillas.planes.maxxer.numero+'</span><b>'+T.ui.pastillas.planes.maxxer.nombre+'</b></div><ul class="pill-benefits">'+T.ui.pastillas.planes.maxxer.ventajas.map(x=>'<li>'+x+'</li>').join("")+'</ul><div class="pill-price max-price"><button class="price-sticker" type="button">'+T.ui.pastillas.planes.maxxer.clasificado+'</button><strong class="price-currency">'+T.ui.pastillas.planes.maxxer.simbolo+'</strong><small>'+T.ui.pastillas.planes.maxxer.nota+'</small></div><div class="pill-shine"></div></article></div>');
 html+=buttons();
 html+=section("03",kicker(T.intro.numero)+'<h2 class="section-title">'+T.intro.titulo+'</h2><p class="section-copy">'+T.intro.texto+'</p><p class="section-remate">'+T.intro.remate+'</p>'+imageSlot(3,T.ui.imagenes.interferencia));
 html+=section("04",kicker(T.libertad.numero)+'<h2 class="section-title">'+T.libertad.titulo+'</h2><p class="section-copy">'+T.libertad.texto+'</p><p class="section-remate">'+T.libertad.remate+'</p><div class="freedom-words">'+T.libertad.frases.map(x=>'<span>'+x+'</span>').join("")+'</div>'+imageSlot(4,T.ui.imagenes.mar));
 html+=section("05",kicker(T.sintomas.numero)+'<h2 class="section-title">'+T.sintomas.titulo+'</h2><p class="section-copy">'+T.sintomas.intro+'</p><div class="grid">'+T.sintomas.tarjetas.map(card).join("")+'</div>'+imageSlot(5,T.ui.imagenes.pringao));
 html+=section("06",'<div class="counter-panel"><div class="section-no">'+T.contador.titulo+'</div><div class="counter-number" id="minion-counter">'+T.contador.inicial+'</div><div class="counter-caption">'+T.contador.pie+'</div></div>'+imageSlot(6,T.ui.imagenes.contador));
 html+=section("07",kicker(T.ilustracion.numero)+'<h2 class="section-title">'+T.ilustracion.titulo+'</h2><p class="section-copy">'+T.ilustracion.texto+'</p><p class="section-remate">'+T.ilustracion.remate+'</p><div class="phase-list">'+T.jupiter.fases.map(x=>'<article class="phase"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("")+'</div>'+imageSlot(7,T.ui.imagenes.jupiter));
 html+=section("08",kicker(T.cofundadores.numero)+'<h2 class="section-title">'+T.cofundadores.titulo+'</h2><p class="section-copy">'+T.cofundadores.intro+'</p>'+imageSlot(8,T.ui.imagenes.grupo));
 T.cofundadores.personas.forEach((p,i)=>{
   const says=i===0?T.ui.fundadores.acho:i===1?T.ui.fundadores.mateoDijo:p.nombre+" "+T.ui.fundadores.dice;
   const rizzlerButton=i===2?'<button class="rizzler-reveal-button" type="button">'+T.ui.fundadores.botonArte+'</button>':"";
   const challengeButton=i===2?'<button class="rizzler-challenge-button" type="button">'+T.ui.fundadores.retar+'</button>':"";
   const presentation='<div class="founder-presentation"><p><b>'+T.ui.fundadores.historia+'</b><br>'+(p.historia||(i===0?p.perspectiva:"")||"")+'</p><p class="founder-method">'+p.metodo+'</p></div>';
   const aside=i===0?'<span class="founder-aside">'+T.ui.fundadores.quien+'</span>':i===2?'<span class="founder-aside">'+T.ui.fundadores.picaro+'</span>':i===3?'<span class="founder-aside">'+T.ui.fundadores.iluminado+'</span>':"";
   html+=section("0"+(9+i),'<div class="founder-entry" data-founder="'+i+'"><div class="founder-light" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="founder-shadow" aria-hidden="true"><img src="assets/sombra-cofundador-'+(i+1)+'.png" alt=""></div><div class="founder-content"><div class="founder-grid">'+imageSlot(9+i,p.nombre+" // RETRATO OFICIAL",rizzlerButton,true)+'<div class="founder-speech"><div class="founder-name-line"><h2 class="section-title">'+p.nombre+'</h2>'+aside+'</div><div class="founder-role">'+p.rango+'</div>'+presentation+'<h3 class="founder-says">'+says+'</h3><p class="founder-custom-speech">'+(p.dice||"")+'</p>'+challengeButton+'</div></div></div></div>','founder-screen" data-founder="'+i);
 });
 html+=section("13",'<div class="section-no">13 // REGISTRO FINAL</div><h2 class="section-title">El producto definitivo</h2><p class="section-copy">se te ha concedido permiso para abrir tu método de escape (el regalo vaya)</p><div class="definitive-product-frame"><img id="definitive-product-image" src="assets/producto-definitivo.jpg" alt="El producto definitivo" loading="lazy"><video id="exclusive-content-video" playsinline preload="metadata" hidden><source src="assets/contenido-exclusivo.mp4" type="video/mp4"></video><div class="product-placeholder-note">IMAGEN PENDIENTE // assets/producto-definitivo.jpg</div></div><button class="exclusive-content-button" id="exclusive-content-button" type="button">visionar contenido exclusivo</button>',"definitive-product-screen");
 html+=section("14",'<div class="section-no">14 // ÚLTIMA TRANSMISIÓN</div><h2 class="section-title">PROTOCOLO DE AUTODESTRUCCIÓN</h2><p class="section-copy">La señal se cerrará cuando termine el último registro.</p><button class="self-destruct-button" id="self-destruct-button" type="button">autodestruir página web</button>',"self-destruct-screen");
 page.innerHTML=html;
 // Exclusive gift video: after the first playback, keep its final frame as the still image; the button replays it.
 const exclusiveButton=$("#exclusive-content-button"),exclusiveVideo=$("#exclusive-content-video"),productImage=$("#definitive-product-image");
 const productPlaceholderNote=document.querySelector(".product-placeholder-note");
 productImage.addEventListener("load",()=>{if(productPlaceholderNote)productPlaceholderNote.hidden=true;},{once:true});
 productImage.addEventListener("error",()=>{if(productPlaceholderNote)productPlaceholderNote.hidden=false;},{once:true});
 exclusiveButton.addEventListener("click",()=>{
  productImage.hidden=true;exclusiveVideo.hidden=false;
  if(exclusiveVideo.ended)exclusiveVideo.currentTime=0;
  exclusiveVideo.play().catch(()=>{});
 });
 // Editable end credits. Replace these placeholder lines with the complete credits later.
 const finalCredits=[
  "CRÉDITOS FINALES",
  "ESCRIBE AQUÍ TUS CRÉDITOS",
  "ESKAPPAH // FIN DE TRANSMISIÓN"
 ];
 const selfDestructButton=$("#self-destruct-button");
 const selfDestructMusic=new Audio("assets/fondo-autodestruccion.mp3");selfDestructMusic.preload="auto";selfDestructMusic.loop=true;selfDestructMusic.volume=0;
 selfDestructButton.addEventListener("click",()=>{
  if(document.querySelector(".self-destruct-overlay"))return;
  const overlay=document.createElement("div");overlay.className="self-destruct-overlay";
  selfDestructMusic.currentTime=0;selfDestructMusic.volume=0;selfDestructMusic.play().then(()=>fadeAudioVolume(selfDestructMusic,.24,2200)).catch(()=>{});
  const crawl=document.createElement("div");crawl.className="self-destruct-credits";
  crawl.innerHTML=finalCredits.map(line=>'<p>'+line+'</p>').join("");
  overlay.append(crawl);document.body.append(overlay);
  const duration=Math.max(9000,finalCredits.join(" ").length*95);
  crawl.style.animationDuration=duration+"ms";
  setTimeout(()=>{
   crawl.remove();
   const video=document.createElement("video");video.className="self-destruct-video";
   video.src="assets/autodestruccion-final.mp4";video.autoplay=true;video.muted=true;video.playsInline=true;video.preload="auto";
   overlay.append(video);
   const finish=()=>{if(overlay.classList.contains("monitor-failure"))return;overlay.classList.add("monitor-failure");setTimeout(()=>{overlay.classList.add("monitor-dead");video.remove();},1250);};
   video.addEventListener("ended",finish,{once:true});
   video.addEventListener("error",finish,{once:true});
   video.play().catch(()=>setTimeout(finish,900));
  },duration);
 });

 // One-time corner image when the visitor reaches the opening wall section.
 const wallSection=document.querySelector('.screen[data-index="01"]');
 if(wallSection){
  const wallImageObserver=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return;
   wallImageObserver.disconnect();
   const wallImage=document.createElement("img");
   wallImage.className="wall-corner-image";
   wallImage.src="assets/imagen-muros.png";
   wallImage.alt="";
   wallImage.setAttribute("aria-hidden","true");
   wallImage.addEventListener("error",()=>wallImage.remove(),{once:true});
   document.body.append(wallImage);
   requestAnimationFrame(()=>wallImage.classList.add("wall-corner-image-visible"));
   setTimeout(()=>{
    wallImage.classList.remove("wall-corner-image-visible");
    wallImage.classList.add("wall-corner-image-exit");
    setTimeout(()=>wallImage.remove(),600);
   },4000);
  },{threshold:.22});
  wallImageObserver.observe(wallSection);
 }

 // Login gate: the password hints form a playful multi-step Matrix escape sequence.
 const loginGate=document.getElementById("login-gate");
 const loginInput=document.getElementById("login-password");
 const login1234=document.getElementById("login-1234");
 const login1234Real=document.getElementById("login-1234-real");
 const loginGolden1234=document.getElementById("login-golden1234");
 const escapeArea=document.getElementById("matrix-escape-area");
 document.getElementById("login-golden").addEventListener("click",()=>{loginInput.value="GoldenApple";login1234.hidden=false;loginInput.focus();});
 login1234.addEventListener("click",()=>{loginInput.value+="1-º#5+";login1234Real.hidden=false;loginInput.focus();});
 login1234Real.addEventListener("click",()=>{loginInput.value+="1234";loginGolden1234.hidden=false;loginInput.focus();});
 loginGolden1234.addEventListener("click",()=>{loginInput.value="GoldenApple1234";loginInput.focus();});
 function randomEscapePosition(){
  const pad=18,w=Math.min(245,window.innerWidth-2*pad),h=54;
  return {left:pad+Math.random()*Math.max(0,window.innerWidth-w-2*pad),top:pad+Math.random()*Math.max(0,window.innerHeight-h-2*pad)};
 }
 function makeEscapeButton(number){
  const button=document.createElement("button");button.type="button";button.className="matrix-escape-button";button.textContent="SALIR DE LA MATRIX";
  const pos=randomEscapePosition();button.style.left=pos.left+"px";button.style.top=pos.top+"px";button.dataset.escapeStep=String(number);
  document.body.append(button);
  button.addEventListener("click",()=>{
   const step=Number(button.dataset.escapeStep);
   if(step>=3){startMatrixVideo();return;}
   makeEscapeButton(step+1);
  });
 }
 function startMatrixVideo(){
  document.querySelectorAll(".matrix-escape-button").forEach(button=>button.remove());
  const overlay=document.createElement("div");overlay.className="matrix-video-overlay";
  const video=document.createElement("video");video.className="matrix-exit-video";video.src="assets/salida-matrix.mp4";video.autoplay=true;video.playsInline=true;video.controls=false;
  overlay.append(video);document.body.append(overlay);
  let finished=false;
  const finish=()=>{if(finished)return;finished=true;overlay.remove();loginGate.classList.add("login-gate-hidden");setTimeout(()=>loginGate.remove(),650);startBackgroundMusic();window.scrollTo({top:0,behavior:"auto"});};
  video.addEventListener("ended",finish,{once:true});
  video.addEventListener("error",()=>setTimeout(finish,900),{once:true});
  const playPromise=video.play();if(playPromise&&playPromise.catch)playPromise.catch(()=>setTimeout(finish,1600));
 }
 let matrixToastShown=false;
 function showBigPToast(){
  if(matrixToastShown)return;
  matrixToastShown=true;
  const toast=document.createElement("div");
  toast.className="matrix-login-toast-live";
  toast.innerHTML='<div class="matrix-toast-sender">Big P</div><div class="matrix-toast-message">Pero no se supone q quieres salir de la matrix??</div>';
  Object.assign(toast.style,{
   position:"fixed",top:"12px",left:"50%",zIndex:"2147483647",
   display:"flex",visibility:"visible",opacity:"0",transform:"translate(-50%,-140%)",
   width:"min(680px,calc(100vw - 28px))",minHeight:"76px",boxSizing:"border-box",
   padding:"15px 18px 17px",border:"1px solid #b5ff91",borderRadius:"17px",
   background:"#39ff00",color:"#071900",textAlign:"left",flexDirection:"column",
   justifyContent:"center",gap:"8px",boxShadow:"0 8px 30px #0008,0 0 20px #39ff0088",
   transition:"transform .32s cubic-bezier(.2,.8,.2,1),opacity .32s ease",
   pointerEvents:"none"
  });
  document.body.append(toast);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{toast.style.opacity="1";toast.style.transform="translate(-50%,0)";}));
  setTimeout(()=>{toast.style.opacity="0";toast.style.transform="translate(-50%,-140%)";setTimeout(()=>toast.remove(),360);},4000);
 }
 const loginEnterButton=document.getElementById("login-enter");
 loginEnterButton.addEventListener("click",showBigPToast,{capture:true});
 loginEnterButton.addEventListener("click",()=>makeEscapeButton(1));
 // Three page tracks: one-shot opening theme, Jupiter loop and four-routes loop.
 const musicTracks=[
  {id:"general",src:"assets/fondo-general.mp3"},
  {id:"jupiter",src:"assets/fondo-jupiter.mp3"},
  {id:"rutas",src:"assets/fondo-4-rutas.mp3"}
 ];
 const musicPlayers=musicTracks.map((track,index)=>{
  const audio=new Audio(track.src);audio.preload="auto";audio.volume=0;audio.loop=false;
  if(index===0){
   audio.addEventListener("timeupdate",()=>{
    if(!Number.isFinite(audio.duration)||audio.duration<=0)return;
    const remaining=audio.duration-audio.currentTime;
    if(remaining<=3&&!audio.dataset.fadingOut){
     audio.dataset.fadingOut="1";
     fadeAudioVolume(audio,0,Math.max(100,remaining*1000));
    }
   });
   audio.addEventListener("ended",()=>{audio.pause();audio.currentTime=0;audio.dataset.fadingOut="";if(activeMusic===0){setTimeout(()=>{if(activeMusic!==0)return;audio.volume=0;audio.play().then(()=>fadeAudioVolume(audio,.22,3000)).catch(()=>{});},1800);}},{once:false});
  }else{
   audio.addEventListener("timeupdate",()=>{
    if(!Number.isFinite(audio.duration)||audio.duration<=0)return;
    const remaining=audio.duration-audio.currentTime;
    if(remaining<=3&&!audio.dataset.fadingOut){
     audio.dataset.fadingOut="1";
     fadeAudioVolume(audio,0,Math.max(250,remaining*1000));
    }
   });
   audio.addEventListener("ended",()=>{
    audio.dataset.fadingOut="";
    audio.currentTime=0;audio.volume=0;
    audio.play().then(()=>fadeAudioVolume(audio,.22,3000)).catch(()=>{});
   });
  }
  return audio;
 });
 let activeMusic=-1,musicStarted=false,musicFadeTimer=null;
 const audioFadeTimers=new WeakMap();
 function fadeAudioVolume(audio,target,duration){
  const previous=audioFadeTimers.get(audio);if(previous)clearInterval(previous);
  const from=audio.volume,steps=Math.max(1,Math.ceil(duration/50));let step=0;
  const timer=setInterval(()=>{
   step++;const p=Math.min(1,step/steps);
   audio.volume=Math.max(0,Math.min(1,from+(target-from)*p));
   if(step>=steps){clearInterval(timer);audioFadeTimers.delete(audio);}
  },Math.max(16,duration/steps));
  audioFadeTimers.set(audio,timer);
 }
 function startBackgroundMusic(){
  if(musicStarted)return;musicStarted=true;
  const first=musicPlayers[0];activeMusic=0;first.volume=.22;
  first.play().catch(()=>{if(activeMusic===0)activeMusic=-1;});
  const target=trackForScroll();if(target>0)fadeMusicTo(target);
 }
 function trackForScroll(){
  const center=window.innerHeight*.5;
  const current=[...document.querySelectorAll("#page .screen")].find(el=>{const r=el.getBoundingClientRect();return r.top<=center&&r.bottom>center;});
  if(!current)return -1;
  const index=Number(current.dataset.index);
  if(index===4)return -1;
  if(index===7)return 1;
  if(index===8)return 2;
  if(index<=6&&!musicPlayers[0].ended)return 0;
  return -1;
 }
 function fadeMusicTo(target){
  if(!musicStarted||target===activeMusic)return;
  const old=activeMusic>=0?musicPlayers[activeMusic]:null;
  const next=target>=0?musicPlayers[target]:null;
  if(old)fadeAudioVolume(old,0,2600);
  if(next){
   if(target===0){
    if(next.paused&&!next.ended){next.volume=0;next.play().then(()=>fadeAudioVolume(next,.22,900)).catch(()=>{});}
   }else{
    next.pause();next.currentTime=0;next.volume=0;next.dataset.fadingOut="";
    next.play().then(()=>fadeAudioVolume(next,.22,3000)).catch(()=>{});
   }
  }
  activeMusic=target;
  if(old&&old!==next){
   setTimeout(()=>{if(old.volume<=.01){old.pause();if(old!==musicPlayers[0])old.currentTime=0;}},2700);
  }
 }
 window.addEventListener("scroll",()=>{if(musicStarted&&!founderCeremonyAudioActive)fadeMusicTo(trackForScroll());},{passive:true});
 // One-shot music for section 04: pause on exit and resume at the same timestamp on return.
 const freedomAudio=new Audio("assets/fondo-libertad.mp3");
 freedomAudio.preload="auto";freedomAudio.loop=false;freedomAudio.volume=.22;
 const freedomAudioScreen=document.querySelector('.screen[data-index="04"]');
 let freedomAudioInside=false;
 const freedomAudioObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting&&!freedomAudioInside){
    freedomAudioInside=true;
    const general=musicPlayers[0],fade=audioFadeTimers.get(general);
    if(fade)clearInterval(fade);
    audioFadeTimers.delete(general);general.pause();general.volume=0;
    if(activeMusic===0)activeMusic=-1;
    freedomAudio.pause();freedomAudio.currentTime=0;freedomAudio.volume=0;freedomAudio.play().then(()=>fadeAudioVolume(freedomAudio,.22,1800)).catch(()=>{});
   }else if(!entry.isIntersecting&&freedomAudioInside){
    freedomAudioInside=false;fadeAudioVolume(freedomAudio,0,550);setTimeout(()=>{if(!freedomAudioInside){freedomAudio.pause();freedomAudio.currentTime=0;}},600);
    const current=trackForScroll();
    if(current===0&&!musicPlayers[0].ended)fadeMusicTo(0);
   }
  });
 },{threshold:.12});
 if(freedomAudioScreen)freedomAudioObserver.observe(freedomAudioScreen);

 // Four-routes edits: only the eight designated files, two at a time, shuffled with a five-video cooldown.
 const routeScreen=document.querySelector('.screen[data-index="08"]');
 const routeVideoFiles=["video1.mp4","video2.mp4","video3.mp4","video4.mp4","video5.mp4","video6.mp4","video7.mp4","video8.mp4"];
 const routeVideoLayer=document.createElement("div");routeVideoLayer.className="route-video-layer";routeVideoLayer.setAttribute("aria-hidden","true");
 const routeRails={left:document.createElement("div"),right:document.createElement("div")};
 Object.entries(routeRails).forEach(([side,rail])=>{rail.className="route-video-rail route-video-rail-"+side;routeVideoLayer.append(rail);});
 document.body.append(routeVideoLayer);
 let routeVideosActive=false,routeStartTimer=null;
 const routeRecentVideos=[],routeNextTimers={left:null,right:null};
 const routeLastVertical={left:-1,right:-1};
 function chooseRouteVideo(){
  let candidates=routeVideoFiles.filter(file=>!routeRecentVideos.slice(-5).includes(file));
  if(!candidates.length)candidates=routeVideoFiles.filter(file=>file!==routeRecentVideos[routeRecentVideos.length-1]);
  const file=candidates[Math.floor(Math.random()*candidates.length)];
  routeRecentVideos.push(file);if(routeRecentVideos.length>12)routeRecentVideos.shift();
  return file;
 }
 function routeGutterWidth(){
  const contentStart=Math.max(0,(window.innerWidth-Math.min(1180,window.innerWidth))/2)+window.innerWidth*.05;
  return Math.max(0,contentStart);
 }
 function positionRouteVideo(slot,side,video){
  const gutter=routeGutterWidth(),maxWidth=Math.max(1,Math.min(230,gutter-22));
  if(!video.videoWidth||!video.videoHeight)return;
  const ratio=video.videoWidth/video.videoHeight;
  const maxHeight=Math.min(window.innerHeight*.32,300);
  const width=Math.min(maxWidth,maxHeight*ratio),height=width/ratio;
  const maxTop=Math.max(12,window.innerHeight-height-12);
  let top=12+Math.random()*Math.max(0,maxTop-12);
  if(Math.abs(top-routeLastVertical[side])<Math.min(height*.8,120)){
   const alternate=routeLastVertical[side]>window.innerHeight/2?12:maxTop;
   top=Math.max(12,Math.min(maxTop,alternate+(Math.random()-.5)*60));
  }
  routeLastVertical[side]=top;
  slot.style.width=width+"px";slot.style.height=height+"px";slot.style.left=((gutter-width)/2)+"px";slot.style.top=top+"px";
 }
 function scheduleRouteVideo(side){
  if(!routeVideosActive||routeNextTimers[side])return;
  routeNextTimers[side]=setTimeout(()=>{routeNextTimers[side]=null;spawnRouteVideo(side);},5000);
 }
 function spawnRouteVideo(side){
  if(!routeVideosActive||routeRails[side].querySelector(".route-video-slot"))return;
  const slot=document.createElement("div");slot.className="route-video-slot";
  const video=document.createElement("video");video.src="assets/"+chooseRouteVideo();video.muted=true;video.defaultMuted=true;video.autoplay=true;video.playsInline=true;video.preload="auto";
  const cleanup=()=>{
   if(!slot.isConnected)return;
   video.pause();slot.remove();
   if(routeVideosActive)scheduleRouteVideo(side);
  };
  video.addEventListener("loadedmetadata",()=>positionRouteVideo(slot,side,video),{once:true});
  video.addEventListener("ended",cleanup,{once:true});video.addEventListener("error",cleanup,{once:true});
  slot.append(video);routeRails[side].append(slot);
  video.play().catch(()=>{});
 }
 function startRouteVideos(){
  if(!routeVideosActive)return;
  spawnRouteVideo("left");spawnRouteVideo("right");
 }
 function stopRouteVideos(){
  routeVideosActive=false;clearTimeout(routeStartTimer);routeStartTimer=null;
  Object.keys(routeNextTimers).forEach(side=>{clearTimeout(routeNextTimers[side]);routeNextTimers[side]=null;});
  Object.values(routeRails).forEach(rail=>rail.querySelectorAll(".route-video-slot").forEach(slot=>{const video=slot.querySelector("video");if(video)video.pause();slot.remove();}));
  const routeMusic=musicPlayers[2],fade=audioFadeTimers.get(routeMusic);
  if(fade)clearInterval(fade);audioFadeTimers.delete(routeMusic);routeMusic.pause();routeMusic.volume=0;
 }
 const routeObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting&&!routeVideosActive){
    routeVideosActive=true;routeStartTimer=setTimeout(startRouteVideos,5000);
   }else if(!entry.isIntersecting&&routeVideosActive)stopRouteVideos();
  });
 },{threshold:.12});
 if(routeScreen)routeObserver.observe(routeScreen);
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
 // Only images with an explicitly existing green variant participate in the glitch effect.
 document.querySelectorAll(".image-slot").forEach(fig=>{const normal=fig.querySelector(".image-normal"),green=fig.querySelector(".image-green"),placeholder=fig.querySelector(".image-placeholder");
  if(normal){const fitImage=()=>{normal.classList.add("asset-ready");if(placeholder)placeholder.hidden=true;if(normal.naturalWidth&&normal.naturalHeight){const visual=fig.querySelector(".image-visual");const ratio=normal.naturalWidth+"/"+normal.naturalHeight;visual.style.aspectRatio=ratio;visual.style.setProperty("--founder-ratio",ratio);visual.style.minHeight="0";visual.style.height="auto";fig.style.setProperty("--portrait-ratio",ratio);}};normal.addEventListener("load",fitImage);normal.addEventListener("error",()=>normal.classList.remove("asset-ready"));if(normal.complete&&normal.naturalWidth)fitImage();}
  if(green){
   const imageNumber=Number(fig.id.replace("imagen-",""));
   const greenDuration=imageNumber===8?3000:2000;
   const markGreenReady=()=>green.classList.add("asset-ready");
   green.addEventListener("error",()=>{green.classList.remove("asset-ready");fig.classList.remove("image-hacking");});
   green.addEventListener("load",markGreenReady);
   if(green.complete&&green.naturalWidth)markGreenReady();
   const pulse=()=>{
    const wait=10000+Math.random()*6000;
    setTimeout(()=>{
     if(!green.classList.contains("asset-ready")){fig.classList.remove("image-hacking");pulse();return;}
     fig.classList.add("image-hacking");
     setTimeout(()=>{
      fig.classList.remove("image-hacking");
      pulse();
     },greenDuration);
    },wait);
   };
   setTimeout(pulse,Math.random()*5000);
  }
 });
 const rizzlerReveal=document.querySelector("#imagen-11 .rizzler-reveal-button");
 if(rizzlerReveal){rizzlerReveal.addEventListener("click",()=>{const figure=document.querySelector("#imagen-11");figure.classList.add("rizzler-revealed");rizzlerReveal.disabled=true;});}
 const rizzlerChallenge=document.querySelector(".rizzler-challenge-button");
 if(rizzlerChallenge){
  let challengeActive=false,challengeGateLocked=false,spawnTimer=null,fragmentCount=0,hasReachedMateo=false;
  const mateoScreen=document.querySelector('.screen[data-index="010"]');
  const rizzlerScreen=document.querySelector('.screen[data-index="011"]');
  const jandroScreen=document.querySelector('.screen[data-index="012"]');
  const sourceImage=document.querySelector("#imagen-11 .image-normal");
  const fragments=[];
  function makeFragment(){
   if(!challengeActive||!sourceImage||!sourceImage.naturalWidth)return;
   const fragment=document.createElement("div");fragment.className="rizzler-q-fragment";
   const width=Math.max(58.5,Math.min(window.innerWidth*.25,320)*.65);
   const height=width*((2/3)*sourceImage.naturalHeight)/((1/4)*sourceImage.naturalWidth);
   fragment.style.width=width+"px";fragment.style.height=height+"px";
   fragment.style.left=Math.random()*Math.max(0,window.innerWidth-width)+"px";
   fragment.style.top=Math.random()*Math.max(0,window.innerHeight-height)+"px";
   fragment.style.backgroundImage='url("assets/imagen-11.jpg")';
   fragment.dataset.fragment=String(++fragmentCount);
   document.body.append(fragment);fragments.push(fragment);
  }
  function stopChallenge(){
   if(!challengeActive)return;
   challengeActive=false;challengeGateLocked=true;clearInterval(spawnTimer);
   document.body.classList.remove("rizzler-challenge-active");
   fragments.forEach((fragment,index)=>setTimeout(()=>fragment.classList.add("fragment-fade"),index*12));
   setTimeout(()=>{
    fragments.forEach(fragment=>fragment.remove());
    challengeGateLocked=false;
    rizzlerChallenge.disabled=false;
   },900);
  }
  function onScroll(){
   if((!challengeActive&&!challengeGateLocked)||!jandroScreen||!mateoScreen||!rizzlerScreen)return;
   const maxScroll=Math.max(0,jandroScreen.offsetTop-window.innerHeight+2);
   if(window.scrollY>maxScroll)window.scrollTo(0,maxScroll);
   if(!challengeActive)return;
   const y=window.scrollY;
   if(!hasReachedMateo&&y<=mateoScreen.offsetTop+window.innerHeight*.35)hasReachedMateo=true;
   else if(hasReachedMateo&&y>=rizzlerScreen.offsetTop-window.innerHeight*.55)stopChallenge();
  }
  rizzlerChallenge.addEventListener("click",()=>{
   if(challengeActive||challengeGateLocked)return;
   challengeActive=true;hasReachedMateo=false;rizzlerChallenge.disabled=true;
   document.body.classList.add("rizzler-challenge-active");
   makeFragment();spawnTimer=setInterval(makeFragment,300);
   window.addEventListener("scroll",onScroll,{passive:true});
  });
 }
 
 // Dog-rescue adverts: every close button creates another copy; all copies remain until section 04.
 const introScreen=document.querySelector('.screen[data-index="03"]');
 const freedomScreen=document.querySelector('.screen[data-index="04"]');
 let dogAds=[],dogAdActive=false,dogAdShown=false;
 const dogNoticeSound=new Audio("assets/sonido-perro.mp3");dogNoticeSound.preload="auto";
 function dogAdMarkup(){return '<button class="dog-ad-close" type="button" aria-label="'+T.ui.perro.cerrar+'">×</button><div class="dog-ad-content"><img class="dog-ad-photo" src="assets/imagen-perro.jpg" alt="'+T.ui.perro.alt+'"><div class="dog-ad-copy"><span class="dog-ad-kicker">'+T.ui.perro.codigo+'</span><h3>'+T.ui.perro.titulo+'</h3><p>'+T.ui.perro.texto+'</p><div class="dog-ad-donations"><button type="button" data-donation="50">'+T.ui.perro.cantidades[0]+'</button><button type="button" data-donation="100">'+T.ui.perro.cantidades[1]+'</button><button type="button" data-donation="500">'+T.ui.perro.cantidades[2]+'</button></div><small class="dog-ad-note">'+T.ui.perro.nota+'</small><div class="dog-ad-status" aria-live="polite"></div></div></div>';}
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
  const ad=document.createElement("aside");ad.className="dog-ad";ad.setAttribute("aria-label",T.ui.perro.aria);ad.innerHTML=dogAdMarkup();document.body.append(ad);dogAds.push(ad);
  dogNoticeSound.currentTime=0;dogNoticeSound.play().catch(()=>{});
  ad.querySelector(".dog-ad-close").addEventListener("click",()=>createDogAd(true));
  ad.querySelectorAll("[data-donation]").forEach(button=>button.addEventListener("click",()=>{ad.querySelector(".dog-ad-status").textContent=T.ui.perro.error;}));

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
 
 // One-time top notification in section 06.
 const counterNoticeScreen=document.querySelector('.screen[data-index="06"]');
 const uncleNoticeSound=new Audio("assets/sonido-tio.mp3");uncleNoticeSound.preload="auto";
 const uncleInstagramUrl=""; // Pega aquí el enlace del reel de Instagram.
 let uncleNoticeShown=false;
 function showUncleNotice(){
  if(uncleNoticeShown)return;uncleNoticeShown=true;
  const notice=document.createElement("aside");notice.className="uncle-notice";
  notice.innerHTML='<div class="uncle-notice-kicker">AVISO FAMILIAR // ARCHIVO 006</div><h3>UNA HISTORIA QUE MERECE SER ESCUCHADA</h3><p>Mi tío está un poco tocado últimamente, pero tiene una historia que merece ser escuchada.</p><div class="uncle-notice-actions"><button type="button" data-uncle-action="story">quiero escuchar su historia</button><button type="button" data-uncle-action="sound">damn son, where you find this?</button></div>';
  document.body.append(notice);
  let storyClicked=false,soundClicked=false;
  const finishIfReady=()=>{if(storyClicked&&soundClicked){notice.classList.remove("uncle-notice-visible");notice.classList.add("uncle-notice-exit");setTimeout(()=>notice.remove(),400);}};
  notice.querySelector('[data-uncle-action="story"]').addEventListener("click",()=>{
   storyClicked=true;
   if(/^https:\/\//i.test(uncleInstagramUrl))window.open(uncleInstagramUrl,"_blank","noopener");
   finishIfReady();
  });
  notice.querySelector('[data-uncle-action="sound"]').addEventListener("click",()=>{
   soundClicked=true;uncleNoticeSound.currentTime=0;uncleNoticeSound.play().catch(()=>{});
   finishIfReady();
  });
  requestAnimationFrame(()=>notice.classList.add("uncle-notice-visible"));
 }
 if(counterNoticeScreen){
  const counterNoticeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)showUncleNotice();}),{threshold:.15});
  counterNoticeObserver.observe(counterNoticeScreen);
 }
 // Occasional pop-ups restricted to the outer page margins.
 const phrases=T.ui.alertas.margenes;
 function spawnAlert(){if([...document.querySelectorAll(".founder-screen")].some(section=>{const r=section.getBoundingClientRect();return r.bottom>0&&r.top<window.innerHeight;})||(routeScreen&&(()=>{const r=routeScreen.getBoundingClientRect();return r.bottom>0&&r.top<window.innerHeight;})()))return;const el=document.createElement("div");el.className="floating-alert";el.textContent=phrases[Math.floor(Math.random()*phrases.length)];const contentStart=Math.max(0,(window.innerWidth-Math.min(1180,window.innerWidth))/2)+window.innerWidth*.05;const gutterWidth=Math.max(1,contentStart);const left=Math.random()<.5;el.style.maxWidth=Math.max(1,Math.min(270,gutterWidth-12))+"px";el.style.left=left?(gutterWidth/2)+"px":"auto";el.style.right=left?"auto":(gutterWidth/2)+"px";el.style.top=(10+Math.random()*76)+"vh";const tilt=(Math.random()*10-5);el.style.setProperty("--tilt",tilt+"deg");el.style.transform="translateX("+(left?"-50%":"50%")+") rotate("+tilt+"deg)";const words=el.textContent.trim().split(/\s+/).length;const duration=words>4?7600:4300;el.style.animationDuration=duration+"ms";document.body.append(el);setTimeout(()=>el.remove(),duration);}
 const alertTimer=setInterval(spawnAlert,8500+Math.random()*4500);setTimeout(spawnAlert,9000);
 // Founder ceremony audio: duck the page soundtrack and play the optional uploaded ceremony track.
 const ceremonyAudio=new Audio("assets/animacion-cofundadores.mp3");ceremonyAudio.loop=false;ceremonyAudio.preload="auto";ceremonyAudio.volume=0;let founderCeremonyAudioActive=false;
 function beginFounderCeremonyAudio(){
  founderCeremonyAudioActive=true;clearInterval(musicFadeTimer);
  const current=musicStarted&&activeMusic>=0?musicPlayers[activeMusic]:null;
  const startVolume=current?current.volume:0;
  ceremonyAudio.pause();ceremonyAudio.currentTime=0;ceremonyAudio.volume=0;
  ceremonyAudio.play().catch(()=>{});
  let step=0;const steps=30;
  const timer=setInterval(()=>{step++;const p=Math.min(1,step/steps);if(current)current.volume=startVolume*(1-p);ceremonyAudio.volume=.72*p;if(step>=steps)clearInterval(timer);},35);
 }
 function endFounderCeremonyAudio(){
  clearInterval(musicFadeTimer);
  const target=trackForScroll();
  const current=musicStarted&&activeMusic>=0?musicPlayers[activeMusic]:null;
  let step=0;const steps=35;const oldVolume=ceremonyAudio.volume;
  if(musicStarted){musicPlayers[target].play().catch(()=>{});activeMusic=target;}
  const next=musicStarted?musicPlayers[target]:null;
  const timer=setInterval(()=>{step++;const p=Math.min(1,step/steps);ceremonyAudio.volume=oldVolume*(1-p);if(next)next.volume=.22*p;if(step>=steps){clearInterval(timer);ceremonyAudio.pause();ceremonyAudio.currentTime=0;founderCeremonyAudioActive=false;if(current&&current!==next){current.pause();current.currentTime=0;}}},35);
 }
 // Founder ceremony: lights, silhouette and audio sequence.
 const founderObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!e.target.dataset.revealed){e.target.dataset.revealed="1";const section=e.target;section.scrollIntoView({behavior:"smooth",block:"center"});const founderIndex=Number(section.dataset.founder);const stage=document.createElement("div");stage.className="founder-ceremony";stage.innerHTML='<div class="ceiling-beams">'+Array(8).fill("<i></i>").join("")+'</div><div class="ceremony-silhouette"><img src="assets/sombra-cofundador-'+(founderIndex+1)+'.png" alt=""></div>';document.body.append(stage);beginFounderCeremonyAudio();document.body.classList.add("founder-blackout");section.classList.add("founder-charging");setTimeout(()=>stage.classList.add("lights-sequence"),250);setTimeout(()=>stage.classList.add("beams-bright"),1750);setTimeout(()=>stage.classList.add("silhouette-on"),2850);setTimeout(()=>{stage.classList.add("ceremony-out");document.body.classList.remove("founder-blackout");section.classList.remove("founder-charging");section.classList.add("founder-arrival");},4550);setTimeout(()=>{section.classList.add("founder-settled");stage.remove();endFounderCeremonyAudio();},6000);}}),{threshold:.01,rootMargin:"0px 0px -10% 0px"});
 document.querySelectorAll(".founder-screen").forEach(el=>founderObserver.observe(el));
 // Individual founder soundtracks: each founder restarts their own looping track on entry.
 const founderTracks=["assets/fondo-cofundador-yo.mp3","assets/fondo-cofundador-mateo.mp3","assets/fondo-cofundador-rizzler.mp3","assets/fondo-cofundador-jandro.mp3"].map(src=>{
  const audio=new Audio(src);audio.preload="auto";audio.loop=false;audio.volume=0;return audio;
 });
 const founderTrackScreens=[...document.querySelectorAll(".founder-screen")];
 founderTracks.forEach((audio,index)=>{
  audio.addEventListener("timeupdate",()=>{
   if(activeFounderTrack!==index||!Number.isFinite(audio.duration)||audio.duration<=0)return;
   if(audio.duration-audio.currentTime<=3&&!audio.dataset.fadingOut){
    audio.dataset.fadingOut="1";fadeAudioVolume(audio,0,Math.max(150,(audio.duration-audio.currentTime)*1000));
   }
  });
  audio.addEventListener("ended",()=>{
   if(activeFounderTrack!==index)return;
   audio.dataset.fadingOut="";audio.currentTime=0;audio.volume=0;
   setTimeout(()=>{if(activeFounderTrack===index)audio.play().then(()=>fadeAudioVolume(audio,.22,1800)).catch(()=>{});},1800);
  });
 });
 let activeFounderTrack=-1,founderTrackTransition=0;
 function stopFounderTrack(){
  if(activeFounderTrack<0)return;
  const old=founderTracks[activeFounderTrack],token=++founderTrackTransition;
  fadeAudioVolume(old,0,550);
  setTimeout(()=>{if(token!==founderTrackTransition)return;old.pause();old.currentTime=0;old.volume=0;},600);
  activeFounderTrack=-1;
 }
 function startFounderTrack(index){
  if(index===activeFounderTrack)return;
  stopFounderTrack();
  const token=++founderTrackTransition,audio=founderTracks[index];
  [freedomAudio,...musicPlayers].forEach(track=>{const timer=audioFadeTimers.get(track);if(timer)clearInterval(timer);audioFadeTimers.delete(track);track.pause();track.volume=0;});
  activeMusic=-1;
  audio.pause();audio.currentTime=0;audio.volume=0;audio.dataset.fadingOut="";
  activeFounderTrack=index;
  setTimeout(()=>{if(token!==founderTrackTransition||activeFounderTrack!==index)return;audio.play().then(()=>{if(token===founderTrackTransition&&activeFounderTrack===index)fadeAudioVolume(audio,.22,1800);}).catch(()=>{});},3000);
 }
 const founderTrackObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  const index=Number(entry.target.dataset.founder);
  if(entry.isIntersecting)startFounderTrack(index);
  else if(activeFounderTrack===index){
   stopFounderTrack();
   const target=trackForScroll();
   if(musicStarted&&target>=0)fadeMusicTo(target);
  }
 }),{threshold:.18});
 founderTrackScreens.forEach(screen=>founderTrackObserver.observe(screen));
 // Compact centered red message for the three buttons and the classified price sticker.
 let warningWordIndex=0;const warningWords=T.ui.aviso.palabras;document.querySelectorAll(".chaos-button,.price-sticker").forEach(btn=>btn.addEventListener("click",()=>{document.body.classList.remove("screen-burst");void document.body.offsetWidth;document.body.classList.add("screen-burst");if(btn.classList.contains("chaos-button")){btn.classList.add("button-hit");setTimeout(()=>btn.classList.remove("button-hit"),850);}const word=warningWords[warningWordIndex%warningWords.length];warningWordIndex++;const warning=document.createElement("div");warning.className="mindset-warning";warning.innerHTML='<div>'+T.ui.aviso.codigo+'</div><strong>'+T.ui.aviso.titulo+'</strong><p>'+T.ui.aviso.texto+' '+word+'.</p><b>'+T.ui.aviso.solucion+'</b>';document.body.append(warning);setTimeout(()=>warning.remove(),2600);setTimeout(()=>document.body.classList.remove("screen-burst"),650);}));
})();

// Requested interface refinements.
