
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


// English, Kannada and Urdu language selector

const translations = {
  en: {
    invitation: "You Are Invited",
    families: "Two Families, One Celebration",
    events: "Our Wedding Celebrations",
    nikah: "The Nikah",
    walima: "Walima / Reception",
    venue: "Find Our Venues",
    dua: "Our Dua",
    closing: "Thank You"
  },

  kn: {
    invitation: "ನಿಮಗೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ",
    families: "ಎರಡು ಕುಟುಂಬಗಳು, ಒಂದು ಸಂಭ್ರಮ",
    events: "ನಮ್ಮ ವಿವಾಹ ಸಂಭ್ರಮ",
    nikah: "ನಿಕಾಹ್ ಸಮಾರಂಭ",
    walima: "ವಲೀಮಾ / ಆರತಕ್ಷತೆ",
    venue: "ವಿವಾಹ ಸ್ಥಳಗಳು",
    dua: "ನಮ್ಮ ಪ್ರಾರ್ಥನೆ",
    closing: "ಧನ್ಯವಾದಗಳು"
  },

  ur: {
    invitation: "آپ کو دعوت دی جاتی ہے",
    families: "دو خاندان، ایک خوشی",
    events: "ہماری شادی کی تقریبات",
    nikah: "نکاح کی تقریب",
    walima: "ولیمہ / استقبالیہ",
    venue: "تقریبات کے مقامات",
    dua: "ہماری دعا",
    closing: "شکریہ"
  }
};


function changeLanguage(language) {
  const t = translations[language];

  if (!t) return;

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };

  setText("#invitation h2", t.invitation);
  setText("#families h2", t.families);
  setText("#events h2", t.events);

  const eventCards = document.querySelectorAll(
    "#events .event-card"
  );

  if (eventCards[1]) {
    eventCards[1].querySelector("h3").textContent = t.nikah;
  }

  if (eventCards[2]) {
    eventCards[2].querySelector("h3").textContent = t.walima;
  }

  setText("#location h2", t.venue);
  setText("#blessings h2", t.dua);
  setText("#closing h2", t.closing);

  document.documentElement.lang = language;
  document.documentElement.dir = "ltr";
}

// Wedding RSVP WhatsApp confirmation

document.getElementById("rsvpForm")
  ?.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("guestName").value;
    const guests = document.getElementById("guestCount").value;
    const attendance = document.getElementById("attendance").value;

    const message =
      "Assalamu Alaikum!\n\n" +
      "Wedding RSVP - Anuwar Malik & Heena Kousar\n\n" +
      "Guest Name: " + name + "\n" +
      "Number of Guests: " + guests + "\n" +
      "Attendance: " + attendance + "\n\n" +
      "JazakAllah Khair!";

    // Replace with the family's WhatsApp number
    const phone = "91XXXXXXXXXX";

    const url =
      "https://wa.me/" + phone +
      "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
  });
