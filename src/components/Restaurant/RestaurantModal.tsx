import { useEffect, useMemo, useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'
import ProductService from '../../common/api/products';
import Select from 'react-select';

import 'rsuite/dist/rsuite-no-reset.min.css';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import '@/assets/css/rs.css';
import { toast } from 'react-toastify';
import { useAuthContext, useThemeContext } from '@/common';
import { useFoodType } from '@/hooks/restaurant/useFoodType';
import { SelectType } from '@/common/types/select.types';
import RestaurantService from '../../common/api/restaurants';
import { FileUploader } from '../FileUploader';


const RestaurantModal = ({
  isOpen,
  size,
  className,
  scroll,
  toggleModal,
  refreshTable,
}: {
  isOpen: boolean;
  size: 'sm' | 'lg' | 'xl' | undefined;
  className: string;
  scroll: boolean;
  toggleModal: () => void,
  refreshTable: () => Promise<void>,
}) => {
	const [userProfile, setUserProfile] = useState<any>(null);
	const [coverProfile, setCoverProfile] = useState<any>(null);
  const [selectedFoodType, setSelectedFoodType] = useState<number | null>(null);;

  const { user, authMeUser } = useAuthContext();
  const restaurant = useMemo(() => user.restaurants[0], [user]);
  const { setIsLoading } = useThemeContext();

  //* custom hooks
	const { foodTypes } = useFoodType();

  //* handle events
  const handleSubmit = async (event: any) => {
    event.preventDefault();
    event.stopPropagation();


    if(event.currentTarget.checkValidity() === false) {
      event.currentTarget.classList.add('was-validated');
      return;
    }
    if(!selectedFoodType) {
      toast.error('El tipo de comida es requerido');
      return;
    }
    try {
      const formData = new FormData(event.currentTarget);
      formData.append('foodTypeId', selectedFoodType.toString());
      if(userProfile)
        formData.append('urlProfile', userProfile);
      if(coverProfile)
        formData.append('urlBanner', coverProfile);
      setIsLoading(true);

      await RestaurantService.updateRestaurant(restaurant.id, formData);
      await refreshTable();
      await authMeUser();
      toast.success('Restaurante Actualizado Correctamente');
      toggleModal();
      setIsLoading(false);
    } catch (error) {
      console.log('error', error);
      toast.error('Hubo un error al actualizar el restaurante');
      setIsLoading(false);
    }
	}

  const handleChangeFoodType = (data: unknown) => {
		const foodType = data as SelectType;
		setSelectedFoodType(foodType?.value || null);
		// setValue && setValue('foodTypeId', +foodType?.value || null);
	}

  const handleProfileUpload = (files: any) => {
		const file = files[0];
		setUserProfile(file);
	}
	const handleProfileRemove = (file: any) => {
		setUserProfile(null);
	}

  const handleCoverUpload = (files: any) => {
		const file = files[0];
		setCoverProfile(file);
	}
	const handleCoverRemove = (file: any) => {
		setCoverProfile(null);
	}
  //* uses effects
  useEffect(()=>{
    if(restaurant.foodType) {
      setSelectedFoodType(restaurant.foodType.id);
    }
  }, [restaurant]);

  return (
    <Modal
      className="fade"
      backdropClassName='z-index-1'
      show={isOpen}
      onHide={toggleModal}
      dialogClassName={className}
      size={size}
      scrollable={scroll}
    >
      <Modal.Header onHide={toggleModal} closeButton>
        <h4 className="modal-title">Create Product</h4>
      </Modal.Header>
      <Modal.Body>
        <Form noValidate validated={true} onSubmit={handleSubmit} id="productForm">
          {/* Name */}
					<Form.Group className="mb-3">
						<Form.Label>Nombre*</Form.Label>
						<Form.Control
							type="text"
							id="name"
              name="name"
							placeholder="Name"
							required
              defaultValue={restaurant.name}
						/>
					</Form.Group>
          {/* NIT and foodType */}
          <Form.Group className='mb-3'>
            <Row>
              <Col lg={6}>
                <Form.Label>NIT</Form.Label>
                <Form.Control
                  type="text"
                  id="name"
                  placeholder="Name"
                  disabled
                  required
                  defaultValue={restaurant.nit}
                />
              </Col>
              <Col lg={6}>
                <Form.Label>Tipo de Comida*</Form.Label>
                <Select
                  isClearable
                  className="select2 z-3"
                  options={foodTypes}
                  onChange={handleChangeFoodType}
                  value={foodTypes.find(ft => ft.value === selectedFoodType) || null}
                />
              </Col>
            </Row>
          </Form.Group>
          {/* images */}
          <Form.Group className='mb-3'>
            <Row>
              <Col lg={6}>
                <Form.Label>Imagen de perfil</Form.Label>
                <FileUploader
                  icon="ri-upload-cloud-2-line"
                  text="Drop files here or click to upload."
                  extraText="(This is just a demo dropzone. Selected files are not actually uploaded.)"
                  onFileUpload={handleProfileUpload}
                  onFileRemove={handleProfileRemove}
                />
              </Col>
              <Col lg={6}>
                <Form.Label>Imagen de banner</Form.Label>
                <FileUploader
                  icon="ri-upload-cloud-2-line"
                  text="Drop files here or click to upload."
                  extraText="(This is just a demo dropzone. Selected files are not actually uploaded.)"
                  onFileUpload={handleCoverUpload}
                  onFileRemove={handleCoverRemove}
                />
              </Col>
            </Row>
          </Form.Group>
				</Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="light" onClick={toggleModal}>
          Close
        </Button>{' '}
        <Button type='submit' form="productForm">Save changes</Button>
      </Modal.Footer>
    </Modal>
  )
}

export default RestaurantModal
