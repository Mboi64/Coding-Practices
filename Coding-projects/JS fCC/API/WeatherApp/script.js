const city = document.getElementById("location-selector");
const getWeatherBtn = document.getElementById("get-weather-btn");
const icon = document.getElementById("weather-icon");
const mainTemp = document.getElementById("main-temperature");
const feels = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const weatherMain = document.getElementById("weather-main");
const loca = document.getElementById("location");
getWeatherBtn.addEventListener("click", () => showWeather(city.value));

async function getWeather(city) {
  try {
    const res = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`,
    );
    const data = await res.json();

    if (data?.error) {
      console.log(data.error);
      throw new Error("Something Happened");
    } // if

    return data;
  } catch (err) {
    console.log(err);
  } // try
} // getWeather

async function showWeather(city) {
  if (!city) return;

  try {
    const data = await getWeather(city);
    const { weather, main, wind, name } = data; // object deconstruction

    icon.src =
      weather[0].icon !== undefined
        ? weather[0].icon
        : (icon.alt = `${weather[0].description}`);

    mainTemp.innerText =
      main.temp !== undefined ? `${data.main.temp}°C` : "N/A";

    feels.innerText =
      main.feels_like !== undefined
        ? `Feels Like: ${main.feels_like}°C`
        : "Feels Like: N/A";

    humidity.innerText =
      main.humidity !== undefined
        ? `Humidity: ${main.humidity}%`
        : "Humidity: N/A";

    windSpeed.innerText =
      wind.speed !== undefined ? `Wind: ${wind.speed} m/s` : "Wind: N/A";

    windGust.innerText =
      wind.gust !== undefined ? `Gust: ${wind.gust} m/s` : "Gust: N/A";

    weatherMain.innerText = weather[0].main;

    loca.innerText = name !== undefined ? `${name}` : "N/A";
  } catch (err) {
    console.log(err);
    alert("Something went wrong, please try again later");
  } // try
} // showWeather
