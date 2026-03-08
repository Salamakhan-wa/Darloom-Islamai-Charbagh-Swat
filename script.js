// Welcome text based on language
document.addEventListener("DOMContentLoaded", () => {
  const welcome = document.getElementById("welcomeText");
  if (document.documentElement.lang === "ur") {
    welcome.textContent = "خوش  امدید";
  } else {
    welcome.textContent = "Welcome";
  }
  welcome.style.opacity = 0;
  setTimeout(() => {
    welcome.style.transition = "opacity 2s";
    welcome.style.opacity = 1;
  }, 500);
});

// Toggle menu for mobile
function toggleMenu() {
  const navbar = document.getElementById("navbar");
  if (navbar.style.display === "flex") {
    navbar.style.display = "none";
  } else {
    navbar.style.display = "flex";
    navbar.style.flexDirection = "column";
    navbar.style.alignItems = "center";
  }
}