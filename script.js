let weatherImg = document.querySelector("#weathericon");

async function checkWeather(event) {
  event.preventDefault();

  let city = document.querySelector("#data").value;
  let response = await axios(
    `https://api.weatherapi.com/v1/current.json?key=25175e31b7074cfc895204529222906&q=${city},`,
  );
  let temp = response.data.current.temp_c;
  document.querySelector("#temperature").innerHTML = temp;

  document.querySelector("#humidity").innerHTML =
    "Humidity : " + response.data.current.humidity + "%";

  document.querySelector("#city").innerHTML = response.data.location.name;

  document.querySelector("#wind").innerHTML =
    "Wind : " + response.data.current.wind_mph +" km/h"

  document.querySelector("#weatherType").innerHTML =
    response.data.current.condition.text;

  let icon = response.data.current.condition.icon;
  weatherImg.src = "https:" + icon;
}
