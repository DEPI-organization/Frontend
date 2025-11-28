import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminDashboard(){
  return (
    <section>
      <h2 className="text-2xl mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/admin/rooms" className="p-4 bg-white rounded shadow">Manage Rooms</Link>
        <Link to="/admin/halls" className="p-4 bg-white rounded shadow">Manage Halls</Link>
        <div className="p-4 bg-white rounded shadow">Reports (coming)</div>
      </div>
    </section>
  )
}
