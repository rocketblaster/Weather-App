// Define variables for API and url to fetch.
const api = {
    key: '',
    base: 'https://api.openweathermap.org/data/2.5/weather'
};

const input = document.getElementById('input')

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        getWeather(input.value);

        const date = moment();
         document.getElementById('date').innerHTML = date.format('Do MMM YYYY dddd, h:mm:ss A');

        document.querySelector('.weather').style.display = 'block';
    }
});

async function getWeather(city) {
    const errorMessage = document.getElementById('error-message');
    try {
        const response = await fetch(`${api.base}?q=${city}&appid=${api.key}&units=metric`);
        if (!response.ok) {
            throw new Error(`${response.statusText} ${response.status}`);
    }
    const result = await response.json(); 
    errorMessage.textContent = "";
    document.querySelector('.weather').style.display = 'block';

    showWeather(result);
    console.log(result);
} catch (error) {
    console.error(error.message);

    errorMessage.textContent = error.message;
    document.querySelector('.weather').style.display = 'none';
}
}

function showWeather(details) {
    console.log(details);

    let city = document.getElementById('city');
    city.innerHTML = `${details.name}, ${details.sys.country}`;

    let temperatureC = document.getElementById('temperature');
    temperatureC.innerHTML = `${Math.round(details.main.temp)}°C`; //Rounding

    let weatherType = document.getElementById('main');
    weatherType.innerHTML = `${details.weather[0].main}`

    let description = document.getElementById('description');
    description.innerHTML = `Currently ${details.weather[0].description}`

    let locationIcon = document.querySelector('.weather-icon');
    const {icon} = details.weather[0];
    locationIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt=${details.weather[0].description}>`;
    
    function formatTime(unixTimestamp) {
        return new Date(unixTimestamp * 1000).toLocaleTimeString([])
    }

    // Callling the details into formatTime function

    let sunrise = document.getElementById('sunrise');
    sunrise.innerHTML = "Sunrise: " + formatTime(details.sys.sunrise);

    let sunset = document.getElementById('sunset');
    sunset.innerHTML = "Sunset: " + formatTime(details.sys.sunset);
}