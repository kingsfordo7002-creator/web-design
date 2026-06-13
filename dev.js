// script.js

// Example: Show alert when clicking on a product row
document.querySelectorAll("tbody tr").forEach(row => {
  row.addEventListener("click", () => {
    const productName = row.querySelector("td:nth-child(2)").textContent;
    alert(`You clicked on ${productName}`);
  });
});
