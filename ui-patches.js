(() => {
  window.ESKAPPAH_UNCLE_INSTAGRAM_URL = window.ESKAPPAH_UNCLE_INSTAGRAM_URL || "";
  window.ESKAPPAH_FOUNDER_OFFER_URL = window.ESKAPPAH_FOUNDER_OFFER_URL || "";
  // Audio level and chapter-track behavior, applied before script.js constructs players.
  const NativeAudio = window.Audio;
  const volumeDescriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "volume");
  window.Audio = function(src) {
    const audio = new NativeAudio(src);
    const url = String(src || "");
    const isGeneral = url.includes("fondo-general.mp3");
    const isFreedom = url.includes("fondo-libertad.mp3");
    const isChapter = url.includes("fondo-jupiter.mp3") || url.includes("fondo-4-rutas.mp3");
    if (volumeDescriptor && (isGeneral || isFreedom || isChapter)) {
      let lastRequested = 0;
      Object.defineProperty(audio, "volume", {
        configurable: true,
        get() { const current = volumeDescriptor.get.call(audio); return isGeneral ? current / 1.5 : current; },
        set(value) {
          let next = Number(value);
          if (isGeneral) next = Math.min(1, next * 1.5);
          if (isFreedom) next = Math.min(1, next * 2);
          if (Number(value) === 0) next = 0;
          if (isChapter && next < lastRequested && Number(value) !== 0) {
            const current = volumeDescriptor.get.call(audio);
            next = current <= .015 ? 0 : current * .32;
          }
          lastRequested = Number(value);
          volumeDescriptor.set.call(audio, Math.max(0, Math.min(1, next)));
        }
      });
    }
    return audio;
  };
  window.Audio.prototype = NativeAudio.prototype;
  Object.setPrototypeOf(window.Audio, NativeAudio);

  const observer = new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if (!(node instanceof Element)) continue;
      if (node.matches(".matrix-video-overlay")) {
        const video = node.querySelector("video");
        if (video && !node.querySelector(".matrix-intro-skip")) {
          const skip = document.createElement("button");
          skip.className = "matrix-intro-skip";
          skip.type = "button";
          skip.textContent = "skip, skip, skip";
          skip.addEventListener("click", () => {
            video.pause();
            video.dispatchEvent(new Event("ended"));
          });
          node.append(skip);
        }
      }
      if (node.matches(".matrix-login-toast-live") && !node.dataset.patchedBigP) node.remove();
      if (node.matches(".uncle-notice")) {
        const T = window.ESKAPPAH_TEXTOS;
        if (T && T.ui && T.ui.tio) {
          const copy = T.ui.tio;
          node.innerHTML = '<div class="uncle-notice-kicker">' + copy.codigo + '</div><div class="uncle-notice-main"><img class="uncle-notice-image" src="assets/imagen-tio-notificacion.jpg" alt=""><div class="uncle-notice-copy"><h3>' + copy.titulo + '</h3><p>' + copy.texto + '</p></div></div><div class="uncle-notice-actions"><button type="button" data-uncle-action="story">' + copy.botonHistoria + '</button><button type="button" data-uncle-action="sound">' + copy.botonSonido + '</button></div>';
          let storyClicked = false, soundClicked = false;
          const finish = () => {
            if (storyClicked && soundClicked) {
              node.classList.remove("uncle-notice-visible");
              node.classList.add("uncle-notice-exit");
              setTimeout(() => node.remove(), 400);
            }
          };
          const arrivalSound = new NativeAudio("assets/sonido-tio.mp3");
          arrivalSound.play().catch(() => {});
          node.querySelector('[data-uncle-action="story"]').addEventListener("click", () => {
            storyClicked = true;
            if (/^https:\/\//i.test(window.ESKAPPAH_UNCLE_INSTAGRAM_URL || "https://www.instagram.com/reel/Dhb57uXxMbl/?evlk=MTBhZjBybmwxMG81bw==")) window.open(window.ESKAPPAH_UNCLE_INSTAGRAM_URL, "_blank", "noopener");
            finish();
          });
          node.querySelector('[data-uncle-action="sound"]').addEventListener("click", () => {
            soundClicked = true;
            const audio = new NativeAudio("assets/sonido-tio.mp3");
            audio.play().catch(() => {});
            finish();
          });
        }
      }
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Independent Big P notification: the original listener's CSS conflict cannot hide this one.
  let patchedBigPShown = false;
  document.addEventListener("click", event => {
    if (!event.target.closest("#login-enter") || patchedBigPShown) return;
    patchedBigPShown = true;
    if (document.querySelector(".bigp-patched-toast")) return;
    const toast = document.createElement("div");
    toast.className = "bigp-patched-toast";
    toast.innerHTML = '<strong>Big P</strong><span>Pero no se supone q quieres salir de la matrix??</span>';
    document.body.append(toast);
    requestAnimationFrame(() => toast.classList.add("bigp-patched-toast-visible"));
    setTimeout(() => {
      toast.classList.remove("bigp-patched-toast-visible");
      toast.classList.add("bigp-patched-toast-exit");
      setTimeout(() => toast.remove(), 380);
    }, 4000);
  }, true);

  // The restricted clip uses the same portrait frame as the exclusive gift video.
  const pageObserver = new MutationObserver(() => {
    const page = document.getElementById("page");
    if (!page) return;
    const giftButton = page.querySelector("#exclusive-content-button");
    const frame = page.querySelector("#exclusive-content-video");
    const protocol = page.querySelector('.screen[data-index="14"]');
    if (giftButton && frame && !giftButton.dataset.restoreExclusiveBound) {
      giftButton.dataset.restoreExclusiveBound = "1";
      giftButton.addEventListener("click", () => {
        frame.pause();frame.src = "assets/contenido-exclusivo.mp4";frame.load();
        frame.hidden = false;
        page.querySelector("#definitive-product-image").hidden = true;
        frame.play().catch(() => {});
      });
    }
    if (giftButton && frame && !page.querySelector("#restricted-content-button")) {
      const button = document.createElement("button");
      button.id = "restricted-content-button";
      button.type = "button";
      button.className = "restricted-content-button";
      button.hidden = true;
      button.textContent = "visionar contenido restringido";
      giftButton.insertAdjacentElement("afterend", button);
      button.addEventListener("click", () => {
        frame.pause();
        frame.removeAttribute("src");
        frame.innerHTML = "";
        frame.src = "assets/contenido-restringido.mp4";
        frame.load();
        page.querySelector("#definitive-product-image").hidden = true;
        frame.hidden = false;
        frame.play().catch(() => {});
      });
    }
    const restricted = page.querySelector("#restricted-content-button");
    if (restricted && protocol && !protocol.dataset.restrictedObserved) {
      protocol.dataset.restrictedObserved = "1";
      const reveal = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          restricted.hidden = false;
          restricted.classList.add("restricted-content-explosion");
          reveal.disconnect();
        }
      }, { threshold: .18 });
      reveal.observe(protocol);
    }
    const founder = page.querySelector('.screen[data-index="09"]');
    if (founder && !founder.dataset.offerObserved) {
      founder.dataset.offerObserved = "1";
      let delay = null, shown = false;
      const offerObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting && !shown && !delay) {
          delay = setTimeout(() => {
            if (shown) return;
            shown = true;
            const offer = document.createElement("aside");
            offer.className = "founder-discount-offer";
            offer.innerHTML = '<div class="founder-discount-copy"><strong>DESCUENTO</strong><span>just for you ♥</span><button type="button">vaya chollo!</button></div><div class="founder-discount-timer">05:00</div>';
            document.body.append(offer);
            requestAnimationFrame(() => offer.classList.add("founder-discount-visible"));
            let seconds = 300;
            const timer = offer.querySelector(".founder-discount-timer");
            const countdown = setInterval(() => {
              seconds--;
              timer.textContent = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
              if (seconds <= 0) { clearInterval(countdown); offer.remove(); }
            }, 1000);
            offer.querySelector("button").addEventListener("click", () => {
              if (/^https:\/\//i.test(window.ESKAPPAH_FOUNDER_OFFER_URL || "https://www.hentai.com")) window.open(window.ESKAPPAH_FOUNDER_OFFER_URL, "_blank", "noopener");
              clearInterval(countdown);
              offer.remove();
            });
          }, 23000);
        } else if (!entry.isIntersecting && delay && !shown) {
          clearTimeout(delay);
          delay = null;
        }
      }), { threshold: .2 });
      offerObserver.observe(founder);
    }
  });
  pageObserver.observe(document.documentElement, { childList: true, subtree: true });
})();
