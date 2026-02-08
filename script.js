// ✅ ACTIVE API KEY
// const apiKey = "a494b209c897dfba6360eede01abac75";
const apiKey =""


// ✅ Cities with Latitude & Longitude (MOST RELIABLE METHOD)
const cities = {
  Lahore: { lat: 31.5497, lon: 74.3436 },
  Islamabad: { lat: 33.6844, lon: 73.0479 },
  Karachi: { lat: 24.8607, lon: 67.0011 },
  Faisalabad: { lat: 31.4504, lon: 73.1350 },
  Multan: { lat: 30.1575, lon: 71.5249 },
  Sialkot: { lat: 32.4927, lon: 74.5310 },
  Gujranwala: { lat: 32.1877, lon: 74.1945 },
  Rawalpindi: { lat: 33.5651, lon: 73.0169 },
  Sargodha: { lat: 32.0836, lon: 72.6711 },
  Jhelum: { lat: 32.9337, lon: 73.7264 }
};

function getWeather() {
  const city = document.getElementById("city").value;
  const weatherBox = document.getElementById("weather");

  weatherBox.innerHTML = "⏳ Loading weather...";

  const lat = cities[city].lat;
  const lon = cities[city].lon;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      weatherBox.innerHTML = `
        <h2>${city}</h2>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(error => {
      weatherBox.innerHTML = "❌ Failed to load weather data";
      console.error(error);
    });
}