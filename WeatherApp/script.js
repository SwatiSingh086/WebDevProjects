const API_KEY = "3417061ba24cdc3bce412ca5bd595d43"; // replace with your OpenWeather API key

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("city").value;
  getWeather(city);
});

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();
    console.log(data);

    if (data.cod === "404") {
      document.getElementById("weather").innerHTML = `<h1 id=notfound"> City not found</h2>`;
      return;
    }

    document.getElementById("weather").innerHTML = `
    <div id="ico">
      <h2 style="
      display:flex;
      font-weight:700;
      color:white;
      text-align:left;
      margin-right:90px;
      

      ">${data.name},${data.sys.country}</h2>
       <img id="icon" alt="Weather Icon" width="100">
       
       </div>

            
     <div id="desc" class="deets">
    
      <span><p> ${data.weather[0].description}</p></span>
      </div>
      <div id="temp" class="deets">
       <h4>Temperature </h4>
        <h5>${data.main.temp}°C</h5>
        
      </div>

 
      <div id="humid" class="deets">
      <span><h4>Humidity:</h4></span><h5 id="humi"> ${data.main.humidity}%</h5>
      </div>
      <div id="wind" class="deets">
      <span><h4><i class='fas fa-wind'></i>  Wind: </h4></span><h5 id="windo"> ${data.wind.speed} m/s</h5>
      </div>
      `;

    const condition = data.weather[0].main.toLowerCase();
  let iconPath = "";

  if (condition.includes("cloud")) {
    iconPath = "icons/cloudy.png";
  } else if (condition.includes("rain")) {
    iconPath = "icons/rain.png";
  } else if (condition.includes("clear")) {
    iconPath = "icons/clear.png";
  } else if (condition.includes("snow")) {
    iconPath = "icons/snow.png";
  } else {
    iconPath = "icons/default.png";
  }

  document.getElementById("icon").src = iconPath;





  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

