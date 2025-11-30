import { Button, Modal } from 'react-bootstrap'
import ProductService from '../common/api/products';
import { useThemeContext } from '@/common';
import { toast } from 'react-toastify';

const DeleteModalConfirmation = (
  {
    isOpen,
    size,
    className,
    scroll,
    description,
    productId,
    toggleModal,
    refreshTable,
  }: {
    isOpen: boolean;
    size: 'sm' | 'lg' | 'xl' | undefined;
    className: string;
    scroll: boolean;
    description: string;
    productId: number | null;
    toggleModal: () => void,
    refreshTable: () => Promise<void>,
  }
) => {
  const { setIsLoading } = useThemeContext();
  const onClick = async (e: any) => {
    e.preventDefault();
    try {
      if(!productId) return;
      setIsLoading(true)
      await ProductService.deleteProduct(productId);
      await refreshTable();
      toast.success('Producto eliminado correctamente');
      toggleModal();
      setIsLoading(false);
    } catch (error) {
      console.log('error', error);
      toast.error('Error al eliminar el producto');
      setIsLoading(false);
    }
  }
  return (
    <Modal
      className="fade"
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
        {description}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="light" onClick={toggleModal}>
          Close
        </Button>{' '}
        <Button className='btn-danger' onClick={onClick}>Confirm</Button>
      </Modal.Footer>
    </Modal>
  )
}

export default DeleteModalConfirmation
