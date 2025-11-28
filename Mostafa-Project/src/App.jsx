import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Rooms from './pages/Rooms'
import RoomDetail from './pages/RoomDetail'
import Halls from './pages/Halls'
import HallDetail from './pages/HallDetail'
import Booking from './pages/Booking'
import BookingDetail from './pages/BookingDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import ChangePassword from './pages/ChangePassword'
import MyBookings from './pages/MyBookings'
import Payment from './pages/Payment'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminRooms from './pages/admin/AdminRooms'
import AdminRoomForm from './pages/admin/AdminRoomForm'
import AdminRoomReservations from './pages/admin/AdminRoomReservations'
import AdminHalls from './pages/admin/AdminHalls'
import AdminHallForm from './pages/admin/AdminHallForm'
import RoomReservations from './pages/RoomReservations'
import HallReservations from './pages/HallReservations'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/rooms/:id" element={<RoomDetail />} />
          <Route path="/halls" element={<Halls />} />
          <Route path="/halls/:id" element={<HallDetail />} />
          <Route path="/booking/:type/:id" element={<Booking />} />
          <Route path="/bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="/bookings/:type/:id" element={<ProtectedRoute><BookingDetail /></ProtectedRoute>} />
          <Route path="/payment/:id" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
          <Route path="/room-reservations" element={<ProtectedRoute><RoomReservations /></ProtectedRoute>} />
          <Route path="/hall-reservations" element={<ProtectedRoute><HallReservations /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />

          {/* Admin area - require admin role (2) */}
          <Route path="/admin" element={<ProtectedRoute requiredRole={2}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/rooms" element={<ProtectedRoute requiredRole={2}><AdminRooms /></ProtectedRoute>} />
          <Route path="/admin/rooms/new" element={<ProtectedRoute requiredRole={2}><AdminRoomForm /></ProtectedRoute>} />
          <Route path="/admin/rooms/:id/edit" element={<ProtectedRoute requiredRole={2}><AdminRoomForm /></ProtectedRoute>} />
          <Route path="/admin/halls" element={<ProtectedRoute requiredRole={2}><AdminHalls /></ProtectedRoute>} />
          <Route path="/admin/halls/new" element={<ProtectedRoute requiredRole={2}><AdminHallForm /></ProtectedRoute>} />
          <Route path="/admin/halls/:id/edit" element={<ProtectedRoute requiredRole={2}><AdminHallForm /></ProtectedRoute>} />
          <Route path="/admin/room-reservations" element={<ProtectedRoute requiredRole={2}><AdminRoomReservations /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

