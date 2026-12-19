const reviews = document.querySelector('#reviews-casa');
const controls = document.querySelector('.review-nav');
const [previous, next] = controls.querySelectorAll('button');

function updateControls() {
  const last = reviews.scrollWidth - reviews.clientWidth;
  controls.hidden = last <= 1;
  previous.disabled = reviews.scrollLeft <= 1;
  next.disabled = reviews.scrollLeft >= last - 1;
}

function moveReview(direction) {
  const step = reviews.children[1].offsetLeft - reviews.children[0].offsetLeft;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  reviews.scrollBy({ left: direction * step, behavior: reducedMotion ? 'auto' : 'smooth' });
}

previous.addEventListener('click', () => moveReview(-1));
next.addEventListener('click', () => moveReview(1));
reviews.addEventListener('scroll', updateControls, { passive: true });
new ResizeObserver(updateControls).observe(reviews);
updateControls();
