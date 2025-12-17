import React, {useState}  from "react"

function MyComponent({default_name = 'Guest'}){
    const [name, setName] = useState(default_name);
    const [age, setAge] = useState(0);
    const [isEmployed, setIsEmployed] = useState(false);

    const updateName = () => {
        setName("ShiploSHS");
    }

    const incrementAge = () =>{
        setAge (age+1);
    }

    const toggleEmployedStatus = () =>{
        setIsEmployed(!isEmployed);
    }

    return(
        <div>
            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>
            <hr />
            <p>Age: {age}</p>
            <button onClick={incrementAge}>Set Age</button>
            <hr />
            <p>Is Employed: {isEmployed ? "Yes" : "No"}</p>
            <button onClick={toggleEmployedStatus}>Toggle Status</button>
        </div>
    )
}
export default MyComponent