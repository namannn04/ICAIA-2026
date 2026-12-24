const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('top-20');
    navLinks.classList.toggle('bg-theme');
    navLinks.classList.toggle('top-[-619px]');
  });
}

const demo = document.getElementById('demo');
if (demo) {
  const countDownDate = new Date("Nov 18, 2027 09:00:00").getTime();
  const x = setInterval(function () {
    const now = new Date().getTime();
    const distance = countDownDate - now;
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    if (distance < 0) {
      clearInterval(x);
      demo.innerHTML = "0 D : 0 H : 0 M : 0 S";
      return;
    }
    demo.innerHTML = days + " D : " + hours + " H : " + minutes + " M : " + seconds + " S";
  }, 1000);
}