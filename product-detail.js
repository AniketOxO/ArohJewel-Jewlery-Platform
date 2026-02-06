// Simple add-to-cart and buy interactions
document.addEventListener('DOMContentLoaded', function(){
  const addBtn = document.getElementById('addToCart');
  const buyBtn = document.getElementById('buyNow');
  const toast = document.getElementById('cartToast');
  const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

  function showToast(msg){
    toast.textContent = msg; toast.hidden = false; toast.style.opacity = 1;
    setTimeout(()=>{toast.style.opacity = 0; setTimeout(()=> toast.hidden = true, 400)}, 2100);
  }

  if(addBtn){
    addBtn.addEventListener('click', ()=>{
      // Use global cart API
      if(window._adornCart){
        window._adornCart.add({id:'AD-LOK-001',name:'Rose Gold Locket',price:1250});
        showToast('Added to cart');
        addBtn.disabled = true; setTimeout(()=> addBtn.disabled = false, 900);
      }
    });
  }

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
});