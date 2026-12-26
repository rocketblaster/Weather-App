// Define variables for API and url to fetch.
const api = {
    key: '4ce1f2651f50118d878d0d6ad21389d8',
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

function getWeather(city) {
  fetch(`${api.base}?q=${city}&appid=${api.key}&units=metric`)
    .then((details) => {
      return details.json();
    })
    .then(showWeather);
}

function showWeather(details) {
    console.log(details);

    let city = document.getElementById('city');
    city.innerHTML = `${details.name}, ${details.sys.country}`;

    let temperatureC = document.getElementById('temperature');
    temperatureC.innerHTML = `${Math.round(details.main.temp)}°C`; //Rounding

    let weatherType = document.getElementById('description');
    weatherType.innerHTML = `${details.weather[0].main}`
}