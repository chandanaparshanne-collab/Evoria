const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const citySelect = document.querySelector("#city-select");
const dateInput = document.querySelector("#date-input");
const filterButtons = document.querySelectorAll(".filter-row button");
const categoryLinks = document.querySelectorAll("[data-category-link]");
const eventCards = document.querySelectorAll(".event-card");
const bookTicket = document.querySelector("#book-ticket");
const registeredCount = document.querySelector("#registered-count");
const plannerForm = document.querySelector("#planner-form");
const planOutput = document.querySelector("#plan-output");

let activeFilter = "";
let activeCategory = "";
let registrations = 3;

function filterEvents() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const cityValue = citySelect.value.toLowerCase();
  const dateValue = dateInput.value;

  eventCards.forEach((card) => {
    const title = card.dataset.title.toLowerCase();
    const category = card.dataset.category.toLowerCase();
    const city = card.dataset.city.toLowerCase();
    const price = card.dataset.price;
    const eventDate = card.dataset.date;

    const matchesSearch = !searchValue || title.includes(searchValue) || category.includes(searchValue);
    const matchesCategory = !activeCategory || category === activeCategory;
    const matchesCity = !cityValue || city === cityValue;
    const matchesDate = !dateValue || eventDate === dateValue;
    const matchesButton =
      !activeFilter ||
      activeFilter === "location" ||
      activeFilter === "date" ||
      price === activeFilter;

    card.classList.toggle("is-hidden", !(matchesSearch && matchesCategory && matchesCity && matchesDate && matchesButton));
  });
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterEvents();
  document.querySelector("#discover").scrollIntoView({ behavior: "smooth" });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextFilter = button.dataset.filter;
    activeFilter = activeFilter === nextFilter ? "" : nextFilter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    if (activeFilter) {
      button.classList.add("is-active");
    }

    if (activeFilter === "date") {
      dateInput.focus();
    }

    if (activeFilter === "location") {
      citySelect.focus();
    }

    filterEvents();
  });
});

categoryLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    activeCategory = link.dataset.categoryLink;
    searchInput.value = activeCategory;

    categoryLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");

    filterEvents();
    document.querySelector("#discover").scrollIntoView({ behavior: "smooth" });
  });
});

bookTicket.addEventListener("click", () => {
  registrations += 1;
  registeredCount.textContent = `${registrations} upcoming tickets confirmed.`;
  bookTicket.textContent = "Ticket Booked";
  bookTicket.classList.add("is-booked");
});

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const budget = document.querySelector("#planner-budget").value || "your budget";
  const city = document.querySelector("#planner-city").value || "your city";
  const interests = document.querySelector("#planner-interests").value || "your interests";

  planOutput.innerHTML = `
    <h3>Your Weekend Plan</h3>
    <p><strong>Saturday:</strong> ${interests} meetup in ${city}, planned within ${budget}.</p>
    <p><strong>Sunday:</strong> Local food, art, or community event matched to your interests.</p>
  `;
});
