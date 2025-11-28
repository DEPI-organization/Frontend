import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiServices } from '../api'

export default function RoomDetail(){
  const { id } = useParams()
  const [room, setRoom] = useState(null)
  useEffect(()=>{ if (id) apiServices.getRoom(id).then(r=> setRoom(r)) }, [id])
  if (!room) return <div>Loading...</div>
  const title = room.roomNumber ?? room.RoomNumber ?? room.name ?? 'Room'
  const desc = room.description ?? room.Description
  const price = room.pricePerNight ?? room.PricePerNight ?? room.price ?? 0
  return (
    <section className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-gray-700">{desc}</p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="text-sm text-gray-600">Type</div>
          <div className="font-medium">{room.type ?? room.Type ?? '—'}</div>

          <div className="text-sm text-gray-600 mt-2">Capacity</div>
          <div className="font-medium">{room.capacity ?? room.Capacity ?? '—'}</div>

          <div className="text-sm text-gray-600 mt-2">Availability</div>
          <div className="font-medium">{(room.isAvailable ?? room.IsAvailable) ? 'Available' : 'Not available'}</div>
        </div>

        <div className="space-y-1">
          <div className="text-sm text-gray-600">Price per night</div>
          <div className="font-medium text-xl">${price}</div>

          <div className="text-sm text-gray-600 mt-2">Created at</div>
          <div className="font-medium">{room.createdAt ?? room.CreatedAt ? new Date(room.createdAt ?? room.CreatedAt).toLocaleString() : '—'}</div>

          <div className="mt-4">
            <Link to={`/booking/room/${room.id}`} className="px-4 py-2 bg-green-600 text-white rounded">Book</Link>
            <button onClick={()=> apiServices.toggleRoomAvailability(room.id).then(()=> window.location.reload())} className="ml-2 px-3 py-1 border rounded">Toggle Availability</button>
          </div>
        </div>
      </div>
    </section>
  )
}

