const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

sections.forEach(section => observer.observe(section));

const activeLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const currentPosition = window.scrollY + window.innerHeight / 3;
  sections.forEach(section => {
    if (section.offsetTop <= currentPosition && section.offsetTop + section.offsetHeight > currentPosition) {
      activeLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-links a[href="#${section.id}"]`);
      activeLink?.classList.add('active');
    }
  });
});
