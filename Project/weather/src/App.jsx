import { useEffect, useState } from 'react'
import './App.css'
import PropTypes from "prop-types";

/* 
  Import Images
*/
import searchIcon from './assets/icons8-search-50.png';
import clearIcon from './assets/clear.jpeg';
import cloudIcon from './assets/cloud.jpeg';
import drizzleIcon from './assets/drizzle.jpeg';
import humidityIcon from './assets/humidity.png';
import snowIcon from './assets/snow.jpeg';
import windIcon from './assets/snow.jpeg';
import rainIcon from './assets/rain.jpeg';

const WeatherDetails =({icon,temp,city,country,lat,long,humidity,wind})=>{
  return(
    <>
    <div className='image'>
      <img src={icon} alt="Clear" />
    </div>
    <div className="temp">
      {temp}° C
    </div>
    <div className='location'>{city}</div>
    <div className='country'>{country}</div>
    <div className='cord'>
      <div >
        <span className='lat'>latitude</span>
        <span> {lat}</span>
      </div>
      <div >
        <span className='long'>longitude</span>
        <span> {long}</span>
      </div>

    </div>
    <div className='data-container'>
      <div className='element'>
        <img src={humidityIcon} alt="humidity" className='icon' />
        <div className='data'>
          <div className='humidity-percent'>{humidity}%</div>
          <div className='text'>Humidity</div>
        </div>
      </div>
      <div className='element'>
        <img src={windIcon} alt="wind" className='icon' />
        <div className='data'>
          <div className='wind-percent'>{wind} km/h</div>
          <div className='text'>Wind Percent</div>
        </div>
      </div>
    </div>


    </>
  )
}


function App() {
  const[text,setText] = useState("London")
  const[icon,setIcon] = useState(snowIcon);
  const[temp,setTemp] = useState(0);
  const[city,setCity] = useState("");
  const[country,setCountry] = useState("");
  const[lat,setLat] = useState(0);
  const[long,setLong] = useState(0);
  const[humidity,setHumidity] = useState(0);
  const[wind,setWind] = useState(0);

  const[citynotFound,setCityNotfound] = useState(false);
  const[loading,setLoading] = useState(false);

  const weatherIconMap = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": drizzleIcon,
    "03n": drizzleIcon,
    "04d": drizzleIcon,
    "04n": drizzleIcon,
    "09d": rainIcon,
    "09n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,
  };

  const search = async ()=>{
    setLoading(true);
    let api_key = '5a99236675d2207660ecdb7c30196ba0'
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;
    try{
      let res =  await fetch(url);
      let data =  await res.json();
      if(data.cod === "404"){
        console.log("data not found")
        setCityNotfound(true);
        setLoading(false);
        return;
      }
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLong(data.coord.lon);
      const weathercode = data.weather[0].icon;
      setIcon(weatherIconMap[weathercode] || clearIcon);
      setCityNotfound(false);


    }
    catch(error){
      console.error("An error occurres",error);
    }finally{
      setLoading(false);
    }
  }

  const handleCity = (e)=>{
    setText( e.target.value);
  }
  const handleKeydown = (e)=>{
    if (e.key ==='Enter'){
      search();
    }
  }
  useEffect(function(){
    search()
  },[])
  return (
    <>
      <div className="container">
        <div className='input-container'>
          <input  className = "cityInput" type="text" placeholder='Search City' 
          onChange={handleCity}  onKeyDown={handleKeydown}/>
          <div className='searchicon'>
            <img src={searchIcon} alt="" onClick={()=>search()} />
        </div>
          
      </div>
      {!loading && !citynotFound && <WeatherDetails icon ={icon} temp={temp} city={city} country = {country} lat = {lat} long = {long}
        humidity = {humidity} wind = {wind}/>}
      </div>
      {loading &&<div className='loading-message'>
        Loading ....
      </div>}
      {citynotFound &&<div className='city-not-found'>
        City Not Found
      </div>}
      <p className='copyright'> Designed by <span>Girish</span></p>
      

    </>
  )
}
WeatherDetails.propTypes={
  icon: PropTypes.string.isRequired,
  temp: PropTypes.number.isRequired,
  city: PropTypes.string.isRequired,
  country: PropTypes.string.isRequired,
  humidity: PropTypes.number.isRequired,
  wind: PropTypes.number.isRequired,
  lat: PropTypes.number.isRequired,
  long: PropTypes.number.isRequired,
}

export default App
