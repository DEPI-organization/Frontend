import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiServices } from '../../api'

export default function AdminRooms(){
  const [rooms, setRooms] = useState([])
  useEffect(()=>{ apiServices.listRooms().then(r=> setRooms(r || [])) }, [])
  const del = async (id) => {
    if (!confirm('Delete room?')) return
    try{ await apiServices.deleteRoom(id); setRooms(s=> s.filter(x=> x.id !== id)) }catch(e){ alert('Delete failed') }
  }
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl">Rooms</h2>
        <Link to="/admin/rooms/new" className="px-3 py-1 bg-green-600 text-white rounded">New Room</Link>
      </div>
      <div className="grid gap-3">
        {rooms.map(r=> (
          <div key={r.id} className="bg-white p-3 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{r.roomNumber ?? r.RoomNumber ?? r.name ?? 'Room'}</div>
              <div className="text-sm text-gray-600">{r.description ?? r.Description}</div>
              <div className="text-sm text-gray-800">Price: ${r.pricePerNight ?? r.PricePerNight ?? r.price ?? 0}</div>
            </div>
            <div className="flex gap-2 items-center">
              <Link to={`/admin/rooms/${r.id}/edit`} className="px-3 py-1 border rounded">Edit</Link>
              <button onClick={()=> del(r.id)} className="px-3 py-1 border rounded text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

