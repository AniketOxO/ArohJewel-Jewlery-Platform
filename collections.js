// Simple interactions for the collections page: reveal on scroll + small motif animations
document.addEventListener('DOMContentLoaded', function(){
  // year
  const y = new Date().getFullYear(); const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = y;

  // reveal observer
  const obs = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); obs.unobserve(e.target);} }); }, {threshold:0.12});
  document.querySelectorAll('.reveal').forEach(n=>obs.observe(n));

  // animate crowns with slight random delays
  document.querySelectorAll('.crown').forEach((c,i)=>{
    c.style.animationDelay = (Math.random()*2)+'s';
  });

  // click handler for category cards (placeholder)
  document.querySelectorAll('.category-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const slug = card.dataset.slug || 'collection';
      // navigate to category page if exists, otherwise smooth scroll top (placeholder)
      window.location.href = '#'+slug;
    });
  });
});