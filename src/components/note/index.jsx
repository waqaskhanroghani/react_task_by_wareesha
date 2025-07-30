import Upper from "../upper"
import img from "../../assets/Pagination.png"
import "./style.css"

function Note() {
    return (
        <div className="note">
            <div className="under">
                <Upper/>
                <h9>Chris Thomas</h9>
                <br/>
                <p>CEO of Red Buttton</p>
            </div>
            <img src={img} className="icon"/>
        </div>

    )
}

export default Note