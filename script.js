document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.waypoint__text, .waypoint__media, .host__text, .host__photo, .reviews__score, .reviews__bars');
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
});
