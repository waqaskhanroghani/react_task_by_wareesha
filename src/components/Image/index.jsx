import image from "../../assets/image.png"
import Plane from "../Plane"
import "./style.css"

function Image() {
    return (
        <div id="Image">
            <Plane/>
            <img alt="image hero section" src={image} />
        </div>
    )
}

export default Image