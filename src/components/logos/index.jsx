import "./style.css"
import img from "../../assets/1.png"
import image from "../../assets/2.png"
import Img from "../../assets/3.png"
import Image from "../../assets/4.png"
import imgset from "../../assets/5.png"


function Logos(){
    return(
        <div className="logos">
            <img src={img} className="Logo"/>
            <img src={image} className="log"/>
            <img src={Img} className="logo"/>
            <img src={Image} className="logos"/>
            <img src={imgset} className="logoes"/>
        </div>

    )
}

export default Logos