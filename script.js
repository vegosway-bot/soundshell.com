
document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple contact form feedback
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    status.textContent = 'Thank you! Your message has been submitted.';
    form.reset();
  });

  // Simulated embedded checkout buttons (Stripe, PayPal, Coinbase Commerce)
  const stripeBtn = document.querySelectorAll('.stripe-btn');
  const paypalBtn = document.querySelectorAll('.paypal-btn');
  const cryptoBtn = document.querySelectorAll('.crypto-btn');

  stripeBtn.forEach(btn=>btn.addEventListener('click',()=>{
    alert('Redirecting to Stripe Checkout (test mode).');
  }));
  paypalBtn.forEach(btn=>btn.addEventListener('click',()=>{
    alert('Redirecting to PayPal Checkout (test mode).');
  }));
  cryptoBtn.forEach(btn=>btn.addEventListener('click',()=>{
    alert('Redirecting to Coinbase Commerce (test mode).');
  }));
});
