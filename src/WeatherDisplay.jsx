import React from 'react'

function WeatherDisplay({weather}) {
  return (
    <div>
        <h1>
            Current Temperature in {weather.city} is {weather.temp} C
        </h1>
    </div>
  )
}

export default WeatherDisplay;
