import { PageBreadcrumb, PageSize, Table } from '@/components';
import { Button, Card, Col, Image, Row } from 'react-bootstrap'
import { RestaurantTable } from './types';
import { Column } from 'react-table';
import { useCallback, useEffect, useMemo, useState } from 'react';
import restaurants from '@/common/api/restaurants';
import { useAuthContext } from '@/common';
//* images
import bgRestaurants from '@/assets/images/restaurants/default-banner-restaurant.jpeg';
import bgImage from '@/assets/images/restaurants/default-user-avatar.avif';
import { useModal } from '@/hooks';
import RestaurantModal from '@/components/Restaurant/RestaurantModal';
import { Cop } from '@/common/helpers/currencyFormat';
import RestaurantHeadquarterModal from '@/components/Restaurant/RestaurantHeadquarter';


const columns: (openHeadQuarterModal: (size: "sm" | "lg" | "xl") => void)=>Array<Column> = (openHeardQuarterModal) => [
	{
		Header: 'ID',
		accessor: 'id',
		defaultCanSort: true,
	},
	{
		Header: 'Dirección',
		accessor: 'address',
		defaultCanSort: true,
	},
	{
		Header: 'Teléfono',
    accessor: 'phone',
		defaultCanSort: true,
	},
	{
		Header: 'Ciudad',
		accessor: 'city.name',
		defaultCanSort: true,
	},
  {
		Header: 'Administrador',
		accessor: 'managerName',
		defaultCanSort: true,
	},
  {
		Header: 'Balance',
		accessor: 'balance',
		defaultCanSort: true,
    Cell: ({ value }: { value: number }) => {
      return Cop.format(value);
    }
	},
  {
		Header: 'Activo?',
		accessor: 'isActive',
		defaultCanSort: false,
    Cell: ({ value }: { value: boolean }) => {
      return (
        <span className={`badge ${value ? 'bg-success' : 'bg-danger'}`} style={{ fontSize: '1.2em', padding: '0.5em' }}>
          {value ? 'Si' : 'No'}
        </span>
      );
    }
	},
  {
    Header: 'Actions',
    defaultCanSort: false,
    Cell: ({ value }: { value: number }) => {
      return (
        <div className="action-buttons">
          <button  onClick={()=>openHeardQuarterModal('lg')} className="btn btn-warning btn-sm" style={{ marginRight: '5px' }}>Edit</button>
        </div>
      )
    }
  }
];
const sizePerPageList: PageSize[] = [
	{
		text: '5',
		value: 5,
	},
	{
		text: '10',
		value: 10,
	},
	{
		text: '25',
		value: 25,
	},
	{
		text: 'All',
		value: 1000,
	},
];

const AdminRestaurants = () => {
  const { user } = useAuthContext();
  const [restaurantData, setRestaurantData] = useState<RestaurantTable[]>([]);
  const restaurant = useMemo(() => user.restaurants[0], [user]);
  const {
    isOpen,
    size,
    className,
    scroll,
    toggleModal,
    openModalWithSize,
  } = useModal();
  const {
    isOpen: isOpenHeadquarter,
    size: sizeHeadquarter,
    className: classNameHeadquarter,
    scroll: scrollHeadquarter,
    toggleModal: toggleModalHeadquarter,
    openModalWithSize: openModalWithSizeHeadquarter,
  } = useModal();
  const restaurantHeadquartersDetail = useCallback(async () => {
    const res = await restaurants.findRestaurantHeadquartersToTable(restaurant.id)
    setRestaurantData(res.data.data)
  }, [user]);
  useEffect(()=>{
    restaurantHeadquartersDetail();
  },[])

	return <>
      <PageBreadcrumb title="Restaurante" subName="Admin" />
        <Row>
        <Col sm={12}>
          <div
            className="profile-bg-picture"
            style={{ backgroundImage: `url(${restaurant.imageUrlBanner || bgRestaurants})` }}>
            <span className="picture-bg-overlay" />
          </div>
          <div className="profile-user-box">
            <Row>
              <Col sm={6}>
              <div className="profile-user-img">
                <Image
                src={restaurant.imageUrlProfile || bgImage}
                className="avatar-lg rounded-circle"
                alt="user"
                />
              </div>
              <div>
                <h4 className="mt-4 fs-17 ellipsis">{restaurant.name}</h4>
                <p className="text-muted mb-0">
                <small>NIT: {restaurant.nit}</small>
                </p>
                <p className="text-muted mb-0">
                <small>Category: {restaurant.foodType.name}</small>
                </p>
              </div>
              </Col>
              <Col sm={6}>
              <div className="d-flex justify-content-end align-items-center gap-2">
                <Button type="button" variant="soft-danger" onClick={() => openModalWithSize('lg')}>
                <i className="ri-settings-2-line align-text-bottom me-1 fs-16 lh-1" />{' '}
                Editar Restaurante
                </Button>
              </div>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h4 className="card-title">Sedes</h4>
            </Card.Header>
            <Card.Body>
              <Table <RestaurantTable>
                columns={columns(openModalWithSizeHeadquarter)}
                data={restaurantData}
                pageSize={5}
                sizePerPageList={sizePerPageList}
                isSortable={true}
                pagination={true}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <RestaurantModal
        isOpen={isOpen}
        size={size}
        className={className}
        scroll={scroll}
        toggleModal={toggleModal}
        refreshTable={restaurantHeadquartersDetail}
      />
      <RestaurantHeadquarterModal
        isOpen={isOpenHeadquarter}
        size={sizeHeadquarter}
        className={classNameHeadquarter}
        scroll={scrollHeadquarter}
        toggleModal={toggleModalHeadquarter}
        refreshTable={restaurantHeadquartersDetail}
      />
    </>
}

export default AdminRestaurants
