import "./style.css"
import img from "../../assets/Social.png"
import image from "../../assets/Social (1).png"
import imag from "../../assets/Social (2).png"
import Image from "../../assets/Play Store.png"
import IMage from "../../assets/Google Play.png"


function Footer() {
    return (
        <div className="foot">
            <div className="footer">
                <div className="foot1">
                    <h15>Jadoo.</h15>
                    <br />
                    <br />
                    <h9>Book your trip in minute, get full<br /> Control for much longer.
                    </h9>
                </div>
                <div className="foot2">
                    <div className="a">
                        <h14>Company</h14>
                        <br />
                        <br />
                        <h9>About</h9>
                        <br />
                        <h9>Career</h9>
                        <br />
                        <h9>Mobile</h9>
                    </div>
                    <div className="as">
                        <h14>Contact</h14>
                        <br />
                        <br />
                        <h9>Help/FAQ</h9>
                        <br />
                        <h9>Press</h9>
                        <br />
                        <h9>Affilates</h9>
                    </div>
                    <div className="aaa">
                        <h14>More</h14>
                        <br />
                        <br />
                        <h9>Airlinefees</h9>
                        <br />
                        <h9>Airline</h9>
                        <br />
                        <h9>Low fare tips</h9>
                    </div>
                </div>
                <div className="foot3">
                    <div className="up">
                        <img src={img} />
                        <img src={image} />
                        <img src={imag} />
                    </div>
                    <div className="down">
                        <h9>Discover our app</h9>
                        <div className="butons">
                            <img src={Image} className="play" />
                            <img src={IMage} className="google" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="link"><h9>All rights reserved@jadoo.co</h9></div>
        </div>
    )
}

export default Footer