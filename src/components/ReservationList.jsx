import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchReservations, cancelReservation } from '../redux/reservationSlice'

export default function ReservationList(){
  const dispatch = useDispatch()
  const { data } = useSelector(s => s.reservations)

  useEffect(()=>{ dispatch(fetchReservations()) }, [dispatch])

  return (
    <div className="container mt-3">
      <h2>Reservations</h2>
      {data.length === 0 && <p>No reservations found.</p>}
      {data.map(r => (
        <div className="card p-3 mb-2" key={r.id}>
          <p><b>{r.name}</b> reserved Room <b>{r.roomId}</b></p>
          <p>{r.checkIn || '—'} → {r.checkOut || '—'}</p>
          <button className="btn btn-danger btn-sm" onClick={()=>dispatch(cancelReservation(r.id))}>Cancel</button>
        </div>
      ))}
    </div>
  )
}
