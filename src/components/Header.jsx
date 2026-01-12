import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ImHome } from 'react-icons/im';

function Header() {
  return (
    <Navbar
      expand="lg"
      style={{ backgroundColor: '#4caf50', paddingLeft: '1rem', paddingRight: '1rem' }}
      variant="dark"
      sticky="top"
    >
      <Container fluid>

        <Navbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center"
          style={{ fontWeight: 700, marginLeft: '0.5rem' }}
        >
          <ImHome style={{ marginRight: '8px' }} /> ApplyWise
        </Navbar.Brand>



        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" style={{ gap: '1.5rem' }}>
            <Nav.Link
              as={Link}
              to="/about"
              style={{ color: 'white', fontWeight: 500 }}
            >
              About
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/add-job"
              style={{ color: 'white', fontWeight: 500 }}
            >
              Add Job
            </Nav.Link>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
