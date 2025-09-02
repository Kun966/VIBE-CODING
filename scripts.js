// Format currency
const fmtKES = n => `KES ${n.toLocaleString()}`;

// Calculator
function calc() {
  const v = id => Number(document.getElementById(id).value) || 0;
  const subtotal = v('p-maize')*v('q-maize') + v('p-sorghum')*v('q-sorghum') + v('p-beans')*v('q-beans') + v('p-oil')*v('q-oil');
  const afterDiscount = subtotal * (1 - v('discount')/100);
  const sell = afterDiscount * (1 + v('margin')/100);
  document.getElementById('subtotal').textContent = fmtKES(subtotal);
  document.getElementById('afterDiscount').textContent = fmtKES(afterDiscount);
  document.getElementById('sell').textContent = fmtKES(sell);
}

function resetCalc() {
  document.getElementById('p-maize').value = 110;
  document.getElementById('q-maize').value = 50;
  document.getElementById('p-sorghum').value = 100;
  document.getElementById('q-sorghum').value = 30;
  document.getElementById('p-beans').value = 150;
  document.getElementById('q-beans').value = 20;
  document.getElementById('p-oil').value = 4500;
  document.getElementById('q-oil').value = 5;
  document.getElementById('discount').value = 5;
  document.getElementById('margin').value = 15;
  calc();
}

document.getElementById('calcBtn').addEventListener('click', calc);
document.getElementById('resetBtn').addEventListener('click', resetCalc);

// Contact form
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('formStatus').textContent = "Message saved locally (no backend connected).";
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();
