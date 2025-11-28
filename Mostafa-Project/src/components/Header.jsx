import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiServices } from '../api'

function getRoleName() {
  const r = apiServices.getRole()
  if (!r) return null
  if (String(r) === '2' || String(r).toLowerCase() === 'admin') return 'admin'
  return 'user'
}

export default function Header() {
  const navigate = useNavigate()
  const role = getRoleName()
  const logged = apiServices.isAuthenticated()

  const doLogout = async () => {
    try {
      await apiServices.logout()
    } catch (e) {
      apiServices.logoutLocal()
    }
    navigate('/login')
  }

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div>
          <Link to="/" className="text-xl font-bold">DEPI Booking</Link>
        </div>
        <nav className="flex items-center gap-4">
          <Link to="/rooms" className="text-sm">Rooms</Link>
          <Link to="/halls" className="text-sm">Halls</Link>
          {logged && <Link to="/bookings" className="text-sm">My Bookings</Link>}
          {!logged && <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded">Login</Link>}
          {!logged && <Link to="/register" className="px-3 py-1 border rounded">Register</Link>}
          {logged && <Link to="/profile" className="text-sm">Profile</Link>}
          {role === 'admin' && <Link to="/admin" className="px-3 py-1 bg-gray-800 text-white rounded">Admin</Link>}
          {logged && <button onClick={doLogout} className="px-3 py-1 border rounded">Logout</button>}
        </nav>
      </div>
    </header>
  )
}

