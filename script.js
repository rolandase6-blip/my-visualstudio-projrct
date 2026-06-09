const apiKey = "584b3c03c9740b4ad912ebe73ae94a47";
const weatherCard = document.getElementById("weather-card");
const cityNameEl = document.getElementById("city-name");
const weatherDescEl = document.getElementById("weather-desc");
const weatherIconEl = document.getElementById("weather-icon");
const temperatureEl = document.getElementById("temperature");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsLikeEl = document.getElementById("feels-like");
const pressureEl = document.getElementById("pressure");
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const quickCityButtons = document.querySelectorAll(".quick-cities button");

function showError(message) {
  weatherCard.classList.remove("hidden");
  cityNameEl.textContent = "Error";
  weatherDescEl.textContent = message;
  weatherIconEl.src = "";
  temperatureEl.textContent = "";
  humidityEl.textContent = "";
  windEl.textContent = "";
  feelsLikeEl.textContent = "";
  pressureEl.textContent = "";
}

function updateWeather(data) {
  const { name, main, weather, wind } = data;
  const icon = weather[0]?.icon;
  const description = weather[0]?.description;

  cityNameEl.textContent = `${name}, ${data.sys?.country || ""}`;
  weatherDescEl.textContent = description || "Clear skies";
  weatherIconEl.src = icon
    ? `https://openweathermap.org/img/wn/${icon}@2x.png`
    : "";
  weatherIconEl.alt = description || "Weather icon";
  temperatureEl.textContent = `${Math.round(main.temp)}°C`;
  humidityEl.textContent = `${main.humidity}%`;
  windEl.textContent = `${Math.round(wind.speed)} m/s`;
  feelsLikeEl.textContent = `${Math.round(main.feels_like)}°C`;
  pressureEl.textContent = `${main.pressure} hPa`;
  weatherCard.classList.remove("hidden");
}

async function fetchWeather(city) {
  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    showError("Please set your OpenWeatherMap API key in script.js.");
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );
    const data = await response.json();

    if (!response.ok) {
      showError(data.message || "Unable to fetch weather.");
      return;
    }

    updateWeather(data);
  } catch (error) {
    showError("Network error. Try again.");
    console.error(error);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

quickCityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    fetchWeather(button.dataset.city);
  });
});
