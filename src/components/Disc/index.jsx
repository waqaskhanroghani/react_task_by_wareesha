import imgset from "../../assets/Group 4.png"
import Active from "../active"
import Category from "../category"
import Categoryy from "../part"
import Portion from "../portion"
import "./style.css"

function Disc() {
    return (
        <div className="disc">
            
            <Category/>
            <Active/>
            <Categoryy/>
            <Portion/>
            <div className="GROUP">
                <img src={imgset}/>
                </div>
        </div>
    )
}

export default Disc