const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.classList.toggle('open',open);menuToggle.setAttribute('aria-expanded',open);});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

// Reveal sections as they enter the viewport.
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

// Animated role text.
const roles=['digital experiences.','responsive websites.','interactive interfaces.','ideas into reality.'];
const roleEl=document.getElementById('roleText');let roleIndex=0,charIndex=0,deleting=false;
function typeRole(){const word=roles[roleIndex];roleEl.textContent=word.slice(0,charIndex);if(!deleting&&charIndex<word.length){charIndex++;setTimeout(typeRole,75);}else if(!deleting){deleting=true;setTimeout(typeRole,1450);}else if(charIndex>0){charIndex--;setTimeout(typeRole,35);}else{deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,300);}}
typeRole();

// Gentle 3D tilt on pointer devices; disabled on touch screens.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-3px)`;});
  card.addEventListener('mouseleave',()=>card.style.transform='');
 });
 document.addEventListener('mousemove',e=>{const glow=document.querySelector('.cursor-glow');glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';});
}

// Scroll progress and active navigation.
const progress=document.getElementById('progressBar');
const sections=[...document.querySelectorAll('main section[id]')];
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';let current='home';sections.forEach(s=>{if(scrollY>=s.offsetTop-150)current=s.id;});document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current));}
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.getElementById('year').textContent=new Date().getFullYear();


// Add a brief entrance shimmer to the hero portrait.
const portraitCard=document.querySelector('.image-card');
if(portraitCard){
  portraitCard.animate(
    [{opacity:0,filter:'blur(8px)',transform:'translateY(18px) scale(.97)'},{opacity:1,filter:'blur(0)',transform:'translateY(0) scale(1)'}],
    {duration:1100,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}
  );
}

// Subtle pointer ripple on primary buttons (mouse and touch).
document.querySelectorAll('.button,.nav-cta').forEach(el=>{
  el.addEventListener('pointerdown',e=>{
    const rect=el.getBoundingClientRect();
    const ripple=document.createElement('span');
    ripple.className='tap-ripple';
    ripple.style.left=(e.clientX-rect.left)+'px';
    ripple.style.top=(e.clientY-rect.top)+'px';
    el.appendChild(ripple);
    setTimeout(()=>ripple.remove(),650);
  });
});
