document.addEventListener('mousemove', (e) => {
    const trail = document.getElementById('cursor-trail');
    const sparkle = document.createElement('div');
    sparkle.classList.add('trail-sparkle');

    const sparkleSize = 25; // Size of the sparkle
    sparkle.style.left = `${e.clientX - sparkleSize / 2}px`; // Center horizontally
    sparkle.style.top = `${e.clientY - sparkleSize / 2}px`; // Center vertically

    trail.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1000);
});
