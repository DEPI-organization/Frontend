import { Link } from 'react-router-dom'

export default function RoomCard({ room }) {
  const id = room.Id ?? room.id
  const title = room.RoomNumber || room.Type || room.name
  const capacity = room.Capacity ?? room.capacity
  const price = room.PricePerNight ?? room.pricePerNight ?? room.price
  const description = room.Description ?? room.description

  return (
    <article className="border rounded p-3 shadow-sm">
      <img src={room.Image || room.image || '/placeholder.png'} alt={title} className="w-full h-40 object-cover rounded" />
      <h3 className="text-lg font-semibold mt-2">{title}</h3>
      <p className="text-sm text-gray-600">Capacity: {capacity} — Price: ${price}</p>
      <p className="mt-2 text-sm">{description}</p>
      <div className="mt-3">
        <Link className="text-blue-600" to={`/rooms/${id}`}>Details</Link>
      </div>
    </article>
  )
}
