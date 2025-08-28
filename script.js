const userTab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".weather-contatiner");

const grantAccesscontainer = document.querySelector(".grant-location-container");
const searchform = document.querySelector("[data-searchForm]");
const loadingscreen = document.querySelector(".loading-container");
const userInfocontainer = document.querySelector(".user-info-container");

// intially we need variable

let currentTab = userTab;
const API_KEY = "fe7d574b5f8cf521224c74ed716d4bba";
currentTab.classList.add("current-tab");
getfromSessionStorage();

// function creation of switch tab
function switchTab(clickedTab){
    if(clickedTab != currentTab){
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");
        
        // if search form is invisible then make it visible
        if(!searchform.classList.contains("active")){
            userInfocontainer.classList.remove("active");
            grantAccesscontainer.classList.remove("active");
            searchform.classList.add("active");
        }
        // switch karna tha main pahle search pe tha ab your weather ko visible karan h
        else{
            searchform.classList.remove("active");
            userInfocontainer.classList.remove("active");
            // your weather me weather ko display karana h
            getfromSessionStorage();
        }
    }
}
// check if coordinates are already present in session stroage
function getfromSessionStorage(){
    const LoacalCoordinates = sessionStorage.getItem("user-coordinates");
    if(!LoacalCoordinates){
        // if localcoordinates nahi mila
        grantAccesscontainer.classList.add("active");
    }
    else{
        const coordinates = JSON.parse(LoacalCoordinates);
        fetchUserweatherInfo(coordinates);    
    }
}

userTab.addEventListener("click",()=>{
    // pass clicked tab as input parameter
    switchTab(userTab);
});
searchTab.addEventListener("click",()=>{
    // pass clicked tab as input parameter
    switchTab(searchTab);
});

async function fetchUserweatherInfo(coordinates){
    const {lat,lon} = coordinates;
    // make grantcontainer invisible
    grantAccesscontainer.classList.remove("active");
    // meke loader visible
    loadingscreen.classList.add("active");

    // API CALL
    try{
        const response = await fetch (
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        const data =await response.json();

        loadingscreen.classList.remove("active");
        userInfocontainer.classList.add("active");

        renderWeatherInfo(data);
    }
    catch(err){
        alert(" your location not found");
    }
}

function renderWeatherInfo(weatherInfo){
    // fristly , we hava to fetch the element
    const cityName = document.querySelector("[data-cityName]");
    const countryIcon = document.querySelector("[data-countryIcon]");
    const desc = document.querySelector("[data-weatherDesc]");
    const weatherIcon = document.querySelector("[data-weatherIcon]");
    const temp = document.querySelector("[data-temp]");
    const windspeed = document.querySelector("[data-windSpeed]");
    const humidity = document.querySelector("[data-humidity]");
    const cloudness = document.querySelector("[data-cloud]");

    //fetch values from weatherINFO ojbect and put it UI elements
    cityName.innerText = weatherInfo?.name;
    countryIcon.src =`https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    desc.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `http://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
    temp.innerText = `${weatherInfo?.main?.temp} °C`;
    windspeed.innerText =`${weatherInfo?.wind?.speed}m/s`;
    humidity.innerText  =`${weatherInfo?.main?.humidity}% ` ;
    cloudness.innerText =`${weatherInfo?.clouds?.all}% `;
}


function getLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else{
        alert('no geolocation support available');
    }
}

function showPosition(position){
    const userCoordinate = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    }
    // getfromSessionStorage();
    sessionStorage.setItem("user-coordinates",JSON.stringify(userCoordinate));
    fetchUserweatherInfo(userCoordinate);
}
const grantAccessButton = document.querySelector('[data-grantAccess]');
grantAccessButton.addEventListener("click",getLocation);

const searchInput = document.querySelector('[data-searchInput]');
searchform.addEventListener("submit",(e)=>{
    e.preventDefault();
    let cityName = searchInput.value;
    if(cityName ==="")
        return;
    fetchUserweatherInfo(searchInput.value);
  searchInput.value = "";
});
async function fetchUserweatherInfo(city){
    loadingscreen.classList.add("active");
    userInfocontainer.classList.remove("active");
    grantAccesscontainer.classList.remove("active");
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);

        const data = await response.json();
        loadingscreen.classList.remove("active");
        userInfocontainer.classList.add("active");
        renderWeatherInfo(data);
    }
    catch(err){
        
    }
}