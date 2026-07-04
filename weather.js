// function getOldWeather(name, callback) {
//     setTimeout(() => {
//         callback({ city: name, temperature: 25 });
//     }, 2000);
// }

// getWeather("New York", (data) => {
//     console.log(`The temperature in ${data.city} is ${data.temperature}°C`);
//     getWeather("Los Angeles", (data) => {
//         console.log(`The temperature in ${data.city} is ${data.temperature}°C`);
//     });
//     getWeather("Chicago", (data) => {
//         console.log(`The temperature in ${data.city} is ${data.temperature}°C`);
//     });
// });

// function getOldWeatherPromise(name) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ city: name, temperature: 25 });
//         }, 2000);
//     });
// }

// getWeatherPromise("New York").then((data) => {
//     console.log(`The temperature in ${data.city} is ${data.temperature}°C`);
//     return getWeatherPromise("Los Angeles");
// }).then((data) => {
//     console.log(`The temperature in ${data.city} is ${data.temperature}°C`);
//     return getWeatherPromise("Chicago");
// }).then((data) => {
//     console.log(`The temperature in ${data.city} is ${data.temperature}°C`);
//     return getWeatherPromise("Houston");
// }).then((data) => {
//     console.log(`The temperature in ${data.city} is ${data.temperature}°C`);
// }).catch((error) => {
//     console.error("Error fetching weather data:", error);
// });

// async function getOldWeatherAsync(name) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ city: name, temperature: 25 });
//         }, 2000);
//     });
// }

// async function displayWeather() {
//     try {
//         const data1 = await getWeatherAsync("New York");
//         console.log(`The temperature in ${data1.city} is ${data1.temperature}°C`);
//         const data2 = await getWeatherAsync("Los Angeles");
//         console.log(`The temperature in ${data2.city} is ${data2.temperature}°C`);
//         const data3 = await getWeatherAsync("Chicago");
//         console.log(`The temperature in ${data3.city} is ${data3.temperature}°C`);
//         const data4 = await getWeatherAsync("Houston");
//         console.log(`The temperature in ${data4.city} is ${data4.temperature}°C`);
//     } catch (error) {
//         console.error("Error fetching weather data:", error);
//     }
// }
// displayWeather();

async function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    try {
        const response = await fetch(url);
        console.log("Fetching weather data from API...", response);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Weather data received:", data);
        return data.current_weather;
    } catch (error) {
        console.error("Error fetching weather data:", error);
        throw error;
    }
}

async function displayWeather() {
    try {
        const weather = await getWeather(40.7128, -74.0060); // Example coordinates for New York City
        console.log(`The temperature in New York City is ${weather.temperature}°C`);
        return weather;
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}


const loadWeather = document.getElementById("load-weather-btn");
let data = null;
loadWeather.addEventListener("click", async () => {
   data = await displayWeather();
});

const result = document.getElementById("weather-result-btn");
result.addEventListener("click", async () => {
    if (data) {
        console.log("Weather data is available:", data);
        document.getElementById("result").textContent = `The temperature in New York City is ${data.temperature}°C`;
    } else {
        console.log("Weather data is not available yet. Please load the weather first.");
    }
});