// Reveal animations and artisan bio modal
document.addEventListener('DOMContentLoaded', function(){
  // year update
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = y;

  // reveal on scroll
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); obs.unobserve(e.target); } });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(n=>obs.observe(n));

  // artisan bio modal
  const bioModal = document.getElementById('bioModal');
  const bioName = document.getElementById('bioName');
  const bioText = document.getElementById('bioText');
  const closeBtn = document.getElementById('closeBio');

  function openBio(name, bio){
    if(!bioModal) return;
    bioName.textContent = name;
    bioText.textContent = bio;
    bioModal.classList.add('open');
    bioModal.setAttribute('aria-hidden','false');
  }

  function closeBio(){
    if(!bioModal) return;
    bioModal.classList.remove('open');
    bioModal.setAttribute('aria-hidden','true');
  }

  document.querySelectorAll('.artisan').forEach(a=>{
    a.addEventListener('click', ()=> openBio(a.dataset.name, a.dataset.bio));
    a.addEventListener('keypress', (e)=>{ if(e.key === 'Enter') openBio(a.dataset.name, a.dataset.bio); });
  });

  if(closeBtn) closeBtn.addEventListener('click', closeBio);
  if(bioModal) bioModal.addEventListener('click', (e)=>{ if(e.target === bioModal) closeBio(); });
});