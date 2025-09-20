

 // Select the hamburger icon and the navigation menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Add a click event listener to the hamburger icon
hamburger.addEventListener('click', () => {
  // Toggle the 'active' class on the nav-links to show or hide the menu
  navLinks.classList.toggle('active');

  // Optional: Toggle a "close" icon or animation (if desired)
  hamburger.classList.toggle('open');
});






  

// Adding interactivity on hover or click for better user experience

const boxes = document.querySelectorAll('.box');

boxes.forEach(box => {
  box.addEventListener('click', function () {
    // On click, make the box grow and change content
    boxes.forEach(b => b.classList.remove('active'));
    box.classList.add('active');
  });
});

// Add hover effects on box
boxes.forEach(box => {
  box.addEventListener('mouseenter', () => {
    box.style.transform = 'scale(1.05)';
  });
  box.addEventListener('mouseleave', () => {
    box.style.transform = 'scale(1)';
  });
});

  
  
  