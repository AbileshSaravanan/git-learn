
import React, { useState } from 'react';

function Birthday() {

    const [date, setDate] = useState("");

    const people = [
        { name: "Abilesh", birthdayDate: "2026-07-28" },
        { name: "Vishnu", birthdayDate: "2026-12-08" },
        { name: "Parisith", birthdayDate: "2026-06-21" },
        { name: "Varsha", birthdayDate: "2026-12-08" }
    ];

    return (
        <div>
            <h2>Birthday Reminder</h2>

            <input
                type="date"
                onChange={(e) => setDate(e.target.value)}
            />

            {people.map((person, index) => {
                return (
                    <div key={index}>
                        {person.birthdayDate === date && (
                            <>
                                <h3>  Happy Birthday {person.name}!</h3>
                                {console.log(` Happy Birthday ${person.name}!`)}
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default Birthday;
