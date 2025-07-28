import "./style.css"
import imgset from "../../assets/Arrow.png"

function Cards() {
    return (
        <div className="Cards">
            <img src={imgset} />
            <h7><pre>12 Days Trip</pre></h7>
            <h8><pre>London, UK           $4.2k</pre></h8>
            
        </div>
    )
}

export default Cards