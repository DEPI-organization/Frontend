import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiServices } from '../api'

export default function HallDetail(){
  const { id } = useParams()
  const [hall, setHall] = useState(null)
  useEffect(()=>{ if (id) apiServices.getHall(id).then(r=> setHall(r)) }, [id])
  if (!hall) return <div>Loading...</div>
  const rate = hall.hourlyRate ?? hall.HourlyRate ?? hall.price ?? 0
  return (
    <section className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold">{hall.name}</h2>
      <p className="mt-2 text-gray-700">{hall.description}</p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="text-sm text-gray-600">Capacity</div>
          <div className="font-medium">{hall.capacity ?? hall.Capacity ?? '—'}</div>

          <div className="text-sm text-gray-600 mt-2">Availability</div>
          <div className="font-medium">{(hall.isAvailable ?? hall.IsAvailable) ? 'Available' : 'Not available'}</div>
        </div>

        <div className="space-y-1">
          <div className="text-sm text-gray-600">Hourly rate</div>
          <div className="font-medium text-xl">${rate}</div>

          <div className="text-sm text-gray-600 mt-2">Created at</div>
          <div className="font-medium">{hall.createdAt ?? hall.CreatedAt ? new Date(hall.createdAt ?? hall.CreatedAt).toLocaleString() : '—'}</div>

          <div className="mt-4">
            <Link to={`/booking/hall/${hall.id}`} className="px-4 py-2 bg-green-600 text-white rounded">Book</Link>
            <button onClick={()=> apiServices.toggleHallAvailability(hall.id).then(()=> window.location.reload())} className="ml-2 px-3 py-1 border rounded">Toggle Availability</button>
          </div>
        </div>
      </div>
    </section>
  )
}
