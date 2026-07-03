let weatherImg = document.querySelector("#weathericon");
let msg = document.querySelector("#msg");
const APIkey = "1a0a81e02a6d4bf6814103612261706";

async function checkWeather(event) {
  try {
    event.preventDefault();
    msg.innerHTML = "loading...";
    let city = document.querySelector("#data").value;

    let response = await axios(
      `https://api.weatherapi.com/v1/current.json?key=${APIkey}&q=${city}`,
    );

    msg.innerHTML = "";

    let temp = response.data.current.temp_c;
    document.querySelector("#temperature").innerHTML = temp + "°C";

    document.querySelector("#humidity").innerHTML =
      "Humidity : " + response.data.current.humidity + "%" + " 💧";

    document.querySelector("#city").innerHTML = response.data.location.name;

    document.querySelector("#wind").innerHTML =
      "Wind : " + response.data.current.wind_mph + " km/h" + " ༄";

    document.querySelector("#weatherType").innerHTML =
      response.data.current.condition.text;

    let icon = response.data.current.condition.icon;
    weatherImg.src = "https:" + icon;

    let background_img = response.data.current.is_day;

    if (background_img == 1) {
      document.body.classList.remove("night");
      document.body.classList.add("day");
    } else {
      document.body.classList.remove("day");
      document.body.classList.add("night");
    }
  } catch (error) {
    msg.innerHTML =
      error.response.data.error.message || "Unknown error, please try again!";
  }
  console.log("weather app")
}
