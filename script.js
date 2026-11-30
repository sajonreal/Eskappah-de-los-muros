(() => {
 const T=window.ESKAPPAH_TEXTOS, page=document.getElementById("page");
 if(!T){page.textContent="ERROR: TEXTOS.JS NO DISPONIBLE";return;}
 const $=s=>document.querySelector(s);
 const esc=s=>String(s);
 const kicker=n=>'<div class="section-no">'+n+'</div>';
 const section=(n,body)=>'<section class="screen" data-index="'+n+'">'+body+'</section>';
 const card=c=>'<article class="data-card"><span class="card-code">'+c[0]+'</span><h3>'+c[1]+'</h3><p>'+c[2]+'</p><div class="card-status">'+(c[3]||"")+'</div></article>';
 const extraButtons = () => '<div class="button-chaos">'+T.botones.map((b,i)=>'<button class="chaos-button" type="button" data-burst="'+i+'">'+b+'</button>').join("")+'</div>';
 const quote=(label,body)=>'<div class="quote"><span class="card-code">'+label+'</span><p>'+body+'</p></div>';
 document.title=T.tituloPagina;
 $('meta[name="description"]').content=T.descripcionPagina;
 $("#brand").textContent=T.marca;
 $("#top-status").textContent=T.estado;
 $("#top-message").textContent=T.aviso;
 $(".system-readout").textContent=T.sistema;
 $("#footer-brand").textContent=T.cierre.pie;
 $(".site-footer span:nth-child(2)").textContent=T.pieEstado;
 $(".site-footer span:nth-child(3)").textContent=T.pieCopyright;
 const hero='<div class="hero-copy"><div class="eyebrow">'+T.hero.codigo+'</div><h1>'+T.hero.titulo.replace("MINION.","<em>MINION.</em>")+'</h1><p class="lead">'+T.hero.texto+'</p><div class="hero-highlight">'+T.hero.destacado+'</div></div><div class="hero-stamp">'+T.hero.sello+'<strong>'+T.codigoHero+'</strong></div><div class="micro">'+T.hero.pie+'</div>';
 let html=section("00",hero);
 html+=section("01",kicker(T.intro.numero)+'<h2 class="section-title">'+T.intro.titulo+'</h2><p class="section-copy">'+T.intro.texto+'</p><p class="section-remate">'+T.intro.remate+'</p><div class="hack-gif-slot"><div class="gif-heading">'+T.gif.titulo+'</div><canvas id="gif-matrix" aria-label="Animación de caracteres verdes"></canvas><div class="gif-caption">'+T.gif.pie+'</div></div>');
 html+=section("02",'<div class="manifesto"><div class="section-no">'+T.manifiesto.numero+'</div><h2>'+T.manifiesto.titulo+'</h2><p>'+T.manifiesto.texto+'</p></div>');
 html+=section("03",kicker(T.sintomas.numero)+'<h2 class="section-title">'+T.sintomas.titulo+'</h2><p class="section-copy">'+T.sintomas.intro+'</p><div class="grid">'+T.sintomas.tarjetas.map(card).join("")+'</div>');
 html+=extraButtons();
 html+=section("03A",'<div class="photo-question"><h2>'+T.foto.titulo+'</h2><div class="photo-frame"><div class="photo-placeholder"><span>'+T.foto.archivo+'</span><small>assets/tu-foto.jpg</small></div></div><h3>'+T.foto.pie+'</h3></div>');
 html+=section("04",kicker(T.libertad.numero)+'<h2 class="section-title">'+T.libertad.titulo+'</h2><p class="section-copy">'+T.libertad.texto+'</p><p class="section-remate">'+T.libertad.remate+'</p><div class="freedom-words">'+T.libertad.frases.map(x=>'<span>'+x+'</span>').join("")+'</div>');
 html+=extraButtons();
 html+=section("05",'<div class="counter-panel"><div class="section-no">'+T.contador.titulo+'</div><div class="counter-number" id="minion-counter">'+T.contador.inicial+'</div><div class="counter-caption">UNIDADES DE MINION POR DESPROGRAMAR</div></div>');
 html+=section("06",kicker(T.ilustracion.numero)+'<h2 class="section-title">'+T.ilustracion.titulo+'</h2><p class="section-copy">'+T.ilustracion.texto+'</p><p class="section-remate">'+T.ilustracion.remate+'</p><div class="phase-list">'+T.jupiter.fases.map(x=>'<article class="phase"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("")+'</div>');
 html+=extraButtons();
 html+=section("07",kicker(T.numeros.numero)+'<h2 class="section-title">'+T.numeros.titulo+'</h2><div class="stats">'+T.numeros.stats.map(x=>'<div class="stat"><strong>'+x[0]+'</strong><span>'+x[1]+'</span></div>').join("")+'</div>');
 html+=section("08",kicker(T.mateo.numero)+'<div class="profile"><div class="portrait"><span>'+T.retrato+'</span><strong>M.O.A.</strong></div><div><h2 class="section-title">'+T.mateo.titulo+'</h2><p class="section-copy">'+T.mateo.texto+'</p><p class="section-remate">'+T.mateo.remate+'</p><div class="hero-highlight">'+T.mateo.logro+'<br>'+T.mateo.pie+'</div></div></div>');
 html+=section("09",kicker(T.finsemana.numero)+'<h2 class="section-title">'+T.finsemana.titulo+'</h2><p class="section-copy">'+T.finsemana.texto+'</p><div class="pay-slip"><span class="card-code">'+T.finsemana.nomina+'</span><strong>'+T.finsemana.pago+'</strong><small>'+T.finsemana.concepto+'</small></div><div class="quote"><span class="card-code">'+T.codigoCanino+'</span><p>'+T.finsemana.perroTitulo+'</p><small>'+T.finsemana.perro+'</small></div>');
 html+=section("10",kicker(T.jerarquia.numero)+'<h2 class="section-title">'+T.jerarquia.titulo+'</h2><div class="levels">'+T.jerarquia.niveles.map(x=>'<article class="level-card"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("")+'</div><div class="grid">'+T.jerarquia.tacticas.map(card).join("")+'</div>');
 html+=section("11",kicker(T.astronauta.numero)+'<h2 class="section-title">'+T.astronauta.titulo+'</h2><p class="section-copy">'+T.astronauta.intro+'</p><div class="ritual-grid">'+T.astronauta.requisitos.map(x=>'<article class="ritual-card"><span class="card-code">'+x[0]+'</span><h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="card-status">'+x[3]+'</div></article>').join("")+'</div>'+quote(T.astronauta.autor,'«'+T.astronauta.cita+'»'));
 html+=section("12",kicker(T.gimnasio.numero)+'<h2 class="section-title">'+T.gimnasio.titulo+'</h2><p class="section-copy">'+T.gimnasio.texto+'</p><p class="section-remate">'+T.gimnasio.detalle+'</p>');
 html+=section("13",'<div class="closing"><div class="section-no">'+T.cierre.numero+'</div><h2>'+T.cierre.titulo+'</h2><p>'+T.cierre.texto+'</p><div class="section-remate">'+T.cierre.sello+'</div></div>');
 const buttonBar='<div class="button-chaos">'+T.botones.map((b,i)=>'<button class="chaos-button" type="button" data-burst="'+i+'">'+b+'</button>').join("")+'</div>';
 page.innerHTML=html+buttonBar;
 if(T.gif.src){const img=document.createElement("img");img.className="gif-actual";img.src=T.gif.src;img.alt="Animación de hackeo";$("#gif-matrix").replaceWith(img);}
 if(T.foto.src){const img=document.createElement("img");img.className="user-photo";img.src=T.foto.src;img.alt="Foto mirando un papel";$(".photo-placeholder").replaceWith(img);}
 // Repeated moving masthead text
 const marquee=document.createElement("div");marquee.className="marquee-track";marquee.innerHTML='<div class="marquee-runner">'+Array(12).fill('<span>'+T.marquee+' ✳ </span>').join("")+'</div>';
 $(".masthead").prepend(marquee);
 // Matrix rain canvas, also used in the reserved GIF window.
 function rain(canvas,opacity=1){
  const ctx=canvas.getContext("2d");let w,h,cols,drops,font=14;
  const chars="アイウエオカキクケコサシスセソタチツテトナニヌネノ012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&";
  function resize(){const r=canvas.getBoundingClientRect();w=canvas.width=Math.max(1,r.width*devicePixelRatio);h=canvas.height=Math.max(1,r.height*devicePixelRatio);cols=Math.ceil(w/(font*devicePixelRatio));drops=Array(cols).fill(1);}
  resize();window.addEventListener("resize",resize);
  function frame(){ctx.fillStyle="rgba(0,5,2,"+(canvas.id==="matrix-bg"?"0.10":"0.16")+")";ctx.fillRect(0,0,w,h);ctx.font=(font*devicePixelRatio)+"px monospace";for(let i=0;i<drops.length;i++){const ch=chars[Math.floor(Math.random()*chars.length)];ctx.fillStyle=Math.random()>.94?"#ffffff":"#39ff14";ctx.globalAlpha=opacity*(Math.random()*.55+.35);ctx.fillText(ch,i*font*devicePixelRatio,drops[i]*font*devicePixelRatio);if(drops[i]*font*devicePixelRatio>h&&Math.random()>.975)drops[i]=0;drops[i]++;}ctx.globalAlpha=1;requestAnimationFrame(frame);}
  frame();
 }
 const bg=$("#matrix-bg");rain(bg,.75);if($("#gif-matrix"))rain($("#gif-matrix"),1);
 // Reverse minion counter
 let count=Number(T.contador.inicial);const counter=$("#minion-counter");
 setInterval(()=>{count=Math.max(0,count-Number(T.contador.velocidad||1));counter.textContent=count.toLocaleString("es-ES");},1000);
 // Floating alert that changes as the visitor scrolls.
 const toast=document.createElement("div");toast.className="matrix-toast";toast.setAttribute("aria-live","polite");document.body.append(toast);
 let alertIndex=0,lastBand=-1;
 function updateToast(){const band=Math.floor((window.scrollY+window.innerHeight*.65)/Math.max(1,window.innerHeight*.8));if(band!==lastBand){lastBand=band;alertIndex=(alertIndex+1)%T.alertas.length;toast.textContent=T.alertas[alertIndex];toast.classList.remove("toast-pop");void toast.offsetWidth;toast.classList.add("toast-pop");}}
 window.addEventListener("scroll",updateToast,{passive:true});updateToast();
 // Buttons deliberately stay on the same page; clicking creates a visual overload burst.
 document.querySelectorAll(".chaos-button").forEach(btn=>btn.addEventListener("click",()=>{document.body.classList.remove("screen-burst");void document.body.offsetWidth;document.body.classList.add("screen-burst");btn.classList.add("button-hit");setTimeout(()=>btn.classList.remove("button-hit"),700);const old=toast.textContent;toast.textContent=T.alertas[Math.floor(Math.random()*T.alertas.length)];toast.classList.add("toast-pop");setTimeout(()=>{toast.textContent=old;},1100);}));
})();