import React from "react"

function Page() {
    return (
        <div id="flex-container">
            <Hero />
        </div>
    )
}

function Hero() {
    return (
        <div id="Hero">
            <Nevbar />
            <HeroContent />
            <Decore />
        </div>
    )
}

function HeroContent() {
    return (
        <div id="HeroContent">
            <Image />
            <Desc />
        </div>
    )
}

function Desc() {
    return (
        <div id="Desc">
            <h4>Best Destinations around the world</h4>
            <h1>Travel, enjoy
                and live a new
                and full life</h1>
            <p>Built Wicket longer admire do barton 
                vanity itself do in it. Preferred to 
                sportsmen it engrossed listening. Park 
                gate sell they west hard for the.</p>
        </div>
    )
}

function Image() {
    return (
        <div id="Image">
            <img src="c:\Users\waree\OneDrive\Desktop\try\projectt\image.png" />
        </div>
    )
}

function Decore() {
    return (
        <div className="Decore">
        </div>
    )

}

function Nevbar() {
    return (
        <div className="TopNav">
            <a className="Logo" href="#">Jadoo</a>
            <div className="Nav-Item">
                <a className="Nav-Item" href="#services">Destinations</a>
                <a className="Nav-Item" href="#services">Hotels</a>
                <a className="Nav-Item" href="#services">Flights</a>
                <a className="Nav-Item" href="#services">Bookings</a>
                <a className="Nav-Item" href="#login">Login</a>
                <button type="button">Sign up
                </button>
                <a className="dropdown" href="#" role="button" data-bs-toggle="dropdown">
                    EN
                </a>
            </div></div>
    )
}
export default Nevbar
