(() => {
  const clock = document.getElementById('footer-clock');
  const year = document.getElementById('copyright-year');
  if (!clock || !year) return;
  function updateClock() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = `${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;
    year.textContent = now.getFullYear();
  }
  updateClock();
  setInterval(updateClock, 1000);
})();
