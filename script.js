function getWeather() {
    const apiKey = "c252a018609c431ba2a153137251302"; // Add your API key here
    const location = document.getElementById("location").value;
    const weatherInfo = document.getElementById("weather-info");

    if (!location) {
        weatherInfo.innerHTML = "<p>Please enter a city name!</p>";
        return;
    }

    const apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                weatherInfo.innerHTML = `<p>${data.error.message}</p>`;
            } else {
                const condition = data.current.condition.text.toLowerCase();
                weatherInfo.innerHTML = `
                    <h2>${data.location.name}, ${data.location.country}</h2>
                    <img src="${data.current.condition.icon}" alt="Weather Icon">
                    <p>${data.current.condition.text}</p>
                    <p>Temperature: ${data.current.temp_c}°C</p>
                    <p>Humidity: ${data.current.humidity}%</p>
                    <p>Wind Speed: ${data.current.wind_kph} kph</p>
                `;

                changeBackground(condition);
            }
        })
        .catch(() => {
            weatherInfo.innerHTML = "<p>Unable to fetch weather data. Try again later.</p>";
        });
}

function changeBackground(condition) {
    document.body.classList.remove("sunny", "rainy", "cloudy", "snowy", "foggy");

    if (condition.includes("sunny")) {
        document.body.classList.add("sunny");
    } else if (condition.includes("rain")) {
        document.body.classList.add("rainy");
    } else if (condition.includes("snow")) {
        document.body.classList.add("snowy");
    } else if (condition.includes("cloud")) {
        document.body.classList.add("cloudy");
    } else if (condition.includes("fog") || condition.includes("mist")) {
        document.body.classList.add("foggy");
    }
}

