// ------------------------------
//  CAROSELLO BACKGROUND
// ------------------------------

// Array immagini di sfondo (modifica i nomi se necessario)
const images = [
    "foto-sito/assets-1.jpg",
    "foto-sito/assets-2.jpg",
    "foto-sito/assets-3.jpg",
    "foto-sito/assets-14.jpg",
    "foto-sito/assets-13.jpg",
    "foto-sito/assets-img7.jpg",
    "foto-sito/assets-12.jpg",
    
];

let current = 0;
const hero = document.querySelector(".hero");

// Imposta immagine iniziale
if (hero) {
    hero.style.backgroundImage = `url(${images[0]})`;
}

// Cambia immagine ogni 4 secondi (più veloce)
function changeBackground() {
    current = (current + 1) % images.length;
    hero.style.backgroundImage = `url(${images[current]})`;
}

setInterval(changeBackground, 4000);


// ------------------------------
//  HEADER STICKY (cambia colore)
// ------------------------------
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// ------------------------------
//  PARALLAX EFFECT
// ------------------------------
window.addEventListener("scroll", () => {
    if (hero) {
        let offset = window.pageYOffset;
        hero.style.backgroundPositionY = offset * 0.4 + "px";
    }
});
// Il bottone apre una finestra personalizzata con la mail

function openPopup() {
    document.getElementById("mail-popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("mail-popup").style.display = "none";
}


const gallery = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const counter = document.querySelector('.counter');

let currentIndex = 0;
let startX = 0;
const totalImages = gallery.length; // numero totale dinamico

// Mostra lightbox
function showLightbox(index) {
  currentIndex = index;
  lightboxImg.src = gallery[currentIndex].src;
  lightbox.style.display = 'flex';
  updateCounter();
}

// Chiudi lightbox
function closeLightbox() {
  lightbox.style.display = 'none';
}

// Immagine precedente
function prevImage() {
  currentIndex = (currentIndex - 1 + totalImages) % totalImages;
  lightboxImg.src = gallery[currentIndex].src;
  updateCounter();
}

// Immagine successiva
function nextImage() {
  currentIndex = (currentIndex + 1) % totalImages;
  lightboxImg.src = gallery[currentIndex].src;
  updateCounter();
}

// Aggiorna contatore
function updateCounter() {
  counter.textContent = `${currentIndex + 1} - ${totalImages}`;
}

// Event listener immagini
gallery.forEach((img, index) => {
  img.addEventListener('click', () => showLightbox(index));
});

// Pulsanti lightbox
closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);

// Chiudi cliccando fuori dall'immagine
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Navigazione tastiera
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'Escape') closeLightbox();
  }
});

// Swipe touch per mobile
lightbox.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

lightbox.addEventListener('touchend', (e) => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) {
    nextImage();
  } else if (endX - startX > 50) {
    prevImage();
  }
});

// Inizializza contatore all'apertura pagina
updateCounter();
