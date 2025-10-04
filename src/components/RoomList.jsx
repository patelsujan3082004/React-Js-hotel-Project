import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRooms } from '../redux/roomSlice'

export default function RoomList() {
  const dispatch = useDispatch()
  const { data, loading } = useSelector(s => s.rooms)
  const [filter, setFilter] = useState('all')

  useEffect(() => { dispatch(fetchRooms()) }, [dispatch])

  const filtered = data.filter(r => filter === 'all' ? true : (filter === 'available' ? r.available : !r.available))

  if (loading) return <div className="container mt-3">Loading...</div>

  return (
    <div className="container mt-3">
      <h2>Available Rooms</h2>
      <div className="mb-2">
        <select className="form-select w-auto" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="available">Available</option>
          <option value="unavailable">Not Available</option>
        </select>
      </div>
      <div className="row">
        {filtered.map(room => (
          <div className="col-md-4" key={room.id}>
            <div className="card mb-3">
              {/* Image */}
              {room.image && (
                <img 
                  src={room.image} 
                  alt={room.type} 
                  className="card-img-top" 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{room.type}</h5>
                <p className="card-text">Price: ₹{room.price}</p>
                <p className="card-text">Status: {room.available ? 'Available ✅' : 'Not Available ❌'}</p>
                <p className="card-text">Features: {room.features?.join(', ')}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
