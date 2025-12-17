import React, {useState} from "react"

function Counter(){

    const [count, setCount] = useState(0);

    const incremetCount = () =>{
        setCount(count + 1);
    }

    const decremetCount = () =>{
        setCount(count - 1);
    }

    const restCount = () =>{
        setCount(0);
    }

    return(
        <div className="counter-container">
            <p className="counter-display">{count}</p>
            <button className="counter-button" onClick={decremetCount} >-</button>
            <button className="counter-button" onClick={restCount} >Reset</button>
            <button className="counter-button" onClick={incremetCount} >+</button>
        </div>
    )

}

export default Counter