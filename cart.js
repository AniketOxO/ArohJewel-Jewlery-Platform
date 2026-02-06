// Cart manager used across pages: updates header count, shows simple cart drawer
(function(){
  function readCart(){ try{ return JSON.parse(localStorage.getItem('cart')||'[]'); }catch(e){ return []; } }
  function writeCart(c){ localStorage.setItem('cart', JSON.stringify(c)); }

  function updateCount(){
    const countEl = document.getElementById('cartCount');
    const cart = readCart();
    if(countEl) countEl.textContent = cart.length;
  }

  // Shadow root portal for cart to isolate from page CSS
  let cartShadowRoot = null;
  function openCartDrawer(){
    // If portal not present, create one and attach shadow DOM
    let portal = document.getElementById('cartPortal');
    if(!portal){
      portal = document.createElement('div');
      portal.id = 'cartPortal';
      // keep portal out of normal flow
      portal.style.cssText = 'all: initial; position: fixed; inset: 0; pointer-events: none; z-index: 99998;';
      document.documentElement.appendChild(portal);
      const shadow = portal.attachShadow({mode:'open'});
      cartShadowRoot = shadow;
      // minimal shadow styles for backdrop + drawer
      shadow.innerHTML = `
        <style>
          :host{all:initial}
          .backdrop{position:fixed;inset:0;background:rgba(30,20,10,0.22);opacity:0;pointer-events:none;transition:opacity .35s ease;z-index:1}
          .drawer{position:fixed;top:0;right:0;bottom:0;width:340px;max-width:96vw;background:#fff;border-radius:0 0 0 18px;box-shadow:-8px 0 48px rgba(0,0,0,0.18);padding:28px 22px 22px 22px;transform:translateX(110%);transition:transform .38s cubic-bezier(.4,.7,.3,1);display:flex;flex-direction:column;z-index:2}
          .drawer.open{transform:translateX(0)}
          .backdrop.open{opacity:1;pointer-events:auto}
          .close{background:transparent;border:0;font-size:18px;cursor:pointer}
          .cart-item{display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px dashed rgba(0,0,0,0.06)}
          .cart-actions{display:flex;gap:8px;margin-top:12px;justify-content:flex-end}
        </style>
        <div id="sd-backdrop" class="backdrop"></div>
        <aside id="sd-drawer" class="drawer">
          <button id="sd-close" class="close">✕</button>
          <h4>Your cart</h4>
          <div id="sd-cartItems"></div>
          <div class="cart-actions"><button id="sd-checkout" class="btn-emboss primary">Checkout</button><button id="sd-empty" class="btn-ghost">Empty</button></div>
        </aside>
      `;

      // Wire shadow controls
      const sdClose = shadow.querySelector('#sd-close');
      const sdEmpty = shadow.querySelector('#sd-empty');
      const sdCheckout = shadow.querySelector('#sd-checkout');
      const sdBackdrop = shadow.querySelector('#sd-backdrop');
      sdClose.addEventListener('click', closeCartDrawer);
      sdBackdrop.addEventListener('click', closeCartDrawer);
      sdEmpty.addEventListener('click', ()=>{ writeCart([]); updateCount(); renderItems(); });
      sdCheckout.addEventListener('click', ()=>{ window.location.href='collections.html#checkout'; });
      document.addEventListener('keydown', escListener);
    }

    // show and render
    renderItems();
    if(cartShadowRoot){
      const sdDrawer = cartShadowRoot.querySelector('#sd-drawer');
      const sdBackdrop = cartShadowRoot.querySelector('#sd-backdrop');
      if(sdDrawer) sdDrawer.classList.add('open');
      if(sdBackdrop) sdBackdrop.classList.add('open');
    }
  }

  function closeCartDrawer(){
    if(cartShadowRoot){
      const sdDrawer = cartShadowRoot.querySelector('#sd-drawer');
      const sdBackdrop = cartShadowRoot.querySelector('#sd-backdrop');
      if(sdDrawer) sdDrawer.classList.remove('open');
      if(sdBackdrop) sdBackdrop.classList.remove('open');
    }
  }

  function escListener(e){
    if(e.key==='Escape') closeCartDrawer();
  }

  function renderItems(){
    // support shadow DOM item container (sd-cartItems) or fallback to light DOM
    const itemsEl = (cartShadowRoot && cartShadowRoot.querySelector('#sd-cartItems')) || document.getElementById('cartItems');
    const cart = readCart();
    if(!itemsEl) return;
    if(cart.length===0){ itemsEl.innerHTML = '<p>Your cart is empty</p>'; return; }
    itemsEl.innerHTML = cart.map((it,idx)=>`<div class="cart-item"><strong>${it.name}</strong><div>${it.size? 'Size: '+it.size : ''}${it.engraving? '<div class="engrave">Engraving: '+it.engraving+'</div>' : ''}</div><div class="cart-meta">$${it.price}</div></div>`).join('');
  }

  document.addEventListener('DOMContentLoaded', function(){
    updateCount();
    document.addEventListener('cart:update', updateCount);
    const btn = document.getElementById('cartButton');
    if(btn) btn.addEventListener('click', openCartDrawer);
  });

  // Expose API
  window._adornCart = {
    add(item){ const c=readCart(); c.push(item); writeCart(c); updateCount(); document.dispatchEvent(new Event('cart:update')); },
    clear(){ writeCart([]); updateCount(); document.dispatchEvent(new Event('cart:update')); },
    get:readCart
  };
  window.openCartDrawer = openCartDrawer;
})();
