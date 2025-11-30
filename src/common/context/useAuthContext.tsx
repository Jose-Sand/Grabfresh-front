import {
	createContext,
	useContext,
	useState,
	useCallback,
	ReactNode,
	useEffect,
} from 'react'
import { User } from '@/types'
import { authSessionKey } from '@/constants'
import { authApi } from '../api'

const AuthContext = createContext<any>({})

export function useAuthContext() {
	const context = useContext(AuthContext)
	if (context === undefined) {
		throw new Error('useAuthContext must be used within an AuthProvider')
	}
	return context
}

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState(
		localStorage.getItem(authSessionKey)
			? JSON.parse(localStorage.getItem(authSessionKey) || '{}')
			: undefined
	)


	const saveSession = useCallback(
		(user: User) => {
			localStorage.setItem(authSessionKey, JSON.stringify(user))
			setUser(user)
		},
		[setUser]
	)

	const removeSession = useCallback(() => {
		localStorage.removeItem(authSessionKey)
		setUser(undefined)
	}, [setUser])

	useEffect(() => {
		if(user)
			authMeUser()
	}, [])
	const authMeUser = async () => {
		try {
			const res = await authApi.authMe()
			if (res.data) {
			saveSession({
				...(res.data ?? {}),
				token: user.token,
				restaurant: {
					restaurantId: res.data.restaurants[0].restaurantHeadquarters[0].id,
					restaurantBalance: res.data.restaurants[0].restaurantHeadquarters[0].balance,
					restaurantName: res.data.restaurants[0].name,
				},
			})
			}
		} catch (error) {
			removeSession()
		}
	}

	return (
		<AuthContext.Provider
			value={{
				user,
				isAuthenticated: Boolean(user),
				saveSession,
				removeSession,
				authMeUser,
			}}
		>
			{children}
		</AuthContext.Provider>
	)
}
