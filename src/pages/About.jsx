import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const primaryGreen = '#4caf50';
const pageBg = '#f9fdf9';

function About() {
  return (
    <div style={{ backgroundColor: pageBg }}>
      <Container className="py-5">

        <Card
          className="shadow-lg rounded-4 p-4 mb-5 mx-auto"
          style={{ maxWidth: 1000 }}
        >
          <Row className="align-items-center g-4">
            <Col md={6}>
              <img
                src="https://8139278.fs1.hubspotusercontent-na1.net/hubfs/8139278/Imported_Blog_Media/e5d05b2d-original.jpe"
                alt="About ApplyWise"
                className="img-fluid rounded-4"
                style={{ objectFit: 'cover' }}
              />
            </Col>

            <Col md={6} className="text-center text-md-start">
              <h2 className="fw-bold mb-3" style={{ color: primaryGreen }}>
                About ApplyWise
              </h2>

              <p className="text-muted mb-3" style={{ lineHeight: 1.8 }}>
                ApplyWise helps you stay organized throughout your job search journey.
                Track applications, manage deadlines, and monitor progress — all in one
                simple and secure platform.
              </p>

              <p className="text-muted mb-4">
                Designed to reduce stress and save time, ApplyWise keeps everything
                clear, focused, and under your control.
              </p>

              <Button
                style={{
                  backgroundColor: primaryGreen,
                  borderColor: primaryGreen,
                  padding: '8px 32px',
                  borderRadius: 12
                }}
              >
                Learn More
              </Button>
            </Col>

          </Row>
        </Card>

        <div style={{ maxWidth: 1000 }} className="mx-auto">
          <h4 className="fw-bold mb-2" style={{ color: primaryGreen }}>
            Our Mission
          </h4>
          <p className="text-muted mb-4" style={{ lineHeight: 1.8 }}>
            Our mission is to simplify the job search process and provide tools that help
            candidates manage applications effectively while staying informed and confident.
          </p>
          <h4 className="fw-bold mb-2" style={{ color: primaryGreen }}>
            Our Values
          </h4>
          <p className="text-muted mb-4" style={{ lineHeight: 1.8 }}>
            Integrity, transparency, and simplicity guide everything we do. We believe that
            everyone deserves a stress-free and organized job search experience.
          </p>
          <h4 className="fw-bold mb-2" style={{ color: primaryGreen }}>
            How It Works
          </h4>
          <p className="text-muted mb-4" style={{ lineHeight: 1.8 }}>
            Track your job applications, set reminders for deadlines, and analyze your progress
            with clear insights — all within a secure and easy-to-use platform.
          </p>

        </div>

      </Container>
    </div>
  );
}

export default About;
