import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiServices } from '../api'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      // map frontend `name` -> backend `Username`
      await apiServices.register({ username: form.name, email: form.email, password: form.password })
      alert('Registered successfully. Please login.')
      navigate('/login')
    } catch (err) {
      console.error(err)
      const msg = err?.response?.data || err?.message || 'Registration failed'
      alert(String(msg))
    }
  }

  return (
    <section className="max-w-sm">
      <h2 className="text-xl font-bold mb-2">Register</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="block w-full" placeholder="Name" value={form.name} onChange={e => setForm(s => ({ ...s, name: e.target.value }))} />
        <input className="block w-full" placeholder="Email" value={form.email} onChange={e => setForm(s => ({ ...s, email: e.target.value }))} />
        <input className="block w-full" placeholder="Password" type="password" value={form.password} onChange={e => setForm(s => ({ ...s, password: e.target.value }))} />
        <button className="px-4 py-2 bg-green-600 text-white rounded" type="submit">Register</button>
      </form>
    </section>
  )
}
