function showAlert() {
  alert("Welcome to Elegant Furniture! Browse our products below.");
}

// Example: highlight product on hover
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.borderColor = '#ff6600';
  });
  card.addEventListener('mouseout', () => {
    card.style.borderColor = '#ddd';
  });
});
