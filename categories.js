// categories.js — render category pages dynamically from data/products.json
document.addEventListener('DOMContentLoaded', async function(){
  const container = document.getElementById('categoryList');
  if(!container) return;
  try{
    const res = await fetch('data/products.json');
    const products = await res.json();
    const category = container.dataset.category; // e.g. 'rings'
    const filtered = products.filter(p=>p.category===category);
    container.innerHTML = filtered.map((p,i)=>`
      <article class="cat-card">
        <a href="${p.slug}" class="cat-link">
          <div class="cat-photo" style="background:linear-gradient(180deg,#fff,#f9f3f2);border:6px solid rgba(217,179,122,0.08);height:260px;display:flex;align-items:center;justify-content:center;border-radius:12px">
            <div class="cat-title">${p.name}</div>
          </div>
        </a>
        <div class="cat-meta"><h3>${p.name}</h3><div class="price">$${p.price}</div></div>
        <button class="btn-add-cart" data-idx="${i}">Add to Cart</button>
      </article>
    `).join('');

    // Add to Cart button logic
    container.querySelectorAll('.btn-add-cart').forEach((btn,idx)=>{
      btn.addEventListener('click', function(){
        const prod = filtered[idx];
        if(window._adornCart && prod){
          window._adornCart.add({
            id: prod.id,
            name: prod.name,
            price: prod.price,
            size: prod.sizes && prod.sizes.length===1 ? prod.sizes[0] : undefined
          });
          btn.textContent = 'Added ✓';
          btn.disabled = true;
          setTimeout(()=>{btn.textContent='Add to Cart';btn.disabled=false;}, 1200);
        }
      });
    });
  }catch(e){ console.error(e); container.innerHTML = '<p>Unable to load products.</p>'; }
});
