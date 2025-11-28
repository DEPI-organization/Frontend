import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { apiServices } from '../../api'

export default function AdminRoomForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [room, setRoom] = useState({ RoomNumber: '', Type: '', PricePerNight: 0, Capacity: 1, Description: '', IsAvailable: true })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (id) {
      setLoading(true)
      apiServices.getRoom(id).then(res => {
        const data = res || res?.data || {}
        setRoom({
          RoomNumber: data?.RoomNumber ?? data?.roomNumber ?? data?.Room ?? '',
          Type: data?.Type ?? data?.type ?? '',
          PricePerNight: data?.PricePerNight ?? data?.pricePerNight ?? data?.price ?? 0,
          Capacity: data?.Capacity ?? data?.capacity ?? 1,
          Description: data?.Description ?? data?.description ?? '',
          IsAvailable: data?.IsAvailable ?? true
        })
      }).catch(() => alert('Room not found')).finally(() => setLoading(false))
    }
  }, [id])

  const submit = async (e) => {
    e.preventDefault()
    try {
      if (id) {
        await apiServices.updateRoom(id, room)
      } else {
        await apiServices.createRoom(room)
      }
      navigate('/admin/rooms')
    } catch (err) {
      console.error(err)
      alert('Save failed')
    }
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-3">{id ? 'Edit Room/Hall' : 'Add Room/Hall'}</h2>
      {loading ? <div>Loading...</div> : (
        <form onSubmit={submit} className="space-y-3 max-w-lg">
          <label className="block">
            Room Number / Name
            <input required value={room.RoomNumber} onChange={e => setRoom(s => ({ ...s, RoomNumber: e.target.value }))} className="block w-full p-2 border rounded" />
          </label>
          <label className="block">
            Type
            <input value={room.Type} onChange={e => setRoom(s => ({ ...s, Type: e.target.value }))} className="block w-full p-2 border rounded" />
          </label>
          <label className="block">
            Price Per Night
            <input required type="number" value={room.PricePerNight} onChange={e => setRoom(s => ({ ...s, PricePerNight: Number(e.target.value) }))} className="block w-full p-2 border rounded" />
          </label>
          <label className="block">
            Capacity
            <input required type="number" value={room.Capacity} onChange={e => setRoom(s => ({ ...s, Capacity: Number(e.target.value) }))} className="block w-full p-2 border rounded" />
          </label>
          <label className="block">
            Description
            <textarea value={room.Description} onChange={e => setRoom(s => ({ ...s, Description: e.target.value }))} className="block w-full p-2 border rounded" />
          </label>
          <label className="block">
            Available
            <select value={room.IsAvailable ? 'true' : 'false'} onChange={e => setRoom(s => ({ ...s, IsAvailable: e.target.value === 'true' }))} className="block p-2 border rounded w-full">
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </label>
          <div className="space-x-2">
            <button className="px-4 py-2 bg-green-600 text-white rounded" type="submit">Save</button>
            <button type="button" onClick={() => navigate('/admin/rooms')} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
          </div>
        </form>
      )}
    </section>
  )
}

