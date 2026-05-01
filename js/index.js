const bgLayer = document.querySelector('.bg-layer');

if (bgLayer) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY * 0.08;
    bgLayer.style.transform = `scale(1.03) translateY(${y}px)`;
  });
}
