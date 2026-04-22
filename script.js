// === FUNCTION 1: Smooth Scroll to Section ===
// This function scrolls smoothly to any section when navigation is clicked
function scrollToSection(sectionId) {
  // Get the element by its ID
  var element = document.getElementById(sectionId);
  
  // If element exists, scroll to it smoothly
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth' 
    });
  }
}

// === FUNCTION 2: Handle Contact Button ===
// This function shows contact information when the button is clicked
function handleContact() {
  // Show an alert with contact details
  alert('Email: anna.galea@email.com\nPhone: +356 1234 5678');
}

// === OPTIONAL: Add Event Listeners (Alternative Method) ===
// You can use this instead of onclick in HTML

// Wait for page to load completely
document.addEventListener('DOMContentLoaded', function() {
  
  // Example: Add click event to contact button
  // var contactBtn = document.querySelector('.contact-btn');
  // if (contactBtn) {
  //   contactBtn.addEventListener('click', handleContact);
  // }
  
  // Example: Add click events to navigation buttons
  // var navButtons = document.querySelectorAll('.sidebar-nav button');
  // navButtons.forEach(function(button, index) {
  //   var sections = ['home', 'about', 'skills', 'projects', 'contact'];
  //   button.addEventListener('click', function() {
  //     scrollToSection(sections[index]);
  //   });
  // });
  
});
