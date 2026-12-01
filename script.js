(() => {
 const T=window.ESKAPPAH_TEXTOS, page=document.getElementById("page");
 if(!T){page.textContent="ERROR: TEXTOS.JS NO DISPONIBLE";return;}
 const $=s=>document.querySelector(s);
 const section=(n,body,cls="")=>'<section class="screen '+cls+'" data-index="'+n+'">'+body+'</section>';
 const kicker=n=>'<div class="section-no">'+n+'</div>';
 const card=c=>'<article class="data-card"><span class="card-code">'+c[0]+'</span><h3>'+c[1]+'</h3><p>'+c[2]+'</p><div class="card-status">'+(c[3]||"")+'</div></article>';
 const quote=(label,body)=>'<div class="quote"><span class="card-code">'+label+'</span><p>'+body+'</p></div>';
 const imageSlot=(n,caption="ESPACIO RESERVADO PARA IMAGEN")=>'<figure class="image-slot" id="imagen-'+n+'"><div class="image-placeholder"><b>IMAGEN '+n+'</b><span>'+caption+'</span><small>ASSET PENDIENTE // IMAGEN '+n+'</small></div><figcaption>ARCHIVO VISUAL Nº '+n+'</figcaption></figure>';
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
 html+=section("02",'<div class="manifesto"><div class="section-no">'+T.manifiesto.numero+'</div><h2>'+T.manifiesto.titulo+'</h2><p>'+T.manifiesto.texto+'</p></div>'+imageSlot(2,"EL MURO DESDE EL LADO QUE NO SALE EN LOS FOLLETOS"));
 html+=section("03",kicker(T.intro.numero)+'<h2 class="section-title">'+T.intro.titulo+'</h2><p class="section-copy">'+T.intro.texto+'</p><p class="section-remate">'+T.intro.remate+'</p>'+imageSlot(3,"INTERFERENCIA VISUAL // SUSTITUIR POR TU IMAGEN"));
 html+=section("04",kicker(T.libertad.numero)+'<h2 class="section-title">'+T.libertad.titulo+'</h2><p class="section-copy">'+T.libertad.texto+'</p><p class="section-remate">'+T.libertad.remate+'</p><div class="freedom-words">'+T.libertad.frases.map(x=>'<span>'+x+'</span>').join("")+'</div>'+imageSlot(4,"EL MAR // DESTINO FINAL DEL QUE CONSIGUE SALIR"));
 html+=section("05",kicker(T.sintomas.numero)+'<h2 class="section-title">'+T.sintomas.titulo+'</h2><p class="section-copy">'+T.sintomas.intro+'</p><div class="grid">'+T.sintomas.tarjetas.map(card).join("")+'</div>'+imageSlot(5,"RETRATO OFICIAL DEL PRINGAO PROMEDIO"));
 html+=buttons();
 html+=section("06",'<div class="counter-panel"><div class="section-no">'+T.contador.titulo+'</div><div class="counter-number" id="minion-counter">'+T.contador.inicial+'</div><div class="counter-caption">'+T.contador.pie+'</div></div>'+imageSlot(6,"EL CONTADOR NO MIENTE"));
 html+=section("07",kicker(T.ilustracion.numero)+'<h2 class="section-title">'+T.ilustracion.titulo+'</h2><p class="section-copy">'+T.ilustracion.texto+'</p><p class="section-remate">'+T.ilustracion.remate+'</p><div class="phase-list">'+T.jupiter.fases.map(x=>'<article class="phase"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("")+'</div>'+imageSlot(7,"DOCUMENTO FUNDACIONAL // JÚPITER"));
 html+=section("08",kicker(T.cofundadores.numero)+'<h2 class="section-title">'+T.cofundadores.titulo+'</h2><p class="section-copy">'+T.cofundadores.intro+'</p>'+imageSlot(8,"LOS CUATRO COFUNDADORES // FOTO DE GRUPO"));
 T.cofundadores.personas.forEach((p,i)=>{
   html+=section("0"+(9+i),'<div class="founder-entry" data-founder="'+i+'"><div class="founder-light" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="founder-content"><div class="founder-kicker">COFUNDADOR '+String(i+1).padStart(2,"0")+' // PRESENTACIÓN OFICIAL</div><div class="founder-grid">'+imageSlot(9+i,p.nombre+" // RETRATO OFICIAL")+'<div><h2 class="section-title">'+p.nombre+'</h2><div class="founder-role">'+p.rango+'</div><p class="section-copy">'+p.perspectiva+'</p><p class="section-remate">'+p.metodo+'</p></div></div></div></div>','founder-screen');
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
 // Hero image slot: glitch takeover for two seconds when the image crosses viewport midpoint.
 const heroSlot=document.querySelector("#imagen-1 .image-placeholder");
 if(heroSlot){let fired=false;const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!fired&&e.isIntersecting&&e.boundingClientRect.top<innerHeight*.58&&e.boundingClientRect.bottom>innerHeight*.42){fired=true;heroSlot.classList.add("image-hacking");heroSlot.innerHTML='<b>SEÑAL INTERCEPTADA</b><span class="glitch-word">LIBERTAD.exe</span><small>REESCRIBIENDO EL DESTINO...</small>';setTimeout(()=>{heroSlot.classList.remove("image-hacking");heroSlot.innerHTML='<b>IMAGEN 1</b><span>EL HORIZONTE QUE EL SISTEMA NO QUIERE QUE VEAS</span><small>ASSET PENDIENTE // IMAGEN 1</small>';heroSlot.classList.add("image-restored");},2000);observer.disconnect();}}},{threshold:0});observer.observe(heroSlot);}
 // Reverse minion counter
 let count=Number(T.contador.inicial);const counter=$("#minion-counter");setInterval(()=>{count=Math.max(0,count-Number(T.contador.velocidad||1));counter.textContent=count.toLocaleString("es-ES");},1000);
 // Occasional pop-ups restricted to the outer page margins.
 const phrases=T.alertas.concat(["ESCAPA YA","ESTÁS DENTRO DE LOS MUROS","¿QUÉ HAY DETRÁS DEL MAR?","NO ERES UN NPC","EL HORIZONTE TE ESTÁ LLAMANDO","SAL DEL PASILLO","ANOMALÍA DETECTADA","TU EXPEDIENTE HA DESPERTADO"]);
 function spawnAlert(){const el=document.createElement("div");el.className="floating-alert";el.textContent=phrases[Math.floor(Math.random()*phrases.length)];const left=Math.random()<.5;el.style[left?"left":"right"]="12px";el.style.top=(12+Math.random()*72)+"vh";el.style.setProperty("--tilt",(Math.random()*10-5)+"deg");document.body.append(el);setTimeout(()=>el.remove(),4200);}
 setTimeout(spawnAlert,12000);setInterval(spawnAlert,10500+Math.random()*4500);
 // Four theatrical founder reveals: darken, converge green spotlights, reveal, restore.
 const founderObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!e.target.dataset.revealed){e.target.dataset.revealed="1";document.body.classList.add("founder-blackout");e.target.classList.add("founder-reveal");setTimeout(()=>document.body.classList.remove("founder-blackout"),1850);}}),{threshold:.35});
 document.querySelectorAll(".founder-screen").forEach(el=>founderObserver.observe(el));
 // Red full-screen message for all three deliberately inert plan buttons.
 document.querySelectorAll(".chaos-button").forEach(btn=>btn.addEventListener("click",()=>{document.body.classList.remove("screen-burst");void document.body.offsetWidth;document.body.classList.add("screen-burst");btn.classList.add("button-hit");setTimeout(()=>btn.classList.remove("button-hit"),850);const warning=document.createElement("div");warning.className="mindset-warning";warning.innerHTML='<div>⚠ ☢ ⚠</div><strong>MINDSET INCOMPATIBLE</strong><p>EL INDIVIDUO AÚN ES MUY PRINGAO.</p><b>SOLUCIÓN: SIGUE DESLIZANDO</b><div>⚠ ☢ ⚠</div>';document.body.append(warning);setTimeout(()=>warning.remove(),2600);}));
})();
