const API_URL = "http://localhost:3000/product";

document.getElementById("add-product").addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const category = document.getElementById("category").value;
  const brand = document.getElementById("brand").value;
  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, category, brand })
  });
}); 