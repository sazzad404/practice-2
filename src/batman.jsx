import { useState } from "react"

export default function Batman(){
    const [runs, setRun]= useState(0)
    const [sixes, setSixes]= useState(0)
    const[four, setFour] = useState(0)

    const handleSingle=()=>{
        const updateRun = runs+1;
        setRun(updateRun)

    }

    const handleFour = ()=>{
        const updateRun = runs+4;
        const updateFour = four +1;
        setFour(updateFour);
        setRun(updateRun)
    }
    const handleSix = ()=>{
        const updateRuns = runs + 6;
        const updateSix = sixes+1
        setSixes(updateSix)
        setRun(updateRuns)
    }

    return(
        <div>
            <h3>Player: Bangla Batman</h3>
            <p><small>six: {sixes}</small></p>
            <p><small>Four: {four}</small></p>
            {
                runs>50 && <p>Your score 50</p>
            }
            <h1>score: {runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>

        </div>
    )
}