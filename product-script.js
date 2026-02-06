// particles + simple add to cart feedback
(function(){
  function initParticles(){
    const canvas = document.getElementById('particles');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];

    function resize(){
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    function create(){
      for(let i=0;i<40;i++){
        particles.push({x:Math.random()*w,y:Math.random()*h, vx:(Math.random()-0.5)*0.25, vy:(Math.random()-0.3)*0.2, r:Math.random()*2.6+0.6, alpha:Math.random()*0.8+0.2});
      }
    }
    create();

    function draw(){
      ctx.clearRect(0,0,w,h);
      particles.forEach(p=>{
        p.x += p.vx;
        p.y += p.vy;
        if(p.x> w+20) p.x = -20;
        if(p.x< -20) p.x = w+20;
        if(p.y> h+20) p.y = -20;

        ctx.beginPath();
        ctx.fillStyle = 'rgba(217,179,122,'+ (p.alpha*0.9) +')';
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  function setupAddToCart(){
    const btn = document.getElementById('addToCart');
    const buyBtn = document.getElementById('buyNow');
    const modal = document.getElementById('engraveModal');
    const engraveInput = document.getElementById('engraveText');
    const charcount = document.getElementById('charcount');
    const confirm = document.getElementById('confirmAdd');
    const cancel = document.getElementById('cancelModal');
    if(!btn || !modal) return;

    function openModal(){
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
      if(engraveInput) engraveInput.focus();
    }

    function closeModal(){
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden','true');
      btn.focus();
    }

    btn.addEventListener('click', ()=>{
      openModal();
    });

    if(buyBtn){
      buyBtn.addEventListener('click', ()=>{
        // Add to cart and open slider
        if(window._adornCart){
          window._adornCart.add({id:'AD-LOK-001',name:'Rose Gold Locket',price:1250});
          if(window.openCartDrawer){ window.openCartDrawer(); }
          else if(typeof openCartDrawer==='function'){ openCartDrawer(); }
        }
      });
    }

    if(engraveInput){
      engraveInput.addEventListener('input', ()=>{
        const len = engraveInput.value.length;
        if(charcount) charcount.textContent = len + ' / ' + engraveInput.maxLength;
      });
    }

    if(cancel){
      cancel.addEventListener('click', ()=> closeModal());
    }

    if(confirm){
      confirm.addEventListener('click', ()=>{
        confirm.disabled = true;
        const text = engraveInput ? engraveInput.value.trim() : '';
        confirm.textContent = 'Adding...';
        setTimeout(()=>{
          // Add to cart using global cart API
          if(window._adornCart){
            window._adornCart.add({
              id: 'AD-LOK-001',
              name: 'Rose Gold Locket',
              price: 1250,
              engraving: text || undefined
            });
          }
          closeModal();
          confirm.disabled = false;
          confirm.textContent = 'Add & Checkout';
          btn.disabled = true;
          const orig = btn.textContent;
          btn.textContent = text ? 'Added — Engraved' : 'Added ✓';
          btn.style.transform = 'scale(0.98)';
          setTimeout(()=>{btn.disabled=false;btn.textContent = orig;btn.style.transform='none'},1700);
        },900);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', ()=>{initParticles();setupAddToCart();});
})();