import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BASE_URL } from "../api/apiClient";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Button,
  Card,
  Col,
  Container,
  Nav,
  Navbar,
  Row,
} from "react-bootstrap";

const OnePizza = () => {
  const [pizza, setPizza] = useState<Pizza>();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get(`/pizzak/${id}`)
      .then((response) => setPizza(response.data))
      .catch(() => toast.error("Nem sikerült betölteni a pizzát!"));
  }, [id]);

  const deletePizza = () => {
    apiClient
      .delete(`/pizzak/${id}`)
      .then(() => {
        toast.success("Sikeres törlés!");
        navigate("/");
      })
      .catch(() => toast.error("Sikertelen törlés!"));
  };

  return (
    <>
      <Navbar
        bg="dark"
        data-bs-theme="dark"
        style={{
          marginBottom: "1rem",
        }}
      >
        <Container>
          <Nav className="me-auto">
            <Nav.Link href="/">Összes pizza</Nav.Link>
            <Nav.Link href="/new-pizza">Új pizza</Nav.Link>
            <Nav.Link href="/login">Login</Nav.Link>
            <Nav.Link href="/cart">Kosár</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container>
        <Row>
          <Col style={{
            display: "flex",
            justifyContent: "center"
          }}>
            <Card style={{ width: "30rem" }}>
              <Card.Img
                src={`${BASE_URL}/kepek/${pizza?.imageUrl}`}
                variant="top"
              />
              <Card.Body>
                <Card.Title>{pizza?.nev}</Card.Title>
                <Card.Subtitle>{pizza?.ar} Ft</Card.Subtitle>
                <Card.Text>{pizza?.leiras}</Card.Text>
              </Card.Body>
              <Card.Body
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <Button
                  onClick={() => navigate(`/edit-pizza/${id}`)}
                  variant="warning"
                >
                  Szerkesztés
                </Button>
                <Button onClick={() => deletePizza()} variant="danger">
                  Törlés
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default OnePizza;
