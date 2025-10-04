import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { makeReservation } from '../redux/reservationSlice'
import './ReservationForm.css' // We'll add CSS here

export default function ReservationForm() {
  const [form, setForm] = useState({ roomId: '', name: '', checkIn: '', checkOut: '' })
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.roomId || !form.name) return alert('Please enter Room ID and Name')
    dispatch(makeReservation({ ...form, id: Date.now() }))
    setForm({ roomId: '', name: '', checkIn: '', checkOut: '' })
    alert('Reservation made (stored on JSON Server when running).')
  }

  return (
    <div className="reservation-container">
      <h2>Hotel Booking</h2>
      <form className="reservation-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Rooms"
          value={form.roomId}
          onChange={e => setForm({ ...form, roomId: e.target.value })}
        />
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <div className="date-group">
          <div>
            <label>Check-in</label>
            <input
              type="date"
              value={form.checkIn}
              onChange={e => setForm({ ...form, checkIn: e.target.value })}
            />
          </div>
          <div>
            <label>Check-out</label>
            <input
              type="date"
              value={form.checkOut}
              onChange={e => setForm({ ...form, checkOut: e.target.value })}
            />
          </div>
        </div>
        <button type="submit">Reserve Now</button>
      </form>
    </div>
  )
}
