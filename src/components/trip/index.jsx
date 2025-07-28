import "./style.css"
import Value from "../value"
import Section from "../section"

function Trip() {
    return (
        <div className="Trip">
            <div className="text">
            <h5>
                Easy and Fast
            </h5>
            <h2>
                Book Your next Trip <br/>In 3 Easy Steps
            </h2>
            </div>
            <Value/>
            <Section/>
        </div>

    )

}

export default Trip