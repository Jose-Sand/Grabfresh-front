import { authApi, useAuthContext } from '@/common'
import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { User } from '@/types'
import { toast } from 'react-toastify'

export default function useLogin() {
	const [loading, setLoading] = useState(false)
	const location = useLocation()
	const navigate = useNavigate()

	const { isAuthenticated, saveSession } = useAuthContext()

	const redirectUrl = useMemo(
		() =>
			location.state && location.state.from
				? location.state.from.pathname
				: '/admin/products',
		[location.state]
	)

	const login = async ({ email, password }: User) => {
		setLoading(true)
		try {
			const res: any = await authApi.login({ username: email?.toLowerCase(), password })
			if (res.data.token) {
				const user = await authApi.authMe(res.data.token)
				const userTobeSaved = {
					...(res.data.user ?? {}),
					...(user.data ?? {}),
					token: res.data.token,
					restaurant: {
						restaurantId: user.data.restaurants[0].restaurantHeadquarters[0].id,
						restaurantBalance: user.data.restaurants[0].restaurantHeadquarters[0].balance,
						restaurantName: user.data.restaurants[0].name,
					}
				}
				console.log('user', user);
				saveSession(userTobeSaved);
				if(user.data.isChangePassword){
					navigate('/pages/profile?changePassword=true');
				} else {
					navigate(redirectUrl);
				}
			}
		} catch (error) {
			console.log('error', error)
			toast.error(error as unknown as string);
		} finally {
			setLoading(false)
		}
	}

	return { loading, login, redirectUrl, isAuthenticated }
}
