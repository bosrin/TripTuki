document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("searchBtn");

  searchBtn.addEventListener("click", () => {
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    // সব input check করো
    if (!destination || !date || !time) {
      alert("Please fill all fields before searching!");
      return;
    }

    // results section খুঁজে বের করো
    const resultsSection = document.getElementById("results");

    // পুরোনো results clear করো
    resultsSection.innerHTML = "";

    // নতুন result-card বানাও
    const resultCard = document.createElement("div");
    resultCard.classList.add("result-card");
    resultCard.innerHTML = `
      <h3>Trip to ${destination}</h3>
      <p>Date: ${date}</p>
      <p>Time: ${time}</p>
      <p>Enjoy your journey with TripTuki 🚀</p>
    `;

    // result section এ result দেখাও
    resultsSection.appendChild(resultCard);

    // smooth scroll করে নিচে নামাও
    resultsSection.scrollIntoView({ behavior: "smooth" });
  });
});

// Navbar toggle for mobile
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

