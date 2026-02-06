// Small interaction: fade-in reveal using IntersectionObserver
document.addEventListener('DOMContentLoaded',function(){
  // set year
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if(el) el.textContent = y;

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    });
  },{threshold:0.12});

  document.querySelectorAll('.reveal').forEach(n=>observer.observe(n));

  // subtle decorative shimmer on the logo
  const logo = document.querySelector('.logo');
  if(logo){
    logo.addEventListener('mouseenter', ()=> logo.style.transform = 'scale(1.02)');
    logo.addEventListener('mouseleave', ()=> logo.style.transform = 'none');
  }
});