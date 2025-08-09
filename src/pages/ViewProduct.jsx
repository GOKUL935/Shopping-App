import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { Card, Button, Container } from "react-bootstrap";

const ViewProduct = () => {
  const { id } = useParams();
  const { products, addToCart } = useContext(ShopContext);

  console.log("All Products:", products);
  console.log("URL ID:", id);

  const product = products.find((p) => p.id.toString() === id);

  if (!product) return <p>Product not found</p>;

  return (
    <Container className="mt-4">
      <Card>
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          style={{ height: "300px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{product.name}</Card.Title>
          <Card.Text>{product.description}</Card.Text>
          <Button variant="success" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ViewProduct;