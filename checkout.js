const checkoutLinks = window.ELEVANTA_CHECKOUT_LINKS || {};
const checkoutButtons = [...document.querySelectorAll('button[data-checkout]')];
const unavailableButtons = [];

checkoutButtons.forEach(button => {
  const link = checkoutLinks[button.dataset.checkout];
  let checkoutUrl;

  try {
    checkoutUrl = new URL(link);
  } catch {
    button.disabled = true;
    unavailableButtons.push(button);
    return;
  }

  if (checkoutUrl.protocol !== 'https:' || checkoutUrl.hostname !== 'buy.stripe.com' || !checkoutUrl.pathname.slice(1)) {
    console.error(`Invalid Stripe Payment Link configured for ${button.dataset.checkout}.`);
    button.disabled = true;
    unavailableButtons.push(button);
    return;
  }

  button.disabled = false;
  button.addEventListener('click', () => window.location.assign(checkoutUrl.href));
});

const checkoutStatus = document.getElementById('checkoutStatus');
if (unavailableButtons.length === 0) {
  checkoutStatus.hidden = true;
} else {
  checkoutStatus.textContent = 'Some Buy buttons are disabled until their Stripe Payment Links are configured.';
}
