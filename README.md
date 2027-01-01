# Weather-App

<img width="431" height="788" alt="Screenshot 2027-01-01 at 2 42 26 PM" src="https://github.com/user-attachments/assets/0c4748c7-3adc-4bea-9f84-c1313d71a727" />
    
A simple weather app I made as a beginner with the help of [Hack Club Workshops](https://workshops.hackclub.com/guides/weather-app/).

How do I use it? You can type in a city name, and if you want a specific city you can type in your city name, abbreviated state name in 2 letters, and your 2 letter country code.

Format Example: New York City, NY, US or New York City, US
State names aren't supported at the moment but I hope ot add support for those since this data is global, not every country has a state/province.

## Features

- Input supports city names with spaces or in the format City Name, State or City Name, State, Country Code with state and country code being 2 letter abbreviations.
- [Openweathermap API Data](https://openweathermap.org/)
- Live clock using Moment JS
- Current Conditions, including description, humidity, and wind speed
- Toggle between unit conversions (for my Americans)
- Recommended outfit based on what it feels like
- Sunrise and Sunset times based on the given local timezone offset from API response JSON
- Local Storage
- Option to clear local storage, refresh to see it happen
- Stop users from typing empty inputs leading to Bad Request calls

## Try it out

[Link to my website](https://rocketblaster.github.io/Weather-App/)