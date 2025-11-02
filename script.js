// Book search using OpenLibrary API
const searchBtn = document.getElementById("searchBtn");
if (searchBtn) {
  searchBtn.addEventListener("click", async () => {
    const query = document.getElementById("searchInput").value;
    const results = document.getElementById("results");
    results.innerHTML = "<p>🔍 Searching...</p>";

    const res = await fetch(`https://openlibrary.org/search.json?q=${query}`);
    const data = await res.json();

    results.innerHTML = data.docs.slice(0, 10).map(book => `
      <div class="card">
        <h3>${book.title}</h3>
        <p>${book.author_name ? book.author_name.join(", ") : "Unknown"}</p>
        <button onclick="saveFavorite('${book.title}')">❤️ Save</button>
      </div>
    `).join("");
  });
}

// Save favorites
function saveFavorite(title) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];
  if (!favs.includes(title)) favs.push(title);
  localStorage.setItem("favorites", JSON.stringify(favs));
  alert("Book added to favorites!");
}

// Show favorites
const favContainer = document.getElementById("favorites");
if (favContainer) {
  const favs = JSON.parse(localStorage.getItem("favorites")) || [];
  favContainer.innerHTML = favs.length
    ? favs.map(f => `<div class='card'><h3>${f}</h3></div>`).join("")
    : "<p>No favorites yet.</p>";
}

// Contact form
const form = document.getElementById("contactForm");
if (form) {
  const response = document.getElementById("response");
  form.addEventListener("submit", () => {
    response.textContent = "📨 Sending...";
    setTimeout(() => (response.textContent = "✅ Message sent successfully!"), 1500);
  });
}
