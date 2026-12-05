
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

// Nikah countdown - Indian Standard Time

const nikahDate = new Date(
  "2026-12-27T12:30:00+05:30"
).getTime();

function updateNikahCountdown() {

  const now = Date.now();
  const difference = nikahDate - now;

  if (difference <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });

    document.getElementById("countdown-message")
      .textContent = "Alhamdulillah! The Nikah day has arrived.";

    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateNikahCountdown();
setInterval(updateNikahCountdown, 1000);

// WhatsApp invitation sharing

function shareInvitation() {

  const message =
    "Assalamu Alaikum!\n\n" +
    "You are cordially invited to the Nikah of\n" +
    "G. Anuwar Malik & B. Heena Kousar.\n\n" +
    "Nikah: 27 December 2026, 12:30 PM\n" +
    "Walima: 28 December 2026, 1:30 PM\n\n" +
    "We look forward to your presence.\n\n" +
    window.location.href;

  const whatsappURL =
    "https://wa.me/?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
}
