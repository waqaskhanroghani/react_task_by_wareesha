import "./style.css"
import img from "../../assets/scene.jpg"
import image from "../../assets/LEAF.png"
import imag from "../../assets/map icon.png"
import imgset from "../../assets/send.png"
import Image from "../../assets/building 1.png"
import Small from "../small"

function Section() {
    return (
        <div className="Section">
            <img src={img} />
            <h11>Trip to Greece</h11>
            <br />
            <h12>14-29 June| by Robbin j
            </h12>
            <Small />
            <div className="opt">
                <img src={image} />
                <img src={imag} />
                <img src={imgset} />
            </div>
            <img src={Image} className="building"/>
            <h12>24 people going</h12> 
        </div>
    )
}

export default Section