import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchReservations = createAsyncThunk('reservations/fetch', async () => {
  const res = await axios.get('http://localhost:5000/reservations')
  return res.data
})

export const makeReservation = createAsyncThunk('reservations/make', async (reservation) => {
  // If JSON Server is running this will persist; otherwise the UI will still update optimistically.
  try {
    const res = await axios.post('http://localhost:5000/reservations', reservation)
    return res.data
  } catch (e) {
    // fallback to return the reservation (optimistic)
    return reservation
  }
})

export const cancelReservation = createAsyncThunk('reservations/cancel', async (id) => {
  try {
    await axios.delete(`http://localhost:5000/reservations/${id}`)
    return id
  } catch (e) {
    return id
  }
})

const reservationSlice = createSlice({
  name: 'reservations',
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservations.fulfilled, (state, action) => { state.data = action.payload })
      .addCase(makeReservation.fulfilled, (state, action) => { state.data.push(action.payload) })
      .addCase(cancelReservation.fulfilled, (state, action) => {
        state.data = state.data.filter(r => r.id !== action.payload)
      })
  }
})

export default reservationSlice.reducer
