import React, { useContext } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext'; 

const AppNavbar = () => {
  const { cartItems } = useContext(ShopContext); 

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">Shopping App</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/add-product">Add Product</Nav.Link>
          <Nav.Link as={Link} to="/cart">
            Cart 🛒 ({cartItems.length})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;