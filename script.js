const apiKey = "c252a018609c431ba2a153137251302";
let isCelsius = true;
let tempC = 0;
let tempF = 0;

function getWeather() {
  const location = document.getElementById("location").value.trim();
  const weatherInfo = document.getElementById("weather-info");
  const loader = document.getElementById("loader");

  if (!location) {
    weatherInfo.innerHTML = "<p>Please enter a city name!</p>";
    return;
  }

  loader.classList.remove("hidden");
  weatherInfo.innerHTML = "";

  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  fetch(apiUrl)
    .then(res => {
      if (!res.ok) throw new Error("API error");
      return res.json();
    })
    .then(data => {
      if (data.error) {
        weatherInfo.innerHTML = `<p>❌ ${data.error.message}</p>`;
        return;
      }

      tempC = data.current.temp_c;
      tempF = data.current.temp_f;

      const condition = data.current.condition.text.toLowerCase();

      weatherInfo.innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <img src="https:${data.current.condition.icon}" alt="icon" />
        <p>${data.current.condition.text}</p>
        <p id="temp">Temperature: ${tempC} °C</p>
        <p>Humidity: ${data.current.humidity}%</p>
        <p>Wind Speed: ${data.current.wind_kph} kph</p>
      `;

      changeBackground(condition);
    })
    .catch(() => {
      weatherInfo.innerHTML =
        "<p>Unable to fetch weather data. Try again later.</p>";
    })
    .finally(() => {
      loader.classList.add("hidden");
    });
}

function toggleUnit() {
  const tempEl = document.getElementById("temp");
  if (!tempEl) return;

  isCelsius = !isCelsius;
  tempEl.innerText = isCelsius
    ? `Temperature: ${tempC} °C`
    : `Temperature: ${tempF} °F`;
}

function changeBackground(condition) {
  document.body.className = "";

  if (condition.includes("sun")) document.body.classList.add("sunny");
  else if (condition.includes("rain")) document.body.classList.add("rainy");
  else if (condition.includes("snow")) document.body.classList.add("snowy");
  else if (condition.includes("cloud")) document.body.classList.add("cloudy");
  else if (condition.includes("fog") || condition.includes("mist"))
    document.body.classList.add("foggy");
}
