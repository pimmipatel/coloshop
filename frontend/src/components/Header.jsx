import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Navbar,
  Nav,
  Container,
  Dropdown,
  Button,
  Offcanvas,
  Image,
} from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ cartCount, onToggleCart }) => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleCloseOffcanvas = () => setShowOffcanvas(false);
  const handleShowOffcanvas = () => setShowOffcanvas(true);

  const handleNavigation = (path) => {
    navigate(path);
    handleCloseOffcanvas();
  };

  
  console.log('Header - Auth state:', { user, isAuthenticated });

  
  const handleLogout = () => {
    console.log('Logout clicked');
    logout();
    console.log('After logout, user should be null');
    navigate('/');
    handleCloseOffcanvas();
  };

  return (
    <>
      {}
      <div className="bg-dark text-white py-2">
        <Container>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-none d-md-block">
              <span className="small">
                Free shipping on all U.S. orders over $50
              </span>
            </div>
            <div className="d-flex align-items-center">
              {}
              <Dropdown className="me-3">
                <Dropdown.Toggle
                  variant="dark"
                  size="sm"
                  className="border-0 bg-transparent"
                  id="language-dropdown"
                >
                  English
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item>French</Dropdown.Item>
                  <Dropdown.Item>Italian</Dropdown.Item>
                  <Dropdown.Item>German</Dropdown.Item>
                  <Dropdown.Item>Spanish</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              {}
              <Dropdown>
                <Dropdown.Toggle
                  variant="dark"
                  size="sm"
                  className="border-0 bg-transparent d-flex align-items-center"
                  id="account-dropdown"
                >
                  {isAuthenticated ? (
                    <>
                      {user?.avatar && (
                        <Image
                          src={user.avatar}
                          roundedCircle
                          width="20"
                          height="20"
                          className="me-2"
                        />
                      )}
                      Hi, {user?.name?.split(' ')[0]}
                    </>
                  ) : (
                    'My Account'
                  )}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {!isAuthenticated && (
                    <>
                      <Dropdown.Item as={Link} to="/login">
                        <i className="fa fa-sign-in me-2"></i>Sign In
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/register">
                        <i className="fa fa-user-plus me-2"></i>Register
                      </Dropdown.Item>
                    </>
                  )}
                  {isAuthenticated && (
                    <Dropdown.Item onClick={handleLogout}>
                      <i className="fa fa-sign-out me-2"></i>Logout
                    </Dropdown.Item>
                  )}
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>
        </Container>
      </div>

      {}
      <Navbar expand="lg" className="w-100 bg-white shadow-sm py-3 mb-5">
        <Container>
          {}
          <Navbar.Brand
            onClick={() => handleNavigation('/')}
            className="fw-bold fs-3"
          >
            colo<span className="text-primary">shop</span>
          </Navbar.Brand>
        </Container>
        <Container>
          {}
          <Navbar.Toggle
            className="border-0 d-lg-none"
            onClick={handleShowOffcanvas}
            aria-controls="navbar-nav"
          >
            <i className="fa fa-bars"></i>
          </Navbar.Toggle>

          {}
          <Navbar.Collapse id="navbar-nav" className="justify-content-between">
            <Nav className="mx-auto">
              <Nav.Link
                onClick={() => handleNavigation('/')}
                className="fw-medium px-3"
              >
                Home
              </Nav.Link>
              <Nav.Link
                onClick={() => handleNavigation('/contact')}
                className="fw-medium px-3"
              >
                Contact
              </Nav.Link>
            </Nav>

            {}
            <div className="d-flex align-items-center">
              <Button variant="link" className="text-dark me-2">
                <i className="fa fa-search fa-lg"></i>
              </Button>
              <Button variant="link" className="text-dark me-3">
                <i className="fa fa-user fa-lg"></i>
              </Button>

              {}
              <Button
                variant="outline-primary"
                className="position-relative border-0"
                onClick={onToggleCart}
              >
                <i className="fa fa-shopping-cart fa-lg"></i>
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount > 9 ? '9+' : cartCount}
                    <span className="visually-hidden">items in cart</span>
                  </span>
                )}
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {}
      <Offcanvas
        show={showOffcanvas}
        onHide={handleCloseOffcanvas}
        placement="end"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <Navbar.Brand onClick={() => handleNavigation('/')}>
              <span className="fw-bold">colo</span>
              <span className="text-primary">shop</span>
            </Navbar.Brand>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link
              className="py-3 border-bottom"
              onClick={() => handleNavigation('/')}
            >
              <i className="fa fa-home me-3"></i>Home
            </Nav.Link>
            <Nav.Link
              className="py-3 border-bottom"
              onClick={() => handleNavigation('/contact')}
            >
              <i className="fa fa-phone me-3"></i>Contact
            </Nav.Link>

            {}
            <div className="mt-4">
              <h6 className="text-muted mb-3">My Account</h6>
              <Nav className="flex-column">
                {!isAuthenticated && (
                  <>
                    <Nav.Link
                      onClick={() => handleNavigation('/login')}
                      className="py-2"
                    >
                      <i className="fa fa-sign-in me-3"></i>Sign In
                    </Nav.Link>
                    <Nav.Link
                      onClick={() => handleNavigation('/register')}
                      className="py-2"
                    >
                      <i className="fa fa-user-plus me-3"></i>Register
                    </Nav.Link>
                  </>
                )}
                {isAuthenticated && (
                  <Nav.Link onClick={handleLogout} className="py-2">
                    <i className="fa fa-sign-out me-3"></i>Logout
                  </Nav.Link>
                )}
              </Nav>
            </div>

            {}
            <div className="mt-4 pt-3 border-top">
              <Button
                variant="primary"
                className="w-100 py-3"
                onClick={() => {
                  onToggleCart();
                  handleCloseOffcanvas();
                }}
              >
                <i className="fa fa-shopping-cart me-2"></i>
                View Cart ({cartCount || 0})
              </Button>
            </div>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Header;
