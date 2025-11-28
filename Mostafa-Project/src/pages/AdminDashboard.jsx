import { useEffect, useState } from 'react'
import { apiServices } from '../api'

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    apiServices.listAllReservations().then(res => setBookings(res.data || [])).catch(() => {
      setBookings([{ id: 'b1', user: 'demo', room: 'Large Hall', date: '2025-12-01' }])
    })
  }, [])

  return (
    <section>
      <h2 className="text-2xl font-bold">Admin Dashboard</h2>
      <p className="mt-2">Manage rooms, halls, bookings and users.</p>

      <div className="mt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Recent Bookings</h3>
          <a className="text-blue-600" href="/admin/rooms">Manage Rooms & Halls</a>
        </div>
        <ul className="mt-2 space-y-2">
          {bookings.map(b => (
            <li key={b.id} className="border p-2 rounded">
              <div className="font-semibold">{b.userName || b.user}</div>
              <div>Room: {b.roomNumber || b.room}</div>
              <div>From: {new Date(b.checkInDate || b.checkIn || b.date).toLocaleDateString()}</div>
              <div>To: {new Date(b.checkOutDate || b.checkOut || b.time).toLocaleDateString()}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
