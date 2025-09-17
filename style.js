
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Xabaringiz yuborildi! Tez orada siz bilan bog‘lanamiz.");
});
