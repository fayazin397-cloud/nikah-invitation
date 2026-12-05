
// Islamic Nikah Invitation Website

document.addEventListener("DOMContentLoaded", () => {

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Scroll reveal animation
  const sections = document.querySelectorAll("section");

  sections.forEach(section => {
    section.classList.add("reveal");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.12
  });

  sections.forEach(section => {
    observer.observe(section);
  });

  // Footer year
  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML += " © " + new Date().getFullYear();
  }

  console.log("Nikah invitation website is ready!");
});

// Share invitation
function shareInvitation() {
  if (navigator.share) {
    navigator.share({
      title: "Our Nikah Invitation",
      text: "You are warmly invited to celebrate our Nikah!",
      url: window.location.href
    });
  } else {
    navigator.clipboard.writeText(window.location.href)
      .then(() => alert("Invitation link copied!"));
  }
}
