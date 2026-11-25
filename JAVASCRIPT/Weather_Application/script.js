
const cityInputElmt = document.querySelector("#cityInput");
const weatherResultElmt = document.querySelector("#weatherResult");

function getWeather() {

    let city = cityInputElmt.value;

    if (city === "") {
        weatherResultElmt.innerHTML =
            `<p class="error-message">Please enter a city name!</p>`;
        return;
    }

    fetchWeather(city);
}

async function fetchWeather(city) {

    try {

        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=ca018df54353f065aaed7d802825b8be&units=metric`
        );

        let data = await response.json();

        if (!response.ok) {
            weatherResultElmt.innerHTML =
                `<p class="error-message">${data.message}</p>`;
            return;
        }

        renderData(data);

    } catch (err) {

        weatherResultElmt.innerHTML =
            `<p class="error-message">Something went wrong!</p>`;

        console.log(err);
    }
}

function renderData(data) {

    weatherResultElmt.innerHTML = `

        <div class="weather-card">

            <h2>
            ${data.name}, ${data.sys.country}
            <img src="https://flagsapi.com/${data.sys.country}/flat/32.png" class="country-flag" alt="Country flag">
            </h2>
            
            <img class="weather-icon" src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <p class="temperature">
                ${Math.round(data.main.temp)}°C
            </p>

            <p class="weather-description">
                ${data.weather[0].description}
            </p>

            <div class="weather-details">

                <div class="detail-box">
                    <i class="bi bi-droplet"></i>
                    <p>Humidity</p>
                    <b>${data.main.humidity}%</b>
                </div>

                <div class="detail-box">
                    <i class="bi bi-wind"></i>
                    <p>Wind Speed</p>
                    <b>${data.wind.speed} m/s</b>
                </div>

            </div>

        </div>
    `;
}

