document.addEventListener("DOMContentLoaded", () => {
  console.log("JobPal loaded.");

  // 1. Path routing protection
  const path = window.location.pathname;
  const isProfilePage = path.endsWith('profile.html');
  const isLandingPage = path.endsWith('index.html') || path === '/' || path.endsWith('/');
  const isPublicDoc = path.endsWith('about.html') || path.endsWith('help.html') || path.endsWith('terms.html');
  const hasProfile = Store.hasProfile();
  
  if (!hasProfile) {
    // If not logged in, only allow landing, profile, or public docs
    if (!isProfilePage && !isLandingPage && !isPublicDoc) {
      window.location.href = 'index.html';
    }
    
    // Hide sidebar visually if not logged in
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) sidebar.style.display = 'none';
    const mainContent = document.querySelector('.main-content');
    if (mainContent) mainContent.style.marginLeft = '0';
  } else {
    // If logged in, skip the landing page
    if (isLandingPage) {
      window.location.href = 'dashboard.html';
    }
  }

  // 2. Active Navigation highlighting
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (path.endsWith(href)) {
      link.classList.add('active');
    }
  });

  // 3. Setup standard Navbar rendering dynamically if we want to share across pages easily.
  // Instead of copy-pasting HTML sidebar into every file, we could inject it here
  // But for this mockup, we'll assume it's hardcoded in the HTML files.
});
