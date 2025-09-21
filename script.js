// Select all slideshow images
const images = document.querySelectorAll(".slideshow img");

// GSAP Timeline
const tl = gsap.timeline({
    repeat: -1 // repeat infinite
});

// Total time each image is on screen (fade in + hold)
const delayPerImage = 3; // 1s fade in + 2s hold

images.forEach((img, i) => {
    // Fade the image in at its designated start time
    tl.to(img, {
        opacity: 1,
        duration: 1
    }, i * delayPerImage); // Position parameter: 0, 3, 6, etc.

    // Fade the image out after it has been held
    tl.to(img, {
        opacity: 0,
        duration: 1
    }, (i * delayPerImage) + 2); // Position parameter: 2, 5, 8, etc.
});