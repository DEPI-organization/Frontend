import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiServices } from '../api'

export default function Login(){
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()
  const submit = async (e)=>{
    e.preventDefault()
    try{
      await apiServices.login(form)
      navigate('/')
    }catch(err){ console.error(err); alert('Login failed') }
  }
  return (
    <section className="max-w-md bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="Email" value={form.email} onChange={e=> setForm(s=> ({...s, email: e.target.value}))} />
        <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={form.password} onChange={e=> setForm(s=> ({...s, password: e.target.value}))} />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
      </form>
    </section>
  )
}
 
