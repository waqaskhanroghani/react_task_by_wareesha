import React from "react"
import "./style.css"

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
                    <span class="arrow"></span>
                </a>
            </div>
        </div>
    )
}
export default Nevbar
