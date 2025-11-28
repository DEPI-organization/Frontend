import React, { useEffect, useState } from 'react'
import { apiServices } from '../api'

export default function Profile(){
  const [profile, setProfile] = useState(null)
  useEffect(()=>{ apiServices.profile().then(r=> setProfile(r)).catch(()=> setProfile(null)) }, [])
  if (!profile) return <div>Loading...</div>
  return (
    <section className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-bold">Profile</h2>
      <div className="mt-3">
        <div><strong>Name:</strong> {profile.username || profile.name}</div>
        <div><strong>Email:</strong> {profile.email}</div>
      </div>
    </section>
  )
}
