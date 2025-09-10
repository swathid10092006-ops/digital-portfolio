<script>
  // 1. Smooth Scrolling for Nav Links
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const section = document.getElementById(targetId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 2. Typing Animation for Header Subtitle
  const subtitle = document.querySelector('header p');
  const roles = ["Software Developer", "Full Stack Engineer", "Open Source Contributor"];
  let index = 0;
  let charIndex = 0;

  function typeEffect() {
    if (index >= roles.length) index = 0;
    subtitle.textContent = roles[index].substring(0, charIndex);
    charIndex++;
    if (charIndex > roles[index].length) {
      charIndex = 0;
      index++;
      setTimeout(typeEffect, 1000); // pause before next word
    } else {
      setTimeout(typeEffect, 100);
    }
  }

  window.addEventListener("DOMContentLoaded", typeEffect);

  // 3. Dark Mode Toggle
  const toggleButton = document.createElement("button");
  toggleButton.innerText = "Toggle Theme";
  toggleButton.style.position = "fixed";
  toggleButton.style.bottom = "20px";
  toggleButton.style.right = "20px";
  toggleButton.style.padding = "10px 15px";
  toggleButton.style.border = "none";
  toggleButton.style.backgroundColor = "#333";
  toggleButton.style.color = "#fff";
  toggleButton.style.borderRadius = "5px";
  toggleButton.style.cursor = "pointer";
  document.body.appendChild(toggleButton);

  toggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });

</script>