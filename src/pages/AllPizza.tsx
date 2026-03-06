import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BASE_URL } from "../api/apiClient";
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
import { useNavigate } from "react-router-dom";

const AllPizza = () => {
  const [pizzak, setPizzak] = useState<Pizza[]>([]);
  const navigate = useNavigate();
  const [kosar, setKosar] = useState<number[]>(
    JSON.parse(localStorage.getItem("kosar") ?? "[]"),
  );
  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((response) => setPizzak(response.data))
      .catch(() => toast.error("Nem sikerült betölteni a pizzákat!"));
  }, []);

  useEffect(() => {
    localStorage.setItem("kosar", JSON.stringify(kosar));
  }, [kosar]);

  const generateCard = (p: Pizza) => {
    return (
      <>
        <Col>
          <Card style={{ width: "15rem" }}>
            <Card.Img src={`${BASE_URL}/kepek/${p.imageUrl}`} variant="top" />
            <Card.Body>
              <Card.Title>{p.nev}</Card.Title>
              <Card.Subtitle>{p.ar} Ft</Card.Subtitle>
            </Card.Body>
            <Card.Body
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Button
                onClick={() => navigate(`/one-pizza/${p.id}`)}
                variant="primary"
              >
                Megtekintés
              </Button>
              <Button
                onClick={() => {
                  toast.success("Kosárban!");
                  setKosar([...kosar, Number(p.id)]);
                }}
                variant="success"
              >
                Kosárba
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </>
    );
  };

  return (
    <>
      <Container>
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
        <Row className="g-4" lg={"4"}>
          {pizzak.map((p) => generateCard(p))}
        </Row>
      </Container>
    </>
  );
};

export default AllPizza;
