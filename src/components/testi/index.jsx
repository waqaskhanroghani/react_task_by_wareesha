import "./style.css"
import imgset from "../../assets/loading.png"
import Note from "../note"

function Testimonal() {
    return (
        <div className="testimonal">
            <Note />
            <div className="right">
                <h9>TESTIMONALS</h9>
                <br />
                <h10>What People Say <br />About Us.</h10>
                <br />
                <img src={imgset} />
            </div>
        </div>
    )
}

export default Testimonal
