import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import { useNavigate, useParams } from "react-router-dom";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { Button, Container, Nav, Navbar, Row } from "react-bootstrap";

const EditPizza = () => {
  const [pizza, setPizza] = useState<Pizza>({
    nev: "",
    leiras: "",
    ar: 0,
    imageUrl: "",
  });
  const { id } = useParams();
  const navigate = useNavigate();

  const auth = JSON.parse(localStorage.getItem("credentials") ?? "{}");

  useEffect(() => {
    apiClient
      .get(`/pizzak/${id}`)
      .then((response) => setPizza(response.data))
      .catch(() => toast.error("Nem sikerült betölteni a pizzát!"));
  }, [id]);

  const submit = () => {
    if (auth == "{}") {
      return;
    }

    const editedPizza = {
      nev: pizza.nev,
      leiras: pizza.leiras,
      ar: pizza.ar,
      imageUrl: pizza.imageUrl,
    };

    apiClient
      .put(`/pizzak/${id}`, editedPizza)
      .then(() => {
        toast.success("Sikeres szerkesztés!");
        navigate(`/one-pizza/${id}`);
      })
      .catch(() => toast.error("Sikertelen szerkesztés!"));
  };

  return auth !== "{}" ? (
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
              value={pizza.nev}
              onChange={(e) => setPizza({ ...pizza, nev: e.target.value })}
            />
            <h5>Leírás: </h5>
            <input
              type="text"
              value={pizza.leiras}
              onChange={(e) => setPizza({ ...pizza, leiras: e.target.value })}
            />
            <h5>Ár: </h5>
            <input
              type="number"
              value={pizza.ar}
              onChange={(e) =>
                setPizza({ ...pizza, ar: Number(e.target.value) })
              }
            />
            <h5>Image url: </h5>
            <input
              type="text"
              value={pizza.imageUrl}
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
              Szerkesztés
            </Button>
          </Container>
        </Row>
      </Container>
    </>
  ) : (
    <h1>Nincs bejelentkezve!</h1>
  );
};

export default EditPizza;
