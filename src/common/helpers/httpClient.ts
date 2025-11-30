/* eslint-disable indent */
import { authSessionKey } from '@/constants';
import axios from 'axios'

const ErrorCodeMessages: { [key: number]: string } = {
	401: 'Invalid credentials',
	403: 'Access Forbidden',
	404: 'Resource or page not found',
}

function HttpClient() {
	const _errorHandler = (error: any) =>
		Promise.reject(
			Object.keys(ErrorCodeMessages).includes(error?.response?.status)
				? ErrorCodeMessages[error.response.status]
				: error.response.data && error.response.data.message
				? error.response.data.message
				: error.message || error
		)

	const _httpClient = axios.create({
		baseURL: import.meta.env.VITE_API_URL,
		timeout: 6000,
		headers: {
			'Content-Type': 'application/json',
		},
	})

	_httpClient.interceptors.response.use((response) => {
		return response;
	}, _errorHandler)
	return {
		get: async (url: string, config = {}) => {
			const user = JSON.parse(localStorage.getItem(authSessionKey) || '{}');
			const configCall = {
				...(user.token && { headers: { Authorization: `Bearer ${user.token}` } }),
				...config,
			}
			return _httpClient.get(url, configCall);
		},
		post: (url: string, data: any, config = {}) => {
			const user = JSON.parse(localStorage.getItem(authSessionKey) || '{}');
			const configCall = {
				...config,
				...(user.token && { headers: { Authorization: `Bearer ${user.token}` } }),
			}
			return _httpClient.post(url, data, configCall)
		},
		patch: (url: string, data: any, config: any = {}) => {
			const user = JSON.parse(localStorage.getItem(authSessionKey) || '{}');
			const configCall = {
				...config,
				...(user.token && { headers: { Authorization: `Bearer ${user.token}` } }),
			}
			if(config.headers && config.headers['Content-Type'] === 'multipart/form-data') {
				configCall.headers['Content-Type'] = 'multipart/form-data';
			}
			return _httpClient.patch(url, data, configCall)
		},
		put: (url: string, data: any, config: any = {}) => {
			const user = JSON.parse(localStorage.getItem(authSessionKey) || '{}');
			const configCall = {
				...config,
				...(user.token && { headers: { Authorization: `Bearer ${user.token}` } }),
			}
			if(config.headers && config.headers['Content-Type'] === 'multipart/form-data') {
				configCall.headers['Content-Type'] = 'multipart/form-data';
			}
			return _httpClient.put(url, data, configCall)
		},
		delete: (url: string, config = {}) => {
			const user = JSON.parse(localStorage.getItem(authSessionKey) || '{}');
			const configCall = {
				...config,
				...(user.token && { headers: { Authorization: `Bearer ${user.token}` } }),
			}
			return _httpClient.delete(url, configCall)
		},
		client: _httpClient,
	}
}

export default HttpClient()
