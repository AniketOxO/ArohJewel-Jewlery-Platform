// Simple form validation and simulated submit
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  const clearBtn = document.getElementById('clearForm');
  const feedback = document.getElementById('formFeedback');
  const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

  function showFeedback(msg, ok=true){
    feedback.hidden = false;
    feedback.textContent = msg;
    feedback.style.background = ok ? '#eef6ee' : '#fbeaea';
    feedback.style.color = ok ? '#2f5130' : '#6b2a2a';
  }

  clearBtn.addEventListener('click', ()=>{
    form.reset(); feedback.hidden=true;
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name').toString().trim();
    const email = fd.get('email').toString().trim();
    const message = fd.get('message').toString().trim();

    if(!name || !email || !message){
      showFeedback('Please complete the required fields.', false);
      return;
    }

    // simulate network
    showFeedback('Sending…', true);
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    setTimeout(()=>{
      submitBtn.disabled = false;
      form.reset();
      showFeedback('Thank you — your enquiry has been sent. We will reply within 2 business days.', true);
    }, 1200);
  });
});
