document.addEventListener('DOMContentLoaded', () => {
    // 1. Core DOM Elements
    const track = document.getElementById('sliderTrack');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const dotsContainer = document.getElementById('sliderDots');

    let currentIndex = 0;

    // 2. Generate Dynamic Indicator Dots
    // Creates exactly as many dots as there are slides
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active'); // Set first dot to active
        dot.dataset.index = index; // Store the index for click events
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    // 3. Central Animation & Logic Function
    const updateSlider = (index) => {
        // Seamless Boundary Looping Logic
        if (index >= slides.length) {
            currentIndex = 0; // Loop back to the start
        } else if (index < 0) {
            currentIndex = slides.length - 1; // Loop to the end
        } else {
            currentIndex = index;
        }

        // Structural Layout Math: Move the track left by (100% * index)
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Sync Active Dot State
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    };

    // 4. Arrow Navigation Events
    nextBtn.addEventListener('click', () => {
        updateSlider(currentIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
        updateSlider(currentIndex - 1);
    });

    // 5. Interactive Dot Navigation via Event Delegation
    dotsContainer.addEventListener('click', (e) => {
        // Ensure a dot was clicked
        if (e.target.classList.contains('dot')) {
            const targetIndex = parseInt(e.target.dataset.index, 10);
            updateSlider(targetIndex);
        }
    });
});