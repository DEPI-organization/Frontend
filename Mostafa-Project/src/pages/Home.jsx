import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiServices } from '../api'

export default function Home() {
  const [rooms, setRooms] = useState([])
  useEffect(() => {
    let mounted = true
    apiServices.listRooms().then(r => { if (mounted) setRooms(r || []) }).catch(() => { if (mounted) setRooms([]) })
    return () => { mounted = false }
  }, [])
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-2xl font-bold mb-2">Welcome</h2>
          <p>Book rooms and halls easily. Use the navigation to explore.</p>
        </div>
        <div className="p-6 bg-white rounded shadow">
          <h3 className="text-lg font-semibold mb-2">Popular Rooms</h3>
          <ul>
            {rooms.slice(0,4).map(r => (
              <li key={r.id} className="border-b py-2"><Link to={`/rooms/${r.id}`} className="text-blue-600">{r.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}


