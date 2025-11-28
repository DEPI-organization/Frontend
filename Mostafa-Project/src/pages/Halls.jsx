import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiServices } from '../api'

export default function Halls(){
  const [halls, setHalls] = useState([])
  useEffect(()=>{ apiServices.listHalls().then(r=> setHalls(r || [])) }, [])
  return (
    <section>
      <h2 className="text-2xl mb-4">Halls</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {halls.map(hall => (
          <div key={hall.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{hall.name}</h3>
            <p className="text-sm text-gray-600">{hall.description}</p>
            <div className="mt-3 flex justify-between items-center">
              <span className="text-lg font-bold">${hall.hourlyRate ?? hall.HourlyRate ?? hall.price ?? 0}</span>
              <Link to={`/halls/${hall.id}`} className="text-blue-600">View</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
