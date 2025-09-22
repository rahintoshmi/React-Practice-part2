import { use, useState } from "react"

export default function Batsman(){
    const [runs,setRuns] = useState(0);
    const handleSingle= ()=>{
        const singles = runs + 1;
        setRuns(singles);
    }
    const handleFour= ()=> {
        const fours = runs +4;
        setRuns(fours);
    }
    const [sixes,setSixes] = useState(0);
    const handleSix= ()=> {
        const six = runs +6;
        const sixe = sixes + 1;
        setSixes(sixe);
        setRuns(six);
    }
   
    return(
        <div>
            <h3>Score:{runs}</h3>
            <p> Six: {sixes}</p>
            {
                runs > 50 && <p>You Score 50!!!!</p>
            }
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}