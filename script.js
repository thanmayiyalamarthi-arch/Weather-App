async function getWeather() {

  const city = document.getElementById("city").value;

  const apiKey = "e3aff3e43b28b0f35ed865836bd4b724";

  const result = document.getElementById("weather-result");

  const loader = document.getElementById("loader");

  loader.style.display = "block";

  result.innerHTML = "";

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    loader.style.display = "none";

    if (data.cod == "404") {

      result.innerHTML = `
        <h3>City not found</h3>
      `;

    } else {

      let icon = "☀️";

      const weatherMain = data.weather[0].main;

      if (weatherMain === "Clouds") {
        icon = "☁️";
      }

      else if (weatherMain === "Rain") {
        icon = "🌧️";
      }

      else if (weatherMain === "Snow") {
        icon = "❄️";
      }

      result.innerHTML = `
        <div class="weather-icon">${icon}</div>

        <h2>${data.name}</h2>

        <h3>${data.main.temp}°C</h3>

        <p>${data.weather[0].description}</p>

        <p>Humidity: ${data.main.humidity}%</p>

        <p>Wind Speed: ${data.wind.speed} km/h</p>
      `;
    }

  } catch (error) {

    loader.style.display = "none";

    result.innerHTML = `
      <h3>Something went wrong</h3>
    `;

    console.log(error);
  }
}

/* Enter Key Support */

document
  .getElementById("city")
  .addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
      getWeather();
    }

  });

/* Dark Mode */

function toggleDarkMode() {

  document.body.classList.toggle("dark-mode");

}