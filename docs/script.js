const API_BASE = "https://engineering-api.onrender.com";

fetch(`${API_BASE}/equations`)
  .then(res => res.json())
  .then(data => {
    console.log(data);
  });

console.log('UI Ready');