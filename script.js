// Get the menu icon and the navigation bar elements
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Toggle the active class on click for the menu icon
menuIcon.onclick = () => {
  // Toggles the 'bx-x' icon class for the close effect
  menuIcon.classList.toggle('bx-x');
  // Toggles the 'active' class on the navbar to show/hide it
  navbar.classList.toggle('active');
};

// Close the mobile menu when a navigation link is clicked
document.querySelectorAll('.navbar a, .logo').forEach(link => {
  link.addEventListener('click', () => {
    // If the navbar is active, remove the active class and change icon back
    if (navbar.classList.contains('active')) {
      menuIcon.classList.remove('bx-x');
      navbar.classList.remove('active');
    }
  });
});