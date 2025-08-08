import "./style.css"
import img from "../../assets/Play button.png"

function Desc() {
    return (
        <div id="Desc">
            <h4>Best Destinations around the world</h4>
            <h1>Travel, enjoy<br />and live a new<br /> and full life</h1>
            <p>Built Wicket longer admire do barton vanity itself do in it.<br /> Preferred to
                sportsmen it engrossed listening. Park gate <br />sell they west hard for the.</p>
        <div className="CTA">
            <a href="#" className="cta-button"onClick={() => alert('Move to the next page to find more about it.')}>Find out more</a>
            <a href="#" className="play-demo">
                <img src={img}/>
                <span className="btn-text">PlayDemo</span>
            </a>
        </div>
        </div>
    )
}

export default Desc
