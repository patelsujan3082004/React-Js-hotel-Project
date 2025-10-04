import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="hotel-navbar">
      <div className="navbar-container">
        <Link className="brand" to="/">Hotel System</Link>
        <div className="nav-links">
          <Link className='nav-btn' to="/">Home</Link>
          <Link className="nav-btn" to="/rooms">Rooms</Link>
          <Link className="nav-btn" to="/reservations">Reservations</Link>
          <Link className="nav-btn primary-btn" to="/reserve">Make Reservation</Link>
        </div>
      </div>
    </nav>
  )
}
