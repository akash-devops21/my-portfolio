function scrollToProjects(event) {
  event.preventDefault(); // prevent default anchor behavior
  const target = document.getElementById('projects');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

// Form submission handling
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  if (name) {
    alert(`Thank you, ${name}! Your message has been sent.`);
  } else {
    alert("Please enter your name before submitting.");
  }
  this.reset();
});

  