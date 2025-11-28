import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { apiServices } from '../../api'

export default function AdminHallForm(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', description: '', capacity: 1, hourlyRate: 0.0, isAvailable: true })
  useEffect(()=>{
    if (id) apiServices.getHall(id).then(r=> setForm({
      name: r.name,
      description: r.description,
      capacity: r.capacity ?? r.Capacity ?? 1,
      hourlyRate: r.hourlyRate ?? r.HourlyRate ?? 0,
      isAvailable: r.isAvailable ?? r.IsAvailable ?? true
    })).catch(()=>{})
  }, [id])
  const submit = async (e)=>{
    e.preventDefault()
    try{
      const payload = {
        name: form.name,
        description: form.description,
        capacity: Number(form.capacity),
        hourlyRate: Number(form.hourlyRate),
        isAvailable: !!form.isAvailable
      }
      if (id) await apiServices.updateHall(id, payload)
      else await apiServices.createHall(payload)
      navigate('/admin/halls')
    }catch(e){ alert('Save failed') }
  }
  return (
    <section className="bg-white p-6 rounded shadow max-w-lg">
      <h2 className="text-xl font-bold mb-3">{id ? 'Edit' : 'New'} Hall</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="Name" value={form.name} onChange={e=> setForm(s=> ({...s, name: e.target.value}))} />
        <textarea className="w-full p-2 border rounded" placeholder="Description" value={form.description} onChange={e=> setForm(s=> ({...s, description: e.target.value}))} />
        <input type="number" className="w-full p-2 border rounded" placeholder="Capacity" value={form.capacity} onChange={e=> setForm(s=> ({...s, capacity: e.target.value}))} />
        <input type="number" step="0.01" className="w-full p-2 border rounded" placeholder="Hourly Rate" value={form.hourlyRate} onChange={e=> setForm(s=> ({...s, hourlyRate: e.target.value}))} />
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.isAvailable} onChange={e=> setForm(s=> ({...s, isAvailable: e.target.checked}))} />
          <span>Is Available</span>
        </label>
        <button className="px-4 py-2 bg-green-600 text-white rounded">Save</button>
      </form>
    </section>
  )
}
