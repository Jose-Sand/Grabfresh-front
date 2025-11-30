import { Button, Card, Col, Image, Nav, Row, Tab } from 'react-bootstrap'
import { Link, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

// images
import bgProfile from '@/assets/images/bg-profile.jpg'
import avatar1 from '@/assets/images/users/avatar-1.jpg'

// components
import { FormInput } from '@/components'
import { FileUploader } from '@/components/FileUploader'
import { useAuthContext, useThemeContext } from '@/common'
import AuthService from '../../../common/api/auth';
import { toast } from 'react-toastify'
import { wait } from '@/common/helpers/time'

const ProfilePages = (props:any) => {
	const [userProfile, setUserProfile] = useState<any>(null);
	const [activeKey, setActiveKey] = useState('UserInfo');
	const { user, authMeUser } = useAuthContext();
	const { setIsLoading } = useThemeContext();
	const [ searchParams ] = useSearchParams();
	const handleProfileUpload = (files: any) => {
		const file = files[0];
		setUserProfile(file);
	}
	const handleProfileRemove = (file: any) => {
		setUserProfile(null);
	}
	useEffect(()=>{
		const changePassword = Boolean(searchParams.get('changePassword'));
		if(changePassword){
			setActiveKey('Credentials');
		}
	}, [searchParams.get('changePassword')]);

	const onSubmitUserInfo = async (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setIsLoading(true);
		try {
			const formData = new FormData(event.target);
			if(userProfile)
				formData.append('urlProfile', userProfile);
			await AuthService.updateProfile(user.id, formData);
			toast.success('Perfil actualizado correctamente');
			await wait(2);
			authMeUser();
		} catch (error) {
			console.log('error', error);
			toast.error('Error al actualizar el perfil');
		} finally {
			setIsLoading(false);
		}
	}

	const credentialVadiation = (data: any) => {
		let isValid = true;
		if(!data.oldPassword){
			isValid = false;
			toast.error('La contraseña actual es requerida');
		}
		if(!data.password){
			isValid = false;
			toast.error('La contraseña es requerida');
		}
		if(!data.password2){
			isValid = false;
			toast.error('La confirmación de la contraseña es requerida');
		}
		if(data.password !== data.password2){
			isValid = false;
			toast.error('Las contraseñas no coinciden');
		}
		return isValid;
	}

	const onSubmitCredentialInfo = async (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setIsLoading(true);
		try {
			const formData = new FormData(event.target);
			const data = {
				oldPassword: formData.get('oldPassword'),
				password: formData.get('password'),
				password2: formData.get('password2')
			}
			const isValid = credentialVadiation(data);
			if(!isValid){
				setIsLoading(false);
				return;
			}
			if(data.password !== data.password2){
				toast.error('Las contraseñas no coinciden');
				setIsLoading(false);
				return;
			}
			await AuthService.changePassword(user.id, {
				oldPassword: data.oldPassword,
				password: data.password
			});
			toast.success('Contraseña actualizada correctamente');
			setIsLoading(false);
			await wait(2);
		} catch (error: any) {
			console.log('error', error);
			toast.error(error || 'Error al actualizar la contraseña');
			setIsLoading(false);
		}
	}
	const handleTabChange = (key: string | null) => {
		setActiveKey(key || 'userInfo');
	}

	return (
		<>
			<div>
				<Row>
					<Col sm={12}>
						<div
							className="profile-bg-picture"
							style={{ backgroundImage: `url(${bgProfile})` }}>
							<span className="picture-bg-overlay" />
						</div>
						<div className="profile-user-box">
							<Row>
								<Col sm={6}>
									<div className="profile-user-img">
										<Image
											src={user.urlProfile || avatar1}
											className="avatar-lg rounded-circle"
											alt="user"
										/>
									</div>
									<div>
										<h4 className="mt-4 fs-17 ellipsis">{user.name} {user.lastName}</h4>
										<p className="text-muted mb-0">
											<small>{user.city.name}, {user.city.state.name}, {user.city.state.country.name}</small>
										</p>
									</div>
								</Col>
								<Col sm={6}>
									<div className="d-flex justify-content-end align-items-center gap-2">
										<Button type="button" variant="soft-danger">
											<i className="ri-settings-2-line align-text-bottom me-1 fs-16 lh-1" />{' '}
											Edit Profile
										</Button>
									</div>
								</Col>
							</Row>
						</div>
					</Col>
				</Row>
				<Row>
					<Col sm={12}>
						<Card className="p-0">
							<Card.Body className="p-0">
								<div className="profile-content">
									<Tab.Container defaultActiveKey="UserInfo" activeKey={activeKey} onSelect={(data) => handleTabChange(data)}>
										<Nav as="ul" justify className="nav-underline gap-0">
											<Nav.Item>
												<Nav.Link
													as={Link}
													type="button"
													to="#"
													eventKey="UserInfo">
													Información del Usuario
												</Nav.Link>
											</Nav.Item>
											<Nav.Item>
												<Nav.Link
													type="button"
													as={Link}
													to="#"
													eventKey="Credentials">
													Credenciales
												</Nav.Link>
											</Nav.Item>
										</Nav>
										<Tab.Content className="m-0 p-4">
											<Tab.Pane eventKey="UserInfo" id="userInfo">
												<div className="user-profile-content">
													<form onSubmit={onSubmitUserInfo}>
														<Row className="row-cols-sm-2 row-cols-1">
															<FormInput
																name="name"
																label="Nombre"
																type="text"
																containerClass="mb-2"
																defaultValue={user?.name}
															/>
															<FormInput
																name="lastName"
																label="Apellido"
																type="text"
																containerClass="mb-3"
																defaultValue={user?.lastName}
															/>
															<FormInput
																name="phone"
																label="Teléfono"
																type="text"
																containerClass="mb-3"
																defaultValue={user?.phone}
															/>
															<FormInput
																name="address"
																label="Dirección"
																type="text"
																containerClass="mb-3"
																defaultValue={user?.address}
															/>
															<div className='mb-3'>
																<label htmlFor="">Foto de Perfil</label>
																<FileUploader
																	icon="ri-upload-cloud-2-line"
																	text="Drop files here or click to upload."
																	extraText="(This is just a demo dropzone. Selected files are not actually uploaded.)"
																	onFileUpload={handleProfileUpload}
																	onFileRemove={handleProfileRemove}
																/>
															</div>
															{/* <div className='mb-3'>
																<label htmlFor="">Foto de Portada</label>

																<FileUploader
																	icon="ri-upload-cloud-2-line"
																	text="Drop files here or click to upload."
																	extraText="(This is just a demo dropzone. Selected files are not actually uploaded.)"
																	onFileUpload={handleCoverUpload}
																	onFileRemove={handleCoverRemove}
																/>
															</div> */}
														</Row>
														<Button variant="primary" type="submit">
															<i className="ri-save-line me-1 fs-16 lh-1" />{' '}
															Save
														</Button>
													</form>
												</div>
											</Tab.Pane>
											<Tab.Pane eventKey="Credentials" id="credentials">
												<Row className="m-t-10">
													<Col md={12}>
														<div className="user-profile-content">
															<form onSubmit={onSubmitCredentialInfo}>
																<Row className="row-cols-sm-2 row-cols-1">
																	<FormInput
																		name="oldPassword"
																		label="Contraseña Actual"
																		type="password"
																		containerClass="mb-3"
																	/>
																	<FormInput
																		name="password"
																		label="Nueva Contraseña"
																		type="password"
																		containerClass="mb-3"
																	/>
																	<FormInput
																		name="password2"
																		label="Repertir Nueva Contraseña"
																		type="password"
																		containerClass="mb-3"
																	/>
																</Row>
																<Button variant="primary" type="submit">
																	<i className="ri-save-line me-1 fs-16 lh-1" />{' '}
																	Save
																</Button>
															</form>
														</div>
													</Col>
												</Row>
											</Tab.Pane>
										</Tab.Content>
									</Tab.Container>
								</div>
							</Card.Body>
						</Card>
					</Col>
				</Row>
			</div>
		</>
	)
}

export default ProfilePages
