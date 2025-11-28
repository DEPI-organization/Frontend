import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiServices } from '../api'

export default function Payment(){
  const { id } = useParams()
  const [status, setStatus] = useState(null)
  const pay = async () => {
    try{
      const res = await apiServices.createPaymentIntent({ reservationId: id })
      setStatus('Client secret received. Complete payment client-side.')
      console.log('payment intent', res)
    }catch(e){ setStatus('Payment failed') }
  }
  return (
    <section className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-bold">Payment</h2>
      <p className="mt-2 text-sm text-gray-600">This will call the backend to create a payment intent.</p>
      <div className="mt-4">
        <button onClick={pay} className="px-4 py-2 bg-green-600 text-white rounded">Create Payment Intent</button>
        {status && <div className="mt-3 text-sm">{status}</div>}
      </div>
    </section>
  )
}
