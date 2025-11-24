// app.js

// 1) Enroll buttons -> WhatsApp Community
const WHATSAPP_COMM = "https://whatsapp.com/channel/0029VbB8jOX9Gv7XrH3aXv29";
document.addEventListener("click", (e)=>{
  const t = e.target;
  if(t.closest && t.closest(".enroll-btn")){
    window.open(WHATSAPP_COMM, "_blank");
  }
});

// 2) Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if(navToggle){
  navToggle.addEventListener("click", ()=>{
    const expanded = navToggle.getAttribute("aria-expanded")==="true";
    navToggle.setAttribute("aria-expanded", (!expanded).toString());
    
    if(navLinks.style.display === "flex"){
      navLinks.style.display = "";
    } else {
      navLinks.style.display = "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.background = "rgba(0,0,0,0.04)";
      navLinks.style.position = "absolute";
      navLinks.style.right = "18px";
      navLinks.style.top = "60px";
      navLinks.style.padding = "10px";
      navLinks.style.borderRadius = "10px";
    }
  });

  // close menu when clicking a link
  navLinks.querySelectorAll("a").forEach(a=>{
    a.addEventListener("click", ()=>{
      if(window.innerWidth < 900) {
        navLinks.style.display = "";
        navToggle.setAttribute("aria-expanded","false");
      }
    });
  });
}

// 3) Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
  anchor.addEventListener("click", function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if(target) target.scrollIntoView({behavior:"smooth", block:"start"});
  });
});


// -------------------------------------------------------------------
// 4) GALLERY FULLSCREEN LIGHTBOX (Images + Videos)
// -------------------------------------------------------------------

const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbVideo = document.getElementById("lightbox-video");
const lbCloseBtn = document.querySelector(".close-btn");

// Open lightbox (image or video)
document.querySelectorAll(".gallery-card").forEach(card => {
  card.addEventListener("click", () => {
    
    const img = card.querySelector("img");
    const vid = card.querySelector("video");

    // Reset visibility
    lbImg.style.display = "none";
    lbVideo.style.display = "none";

    if (img) {
      lbImg.src = img.src;
      lbImg.style.display = "block";
    }

    if (vid) {
      lbVideo.src = vid.src;
      lbVideo.style.display = "block";
    }

    lb.style.display = "flex";
  });
});

// Close button
lbCloseBtn.addEventListener("click", () => {
  lb.style.display = "none";
  lbImg.src = "";
  lbVideo.src = "";
});

// Click outside to close
lb.addEventListener("click", (e) => {
  if (e.target === lb) {
    lb.style.display = "none";
    lbImg.src = "";
    lbVideo.src = "";
  }
});


// 5) Contact form UI-only message
const contactForm = document.getElementById("contactForm");
if(contactForm){
  contactForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    alert("Thanks! This is a UI demo — connect the form to your backend or email provider to receive messages.");
    contactForm.reset();
  });
}

// 6) Improve accessibility
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Tab') document.body.classList.add('show-focus');
});
