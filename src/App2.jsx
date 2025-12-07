import { useState } from "react";

function App2() {
    // let count = 0;
    // function increaseCount(){
    //   count++;
    //   document.querySelector('p').innerText = `Counter: ${count}`;  
    // } // This is not the React way of doing things

    // React way of doing things using useState hook   
    const [count, setCount] = useState(5);

    function increaseCount() {
        if (count < 10) setCount(count + 1);
    }

    function decreaseCount() {
        if (count > 0) setCount(count - 1);
    }

    function resetCount() {
        setCount(5);
    }

    return (
        <>
            <p>Counter: {count}</p>

            <button onClick={increaseCount}>Increment</button>
            <button onClick={decreaseCount}>Decrement</button>
            <button onClick={resetCount}>Reset</button>
        </>
    );
}


export default App2;