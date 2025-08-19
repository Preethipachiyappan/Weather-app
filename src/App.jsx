import { useState,useEffect} from 'react'
import './App.css'
import PropTypes from 'prop-types';
import searchIcon from "./assets/search.png";
import clearIcon from "./assets/clear.png";
import cloudIcon from "./assets/cloud.png";
import drizzleIcon from "./assets/drizzle.png";
import rainIcon from "./assets/rain.png";
import windIcon from "./assets/wind.png";
import snowIcon from "./assets/snow.png";
import humidityIcon from "./assets/humidity.png";

const WeatherDetails = ({ icon, temp,city,country,lat,log,humidity,wind}) => {
  return (
    <>
      <div className="image">
        <img src={icon} alt="Image"/>
      </div>
      <div className="temp">{temp}°C</div>
      <div className="location">{city}</div>
      <div className="country">{country}</div>
      <div className="cord">
        <div>
          <span className='lat'>Latitude</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className='log'>Longitude</span>
          <span>{log}</span>
        </div>
      </div>
      <div className='data-container'>
        <div className='element'>
          <img src={windIcon} alt="wind" className='icon'/>
          <div className='data'>
            <div className='wind-percent'>{wind}km/hr</div>
            <div className='text'>Wind speed</div>
          </div>
        </div>
        <div className='element'>
          <img src={humidityIcon} alt="humidity" className='icon humidity'/>
          <div className='data'>
            <div className='humidity-percent'>{humidity}%</div>
            <div className='text'>humidity</div>
          </div>
        </div>
      </div>
    </>
  );
};
WeatherDetails.propTypes={
  icon: PropTypes.string.isRequired,
  temp: PropTypes.number.isRequired,
  city: PropTypes.string.isRequired,
  country: PropTypes.string.isRequired,
  lat: PropTypes.number.isRequired,
  log: PropTypes.number.isRequired,
  humidity: PropTypes.number.isRequired,
  wind: PropTypes.number.isRequired,
};
function App() {
  let api_key = "e0c2ab6057d1312950152bcd572c1143";

  const [text, setText] = useState('chennai');
  const [icon, setIcon] = useState(snowIcon);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [lat, setLat] = useState(0);
  const [log, setLog] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [wind, setWind] = useState(0);
 const [cityNotFound, setCityNotFound]=useState(false);
 const[loading, setLoading]=useState(false);
 const [error, setError] = useState(null);
 const weatherIconMap ={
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
  const search = async () => {
    setLoading(true);
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=metric`;
    try {
      let res = await fetch(url);
      let data = await res.json();
      //console.log(data);
      if(data.cod === '404'){
        console.log("City not found");
        setCityNotFound(true);
        setLoading(false);
        return;
      }

      if (data.cod === 200) {
        setTemp(data.main.temp);
        setCity(data.name);
        setCountry(data.sys.country);
        setLat(data.coord.lat);
        setLog(data.coord.lon);
        setHumidity(data.main.humidity);
        setWind(data.wind.speed);
       
        const weatherIconCode= data.weather[0].icon;
        setIcon(weatherIconMap[weatherIconCode]||clearIcon);
        setCityNotFound(false);
      }
    } catch (error) {
      console.error("An error occurred:", error.message);
      setError("An error occured while fetching weather data");
    }finally{
      setLoading(false);
    }
  };

  const handleCity = (e) => {
    setText(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      search();
    }
  };
useEffect(function(){
  search();
},[]);
  return (
    <>
      <div className='container'>
        <div className='input-container'>
          <input 
            type="text" 
            className='cityInput' 
            placeholder='Search city'
            onChange={handleCity}
            value={text} 
            onKeyDown={handleKeyDown}
          />
          <div className='search-icon' onClick={search}>
            <img src={searchIcon} alt='Search' />
          </div>        
        </div>
        
        

       {loading && <div className='loading-message'>Loading...</div>}
        {error && <div className='error-message'>{error}</div>}
        {cityNotFound&&<div className='city-not-found'>city not found</div>}

        {!loading && !cityNotFound&&<WeatherDetails 
          icon={icon} 
          temp={temp} 
          city={city}
          country={country} 
          lat={lat} 
          log={log} 
          humidity={humidity} 
          wind={wind}
        />}
        <p className='copyright'>Designed By <span>Preethi</span></p>
      </div>
    </>
  )
}

export default App;
