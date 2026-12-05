import React, { useState } from 'react';

function HospitalCounter() {
    const[count, setCount] = useState(0);

    const increment=()=>{
        setCount(count+1);
    }
  return (
    <div>
        <h1><i>Token Number</i></h1>
        <h2> Patient Token : {count}</h2>
        <button onClick={increment}>Next Patient</button>

        <h2>
            {count==0
            ? "Please Wait!"
        : count % 2 == 0 
        ? "Patient go to room 2"
        : "Patient go to room 1"}
        </h2>

    </div>
  )
}

export default HospitalCounter