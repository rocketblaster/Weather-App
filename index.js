// Define variables for API and url to fetch.
const api = {
    key: '4ce1f2651f50118d878d0d6ad21389d8',
    base: 'https://api.openweathermap.org/data/2.5/weather'
};

const input = document.getElementById('input');

// local storage by getting our variable
let isMetric = localStorage.getItem('isMetric') !== 'false';
let clockInterval;

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        getWeather(input.value);

        document.querySelector('.weather').style.display = 'block';
    }
});

const searchCity = document.getElementById('searchCity');

searchCity.addEventListener('click', () => {
getWeather(input.value);
});

async function getWeather(city) {
    if (!city) return;
    const errorMessage = document.getElementById('error-message');
    try {
        const response = await fetch(`${api.base}?q=${encodeURIComponent(city)}&appid=${api.key}&units=metric`);
        if (!response.ok) {
            throw new Error(`${response.statusText} ${response.status}`);
    }
    const result = await response.json(); 
    errorMessage.textContent = "";
    document.querySelector('.weather').style.display = 'block';

    // Set Local Storage with variable 'lastCity' from the result's name in API call
        localStorage.setItem('lastCity', result.name);

    showWeather(result);
} catch (error) {
    console.error(error.message);

    errorMessage.textContent = error.message;
    document.querySelector('.weather').style.display = 'none';
}
}

function showWeather(details) {
    console.log(details);

    clearInterval(clockInterval);
    // Make the clock live
    function updateClock() {
        const date = moment();
         document.getElementById('date').textContent = date.format('MMM Do YYYY dddd, h:mm:ss A');
    }

    updateClock();

    clockInterval = setInterval(updateClock, 1000);

    details.celsius = Math.round(details.main.temp);
    details.fahrenheit = Math.round((details.main.temp) * 9 / 5 + 32);

    details.feelsC = Math.round(details.main.feels_like);
    details.feelsF = Math.round((details.main.feels_like) * 9 / 5 + 32);

    details.windSpeedMetric = Math.round(details.wind.speed * 3.6); // Wind Speed in m/s
    details.windSpeedImperial = Math.round((details.wind.speed) * 2.237); // in mph

    // Toggle unit conversions

    const temperature = document.getElementById('temperature');
    const feelsLike = document.getElementById('feelsLike');
    const windSpeed = document.getElementById('windSpeed');

    function switchUnit() {

        if (isMetric) {
            temperature.textContent = `${details.celsius}°C`;
            feelsLike.textContent = `Feels like ${details.feelsC}°C`;
            windSpeed.textContent = `Wind speed: ${details.windSpeedMetric} km/h`
            changeUnitBtn.textContent = `Switch to Imperial`;
        } else {
            temperature.textContent = `${details.fahrenheit}°F`
            feelsLike.textContent = `Feels like ${details.feelsF}°F`;
            windSpeed.textContent = `Wind speed: ${details.windSpeedImperial} mph`
            changeUnitBtn.textContent = `Switch to Metric`;
        }
    } 

    // onclick will save your preferences by setItem with isMetric!
    const changeUnitBtn = document.getElementById('changeUnitBtn')
    changeUnitBtn.onclick = () => {
        isMetric = !isMetric;
        localStorage.setItem('isMetric',  isMetric);
        switchUnit();
    };

    switchUnit();

    // Convert given country code to full name
    const city = document.getElementById('city');
    const regionName = new Intl.DisplayNames(["en"], { type: "region" })
    const countryCode = details.sys.country;
    const countryName = regionName.of(countryCode)
    city.textContent = `${details.name}, ${countryName}`;

    const description = document.getElementById('description');
    description.textContent = `${details.weather[0].description}`;

    const locationIcon = document.getElementById('icon');
    const {icon} = details.weather[0];
    locationIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    locationIcon.alt = details.weather[0].description;

    const humidity = document.getElementById('humidity');
    humidity.textContent = `Humidity: ${details.main.humidity}%`

    let timezone = details.timezone;

    // Convert the timestmap in the JSON
    
    function formatTime(unixTimestamp, offset) {
        return moment.utc(unixTimestamp, 'X').utcOffset(offset / 60).format('h:mm A');
    }

    // Callling the details into formatTime function

    const sunrise = document.getElementById('sunrise');
    sunrise.textContent = "Sunrise: " + formatTime(details.sys.sunrise, timezone);

    const sunset = document.getElementById('sunset');
    sunset.textContent = "Sunset: " + formatTime(details.sys.sunset, timezone);

    const clear = document.getElementById('clear')
    clear.onclick = function () {
    localStorage.clear();
    }

    // What to wear conditions? in celsius
    const outfit = document.getElementById('outfit');
    let outfitRec = "";

    if (details.feelsC <= 5) {
        outfitRec = "It's super cold, wear a warm jacket!";
    } else if (details.feelsC <= 10)  {
        outfitRec = "It's chilly, wear a jacket";
    } else if (details.feelsC <= 15) {
        outfitRec = "It's nice, wear a light jacket and t-shirt";
    } else if (details.feelsC <= 20) {
        outfitRec = "It's pleasant, wear a t-shirt and pants";
    } else if (details.feelsC <= 25) {
        outfitRec = "It's getting hot, wear a light t-shiirt";
    } else {  
        outfitRec = "It's getting hot, wear something light";
    }

    outfit.textContent = outfitRec;
}

// Local storage gets lastCity from fetch weather
const savedCity = localStorage.getItem('lastCity')
getWeather(savedCity);