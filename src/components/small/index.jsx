import "./style.css"
import image from "../../assets/mosque.png"
import img from "../../assets/load.png"
import IMAGE from "../../assets/heart .png"

function Small() {
    return (
        <div className="small">
            <img src={image}/>
            <div className="in">
            <h12>Ongoing</h12>
            <br/>
            <h11>Trip to rome</h11>
            <br/>
            <h12>40%</h12><h11>completed</h11>
            <img src={img} className="load"/>
            </div>
            <img src={IMAGE} className="heart"/>
        </div>
        
    )
}

export default Small
