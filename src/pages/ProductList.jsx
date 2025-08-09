import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Card, Button, Container, Row, Col } from 'react-bootstrap';

const ProductList = () => {
  const { products, addToCart } = useContext(ShopContext);

  return (
    <Container className="mt-4">
      <h2>Product List</h2>
      <Row>
        {products.map((product) => (
          <Col key={product.id} sm={12} md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={product.image} alt={product.name} />
              <Card.Body>
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                <Button variant="success" onClick={() => addToCart(product)}>
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductList;