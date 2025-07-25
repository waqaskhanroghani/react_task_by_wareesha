import "./style.css"
import Outer from "../outer"
import Inner from "../inner"

function Destination(){
    return(
        <div className="destination">
            <Outer/>
            <Inner/>
        </div>

    )
}

export default Destination