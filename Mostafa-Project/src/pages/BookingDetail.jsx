import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiServices } from '../api'

export default function BookingDetail(){
  const { type, id } = useParams()
  const navigate = useNavigate()
  const [reservation, setReservation] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    async function load(){
      setLoading(true)
      try{
        if (type === 'room'){
          const r = await apiServices.getRoomReservation(id)
          setReservation(r)
        } else {
          const r = await apiServices.getHallReservation(id)
          setReservation(r)
        }
      }catch(e){ console.error(e); alert('Failed to load reservation') }
      setLoading(false)
    }
    load()
  }, [type,id])

  const doCancel = async ()=>{
    if (!confirm('Cancel reservation?')) return
    try{
      if (type === 'room') await apiServices.cancelRoomReservation(id)
      else await apiServices.cancelHallReservation(id)
      alert('Reservation cancelled')
      navigate('/bookings')
    }catch(e){ console.error(e); alert('Cancel failed') }
  }

  if (loading) return <div>Loading...</div>
  if (!reservation) return <div>Not found</div>

  return (
    <section className="bg-white p-6 rounded shadow max-w-xl">
      <h2 className="text-2xl font-bold mb-2">Reservation Details</h2>
      <div className="space-y-2">
        <div><strong>ID:</strong> {reservation.id}</div>
        <div><strong>Type:</strong> {type}</div>
        {type === 'room' ? (
          <>
            <div><strong>Room:</strong> {reservation.roomNumber ?? reservation.RoomNumber ?? reservation.roomNumber}</div>
            <div><strong>Check-in:</strong> {reservation.checkInDate ?? reservation.CheckInDate}</div>
            <div><strong>Check-out:</strong> {reservation.checkOutDate ?? reservation.CheckOutDate}</div>
          </>
        ) : (
          <>
            <div><strong>Hall:</strong> {reservation.hallName ?? reservation.HallName ?? reservation.hall?.name}</div>
            <div><strong>Event date:</strong> {reservation.eventDate ?? reservation.EventDate}</div>
            <div><strong>Start time:</strong> {reservation.startTime ?? reservation.StartTime}</div>
            <div><strong>End time:</strong> {reservation.endTime ?? reservation.EndTime}</div>
          </>
        )}
        <div><strong>Guests:</strong> {reservation.guestCount ?? reservation.GuestCount}</div>
        <div><strong>Total price:</strong> ${reservation.totalPrice ?? reservation.TotalPrice ?? 0}</div>
        <div><strong>Status:</strong> {reservation.status ?? reservation.Status}</div>
      </div>

      <div className="mt-4 flex gap-2">
        {((reservation.status ?? reservation.Status) !== 'Cancelled') && (
          <button onClick={doCancel} className="px-4 py-2 bg-yellow-600 text-white rounded">Cancel Reservation</button>
        )}
        <button onClick={()=> navigate('/bookings')} className="px-4 py-2 bg-gray-200 rounded">Back</button>
      </div>
    </section>
  )
}
