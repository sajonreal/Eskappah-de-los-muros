(() => {
  const T = window.ESKAPPAH_TEXTOS;
  if (!T) { document.getElementById("page").textContent = "ERROR: TEXTOS.JS NO DISPONIBLE"; return; }
  const el = (tag, cls, html) => '<' + tag + (cls ? ' class="' + cls + '"' : '') + '>' + html + '</' + tag + '>';
  const kicker = (n) => el("div","section-no",n);
  const section = (n, body, extra="") => '<section class="screen" data-index="' + n + '" ' + extra + '>' + body + '</section>';
  const card = (c) => '<article class="data-card"><span class="card-code">' + c[0] + '</span><h3>' + c[1] + '</h3><p>' + c[2] + '</p><div class="card-status">' + (c[3] || "") + '</div></article>';
  document.getElementById("top-message").textContent = T.aviso;
  document.getElementById("top-status").textContent = T.estado;
  document.getElementById("brand").textContent = T.marca;
  document.querySelector(".system-readout").textContent = T.sistema;
  document.querySelector(".site-footer span:nth-child(2)").textContent = T.pieEstado;
  document.querySelector(".site-footer span:nth-child(3)").textContent = T.pieCopyright;
  document.getElementById("footer-brand").textContent = T.cierre.pie;
  const hero = '<div class="hero-copy"><div class="eyebrow">' + T.hero.codigo + '</div><h1>' + T.hero.titulo.replace("MINION.","<em>MINION.</em>") + '</h1><p class="lead">' + T.hero.texto + '</p><div class="hero-highlight">' + T.hero.destacado + '</div></div><div class="hero-stamp">' + T.hero.sello + '<strong>'+T.codigoHero+'</strong></div><div class="micro">' + T.hero.pie + '</div>';
  let html = section("00",hero);
  html += section("01",kicker(T.intro.numero) + el("h2","section-title",T.intro.titulo) + el("p","section-copy",T.intro.texto) + el("p","section-remate",T.intro.remate));
  html += section("02",'<div class="manifesto"><div class="section-no">' + T.manifiesto.numero + '</div><h2>' + T.manifiesto.titulo + '</h2><p>' + T.manifiesto.texto + '</p></div>');
  html += section("03",kicker(T.sintomas.numero) + el("h2","section-title",T.sintomas.titulo) + el("p","section-copy",T.sintomas.intro) + '<div class="grid">' + T.sintomas.tarjetas.map(card).join("") + '</div>');
  html += section("04",kicker(T.jupiter.numero) + el("h2","section-title",T.jupiter.titulo) + el("p","section-copy",T.jupiter.texto) + el("p","section-remate",T.jupiter.remate) + '<div class="phase-list">' + T.jupiter.fases.map(x=>'<article class="phase"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("") + '</div><div class="quote"><span class="card-code">'+T.jupiter.autor+'</span><p>«'+T.jupiter.cita+'»</p></div>');
  html += section("05",kicker(T.mateo.numero) + '<div class="profile"><div class="portrait">'+T.retrato+'<br><strong>M.O.A.</strong></div><div><h2 class="section-title">'+T.mateo.titulo+'</h2><p class="section-copy">'+T.mateo.texto+'</p><p class="section-remate">'+T.mateo.remate+'</p><div class="hero-highlight">'+T.mateo.logro+'<br>'+T.mateo.pie+'</div></div></div>');
  html += section("06",kicker(T.jerarquia.numero) + el("h2","section-title",T.jerarquia.titulo) + '<div class="levels">'+T.jerarquia.niveles.map(x=>'<article class="level-card"><span class="card-code">'+x[0]+'</span><b>'+x[1]+'</b><p>'+x[2]+'</p></article>').join("")+'</div><div class="grid">'+T.jerarquia.tacticas.map(card).join("")+'</div>');
  html += section("07",kicker(T.numeros.numero) + el("h2","section-title",T.numeros.titulo) + '<div class="stats">'+T.numeros.stats.map(x=>'<div class="stat"><strong>'+x[0]+'</strong><span>'+x[1]+'</span></div>').join("")+'</div>');
  html += section("08",kicker(T.finsemana.numero) + el("h2","section-title",T.finsemana.titulo) + el("p","section-copy",T.finsemana.texto) + '<div class="pay-slip"><span class="card-code">'+T.finsemana.nomina+'</span><strong>'+T.finsemana.pago+'</strong><small>'+T.finsemana.concepto+'</small></div><div class="quote"><span class="card-code">'+T.codigoCanino+'</span><p>'+T.finsemana.perroTitulo+'</p><small>'+T.finsemana.perro+'</small></div>');
  html += section("09",kicker(T.astronauta.numero) + el("h2","section-title",T.astronauta.titulo) + el("p","section-copy",T.astronauta.intro) + '<div class="ritual-grid">'+T.astronauta.requisitos.map(x=>'<article class="ritual-card"><span class="card-code">'+x[0]+'</span><h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="card-status">'+x[3]+'</div></article>').join("")+'</div><div class="quote"><span class="card-code">'+T.astronauta.autor+'</span><p>«'+T.astronauta.cita+'»</p></div>');
  html += section("10",kicker(T.gimnasio.numero) + el("h2","section-title",T.gimnasio.titulo) + el("p","section-copy",T.gimnasio.texto) + el("p","section-remate",T.gimnasio.detalle));
  html += section("11",'<div class="closing"><div class="section-no">'+T.cierre.numero+'</div><h2>'+T.cierre.titulo+'</h2><p>'+T.cierre.texto+'</p><div class="section-remate">'+T.cierre.sello+'</div></div>');
  document.getElementById("page").innerHTML = html;
})();