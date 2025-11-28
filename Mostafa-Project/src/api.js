import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || '/api'

const storage = {
	getToken: () => localStorage.getItem('accessToken'),
	setToken: (t) => localStorage.setItem('accessToken', t),
	getRefresh: () => localStorage.getItem('refreshToken'),
	setRefresh: (t) => localStorage.setItem('refreshToken', t),
	setRole: (r) => localStorage.setItem('role', String(r)),
	getRole: () => localStorage.getItem('role'),
	clear: () => { localStorage.removeItem('accessToken'); localStorage.removeItem('refreshToken'); localStorage.removeItem('role'); localStorage.removeItem('userId') }
}

const client = axios.create({ baseURL: BASE })

let isRefreshing = false
let refreshQueue = []

function processQueue(err, token = null) {
	refreshQueue.forEach(p => (err ? p.reject(err) : p.resolve(token)))
	refreshQueue = []
}

client.interceptors.request.use(cfg => {
	const token = storage.getToken()
	if (token) cfg.headers = { ...cfg.headers, Authorization: `Bearer ${token}` }
	return cfg
})

client.interceptors.response.use(
	r => r,
	async (error) => {
		const original = error.config
		if (error.response && error.response.status === 401 && !original._retry) {
			original._retry = true
			if (isRefreshing) {
				return new Promise((resolve, reject) => {
					refreshQueue.push({ resolve, reject })
				}).then(token => {
					original.headers.Authorization = `Bearer ${token}`
					return client(original)
				})
			}
			isRefreshing = true
			try {
				const userId = Number(localStorage.getItem('userId')) || null
				const res = await client.post('/Auth/refresh', { userId, RefreshToken: storage.getRefresh() })
				const payload = res.data?.data || res.data || {}
				const accessToken = payload?.Token || payload?.token || payload?.accessToken
				const refreshToken = payload?.RefreshToken || payload?.ResfreshToken || payload?.refreshToken
				const user = payload?.User || payload?.user
				const role = user?.Role ?? user?.role ?? null
				const uid = user?.Id ?? user?.id ?? payload?.userId ?? userId
				if (accessToken) storage.setToken(accessToken)
				if (refreshToken) storage.setRefresh(refreshToken)
				if (role) storage.setRole(role)
				if (uid) localStorage.setItem('userId', String(uid))
				processQueue(null, accessToken)
				original.headers.Authorization = `Bearer ${accessToken}`
				return client(original)
			} catch (e) {
				processQueue(e, null)
				storage.clear()
				return Promise.reject(e)
			} finally {
				isRefreshing = false
			}
		}
		return Promise.reject(error)
	}
)

export const apiServices = {
	// Auth
	register: async (payload) => {
		const res = await client.post('/Auth/register', payload)
		const payloadData = res.data?.data || res.data || {}
		const accessToken = payloadData?.Token || payloadData?.token || payloadData?.accessToken
		const refreshToken = payloadData?.ResfreshToken || payloadData?.RefreshToken || payloadData?.refreshToken
		const user = payloadData?.User || payloadData?.user
		const role = user?.Role ?? user?.role ?? null
		const uid = user?.Id ?? user?.id ?? null
		if (accessToken) storage.setToken(accessToken)
		if (refreshToken) storage.setRefresh(refreshToken)
		if (role) storage.setRole(role)
		if (uid) localStorage.setItem('userId', String(uid))
		return payloadData
	},
	login: async (payload) => {
		const res = await client.post('/Auth/login', payload)
		const payloadData = res.data?.data || res.data || {}
		const accessToken = payloadData?.Token || payloadData?.token || payloadData?.accessToken
		const refreshToken = payloadData?.ResfreshToken || payloadData?.RefreshToken || payloadData?.refreshToken
		const user = payloadData?.User || payloadData?.user
		const role = user?.Role ?? user?.role ?? null
		const uid = user?.Id ?? user?.id ?? null
		if (accessToken) storage.setToken(accessToken)
		if (refreshToken) storage.setRefresh(refreshToken)
		if (role) storage.setRole(role)
		if (uid) localStorage.setItem('userId', String(uid))
		return payloadData
	},
	profile: () => client.get('/Auth/profile').then(r => r.data?.data || r.data),
	changePassword: (payload) => client.post('/Auth/change-password', payload).then(r => r.data),
	refresh: (payload) => client.post('/Auth/refresh', payload).then(r => r.data?.data || r.data),
	logout: () => client.post('/Auth/logout').then(r => { storage.clear(); return r.data }),

	// Rooms
	listRooms: (q) => client.get('/Rooms', { params: q }).then(r => r.data),
	createRoom: (payload) => client.post('/Rooms', payload).then(r => r.data),
	getRoom: (id) => client.get(`/Rooms/${id}`).then(r => r.data),
	updateRoom: (id, payload) => client.put(`/Rooms/${id}`, payload).then(r => r.data),
	deleteRoom: (id) => client.delete(`/Rooms/${id}`).then(r => r.data),
	roomsAll: () => client.get('/Rooms/All').then(r => r.data),
	roomAvailability: (id) => client.get(`/Rooms/${id}/Availability`).then(r => r.data),
	toggleRoomAvailability: (id) => client.put(`/Rooms/${id}/ToggleAvailability`).then(r => r.data),

	// Halls
	listHalls: (q) => client.get('/Halls', { params: q }).then(r => r.data),
	createHall: (payload) => client.post('/Halls', payload).then(r => r.data),
	getHall: (id) => client.get(`/Halls/${id}`).then(r => r.data),
	updateHall: (id, payload) => client.put(`/Halls/${id}`, payload).then(r => r.data),
	deleteHall: (id) => client.delete(`/Halls/${id}`).then(r => r.data),
	hallsAll: () => client.get('/Halls/All').then(r => r.data),
	hallAvailability: (id) => client.get(`/Halls/${id}/Availability`).then(r => r.data),
	toggleHallAvailability: (id) => client.put(`/Halls/${id}/ToggleAvailability`).then(r => r.data),

	// RoomReservations
	listRoomReservations: (q) => client.get('/RoomReservations', { params: q }).then(r => r.data),
	createRoomReservation: (payload) => client.post('/RoomReservations', payload).then(r => r.data),
	myRoomReservations: () => client.get('/RoomReservations/MyReservations').then(r => r.data),
	getRoomReservation: (id) => client.get(`/RoomReservations/${id}`).then(r => r.data),
	updateRoomReservation: (id, payload) => client.put(`/RoomReservations/${id}`, payload).then(r => r.data),
	deleteRoomReservation: (id) => client.delete(`/RoomReservations/${id}`).then(r => r.data),
	cancelRoomReservation: (id) => client.put(`/RoomReservations/${id}/Cancel`).then(r => r.data),

	// HallReservations
	listHallReservations: (q) => client.get('/HallReservations', { params: q }).then(r => r.data),
	createHallReservation: (payload) => client.post('/HallReservations', payload).then(r => r.data),
	myHallReservations: () => client.get('/HallReservations/MyReservations').then(r => r.data),
	getHallReservation: (id) => client.get(`/HallReservations/${id}`).then(r => r.data),
	updateHallReservation: (id, payload) => client.put(`/HallReservations/${id}`, payload).then(r => r.data),
	deleteHallReservation: (id) => client.delete(`/HallReservations/${id}`).then(r => r.data),
	cancelHallReservation: (id) => client.put(`/HallReservations/${id}/Cancel`).then(r => r.data),

	// Payment
	createPaymentIntent: (payload) => client.post('/Payment/create-payment-intent', payload).then(r => r.data),

	// helpers
	getRole: () => storage.getRole(),
	isAuthenticated: () => !!storage.getToken(),
	logoutLocal: () => storage.clear()
}

export default client

