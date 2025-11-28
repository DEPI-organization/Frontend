import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiServices } from '../api'

export default function MyBookings(){
  const [roomRes, setRoomRes] = useState([])
  const [hallRes, setHallRes] = useState([])
  useEffect(()=>{ apiServices.myRoomReservations().then(r=> setRoomRes(r || [])); apiServices.myHallReservations().then(r=> setHallRes(r || [])) }, [])
  const cancel = async (id, type) => {
    if (!confirm('Cancel reservation?')) return
    try{
      if (type === 'room') await apiServices.cancelRoomReservation(id)
      else await apiServices.cancelHallReservation(id)
      window.location.reload()
    }catch(e){ alert('Cancel failed') }
  }
  return (
    <section>
      <h2 className="text-2xl mb-4">My Bookings</h2>
      <div className="grid gap-4">
        {[...roomRes.map(r=> ({...r, type:'room'})), ...hallRes.map(h=> ({...h, type:'hall'}))].map(b => (
          <div key={b.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <Link to={`/bookings/${b.type}/${b.id}`} className="font-semibold text-blue-600">{b.title || b.name || `Reservation #${b.id}`}</Link>
              <div className="text-sm text-gray-600">{b.startDate} → {b.endDate}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=> cancel(b.id, b.type)} className="px-3 py-1 border rounded text-red-600">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

