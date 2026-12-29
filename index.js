// Define variables for API and url to fetch.
const api = {
    key: '4ce1f2651f50118d878d0d6ad21389d8',
    base: 'https://api.openweathermap.org/data/2.5/weather'
};

const input = document.getElementById('input');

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

    const date = moment();
         document.getElementById('date').textContent = date.format('Do MMM YYYY dddd, h:mm:ss A');

    details.celsius = Math.round(details.main.temp);
    details.fahrenheit = Math.round((details.main.temp) * 9 / 5 + 32);

    details.feelsC = Math.round(details.main.feels_like);
    details.feelsF = Math.round((details.main.feels_like) * 9 / 5 + 32);

    // Toggle unit conversions

    let isCelsius = true;
    const temperature = document.getElementById('temperature');
    const feelsLike = document.getElementById('feelsLike');

    function switchUnit() {
        isCelsius = !isCelsius;

        if (isCelsius) {
            temperature.textContent = `${details.celsius}°C`;
            feelsLike.textContent = `Feels like ${details.feelsC}°C`;
            changeUnitBtn.textContent = `Switch to °F`;
        } else {
            temperature.textContent = `${details.fahrenheit}°F`
            feelsLike.textContent = `Feels like ${details.feelsF}°F`;
            changeUnitBtn.textContent = `Switch to °C`;
        }
    } 

    const changeUnitBtn = document.getElementById('changeUnitBtn')
    changeUnitBtn.textContent = 'Switch to °F';
    changeUnitBtn.onclick = switchUnit;

    const city = document.getElementById('city');
    city.textContent = `${details.name}, ${details.sys.country}`;

    // Inject temperature into HTML
    temperature.textContent = `${details.celsius}°C`; //Rounding

    const weatherType = document.getElementById('main');
    weatherType.textContent = `${details.weather[0].main}`

    const description = document.getElementById('description');
    description.textContent = `Currently ${details.weather[0].description}`;

    const locationIcon = document.getElementById('icon');
    const {icon} = details.weather[0];
    locationIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    locationIcon.alt = details.weather[0].description;

    // Inject feels_like from variable response into HTML
    feelsLike.textContent = `Feels like ${details.feelsC}°C`;

    // Convert the timestmap in the JSON
    
    function formatTime(unixTimestamp) {
        return new Date(unixTimestamp * 1000).toLocaleTimeString([]);
    }

    // Callling the details into formatTime function

    const sunrise = document.getElementById('sunrise');
    sunrise.textContent = "Sunrise: " + formatTime(details.sys.sunrise);

    const sunset = document.getElementById('sunset');
    sunset.textContent = "Sunset: " + formatTime(details.sys.sunset);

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