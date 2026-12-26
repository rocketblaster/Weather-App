// Define variables for API and url to fetch.
const api = {
    key: '4ce1f2651f50118d878d0d6ad21389d8',
    base: 'https://api.openweathermap.org/data/2.5/weather'
};

const input = document.getElementById('temperature')

input.addEventListener('keypress', (event) => {
    if (event.key == 13) {
        getWeather(input.value);

        const date = moment();
        document.getElementById('time-now').innerHTML = date.format('Mo MMM YYYY dddd, h:mm:ss');

        document.querySelector('.weather').style.display = 'block';
    }
})