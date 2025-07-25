import "./style.css"
import Card from "../card"
import imgset from "../../assets/Dest1.png"

function Div() {
    return (
        <div className="Div">
                <img src={imgset} />
                <Card/>
        </div>
    )
}

export default Div
