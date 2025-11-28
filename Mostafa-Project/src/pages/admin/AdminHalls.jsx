import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiServices } from '../../api'

export default function AdminHalls(){
  const [halls, setHalls] = useState([])
  useEffect(()=>{ apiServices.listHalls().then(r=> setHalls(r || [])) }, [])
  const del = async (id) => { if (!confirm('Delete hall?')) return; try{ await apiServices.deleteHall(id); setHalls(s=> s.filter(x=> x.id !== id)) }catch(e){ alert('Delete failed') } }
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl">Halls</h2>
        <Link to="/admin/halls/new" className="px-3 py-1 bg-green-600 text-white rounded">New Hall</Link>
      </div>
      <div className="grid gap-3">
        {halls.map(h=> (
          <div key={h.id} className="bg-white p-3 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{h.name}</div>
              <div className="text-sm text-gray-600">{h.description}</div>
            </div>
            <div className="flex gap-2 items-center">
              <Link to={`/admin/halls/${h.id}/edit`} className="px-3 py-1 border rounded">Edit</Link>
              <button onClick={()=> del(h.id)} className="px-3 py-1 border rounded text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
