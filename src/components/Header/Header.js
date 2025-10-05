import React from "react";
import { Navbar, Container, Button } from "react-bootstrap";

function Header({ user }) {
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand>{user.role === "student" ? "Student Portal" : "Lecturer Portal"}</Navbar.Brand>
        <div className="d-flex align-items-center">
          <span className="text-white me-3">{user.name}</span>
          <Button variant="outline-light" onClick={handleLogout}>Logout</Button>
        </div>
      </Container>
    </Navbar>
  );
}

export default Header;
