import { useState } from 'react'
function ActionButton(props) {
    const [count, setCount] = useState(0)

    function Increase() {
        setCount(count + 1);
    }
    function Decrease() {

        {count > 0 ? setCount(count -1) : setCount(0)}
    }
    function Reset(){
        setCount(0);
        
    }
    return (
        < div className="increase-button">
            <div>{props.ActionButton}</div>
        <h1>{count}</h1>
        <button onClick = {Increase}>Increase</button>
        <button onClick = {Decrease}>Decrease</button>
        <button onClick = {Reset}>Reset</button>
        
        </div>
    )
}

export default ActionButton