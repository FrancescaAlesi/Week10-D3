import { useState } from "react";
import { Navbar, Nav, Form, Container, Badge } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router";
import { BsBellFill, BsPersonFill } from "react-icons/bs";

const Navigation = ({ myListCount, onSearch, onReset }) => {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchText);
    navigate("/");
  };

  const handleResetFilters = () => {
    setSearchText("");
    onReset();
  };

  return (
    <Navbar expand="lg" variant="dark" className="px-4 py-2 netflix-navbar">
      <Container fluid className="px-0">
        <Navbar.Brand as={Link} to="/" onClick={handleResetFilters}>
          <img
            src="/netflix_logo.png"
            alt="Netflix Logo"
            className="netflix-logo"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="netflix-navbar" />

        <Navbar.Collapse id="netflix-navbar">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end onClick={handleResetFilters}>
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/tv-shows" onClick={handleResetFilters}>
              TV Shows
            </Nav.Link>

            <Nav.Link as={NavLink} to="/movies" onClick={handleResetFilters}>
              Movies
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/recently-added"
              onClick={handleResetFilters}
            >
              Recently Added
            </Nav.Link>

            <Nav.Link as={NavLink} to="/my-list" onClick={handleResetFilters}>
              My List{" "}
              {myListCount > 0 && (
                <Badge bg="danger" pill className="ms-1">
                  {myListCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-3 text-light">
            <Form onSubmit={handleSubmit}>
              <Form.Control
                type="search"
                placeholder="Cerca e premi invio"
                size="sm"
                className="bg-dark text-light border-secondary netflix-search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Form>
            <span className="small fw-bold">KIDS</span>
            <BsBellFill className="cursor-pointer" />
            <BsPersonFill size={20} className="cursor-pointer" />
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
