// Array containing URLs of animal & nature images to display in the slider
const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1067&q=80",  // Wolf in forest
  "https://images.unsplash.com/photo-1465101162946-4377e57745c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1067&q=80",  // Bear
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1067&q=80",  // Pine forest
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1067&q=80",  // Fox
  "https://images.unsplash.com/photo-1534081333815-ae5019106622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1067&q=80"   // Elk/wildlife
];

// Track the currently displayed image index
let currentIndex = 0;
// Timer ID for automatic slideshow (used to clear previously set interval)
let slideshowTimer = null;

// DOM elements references
const sliderImage = document.getElementById("slider-image");
const sliderIndicator = document.getElementById("slider-indicator");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

/**
 * Displays the image at the given index.
 * Applies fade-out and fade-in animation by toggling a CSS class.
 * Updates the text showing current image position.
 * @param {number} index - The index of the image to display.
 */
function showImage(index) {
  sliderImage.classList.remove("show");  // Start fade out

  setTimeout(() => {
    sliderImage.src = images[index];  // Update image source
    sliderImage.alt = `Image ${index + 1}`;  // Update alt text for accessibility
    sliderImage.classList.add("show");  // Fade in the new image
    sliderIndicator.textContent = `Image ${index + 1} of ${images.length}`;  // Update indicator
  }, 200);  // Delay matches CSS transition duration for smooth effect
}

/**
 * Advances the slider to the next image in the array.
 * Loops back to the first image after the last one.
 */
function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

/**
 * Moves the slider to the previous image.
 * Loops to the last image if currently at the first one.
 */
function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

/**
 * Starts the automatic slideshow, advancing images every 3 seconds.
 * Ensures no multiple timers run simultaneously by clearing existing interval.
 */
function startSlideshow() {
  stopSlideshow();  // Clear existing timer if any
  slideshowTimer = setInterval(nextImage, 3000);
}

/**
 * Stops the automatic slideshow by clearing the timer.
 */
function stopSlideshow() {
  if (slideshowTimer) clearInterval(slideshowTimer);
  slideshowTimer = null;
}

// Event listeners to handle user navigation clicks.
// Resets slideshow timing on manual navigation for a smooth UX.
nextBtn.addEventListener("click", () => {
  nextImage();
  startSlideshow();
});

prevBtn.addEventListener("click", () => {
  prevImage();
  startSlideshow();
});

// Keyboard navigation support: left/right arrow keys move previous/next image.
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    prevImage();
    startSlideshow();
  } else if (event.key === "ArrowRight") {
    nextImage();
    startSlideshow();
  }
});

// Initialize slider functionality when DOM content is fully loaded.
window.addEventListener("DOMContentLoaded", () => {
  showImage(currentIndex);  // Show first image initially
  startSlideshow();         // Start the automatic slideshow
});
