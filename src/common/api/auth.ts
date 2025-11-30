import { HttpClient } from '../helpers'

function AuthService() {
	return {
		login: (values: any) => {
			return HttpClient.post('/auth/login', values)
		},
		logout() {
			return HttpClient.post('/auth/logout', {})
		},
		register: (values: any) => {
			return HttpClient.post('/auth/restaurant-signup', values)
		},
		forgetPassword: (values: any) => {
			return HttpClient.post('/auth/forget-password', values)
		},
		authMe: (token?: string) => {
			const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {}
			return HttpClient.get('/auth/auth-me', config)
		},
		updateProfile: (id:number, values: any) => {
			const config = { headers: { 'Content-Type': 'multipart/form-data' } };
			return HttpClient.put(`/auth/restaurantUser/${id}`, values, config)
		},
		changePassword: (id: number, values: any) => {
			return HttpClient.post(`/auth/change-password/${id}`, values)
		}
	}
}

export default AuthService()
