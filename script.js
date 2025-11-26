// Requirement C: JavaScript Animation
function startAnimation() {
    const box = document.getElementById("animation-box");
    let position = 0;
    
    // Using setInterval to create a simple frame-by-frame animation
    const id = setInterval(frame, 10); 

    function frame() {
        // Stop animation when box reaches 350px
        if (position == 350) {
            clearInterval(id);
        } else {
            position++; 
            box.style.left = position + 'px'; // Move element to the right
        }
    }
}