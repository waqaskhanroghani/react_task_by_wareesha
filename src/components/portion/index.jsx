import "./style.css"
import imgset from "../../assets/Group 49.png"

function Portion() {
    return (
        <div className="Category">
            <div className="group">
                <img src={imgset} />
            </div>
            <h6>Customization</h6>
            <h3>We deliver outsourced <br/>aviation services for <br/>military customers </h3>
        </div>
    )
}

export default Portion
