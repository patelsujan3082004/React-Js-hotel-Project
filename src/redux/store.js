import { configureStore } from '@reduxjs/toolkit'
import roomReducer from './roomSlice'
import reservationReducer from './reservationSlice'

export const store = configureStore({
  reducer: {
    rooms: roomReducer,
    reservations: reservationReducer
  }
})
