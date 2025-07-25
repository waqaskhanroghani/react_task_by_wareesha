import "./style.css"
import imgset from "../../assets/Arrow.png"

function Cards() {
    return (
        <div className="Cards">
            <p><pre>London, UK       $4.2k</pre></p>
            <img src={imgset} />
        </div>
    )
}

export default Cards