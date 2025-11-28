import React, { useState } from 'react'
import { apiServices } from '../api'

export default function ChangePassword(){
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' })
  const submit = async (e)=>{
    e.preventDefault()
    try{
      await apiServices.changePassword(form)
      alert('Password changed')
    }catch(e){ alert('Change failed') }
  }
  return (
    <section className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-bold">Change Password</h2>
      <form onSubmit={submit} className="mt-3 space-y-3">
        <input type="password" placeholder="Current password" className="w-full p-2 border rounded" value={form.oldPassword} onChange={e=> setForm(s=> ({...s, oldPassword: e.target.value}))} />
        <input type="password" placeholder="New password" className="w-full p-2 border rounded" value={form.newPassword} onChange={e=> setForm(s=> ({...s, newPassword: e.target.value}))} />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Change</button>
      </form>
    </section>
  )
}
