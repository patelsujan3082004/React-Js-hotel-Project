import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import RoomList from './components/RoomList'
import ReservationForm from './components/ReservationForm'
import ReservationList from './components/ReservationList'
import Home from './components/Home'

export default function App(){
  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/room" element={<RoomList />} /> */}
        <Route path="/rooms" element={<RoomList />} />
        <Route path="/reserve" element={<ReservationForm />} />
        <Route path="/reservations" element={<ReservationList />} />
      </Routes>
    </Router>
  )
}
