import { AxiosResponse } from 'axios'
import { User } from '@/types'
import { authApi, useThemeContext } from '@/common'
import { toast } from 'react-toastify';
import { wait } from '@/common/helpers/time';

export default function useForgotPassword() {
	const { isLoading, setIsLoading } = useThemeContext();

	/*
	 * handle form submission
	 */
	const onSubmit = async (data: any) => {
		const { email }: User = data
		setIsLoading(true)
		try {
			await authApi.forgetPassword({email})
			toast.success('Enlace para restablecer la contraseña enviado a tu correo electrónico');
			setIsLoading(false)
			await wait(1)
			window.location.href = '/auth/login';
		} catch (error) {
			toast.error('Error al enviar el enlace para restablecer la contraseña');
			setIsLoading(false)
		}
	}

	return { loading: isLoading, onSubmit }
}
