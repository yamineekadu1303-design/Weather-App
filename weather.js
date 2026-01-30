const apiKey = 'aab106bfb2b25db7088fc09da64c1eed'; // Replace with your OpenWeatherMap API key
const getWeatherBtn = document.getElementById('getWeatherBtn');
const cityInput = document.getElementById('cityInput');
const weatherInfo = document.getElementById('weatherInfo');
const errorMsg = document.getElementById('errorMsg');

getWeatherBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) {
    errorMsg.textContent = 'Please enter a city name.';
    weatherInfo.innerHTML = '';
    return;
  }
  errorMsg.textContent = '';
  fetchWeather(city);
});

async function fetchWeather(city) {
  weatherInfo.innerHTML = 'Loading...';
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );
    if (!response.ok) {
      throw new Error('City not found');
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherInfo.innerHTML = '';
    errorMsg.textContent = error.message;
  }
}

function displayWeather(data) {
  const { name, main, weather, wind } = data;

  // Determine icon based on weather main description
  let iconUrl = '';
  const mainWeather = weather[0].main.toLowerCase();

  if (mainWeather.includes('cloud')) {
    iconUrl = 'https://cdn-icons-png.flaticon.com/512/414/414825.png'; // cloud icon
  } else if (mainWeather.includes('clear')) {
    iconUrl = 'https://cdn-icons-png.flaticon.com/512/1163/1163661.png'; // sun icon
  } else if (mainWeather.includes('haze')) {
    iconUrl = 'https://cdn-icons-png.flaticon.com/512/1197/1197102.png'; // haze icon
  } else if (mainWeather.includes('smoke')) {
    iconUrl = 'https://cdn-icons-png.flaticon.com/512/414/414974.png'; // smoke icon
  } else {
    iconUrl = ''; // fallback or add more icons as needed
  }


  weatherInfo.innerHTML = `
    <h2>${name}</h2>
    <img src="${iconUrl}" alt="weather icon" style="width:60px; height:60px;"/>
    <div class="temp">${Math.round(main.temp)}°C</div>
    <div class="description">${weather[0].description}</div>
    <div class="details">
      <div>Humidity: ${main.humidity}%</div>
      <div>Wind: ${wind.speed} m/s</div>
    </div>
  `;
}