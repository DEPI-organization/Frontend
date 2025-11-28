import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiServices } from '../api'

export default function Rooms(){
  const [rooms, setRooms] = useState([])
  useEffect(()=>{ apiServices.listRooms().then(r=> setRooms(r || [])) }, [])
  return (
    <section>
      <h2 className="text-2xl mb-4">Rooms</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {rooms.map(room => (
          <div key={room.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{room.roomNumber ?? room.RoomNumber ?? room.name ?? 'Room'}</h3>
            <p className="text-sm text-gray-600">{room.description ?? room.Description}</p>
            <div className="mt-3 flex justify-between items-center">
              <span className="text-lg font-bold">${room.pricePerNight ?? room.PricePerNight ?? room.price ?? 0}</span>
              <Link to={`/rooms/${room.id}`} className="text-blue-600">View</Link>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}



