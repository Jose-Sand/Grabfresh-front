import { PageBreadcrumb, PageSize, Table } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import ProductService from '../../../common/api/products';
import { ProductDataType, ProductTable } from '../types';
import { Column } from 'react-table';
import { PaginationType } from '@/common/types/table.types';
import { useModal } from '@/hooks';
import ProductModal from '@/components/Product/ProductModal';
import DeleteModalConfirmation from '@/components/DeleteModalConfirmation';
import useModalDelete from '@/hooks/useModalDelete';
import moment from 'moment';
import { Cop } from '@/common/helpers/currencyFormat';
import { useAuthContext } from '@/common';

const columns = (
  cbDelete: (id: number) => void,
) : ReadonlyArray<Column> => {
  return [
    {
      Header: 'ID',
      accessor: 'id',
      defaultCanSort: true,
    },
    {
      Header: 'Nombre',
      accessor: 'name',
      defaultCanSort: true,
    },
    {
      Header: 'Estado',
      accessor: 'status',
      defaultCanSort: true,
    },
    {
      Header: 'Precio',
      accessor: 'price',
      defaultCanSort: true,
      Cell: ({ row }: { row: any }) => {
        return Cop.format(+row.values.price)
      }
    },
    {
      Header: 'Precio Full',
      accessor: 'fullPrice',
      defaultCanSort: true,
      Cell: ({ row }: { row: any }) => {
        return Cop.format(+row.values.fullPrice)
      }
    },
    {
      Header: 'Rango de Tiempo',
      accessor: 'timeRange',
      defaultCanSort: true,
    },
    {
      Header: 'Fecha de Entrega',
      accessor: 'date',
      defaultCanSort: true,
      Cell: ({ row }: { row: any }) => {
        return moment(row.values.createdAt).format('ll')
      }
    },
    {
      Header: 'Actions',
      defaultCanSort: false,
      Cell: ({ row }: { row: any  }) => {
        return (
          <div className="action-buttons">
            {/* <button className={row.values.isActive ? "btn btn-danger btn-sm": "btn btn-primary  btn-sm"} style={{ marginRight: '5px' }}>{
              row.values.isActive ? 'Deactivate' : 'Activate'
            }</button> */}
            {/* <button className="btn btn-warning btn-sm" style={{ marginRight: '5px' }}>Edit</button> */}
            <button className="btn btn-danger btn-sm" onClick={()=>cbDelete(+row.values.id)}>Delete</button>
          </div>
        )
      }
    }
  ]
};

const Products = () => {
  const [dataTable, setDataTable] = useState<PaginationType<ProductDataType>>();
  const { user } = useAuthContext();
  const productCallback = useCallback(async () => {
    ProductService.findProductTable(user.restaurant.restaurantId).then(res => {
      setDataTable(res.data)
    }); // TODO change restaurant id
  }, [setDataTable])
  useEffect(()=>{
    productCallback()
  }, [])
  const {
    isOpen,
    size,
    className,
    scroll,
    toggleModal,
    openModalWithSize,
  } = useModal();
  const {
    isOpenDelete,
    sizeDelete,
    classNameDelete,
    scrollDelete,
    setIsOpenDelete,
    openModalWithSizeDelete,
    id: productId,
  } = useModalDelete();
  const sizePerPageList: PageSize[] = [
    {
      text: '10',
      value: 10,
    },
    {
      text: '20',
      value: 20,
    },
    {
      text: '30',
      value: 30,
    },
    {
      text: 'All',
      value: dataTable?.totalItem || 1000,
    },
  ];
  return (
    <>
      <PageBreadcrumb title="Productos" subName="Admin" />
      <Row>
        <Col>
          <Card>
            <Card.Header>
                <div className="d-flex justify-content-between align-items-center">
                  <h4 className="card-title mb-0"></h4>
                  <button onClick={() => openModalWithSize('lg')} className="btn btn-success btn-sm">Agregar Producto</button>
                </div>
            </Card.Header>
            <Card.Body>
              <Table <ProductTable>
                columns={columns((id: number)=>openModalWithSizeDelete('sm', id))}
                data={dataTable?.data || []}
                pageSize={dataTable?.sizePerPage || 10}
                sizePerPageList={sizePerPageList}
                isSortable={true}
                pagination={true}
                isSearchable={true}
                isFilterable={true}
                statusFilter={[
                  { label: 'Pendiente', value: 'PENDING' },
                  { label: 'Reservado', value: 'RESERVED' },
                  { label: 'Cancelado', value: 'CANCELED' },
                  { label: 'Completado', value: 'COMPLETED' }]}
              />
            </Card.Body>
          </Card>

        </Col>
      </Row>
      <ProductModal
        isOpen={isOpen}
        size={size}
        className={className}
        scroll={scroll}
        toggleModal={toggleModal}
        refreshTable={productCallback}
      />
      <DeleteModalConfirmation
        isOpen={isOpenDelete}
        size={sizeDelete}
        className={classNameDelete}
        scroll={scrollDelete}
        description={'Are you sure you want to delete this product?'}
        toggleModal={() => setIsOpenDelete(!isOpenDelete)}
        refreshTable={productCallback}
        productId={productId}
      />
    </>
  )
}

export default Products
