
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'
import ProductService from '../../common/api/products';
import { DatePicker } from 'rsuite'
import 'rsuite/dist/rsuite-no-reset.min.css';
import 'react-bootstrap-typeahead/css/Typeahead.css';
import '@/assets/css/rs.css';
import * as dateFns from 'date-fns';
import { Flex, TimePicker } from 'antd';
import { useState } from 'react';
import CurrencyInput from 'react-currency-input-field';
import { toast } from 'react-toastify';
import { useAuthContext, useThemeContext } from '@/common';

const { RangePicker } = TimePicker;

const ProductModal = ({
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
  const [timeRange, setRangeTime] = useState('');
  const [dateStatus, setDateStatus] = useState<"" | "warning" | "error" | undefined>('');
  const [price, setPrice] = useState(0);
  const [fullPrice, setFullPrice] = useState(0);

  const { user } = useAuthContext();
  const { setIsLoading } = useThemeContext();

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    event.stopPropagation();
    if(timeRange === '') {
      setDateStatus('error');
      return;
    }
    if(event.currentTarget.checkValidity() === false) {
      event.currentTarget.classList.add('was-validated');
      return;
    }
    try {
      const name = event.target.name.value;
      const date = event.target.date.value;
      if(!date){
        toast.error('La fecha es requerida');
        return ;
      }
      setIsLoading(true);

      await ProductService.createProduct({
          name,
          restaurantId: user.restaurant.restaurantId,
          price,
          fullPrice,
          timeRange,
          date,
        });
        await refreshTable();
        toast.success('Paquete creado correctamente');
        toggleModal();
        setIsLoading(false);
      } catch (error) {
        console.log('error', error);
        toast.error('Hubo un error al crear el paquete');
        setIsLoading(false);
      }
	}
  const handleRangeTime = (_: any, timeString: String[]) => {
    if(timeString[0] === '' || timeString[1] === '') {
      setDateStatus('error');
      return;
    }
    setDateStatus(undefined);
    setRangeTime(timeString.join(' - '));
  }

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
							placeholder="Name"
							required
						/>
					</Form.Group>
          {/* Date and time range */}
          <Form.Group className='mb-3'>
            <Row>
              <Col lg={6}>
                <Form.Label>{"Fecha*"}</Form.Label>
                <DatePicker
                  block
                  oneTap
                  placeholder="Select date & time"
                  format="yyyy-MM-dd"
                  id='date'
                  calendarDefaultDate={new Date()}
                  shouldDisableDate={date => dateFns.isBefore(date, new Date().setDate(new Date().getDate() - 1))}
                  ranges={[
                    {
                      label: 'Ahora',
                      value: new Date(),
                    },
                  ]}
                />
              </Col>
              <Col lg={6}>
                <Form.Label>{"Rango Tiempo*"}</Form.Label>
                <Flex gap={8}>
                  <RangePicker
                    variant='outlined'
                    format="h:mm a"
                    use12Hours
                    onChange={handleRangeTime}
                    status={dateStatus}
                  />
                </Flex>
              </Col>
            </Row>
          </Form.Group>
          {/* Prices */}
          <Form.Group className='mb-3'>
            <Row>
              <Col lg={6}>
                <Form.Label>{"Precio*"}</Form.Label>
                <CurrencyInput
                  id="input-example"
                  name="input-name"
                  className='form-control'
                  placeholder="Ingrese un número"
                  prefix='$'
                  decimalsLimit={2}
                  onValueChange={(_, __, values) => setPrice(values?.float || 0)}
                  required
                />
              </Col>
              <Col lg={6}>
                <Form.Label>{"Precio full*"}</Form.Label>
                <CurrencyInput
                  id="input-example"
                  name="input-name"
                  className='form-control'
                  required
                  placeholder="Ingrese un número"
                  prefix='$'
                  decimalsLimit={2}
                  onValueChange={(_, __, values) => setFullPrice(values?.float || 0)}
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

export default ProductModal
