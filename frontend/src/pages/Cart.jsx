import { useState, useEffect } from 'react';
import { Modal, Button, Container, Row, Col } from 'react-bootstrap';

const Cart = ({ cartItems, updateCart, onClose }) => {
  const [items, setItems] = useState(cartItems);

  useEffect(() => {
    setItems(cartItems);
  }, [cartItems]);

  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    updateCart(newItems);
  };

  const updateQuantity = (index, quantity) => {
    const newItems = [...items];
    newItems[index].quantity = Math.max(1, quantity);
    setItems(newItems);
    updateCart(newItems);
  };

  const getTotal = () => {
    return items.reduce(
      (total, item) => total + item.price * (item.quantity || 1),
      0
    );
  };

  return (
    <Modal show={true} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Shopping Cart</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {items.length === 0 ? (
          <div className="text-center py-5">
            <i className="fa fa-shopping-cart fa-3x text-muted mb-3"></i>
            <h4>Your cart is empty</h4>
            <p className="text-muted">Add some products to your cart</p>
          </div>
        ) : (
          <Container>
            <Row className="mb-3 fw-bold border-bottom pb-2">
              <Col md={6}>Product</Col>
              <Col md={2}>Price</Col>
              <Col md={2}>Quantity</Col>
              <Col md={2}>Total</Col>
            </Row>
            {items.map((item, index) => (
              <Row
                key={item.id}
                className="mb-3 align-items-center border-bottom pb-3"
              >
                <Col md={6}>
                  <div className="d-flex align-items-center">
                    <img
                      src={`http://localhost:5000/uploads/${item.image}`}
                      alt={item.name}
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'cover',
                        marginRight: '15px',
                      }}
                    />
                    <div>
                      <h6 className="mb-0">{item.name}</h6>
                    </div>
                  </div>
                </Col>
                <Col md={2}>₹{item.price}</Col>
                <Col md={2}>
                  <div className="d-flex align-items-center">
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() =>
                        updateQuantity(index, (item.quantity || 1) - 1)
                      }
                    >
                      -
                    </Button>
                    <span className="mx-2">{item.quantity || 1}</span>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() =>
                        updateQuantity(index, (item.quantity || 1) + 1)
                      }
                    >
                      +
                    </Button>
                  </div>
                </Col>
                <Col md={2}>₹{item.price * (item.quantity || 1)}</Col>
              </Row>
            ))}
            <Row className="mt-4">
              <Col className="text-end">
                <h4>Total: ₹{getTotal()}</h4>
              </Col>
            </Row>
          </Container>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Continue Shopping
        </Button>
        {items.length > 0 && (
          <Button variant="primary">Proceed to Checkout</Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default Cart;
