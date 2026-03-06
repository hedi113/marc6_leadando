import { useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { Button, Container, Nav, Navbar, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const NewPizza = () => {
  const [pizza, setPizza] = useState<Pizza>({
    nev: "",
    leiras: "",
    ar: 0,
    imageUrl: "",
  });
  const navigate = useNavigate();

  const submit = () => {
    apiClient
      .post("/pizzak", pizza)
      .then(() => {
        toast.success("Pizza hozzáadva!");
        navigate("/");
      })
      .catch(() => toast.error("Sikertelen hozzáadás!"));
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
          <Container
            style={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              width: "50rem",
            }}
          >
            <h5>Név: </h5>
            <input
              type="text"
              onChange={(e) => setPizza({ ...pizza, nev: e.target.value })}
            />
            <h5>Leírás: </h5>
            <input
              type="text"
              onChange={(e) => setPizza({ ...pizza, leiras: e.target.value })}
            />
            <h5>Ár: </h5>
            <input
              type="number"
              onChange={(e) =>
                setPizza({ ...pizza, ar: Number(e.target.value) })
              }
            />
            <h5>Image url: </h5>
            <input
              type="text"
              onChange={(e) => setPizza({ ...pizza, imageUrl: e.target.value })}
            />
            <Button
              variant="primary"
              onClick={() => submit()}
              style={{
                width: "10rem",
                marginTop: "1rem",
              }}
            >
              Hozzáadás
            </Button>
          </Container>
        </Row>
      </Container>
    </>
  );
};

export default NewPizza;
