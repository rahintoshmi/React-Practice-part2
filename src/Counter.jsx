import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0);
    const handleAdd = ()=> {
        const newCount = count + 1;
        setCount(newCount)
    }
    const style={
        border: "1px solid red",
        padding: "10px"
    }
    return(
        <div style={style}>
            <h3>Count: {count}</h3>
            <button onClick={handleAdd}>Add:</button>

        </div>
        
    )
}