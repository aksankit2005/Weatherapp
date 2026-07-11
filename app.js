async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const weatherInfo = document.getElementById("weather-info");

    if (!city) {
        weatherInfo.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    weatherInfo.innerHTML = "<p>Loading...</p>";

    try {
        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            weatherInfo.innerHTML = "<p>❌ City not found.</p>";
            return;
        }

        const location = geoData.results[0];
        const { latitude, longitude, name, country } = location;

        // Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        weatherInfo.innerHTML = `
            <div class="weather-card">
                <h2>${name}, ${country}</h2>
                <h1>🌡 ${weatherData.current.temperature_2m}°C</h1>
                <p>💧 Humidity: ${weatherData.current.relative_humidity_2m}%</p>
                <p>💨 Wind Speed: ${weatherData.current.wind_speed_10m} km/h</p>
                <p>🕒 ${weatherData.current.time}</p>
            </div>
        `;

    } catch (error) {
        console.error(error);
        weatherInfo.innerHTML =
            "<p>❌ Error fetching weather data.</p>";
    }
}

// Enter key support
document.getElementById("city").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});