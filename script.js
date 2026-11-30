document.querySelectorAll('a[href^="#"]').forEach(link=>{link.addEventListener('click',event=>{const target=document.querySelector(link.getAttribute('href'));if(target){event.preventDefault();target.scrollIntoView({behavior:'smooth'});}})});
const revealButton=document.getElementById('reveal');
const revealResult=document.getElementById('revealResult');
revealButton?.addEventListener('click',()=>{revealResult.classList.add('visible');revealButton.textContent='EXPEDIENTE DESCLASIFICADO ✓';revealButton.disabled=true;revealResult.scrollIntoView({behavior:'smooth',block:'center'});});
const counters=document.querySelectorAll('[data-count]');
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target;const target=Number(el.dataset.count);if(!Number.isFinite(target)){el.textContent='∞';observer.unobserve(el);return;}let start=0;const duration=900;const begin=performance.now();function tick(now){const progress=Math.min((now-begin)/duration,1);el.textContent=Math.floor(target*progress).toLocaleString('es-ES');if(progress<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);observer.unobserve(el);});},{threshold:.6});
counters.forEach(el=>observer.observe(el));

const progress=document.getElementById('scrollProgress');
function updateProgress(){if(!progress)return;const max=document.documentElement.scrollHeight-window.innerHeight;const value=max>0?(window.scrollY/max)*100:0;progress.style.width=value+'%';}
window.addEventListener('scroll',updateProgress,{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();
