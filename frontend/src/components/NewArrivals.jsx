import axios from 'axios';
import { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { readCart, writeCart } from '../utils/cart';

const NewArrivals = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/category/').then((res) => {
      setCategories(res.data.data || []);
    });

    axios.get('http://localhost:5000/product/').then((res) => {
      const productsData = res.data.data || [];
      setProducts(productsData);
      setFilteredProducts(productsData);
    });
  }, []);

  const makeClass = (text = '') =>
    text.toString().trim().toLowerCase().replace(/\s+/g, '-');

  useEffect(() => {
    const load = () => {
      const stored = readCart(user);
      setCartItems(stored);
    };

    window.addEventListener('cart:changed', load);
    load();
    return () => window.removeEventListener('cart:changed', load);
  }, [user]);

  const handleFilterClick = (filterType, categoryName = '') => {
    setActiveFilter(filterType);

    if (filterType === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((product) => {
        const productCategory = product.catid?.cname || product.category || '';
        return makeClass(productCategory) === makeClass(categoryName);
      });
      setFilteredProducts(filtered);
    }
  };

  const modifyCartForProduct = (product, delta) => {
    const cart = readCart(user);
    const idx = cart.findIndex((it) => it.productId === product._id);
    if (idx === -1) {
      if (delta > 0) {
        cart.push({
          id: `${product._id}-${Date.now()}`,
          productId: product._id,
          name: product.prname,
          price: product.prprice,
          image: product.image,
          quantity: delta,
        });
      }
    } else {
      cart[idx].quantity = (cart[idx].quantity || 0) + delta;
      if (cart[idx].quantity <= 0) cart.splice(idx, 1);
    }

    writeCart(user, cart);
    setCartItems(cart);
    if (typeof window !== 'undefined' && window.dispatchEvent) {
      window.dispatchEvent(new Event('cart:changed'));
    }
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    modifyCartForProduct(product, 1);
  };

  const handleIncrement = (e, product) => {
    e.preventDefault();
    modifyCartForProduct(product, 1);
  };

  const handleDecrement = (e, product) => {
    e.preventDefault();
    modifyCartForProduct(product, -1);
  };

  const getQuantity = (productId) => {
    const it = cartItems.find((c) => c.productId === productId);
    return it ? it.quantity || 0 : 0;
  };

  return (
    <Container className="py-5">
      {}
      <Row className="mb-4">
        <Col>
          <h2 className="fw-bold">New Arrivals</h2>
          <p className="text-muted">Latest products just for you</p>
        </Col>
      </Row>

      {}
      <Row className="mb-4">
        <Col>
          <nav>
            <div className="nav nav-tabs" id="nav-tab" role="tablist">
              <button
                className={`nav-link ${activeFilter === 'all' ? 'active' : ''}`}
                onClick={() => handleFilterClick('all')}
              >
                All
              </button>
              {categories.map((cat) => {
                const catClass = makeClass(cat.cname);
                return (
                  <button
                    key={cat._id}
                    className={`nav-link ${
                      activeFilter === catClass ? 'active' : ''
                    }`}
                    onClick={() => handleFilterClick(catClass, cat.cname)}
                  >
                    {cat.cname}
                  </button>
                );
              })}
            </div>
          </nav>
        </Col>
      </Row>

      {}
      <Row>
        {filteredProducts.map((pr) => {
          const categoryName = pr.catid?.cname || pr.category || '';
          const catClass = makeClass(categoryName);

          return (
            <Col key={pr._id} md={6} lg={4} xl={3} className="mb-4">
              <div className="card product-card h-100 border-0 shadow-hover">
                {}
                <div className="position-relative">
                  <img
                    src={`http://localhost:5000/uploads/${pr.image}`}
                    className="card-img-top"
                    alt={pr.prname}
                    style={{ height: '220px', objectFit: 'cover' }}
                  />
                  {pr.discount && (
                    <Badge
                      bg="danger"
                      className="position-absolute top-0 start-0 m-2"
                    >
                      {pr.discount}
                    </Badge>
                  )}
                </div>

                {}
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title fw-semibold mb-1">{pr.prname}</h6>
                  <small className="text-muted mb-2">{categoryName}</small>
                  <h5 className="text-primary fw-bold mt-auto">
                    ₹{pr.prprice}
                  </h5>
                </div>

                {}
                <div className="card-footer bg-white border-top-0 pt-0">
                  {getQuantity(pr._id) === 0 ? (
                    <Button
                      variant="primary"
                      className="w-100"
                      onClick={(e) => handleAddToCart(e, pr)}
                    >
                      <i className="fa fa-cart-plus me-2"></i>
                      Add to Cart
                    </Button>
                  ) : (
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={(e) => handleDecrement(e, pr)}
                      >
                        −
                      </Button>
                      <div className="px-2">{getQuantity(pr._id)}</div>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={(e) => handleIncrement(e, pr)}
                      >
                        +
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Col>
          );
        })}
      </Row>

      {}
      {filteredProducts.length === 0 && (
        <Row>
          <Col className="text-center py-5">
            <div className="py-5">
              <i className="fa fa-box-open fa-3x text-muted mb-3"></i>
              <h4>No products found</h4>
              <p className="text-muted">Try selecting a different category</p>
              <Button
                variant="outline-primary"
                onClick={() => handleFilterClick('all')}
              >
                View All Products
              </Button>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default NewArrivals;
