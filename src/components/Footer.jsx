import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#4caf50',
        color: 'white',
        padding: '1rem 0',
        textAlign: 'center',
        fontSize: '0.875rem',
      }}
    >
      <Container>
        © 2025 ApplyWise
        <br />
        Helping you find your dream job, one click at a time.
      </Container>
    </footer>
  );
}

export default Footer;
