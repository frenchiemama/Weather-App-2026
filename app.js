// Get all necessary elements from the DOM
const app = document.querySelector('.weather-app');
const temp = document.querySelector('.temp');
const dateOutput = document.querySelector('.date');
const timeOutput = document.querySelector('.time');
const conditionOutput = document.querySelector('.condition');
const nameOutput = document.querySelector('.name');
const sunOutput = document.querySelector('.sun');
const humidityOutput = document.querySelector('.humidity');
const windOutput = document.querySelector('.wind');
const form = document.getElementById('locationInput');
const search = document.querySelector('.search');
const btn = document.querySelector('.submit');
const cities = document.querySelectorAll('.city');

// Deault city when the page loads
let cityInput = "San Francisco";

// Add click event to each cirty in the panel
cities.forEach((city) => {
    city.addEventListener('click', (e) => {
        // change form default city to the clicked one
        cityInput = e.target.innerHTML;
        /*Function that fetches and displays
        all the data from the weather API */
        fetchWeatherData();
        //fade out the app (simple animation)
        app.style.opacity = "0";
    });
})

// add submit event to the form
form.addEventListener('submit', (e) => {
    if(search.value.length == 0) {
        alert('Please type in a city name');
    } else {
        cityInput = search.value;
        fetchWeatherData();
        search.value = " ";
        app.style.opacity = "0";
    }
    e.preventDefault();
});

function dayOfTheWeek(day, month, year) {
    const weekday = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];
    return weekday[new Date(`${day}/${month}/${year}`).getDay()];
};

// fucntion that fetches and displays the data from the weather API
function fetchWeatherData() {
    fetch(`http://api.weatherapi.com/v1/current.json?key=e899cfa40dd44cffbe6191144222304&q=San Francisco&aqi=yes=${cityInput}`)
    .then(response => response.json())
    .then(data => {
        console.log(data);
        
        temp.innerHTML = data.current.temp_c + "&#176;";
        conditionOutput.innerHTML = data.current.condition.text;
        
        const date = date.location.localtime;
        const y = parseInt(date.substr(0, 4));
        const m = parseInt(date.substr(5, 2));
        const d = parseInt(date, substr(8, 2));
        const time = date.substr(11);
        
        dateOutput.innerHTML = `${dayOfTheWeek(d, m, y)} ${d}, ${m} ${y}`;
        dateOutput.innerHTML = time;
        nameOutput.innerHTML = data.location.name;
        
        const iconId = data.current.conditon.icon.substr(
            "//cdn.weatherapi.com/weather/64x64/".length);
            icon.src = "./icons/" + iconId;

            sunOutput.innerHTML = data.current.sun + "%";
            humidityOutput.innerHTML = data.current.humidity + "%";
            windOutput.innerHTML = data.cuurent.wind_mph + "mph";

            let timeOfDay = "day";
            const code = data.current.conditon.code;
            if(!data.current.is_day) {
                timeOfDay = "night";
            }

            if(code = 1000) {
                app.style.backgroundImage = `url(/images/${timeOfDay}/sfnight.jpg)`
                btn.style.background = "#e5ba92";
                if(timeOfDay == 'night') {
                    btn.style.background = "#181e27";
                }
            }
        else if (
            code == 1003 ||
            code == 1006 ||
            code == 1009 ||
            code == 1030 ||
            code == 1069 ||
            code == 1087 ||
            code == 1135 ||
            code == 1273 ||
            code == 1276 ||
            code == 1279 ||
            code == 1282
        ) {
                app.style.backgroundImage = `url(/images/${timeOfDay}/cloudy.jpg)`;
                btn.style.background = "#fa6d1b";
                if(timeOfDay == "night") {
                    btn.style.background = "#181e27";
                }
        }  else if (
            code == 1063 ||
                code == 1069 ||
                code == 1072 ||
                code == 1150 ||
                code == 1153 ||
                code == 1180 ||
                code == 1183 ||
                code == 1186 ||
                code == 1189 ||
                code == 1192 ||
                code == 1195 ||
                code == 1204 ||
                code == 1207 ||
                code == 1240 ||
                code == 1243 ||
                code == 1246 ||
                code == 1249 ||
                code == 1252 
        ) {
                app.style.backgroundImage = `url(/images/${timeOfDay}/rainy.jpg)`;
                btn.style.background = "#647d75";
                if(timeOfDay == "night") {
                    btn.style.background = "#325c80";
                }
        } else {
                app.style.backgroundImage = `url(/images/${timeOfDay}/snow.jpg)`;
                btn.style.background = "#4d72aa";
                if(timeOfDay == "night") {
                    btn.background = "#1b1b1b";
                }
        }
        app.style.opacity = "1";
    })
    .catch((error) =>  {
        alert('City not found, please try again');
        app.style.opacity = "1";
    });
}

fetchWeatherData();
app.style.opacity = "1";