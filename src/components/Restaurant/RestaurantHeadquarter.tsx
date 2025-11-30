import { useEffect, useMemo, useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'
import Select from 'react-select';

import 'rsuite/dist/rsuite-no-reset.min.css';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import '@/assets/css/rs.css';
import { toast } from 'react-toastify';
import { useAuthContext, useThemeContext } from '@/common';
import { SelectTypeBoolean } from '@/common/types/select.types';
import RestaurantService from '../../common/api/restaurants';
import CustomCityPicker from '../CustomCityPicker/CustomCityPicker';

const selectStatusOptions: SelectTypeBoolean[] = [
  { value: true, label: 'Activo' },
  { value: false, label: 'Inactivo' },
]

const RestaurantHeadquarterModal = ({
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
  const [selectedCity, setSelectedCity] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<SelectTypeBoolean | null>(null);
  const [cityChange, setCityChange] = useState<boolean>(false);

  const { user, authMeUser } = useAuthContext();
  const restaurant = useMemo(() => user.restaurants[0], [user]);
  const headQuarter = useMemo(() => restaurant.restaurantHeadquarters.find((rh: any) => user.restaurant.restaurantId === rh.id), [restaurant]);
  const { setIsLoading } = useThemeContext();

  //* handle events
  const handleSubmit = async (event: any) => {
    event.preventDefault();
    event.stopPropagation();


    if(event.currentTarget.checkValidity() === false) {
      event.currentTarget.classList.add('was-validated');
      return;
    }
    try {
      const formData = new FormData(event.currentTarget);
      if(cityChange) {
        if(!selectedCity) {
          toast.error('La ciudad es requerida');
          return;
        }
        formData.append('cityId', selectedCity.toString());
      }
      if(selectedStatus === null){
        toast.error('El estatus es requerido');
        return;
      }
      setIsLoading(true);
      formData.append('isActive', selectedStatus.value.toString());
      await RestaurantService.updateRestaurantHeadquarter(headQuarter.id, formData);
      await refreshTable();
      await authMeUser();
      toast.success('sede Actualizada Correctamente');
      toggleModal();
      setIsLoading(false);
    } catch (error) {
      console.log('error', error);
      toast.error('Hubo un error al actualizar la sede');
      setIsLoading(false);
    }
	}

  const handleCityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCityChange(event.target.checked);
  };

  //* useEffect
  useEffect(()=>{
    if(headQuarter) {
      const data = selectStatusOptions.find(ft => ft.value === headQuarter.isActive);
      setSelectedStatus( data || null);
    }
  },[headQuarter]);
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
        <h4 className="modal-title">Modificar Sede #{headQuarter.id}</h4>
      </Modal.Header>
      <Modal.Body>
        <Form noValidate validated={true} onSubmit={handleSubmit} id="headquarterForm">
          {/* Name */}
					<Form.Group className="mb-3">
						<Row>
            <Col lg={6}>
                <Form.Label>Dirección</Form.Label>
                <Form.Control
                  type="text"
                  id="address"
                  name='address'
                  placeholder="Dirección"
                  required
                  defaultValue={headQuarter.address}
                />
              </Col>
              <Col lg={6}>
                <Form.Label>Telefono</Form.Label>
                <Form.Control
                  type="text"
                  id="phone"
                  name='phone'
                  placeholder="telefono"
                  required
                  defaultValue={headQuarter.phone}
                />
              </Col>
            </Row>
					</Form.Group>
          {/* NIT and foodType */}
          <Form.Group className='mb-3'>
            <Row>
              <Col lg={6}>
                <Form.Label>Administrador</Form.Label>
                <Form.Control
                  type="text"
                  id="managerName"
                  name='managerName'
                  placeholder="Nombre Administrador"
                  required
                  defaultValue={headQuarter.managerName}
                />
              </Col>
              <Col lg={6}>
                <Form.Label>Estatus</Form.Label>
                <Select
                  isClearable
                  className="select2 z-3"
                  options={selectStatusOptions}
                  onChange={(data: any) => setSelectedStatus(data)}
                  value={selectedStatus || null}
                />
              </Col>
            </Row>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              id="cityChange"
              label="cambió de ciudad"
              className='mb-3'
              checked={cityChange}
              onChange={handleCityChange}
            />
            {cityChange && (
              <CustomCityPicker
                defaultCountry={48}
                setFieldValue={(data: number | null) => setSelectedCity(data)}
                defaultCity={headQuarter.cityId || undefined}
              />
            )}
          </Form.Group>
				</Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="light" onClick={toggleModal}>
          Close
        </Button>{' '}
        <Button type='submit' form="headquarterForm">Save changes</Button>
      </Modal.Footer>
    </Modal>
  )
}

export default RestaurantHeadquarterModal
