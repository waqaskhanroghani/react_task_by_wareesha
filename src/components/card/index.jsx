import "./style.css"
import imgset from "../../assets/Arrow.png"

function Card() {
    return (
        <div className="Card">
            <p><pre>Rome, Italty      $5,42k</pre></p>
            <img src={imgset} />
        </div>
    )
}

export default Card