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

    const temp = Math.round(details.main.temp);
    let temperature = document.getElementById('temperature');
    temperature.innerHTML = `${temp}°C`; //Rounding

    let weatherType = document.getElementById('main');
    weatherType.innerHTML = `${details.weather[0].main}`

    let description = document.getElementById('description');
    description.innerHTML = `Currently ${details.weather[0].description}`;

    let locationIcon = document.querySelector('.weather-icon');
    const {icon} = details.weather[0];
    locationIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt=${details.weather[0].description}>`;
    
    let feelsLike = document.getElementById('feelsLike');
    feelsLike.innerHTML = `It feels like ${Math.round(details.main.feels_like)}°C`;

    // Convert the timestmap in the JSON
    
    function formatTime(unixTimestamp) {
        return new Date(unixTimestamp * 1000).toLocaleTimeString([]);
    }

    // Callling the details into formatTime function

    let sunrise = document.getElementById('sunrise');
    sunrise.innerHTML = "Sunrise: " + formatTime(details.sys.sunrise);

    let sunset = document.getElementById('sunset');
    sunset.innerHTML = "Sunset: " + formatTime(details.sys.sunset);

    // What to wear conditions? in celsius
    let outfit = document.getElementById('outfit');
    let outfitRec = "";

    if (temp <= 5) {
        outfitRec = "It's super cold, wear a warm jacket!";
    } else if (temp <= 10)  {
        outfitRec = "It's chilly, wear a jacket";
    } else if (temp <= 15) {
        outfitRec = "It's nice, wear a light jacket and t-shirt";
    } else if (temp <= 20) {
        outfitRec = "It's pleasant, wear a t-shirt and pants";
    } else if (temp <= 25) {
        outfitRec = "It's getting hot, wear a light t-shiirt";
    } else {  
        outfitRec = "It's getting hot, wear something light";
    }

    outfit.innerHTML = outfitRec;
}