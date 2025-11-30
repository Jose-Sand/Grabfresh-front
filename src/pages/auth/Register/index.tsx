import { Button, Col, Form, ProgressBar, Row } from 'react-bootstrap';
import AuthLayout from '../AuthLayout';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Select from 'react-select';


// Components
import { FormInput, PageBreadcrumb, VerticalForm } from '@/components';
import { Step, Steps, Wizard } from 'react-albus';
import CustomCityPicker from '@/components/CustomCityPicker/CustomCityPicker';
import { useState } from 'react';
import { toast } from 'react-toastify';
import AuthService from '../../../common/api/auth';
import { useFoodType } from '@/hooks/restaurant/useFoodType';
import { SelectType } from '@/common/types/select.types';
import { wait } from '@/common/helpers/time';

interface UserData {
	username: string
	password: string
}

interface PersonalData {
	name: string
	lastName: string
	phone: string
	address: string
	cityId: number | undefined
}

interface RestaurantData {
	restaurantName: string
	managerName: string
	nit: string
	foodTypeId: number | undefined | null
	restaurantAddress: string
	restaurantPhone: string
	restaurantCityId: number | undefined | null
}

interface RegisterData  extends UserData, PersonalData, RestaurantData {}
const BottomLink = () => {
	return (
		<Row>
			<Col xs={12} className="text-center">
				<p className="text-dark-emphasis">
					Tiene una cuenta?{' '}
					<Link
						to="/auth/login"
						className="text-dark fw-bold ms-1 link-offset-3 text-decoration-underline"
					>
						<b>Iniciar Sesión</b>
					</Link>
				</p>
			</Col>
		</Row>
	)
}
const Register = () => {
	const [formData, setFormData] = useState<Partial<RegisterData>>({})
	const [setValue, setSetValue] = useState<Function | null>(null);
	const [accept, setAccept] = useState(false);
	const [loadingSubmit, setLoadingSubmit] = useState(false);
	const [selectedFoodType, setSelectedFoodType] = useState<number | null>(null);

	//* custom hooks
	const { foodTypes } = useFoodType();
	/*
	 * form validation schema
	 */
	const schemaResolver = yupResolver(
		yup.object().shape({
			name: yup.string().required('Por favor ingresa tu nombre'),
			lastName: yup.string().required('Por favor ingresa tu apellido'),
			phone: yup.string().required('Por favor ingresa tu teléfono'),
			address: yup.string().required('Por favor ingresa tu dirección'),
			cityId: yup.number(),
		})
	)
	const schemaResolverRestaurant = yupResolver(
		yup.object().shape({
			restaurantName: yup.string().required('Por favor ingresa el nombre del restaurante'),
			managerName: yup.string().required('Por favor ingresa el nombre del administrador'),
			restaurantPhone: yup.string().required('Por favor ingresa el teléfono del restaurante'),
			restaurantAddress: yup.string().required('Por favor ingresa la dirección del restaurante'),
			nit: yup.string().required('Por favor ingresa el NIT del restaurante'),
			restaurantCityId: yup.number().optional().nullable(),
			foodTypeId: yup.number().optional().nullable(),
		})
	)
	const schemaResolverAccount = yupResolver(
		yup.object().shape({
			username: yup
				.string()
				.required('Por favor ingresa tu correo')
				.email('Ingrese un correo válido'),
			password: yup.string().required('Por favor ingresa tu contraseña'),
		})
	)

	//* handle submit form
	const onSubmitPersonalData = (data: Partial<RegisterData> , next: ()=>void, step: string) => {
		if(step === 'personal' && !data.cityId){
			toast.error('Por favor seleccione una ciudad');
			return;
		}
		if(step === 'restaurant' ){
			if( !data.restaurantCityId){
				toast.error('Por favor seleccione una ciudad para el restaurante');
				return;
			}
			if( !data.foodTypeId){
				toast.error('Por favor seleccione un tipo de comida');
				return;
			}
		}
		setFormData((prev) => ({ ...prev, ...data }));
		next();
	}
	const onSubmitCompleteForm = async () => {
		if(!accept){
			toast.error('Por favor acepte los términos y condiciones');
			return;
		}
		try {
			setLoadingSubmit(true);
			// submit form
			const formd = formData as RegisterData;
			await AuthService.register({
				...formd,
				username: formd.username.toLowerCase(),
			});
			toast.success('Registro exitoso');
			await wait(2);
			window.location.href = '/auth/login';
		} catch (error) {
			console.log('error', error);
			toast.error('Hubo un error al crear el usuario');
		} finally {
			setLoadingSubmit(false);
		}
	}

	//* handle change for foodType
	const handleChangeFoodType = (data: unknown) => {
		const foodType = data as SelectType;
		setSelectedFoodType(foodType?.value || null);
		setValue && setValue('foodTypeId', +foodType?.value || null);
	}
	return (
		<>
			<PageBreadcrumb title="Register" />
			<AuthLayout
				authTitle="Registrese gratis!"
				helpText="Por favor complete su información personal y de su establecimiento para continuar."
				bottomLinks={<BottomLink />}
				hasThirdPartyLogin={false}
			>
				<Wizard
					render={({ step, steps }) => (
						<>
							<ProgressBar
								animated
								striped
								variant="success"
								now={((steps.indexOf(step) + 1) / steps.length) * 100}
								className="mb-3 progress-sm"
							/>

							<Steps>
								<Step
									id="personalInfo"
									render={({ next }) => (
										<VerticalForm<PersonalData>
											onSubmit={(data: any) => onSubmitPersonalData(data, next, 'personal')}
											setValueForm={setSetValue}
											resolver={schemaResolver}
										>
											<FormInput
												type="text"
												containerClass="mb-3"
												name="name"
												label='Nombre'
												placeholder='Ingrese su nombre'
												defaultValue={formData?.name || ''}
												required
											/>
											<FormInput
												type="text"
												label='Apellido'
												containerClass="mb-3"
												name="lastName"
												placeholder='Ingrese su apellido'
												defaultValue={formData?.lastName || ''}
												required
											/>
											<FormInput
												type="text"
												name="phone"
												containerClass="mb-3"
												label='Teléfono'
												placeholder='Ingrese su teléfono'
												defaultValue={formData?.phone || ''}
												required
											/>
											<FormInput
												type="text"
												name="address"
												containerClass="mb-3"
												label='Dirección'
												placeholder='Ingrese su dirección'
												defaultValue={formData?.address || ''}
												required
											/>
											<CustomCityPicker
												defaultCountry={48}
												setFieldValue={(data: number | null) => setValue && setValue('cityId', data)}
												defaultCity={formData?.cityId || undefined}
											/> {/* 48 is default value for colombia */}

											<ul className="list-inline wizard mb-0">
												<li className="next list-inline-item float-end">
													<Button variant="info" type='submit'>
														Siguiente{' '}
														<i className="ri-arrow-right-line ms-1" />
													</Button>
												</li>
											</ul>
										</VerticalForm>
									)}
								/>

								<Step
									id="restaurantInfo"
									render={({ next, previous }) => (
										<VerticalForm<RestaurantData>
											onSubmit={(data: any) => onSubmitPersonalData(data, next, 'restaurant')}
											setValueForm={setSetValue}
											resolver={schemaResolverRestaurant}
										>
											<FormInput
												type="text"
												containerClass="mb-3"
												name="restaurantName"
												label='Nombre del Restaurante'
												placeholder='Ingrese el nombre de su restaurante'
												defaultValue={formData?.restaurantName || ''}
												required
											/>
											<FormInput
												type="text"
												label='Nombre del Administrador'
												containerClass="mb-3"
												name="managerName"
												placeholder='Ingrese el nombre del administrador'
												defaultValue={formData?.managerName || ''}
												required
											/>
											<FormInput
												type="text"
												name="nit"
												containerClass="mb-3"
												label='NIT'
												placeholder='Ingrese el NIT'
												defaultValue={formData?.nit || ''}
												required
											/>
											<Form.Group className="mb-3">
											<Form.Label htmlFor="name">
												{' '}
												Tipo de Comida
											</Form.Label>
											<Select
												isClearable
												className="select2 z-3"
												options={foodTypes}
												onChange={handleChangeFoodType}
												menuPortalTarget={document.body}
												value={foodTypes.find(ft => ft.value === selectedFoodType) || null}
											/>
										</Form.Group>
											<FormInput
												type="text"
												name="restaurantPhone"
												containerClass="mb-3"
												label='Teléfono del Restaurante'
												placeholder='Ingrese el teléfono del restaurante'
												defaultValue={formData?.restaurantPhone || ''}
												required
											/>
											<FormInput
												type="text"
												name="restaurantAddress"
												containerClass="mb-3"
												label='Dirección del Restaurante'
												placeholder='Ingrese la dirección del restaurante'
												defaultValue={formData?.restaurantAddress || ''}
												required
											/>
											<CustomCityPicker
												defaultCountry={48}
												setFieldValue={(data: number | null) => setValue && setValue('restaurantCityId', data)}
											/> {/* 48 is default value for colombia */}

											<ul className="list-inline wizard mb-0">
												<li className="previous list-inline-item">
													<Button variant="light" onClick={previous}>
														<i className="ri-arrow-left-line me-1" />
														Información Personal
													</Button>
												</li>
												<li className="next list-inline-item float-end">
													<Button variant="info" type='submit'>
														Siguiente{' '}
														<i className="ri-arrow-right-line ms-1" />
													</Button>
												</li>
											</ul>
										</VerticalForm>
									)}
								/>

								<Step
									id="accountInfo"
									render={({ next, previous }) => (
										<VerticalForm<UserData>
											onSubmit={(data: any) => onSubmitPersonalData(data, next, 'account')}
											setValueForm={setSetValue}
											resolver={schemaResolverAccount}
											defaultValues={{
												username: formData?.username || '',
												password: formData?.password || '',
											}}
										>
											<FormInput
												label="Correo Electrónico"
												type="text"
												name="username"
												placeholder="Ingrese su correo"
												containerClass="mb-3"
												required
											/>

											<FormInput
												label="Contraseña"
												type="password"
												name="password"
												placeholder="Ingrese su contraseña"
												containerClass="mb-3"
												defaultValue={formData?.password || ''}
												required
											/>
											<ul className="pager wizard mb-0 list-inline">
												<li className="previous list-inline-item">
													<Button variant="light" onClick={previous}>
														<i className="ri-arrow-left-line me-1" />
														Restaurante Info
													</Button>
												</li>
												<li className="next list-inline-item float-end">
													<Button variant="info" type='submit'>
														Siguiente{' '}
														<i className="ri-arrow-right-line ms-1" />
													</Button>
												</li>
											</ul>
										</VerticalForm>
									)}
								/>

								<Step
									id="finish"
									render={({ previous }) => (
										<Form>
											<Row>
												<Col>
													<div className="text-center">
														<h2 className="mt-0">
															<i className="ri-check-double-line" />
														</h2>
														<h3 className="mt-0">Thank you !</h3>

														<p className="w-75 mb-2 mx-auto">
															Quisque nec turpis at urna dictum luctus.
															Suspendisse convallis dignissim eros at volutpat.
															In egestas mattis dui. Aliquam mattis dictum
															aliquet.
														</p>

														<div className="mb-3">
															<div className="d-inline-block">
																<Form.Check
																	type="checkbox"
																	id="agreeTerms"
																	label="Acepto los terminos y condiciones"
																	onChange={(e) => setAccept(e.target.checked)}
																/>
															</div>
														</div>
													</div>
												</Col>
											</Row>

											<ul className="pager wizard mb-0 list-inline mt-1">
												<li className="previous list-inline-item">
													<Button variant="light" onClick={previous}>
														<i className="ri-arrow-left-line me-1" />
														Información de la Cuenta
													</Button>
												</li>
												<li className="next list-inline-item float-end">
													<Button
														disabled={!accept || loadingSubmit}
														variant="info"
														type='button'
														onClick={!loadingSubmit ? onSubmitCompleteForm : ()=>{}}

													>
														{loadingSubmit ? 'Cargando...' : 'Registrar'}
													</Button>
												</li>
											</ul>
										</Form>
									)}
								/>
							</Steps>
						</>
					)}
				/>
			</AuthLayout>
		</>
	)
}

export default Register
