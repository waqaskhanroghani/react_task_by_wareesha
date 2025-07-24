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
        </div>
    )
}

export default Disc