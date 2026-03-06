import { useState } from "react";
import type { User } from "../types/User";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { Button, Container, Nav, Navbar, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState<User>({
    username: "",
    password: "",
  });
  const navigate = useNavigate();

  const submit = () => {
    apiClient
      .post("/login", user)
      .then(() => {
        localStorage.setItem("credentials", JSON.stringify(user));
        toast.success("Sikeres bejelentkezés!");
        navigate("/");
      })
      .catch(() => toast.error("Sikertelen bejelentkezés!"));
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
            <h5>Felhasználónév: </h5>
            <input
              type="text"
              onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
            <h5>Jelszó: </h5>
            <input
              type="password"
              onChange={(e) => setUser({ ...user, password: e.target.value })}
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

export default Login;
