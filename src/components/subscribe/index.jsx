import "./style.css"
import img from "../../assets/signs.png"
import image from "../../assets/grey.png"
import IMage from "../../assets/swing1.png"
import IMAge from "../../assets/swing2.png"
import IMAGE from "../../assets/blue icon.png"
import imAge from "../../assets/email.png"

function Subscribe() {
    return (
        <div className="subscribe">
            <div className="align">
                <div className="inalign">
                    <img src={image} className="pic" />
                    <div className="round">
                        <img src={IMage} className="swing" />
                        <img src={IMAge} className="swings" />
                        <div className="blue">
                            <img src={IMAGE} />
                        </div>
                        <div className="text">
                            <h13>Subscribe to get information, latest news and other
                                interesting offers about Jadoo</h13>
                        </div>
                        <div className="forms">
                            <form class="email-form">
                                <label for="email" class="email-label">
                                    <img src={imAge} alt="Email Icon" className="icon"></img>
                                    <input type="email" id="email" placeholder="Your email" >
                                    </input>
                                </label>
                            </form>
                            <button id="buton" type="submit" onClick={() => alert('Thank you for subscribing!')}>Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <img src={img} className="sign" />
        </div>
    )
}

export default Subscribe