async function fetchGitHubProfile() {
  const username = "Muizz-CS";
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (response.ok) {
      const data = await response.json();
      const avatarImg = document.getElementById('github-avatar');
      if (avatarImg) {
        avatarImg.src = data.avatar_url;
      }
    }
  } catch (error) {
    console.error("Error accessing GitHub API:", error);
  }
}

function initCustomCursor() {
  const follower = document.getElementById('cursor-follower');
  const dot = document.getElementById('cursor-dot');
  
  if (!follower || !dot) return;

  let mouseX = 0, mouseY = 0; 
  let followerX = 0, followerY = 0; 

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  });

  function renderCursorFrame() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
    requestAnimationFrame(renderCursorFrame);
  }
  requestAnimationFrame(renderCursorFrame);

  const interactiveTargets = document.querySelectorAll('a, button, .btn, .project-card, .skill-card');
  
  interactiveTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
      follower.classList.add('cursor-hover-active');
      dot.classList.add('dot-hover-active');
    });
    
    target.addEventListener('mouseleave', () => {
      follower.classList.remove('cursor-hover-active');
      dot.classList.remove('dot-hover-active');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  fetchGitHubProfile();
  initCustomCursor();
});