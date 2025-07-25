import "./style.css"
import Cards from "../cards"
import imgset from "../../assets/Dest2.jpg"

function Divs() {
    return (
        <div className="Divs">
                <img src={imgset} />
                <Cards/>
        </div>
    )
}

export default Divs