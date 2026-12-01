// Run scripts once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initial Public API Integration (Open-Meteo Weather API for Lynchburg, VA - no API key needed)
  const weatherStatus = document.getElementById("weather-status");
  const refreshWeatherBtn = document.getElementById("refresh-weather-btn");

  async function fetchCampusWeather() {
    if (!weatherStatus) return;
    weatherStatus.textContent = "Fetching live campus weather...";
    try {
      // Coordinates for Lynchburg, VA (37.4138, -79.1422)
      const url =
        "https://api.open-meteo.com/v1/forecast?latitude=37.4138&longitude=-79.1422&current_weather=true&temperature_unit=fahrenheit";
      const response = await fetch(url);
      const data = await response.json();
      const temp = data.current_weather.temperature;
      const wind = data.current_weather.windspeed;
      weatherStatus.textContent = `Current Temp: ${temp}°F | Wind: ${wind} mph`;
    } catch (error) {
      // Fallback placeholder if offline or API fails
      weatherStatus.textContent = "Weather unavailable (API setup ready).";
      console.error("Weather API error:", error);
    }
  }

  // Trigger initial weather fetch on dashboard load and button click
  fetchCampusWeather();
  if (refreshWeatherBtn) {
    refreshWeatherBtn.addEventListener("click", fetchCampusWeather);
  }

  // 2. Event-Driven Category Filter on events.html
  const filterButtons = document.querySelectorAll(".filter-btn");
  const eventCards = document.querySelectorAll(".event-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Update active button state
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-category");
      eventCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        card.style.display =
          selectedCategory === "all" || selectedCategory === cardCategory ? "block" : "none";
      });
    });
  });

  // 3. Interactive RSVP Toggle Buttons on events.html
  const rsvpButtons = document.querySelectorAll(".rsvp-btn");
  rsvpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isGoing = btn.classList.toggle("btn-success");
      btn.classList.toggle("btn-crimson");
      btn.textContent = isGoing ? "Going ✓" : "RSVP";
    });
  });
});