import "./style.css"
import imgset from "../../assets/Arrow.png"

function Card() {
    return (
        <div className="Card">
            <img src={imgset}  />
            <h7><pre>10 Days Trip</pre></h7>
            <h8><pre>Rome, Italty         $5,42k</pre></h8>
        </div>
    )
}

export default Card