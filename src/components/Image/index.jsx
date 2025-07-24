import image from "../../assets/image.png"
import Plane from "../Plane"
import "./style.css"

function Image() {
    return (
        <div id="Image">
            <img alt="image hero section" src={image} />
            <Plane/>
        </div>
    )
}

export default Image