import React, { useEffect, useState } from 'react'
import { apiServices } from '../../api'

export default function AdminRoomReservations(){
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    setLoading(true)
    apiServices.listRoomReservations().then(r=> setReservations(r || [])).catch(()=>{}).finally(()=> setLoading(false))
  }, [])

  const remove = async (id) => {
    if (!confirm('Delete reservation?')) return
    try{
      await apiServices.deleteRoomReservation(id)
      setReservations(s => s.filter(x => x.id !== id))
    }catch(e){ alert('Delete failed') }
  }
  const cancel = async (id) => {
    if (!confirm('Cancel reservation?')) return
    try{
      await apiServices.cancelRoomReservation(id)
      // update status locally
      setReservations(s => s.map(r => r.id === id ? ({ ...r, status: 'Cancelled' }) : r))
    }catch(e){ alert('Cancel failed') }
  }

  return (
    <section>
      <h2 className="text-2xl mb-4">Room Reservations (Admin)</h2>
      {loading ? <div>Loading...</div> : (
        <div className="grid gap-3">
          {reservations.map(r => (
            <div key={r.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{r.roomNumber ?? r.RoomNumber ?? r.room?.roomNumber ?? r.room?.RoomNumber ?? `Reservation #${r.id}`}</div>
                <div className="text-sm text-gray-600">{r.checkInDate ?? r.CheckInDate} → {r.checkOutDate ?? r.CheckOutDate}</div>
                <div className="text-sm text-gray-700">User: {r.userName ?? r.UserName ?? r.userName}</div>
                <div className="text-sm text-gray-700">Guests: {r.guestCount ?? r.GuestCount}</div>
                <div className="text-sm text-gray-600">Status: {r.status ?? r.Status}</div>
              </div>
              <div className="flex gap-2">
                {((r.status ?? r.Status) !== 'Cancelled') && (
                  <button onClick={()=> cancel(r.id)} className="px-3 py-1 border rounded text-yellow-700">Cancel</button>
                )}
                <button onClick={()=> remove(r.id)} className="px-3 py-1 border rounded text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
