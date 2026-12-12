function calculate(principal, rate, years) {
  const p = Number(principal);
  const r = Number(rate);
  const t = Number(years);

  if (Number.isNaN(p) || Number.isNaN(r) || Number.isNaN(t) || p <= 0 || r < 0 || t <= 0) {
    return 0;
  }

  return Number(((p * r * t) / 100).toFixed(2));
}

function compute() {
  const principalEl = document.getElementById('principal');
  const rateEl = document.getElementById('rate');
  const yearsEl = document.getElementById('years');
  const resultEl = document.getElementById('result');

  if (!principalEl || !rateEl || !yearsEl || !resultEl) {
    return;
  }

  const principal = parseFloat(principalEl.value);
  const rate = parseFloat(rateEl.value);
  const years = parseFloat(yearsEl.value);

  if (Number.isNaN(principal) || principal <= 0) {
    alert('Enter a positive number for the principal amount.');
    principalEl.focus();
    return;
  }

  if (Number.isNaN(rate) || rate < 0) {
    alert('Enter a valid non-negative interest rate.');
    rateEl.focus();
    return;
  }

  if (Number.isNaN(years) || years <= 0) {
    alert('Enter a positive number of years.');
    yearsEl.focus();
    return;
  }

  const interest = calculate(principal, rate, years);
  const amount = Number((principal + interest).toFixed(2));
  const targetYear = new Date().getFullYear() + Math.floor(years);

  resultEl.innerHTML =
    `If you deposit <mark>$${principal}</mark>,<br>` +
    `at an interest rate of <mark>${rate}%</mark>.<br>` +
    `You will receive an interest of <mark>$${interest}</mark>,<br>` +
    `for a total amount of <mark>$${amount}</mark> in the year <mark>${targetYear}</mark>.`;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculate, compute };
}
