// Smooth navigation between screens
function navigateTo(targetId) {
  // Remove active class from all screens & nav links
  document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));

  // Activate target screen
  const target = document.querySelector(targetId);
  if (target) {
    target.classList.add('active');
    
    // Highlight nav link
    document.querySelector(`.nav-link[href="${targetId}"]`)?.classList.add('active');
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Nav link click handling
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.getAttribute('href');
    navigateTo(target);
  });
});

// Hamburger toggle
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('.nav-menu').classList.toggle('active');
});

// Auto-close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.remove('active');
  });
});

// Optional: Add parallax/entrance animations on scroll (advanced)