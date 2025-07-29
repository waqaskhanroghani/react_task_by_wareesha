import "./style.css"
import img from "../../assets/v.png"
import imgset from "../../assets/vs.png"
import image from "../../assets/vss.png"

function Value() {
    return (
        <div className="Value">
            <div className="v">
                <img src={img} />
                <div className="vpart">
                    <h9>Choose Destination</h9>
                    <p>Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Urna, tortor tempus. </p>
                </div>
            </div>
            <div className="vs">
                <img src={imgset} />
                <div className="vparts">
                    <h9>Make Payment</h9>
                    <p>Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Urna, tortor tempus. </p>
                </div>
            </div>
            <div className="vss">
                <img src={image} />
                <div className="vpartss">
                    <h9>Reach Airport on Selected Date</h9>
                    <p>Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Urna, tortor tempus. </p>
                </div>
            </div>
        </div>
    )

}

export default Value