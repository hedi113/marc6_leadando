import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BASE_URL } from "../api/apiClient";
import { toast } from "react-toastify";
import { Button, Container, Nav, Navbar, Table } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";

const Cart = () => {
  const [pizzak, setPizzak] = useState<Pizza[]>([]);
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

  const sumPrice = kosar.reduce((osszeg, item) => {
    const p = pizzak.find((p) => p?.id == item);
    return osszeg + Number(p?.ar);
  }, 0);

  const removeItem = (searchedId: number) => {
    setKosar(kosar.filter((i) => i !== searchedId));
  };

  const pizzaDb = (id: number) => {
    let db = 0;
    kosar.forEach((e) => {
      if (e === id) {
        db++;
      }
    });
    return db;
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
      <Table striped bordered>
        <thead>
          <th>Kép</th>
          <th>Név</th>
          <th>Darab</th>
          <th>Ár</th>
          <th>Törlés</th>
        </thead>
        <tbody>
          {kosar
            .filter((n, i) => kosar.indexOf(n) === i)
            .map((id) => {
              const p = pizzak.find((p) => p.id == id);
              return (
                <>
                  <tr>
                    <td>
                      <img
                        src={`${BASE_URL}/kepek/${p?.imageUrl}`}
                        height={50}
                        width={50}
                      />
                    </td>
                    <td>{p?.nev}</td>
                    <td>{pizzaDb(p?.id ?? 1)} db</td>
                    <td>{pizzaDb(p?.id ?? 1) * (p?.ar ?? 1)}Ft</td>
                    <td>
                      <Button
                        variant="danger"
                        onClick={() => {
                          removeItem(p?.id ?? 1);
                          toast.success("Sikeresen eltávolítva!");
                        }}
                      >
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                </>
              );
            })}
        </tbody>
      </Table>
      <h3>Összesen: {sumPrice} Ft</h3>
      <Button
        onClick={() => {
          setKosar([]);
          toast.success("Kosár kiürítve!");
        }}
        variant="danger"
      >
        Összes törlése
      </Button>
    </>
  );
};

export default Cart;
