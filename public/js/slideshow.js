// ----------------------------
// SLIDESHOW - RANDOM IMAGE
// ----------------------------

// List of slideshow images
const slideshowImages = [
  '/images/slide1.jpg',
  '/images/slide2.jpg',
  '/images/slide3.jpg'
];

// Select a random image when the page loads
window.addEventListener('DOMContentLoaded', () => {
  const slideshow = document.getElementById('slideshow');

  if (slideshow) {
    const randomIndex = Math.floor(Math.random() * slideshowImages.length);
    slideshow.src = slideshowImages[randomIndex];
  }
});
