import React from 'react'
import { Navigate } from 'react-router-dom'
import { apiServices } from '../api'

export default function ProtectedRoute({ children, requiredRole }) {
  const isAuth = apiServices.isAuthenticated()
  if (!isAuth) return <Navigate to="/login" replace />
  if (requiredRole) {
    const r = apiServices.getRole()
    // normalize: backend may return number or string
    const rn = String(r)
    if (String(requiredRole) === rn || (requiredRole === 2 && rn === 'admin') || (requiredRole === 'admin' && (rn === '2' || rn === 'admin'))) {
      return children
    }
    // allow numeric mapping: role=2 is admin
    if (requiredRole === 2 && rn === '2') return children
    return <div className="p-4">Access denied</div>
  }
  return children
}
 
