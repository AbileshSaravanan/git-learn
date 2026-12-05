import React, { useState } from 'react';

function ConditionCheck() {

    const [value, setValue] = useState("");
    const [result, setResult] = useState("");

    function checkValue() {

        if (value === "") {
            setResult("Please enter a value");
        }
        else if (value >= 80) {
            setResult("Overspeeding");
        }
        else if (value >= 40 && value <= 80) {
            setResult("Normal Speed");
        }
        else {
            setResult("Too Slow");
        }
    }

    return (
        <div>
            <h1>Traffic Violation <span role="img" aria-label="highway road">
                    {"\u{1F6E3}\uFE0F"}
            </span> </h1>
            

            <input
                type="number"
                placeholder="How much speed?"
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />

            <button onClick={checkValue}>Check</button>

            <h2>{result}</h2>

        </div>
    );
}

export default ConditionCheck;