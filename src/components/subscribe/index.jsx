import "./style.css"
import img from "../../assets/signs.png"
import image from "../../assets/grey.png"
import IMage from "../../assets/swing1.png"
import IMAge from "../../assets/swing2.png"

function Subscribe() {
    return(
        <div className="subscribe">
            <div className="align">
                <div className="inalign">
                <img src={image} className="pic"/>
                <img src={IMage} className="swing"/>
                <img src={IMAge} className="swings"/> 
            </div>
            </div>
            <img src={img} className="sign"/>
        </div>
    )
}

export default Subscribe