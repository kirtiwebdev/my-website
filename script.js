// script.js
const images = [
    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=1000"
];

let currentIndex = 0;
const slideImg = document.getElementById("slideshow-img");

function changeImage() {
    // Start fade out
    slideImg.style.opacity = 0;

    setTimeout(() => {
        currentIndex = (currentIndex + 1) % images.length;
        slideImg.src = images[currentIndex];
        // Fade back in
        slideImg.style.opacity = 1;
    }, 1000); // This matches the 1s transition in CSS
}

// Change image every 4 seconds
setInterval(changeImage, 4000);
