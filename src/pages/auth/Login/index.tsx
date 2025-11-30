import { Button, Col, Row } from 'react-bootstrap'
import { Link, Navigate } from 'react-router-dom'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import AuthLayout from '../AuthLayout'
import useLogin from './useLogin'

// components
import { VerticalForm, FormInput, PageBreadcrumb } from '@/components'

interface UserData {
	email: string
	password: string
}

const BottomLinks = () => {
	return (
		<Row>
			<Col xs={12} className="text-center">
				<p className="text-dark-emphasis">
					{''}No cuenta con cuenta{'?'}
					<Link
						to="/auth/register"
						className="text-dark fw-bold ms-1 link-offset-3 text-decoration-underline"
					>
						<b>Registrarse</b>
					</Link>
				</p>
			</Col>
		</Row>
	)
}

const schemaResolver = yupResolver(
	yup.object().shape({
		email: yup.string().required('Please enter Username'),
		password: yup.string().required('Please enter Password'),
	})
)
const Login = () => {
	const { loading, login, redirectUrl, isAuthenticated } = useLogin()
	return (
		<>
			<PageBreadcrumb title="Log In" />

			{isAuthenticated && <Navigate to={redirectUrl} replace />}

			<AuthLayout
				authTitle="Inicio de sesión"
				helpText="Por favor ingrese su email y contraseña para acceder a su cuenta."
				bottomLinks={<BottomLinks />}
				hasThirdPartyLogin={false}
			>
				<VerticalForm<UserData>
					onSubmit={login}
					resolver={schemaResolver}
					defaultValues={{ email: '', password: '' }}
					setValueForm={() => {}}
				>
					<FormInput
						label="Correo electrónico"
						type="text"
						name="email"
						placeholder="Ingrese su correo electrónico"
						containerClass="mb-3"
						required
					/>
					<FormInput
						label="Contraseña"
						name="password"
						type="password"
						required
						id="password"
						placeholder="Ingrese su contraseña"
						containerClass="mb-3"
					>
						<Link to="/auth/forget-password" className="text-muted float-end">
							<small>Olvidaste tu contraseña?</small>
						</Link>
					</FormInput>
					{/* <FormInput
						label="Remember me"
						type="checkbox"
						name="checkbox"
						containerClass={'mb-3'}
					/> */}
					<div className="mb-0 text-start">
						<Button
							variant="soft-primary"
							className="w-100"
							type="submit"
							disabled={loading}
						>
							<i className="ri-login-circle-fill me-1" />{' '}
							<span className="fw-bold">Inicio de Sesión</span>{' '}
						</Button>
					</div>
				</VerticalForm>
			</AuthLayout>
		</>
	)
}

export default Login
