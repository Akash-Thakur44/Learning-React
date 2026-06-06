import Modal from '../UI/Modal';

function AddProduct({ showAddProduct, onCloseAddProduct, children }) {
    return (
    <Modal show={showAddProduct} onClose={onCloseAddProduct}>
        Hello from Add Product Modal
    </Modal>
    );
}

export default AddProduct;