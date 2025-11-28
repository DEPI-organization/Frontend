import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiServices } from '../api'

export default function Booking(){
  const { type, id } = useParams()
  const navigate = useNavigate()

  const [item, setItem] = useState(null)
  const [form, setForm] = useState({
    // room: checkInDate, checkOutDate, attendees
    // hall: eventDate, startTime, endTime, attendees, eventType
    checkInDate: '', checkOutDate: '', eventDate: '', startTime: '', endTime: '', attendees: 1, eventType: ''
  })

  useEffect(()=>{
    if (type === 'room') apiServices.getRoom(id).then(r=> setItem(r))
    if (type === 'hall') apiServices.getHall(id).then(r=> setItem(r))
  }, [type,id])

  const submit = async (e)=>{
    e.preventDefault()
    try{
      if (type === 'room'){
        // Backend expects: { roomId, CheckInDate, CheckOutDate, GuestCount }
        await apiServices.createRoomReservation({
          roomId: Number(id),
          checkInDate: form.checkInDate,
          checkOutDate: form.checkOutDate,
          guestCount: Number(form.attendees)
        })
      }
      if (type === 'hall'){
        // Backend expects: { hallId, EventDate, StartTime, EndTime, GuestCount, EventType }
        // Time inputs provide HH:MM — append seconds for TimeSpan parsing (HH:MM:00)
        const start = form.startTime ? `${form.startTime}:00` : '09:00:00'
        const end = form.endTime ? `${form.endTime}:00` : '10:00:00'
        await apiServices.createHallReservation({
          hallId: Number(id),
          eventDate: form.eventDate,
          startTime: start,
          endTime: end,
          guestCount: Number(form.attendees),
          eventType: form.eventType || 'General'
        })
      }
      alert('Booking created')
      navigate('/bookings')
    }catch(err){ console.error(err); alert('Booking failed') }
  }

  if (!item) return <div>Loading...</div>
  const title = item.name ?? item.roomNumber ?? item.RoomNumber ?? item.roomNumber ?? item.name ?? item.RoomNumber ?? 'Item'
  return (
    <section className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-bold">Book {title}</h2>
      <form onSubmit={submit} className="mt-4 space-y-3">
        {type === 'room' && (
          <>
            <label className="block text-sm">Check-in</label>
            <input type="date" value={form.checkInDate} onChange={e=> setForm(s=> ({...s, checkInDate: e.target.value}))} className="w-full p-2 border rounded" required />
            <label className="block text-sm">Check-out</label>
            <input type="date" value={form.checkOutDate} onChange={e=> setForm(s=> ({...s, checkOutDate: e.target.value}))} className="w-full p-2 border rounded" required />
            <label className="block text-sm">Guests</label>
            <input type="number" min="1" value={form.attendees} onChange={e=> setForm(s=> ({...s, attendees: e.target.value}))} className="w-full p-2 border rounded" />
          </>
        )}

        {type === 'hall' && (
          <>
            <label className="block text-sm">Event Date</label>
            <input type="date" value={form.eventDate} onChange={e=> setForm(s=> ({...s, eventDate: e.target.value}))} className="w-full p-2 border rounded" required />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm">Start Time</label>
                <input type="time" value={form.startTime} onChange={e=> setForm(s=> ({...s, startTime: e.target.value}))} className="w-full p-2 border rounded" required />
              </div>
              <div>
                <label className="block text-sm">End Time</label>
                <input type="time" value={form.endTime} onChange={e=> setForm(s=> ({...s, endTime: e.target.value}))} className="w-full p-2 border rounded" required />
              </div>
            </div>
            <label className="block text-sm">Guests</label>
            <input type="number" min="1" value={form.attendees} onChange={e=> setForm(s=> ({...s, attendees: e.target.value}))} className="w-full p-2 border rounded" />
            <label className="block text-sm">Event Type</label>
            <input type="text" value={form.eventType} onChange={e=> setForm(s=> ({...s, eventType: e.target.value}))} className="w-full p-2 border rounded" placeholder="e.g., Wedding, Conference" />
          </>
        )}

        <button className="px-4 py-2 bg-blue-600 text-white rounded">Confirm Booking</button>
      </form>
    </section>
  )
}


