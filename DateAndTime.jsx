import { useState, useEffect } from "react";


export function DateTime() {


    const [time, setTime] = useState(new Date());

    
        useEffect(() => {
            // Update every second
            const timer = setInterval(() => {
                setTime(new Date());
            }, 1000);

            // Cleanup interval on component unmount
            return () => clearInterval(timer);
        }, []);

        // Format date and time
   

        const formattedTime = time.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });

        return (
            <div style={{ fontFamily: "Arial", textAlign: "center" , fontSize:"30px"}}>
                <h3>{formattedTime}</h3>
            </div>
        );
    }



