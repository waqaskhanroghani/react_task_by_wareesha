import Design from "../Design"
import Div from "../div"
import Divs from "../divs"
import Divss from "../divss"
import "./style.css"

function Inner() {
    return (
        <div className="inner">
            <Div/>
            <Divs/>
            <Divss/>
            <Design/>
        </div>
    )
}

export default Inner