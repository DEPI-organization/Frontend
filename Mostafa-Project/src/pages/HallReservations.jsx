import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiServices } from '../api'

export default function HallReservations(){
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(false)
  const role = apiServices.getRole()
  const isAdmin = String(role) === '2' || String(role).toLowerCase() === 'admin'

  useEffect(()=>{
    setLoading(true)
    const loader = isAdmin ? apiServices.listHallReservations() : apiServices.myHallReservations()
    loader.then(r=> setReservations(r || [])).catch(()=>{}).finally(()=> setLoading(false))
  }, [isAdmin])

  const remove = async (id) => {
    if (!confirm('Delete reservation?')) return
    try{
      await apiServices.deleteHallReservation(id)
      setReservations(s => s.filter(x => x.id !== id))
    }catch(e){ alert('Delete failed') }
  }

  const cancel = async (id) => {
    if (!confirm('Cancel reservation?')) return
    try{
      await apiServices.cancelHallReservation(id)
      setReservations(s => s.map(r => r.id === id ? ({ ...r, status: 'Cancelled' }) : r))
    }catch(e){ alert('Cancel failed') }
  }

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl">Hall Reservations</h2>
        <div className="text-sm text-gray-600">Viewing: {isAdmin ? 'All (admin)' : 'My reservations'}</div>
      </div>
      {loading ? <div>Loading...</div> : (
        <div className="grid gap-3">
          {reservations.length === 0 && <div className="text-sm text-gray-600">No reservations found.</div>}
          {reservations.map(r => (
            <div key={r.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <Link to={`/bookings/hall/${r.id}`} className="font-semibold text-blue-600">{r.hallName ?? r.HallName ?? `Reservation #${r.id}`}</Link>
                <div className="text-sm text-gray-600">{r.eventDate ?? r.EventDate} {r.startTime ?? r.StartTime} → {r.endTime ?? r.EndTime}</div>
                <div className="text-sm text-gray-700">User: {r.userName ?? r.UserName ?? r.user?.username ?? ''}</div>
                <div className="text-sm text-gray-700">Guests: {r.guestCount ?? r.GuestCount}</div>
                <div className="text-sm text-gray-600">Status: {r.status ?? r.Status}</div>
              </div>
              <div className="flex gap-2">
                {isAdmin ? (
                  <button onClick={()=> remove(r.id)} className="px-3 py-1 border rounded text-red-600">Delete</button>
                ) : (
                  ((r.status ?? r.Status) !== 'Cancelled') && (
                    <button onClick={()=> cancel(r.id)} className="px-3 py-1 border rounded text-red-600">Cancel</button>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
