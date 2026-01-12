import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Button
} from 'react-bootstrap';
import {
  BsArrowRight,
  BsPlusCircle,
  BsGrid,
  BsArrowRepeat
} from 'react-icons/bs';

const primaryGreen = '#4caf50';
const lightGreen = '#e8f5e9';

function Home() {


  return (
    <>
      <Container className="py-5">
        <Card className="text-center shadow-lg p-4 rounded-4"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            color: "white",
            position: "relative",
            overflow: "hidden",
            minHeight: "400px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "3rem"
          }}>

          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.3)",
            zIndex: 1
          }} />
          <div style={{ position: "relative", zIndex: 2, maxWidth: "700px" }}>

            <h1 className="fw-bold mb-3" style={{ color: primaryGreen }}>
              Welcome to ApplyWise
            </h1>

            <h4 className="text-dark mb-3">
              Manage Job Posts Efficiently
            </h4>

            <p className="text-muted mx-auto mb-4" style={{ maxWidth: 650 }}>
              Take full control of your job portal! Post new opportunities in seconds, update listings effortlessly,
              track applications in real-time, and ensure every candidate finds the right role. Stay organized, stay efficient,
              and make every job post count.
            </p>

            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Button
                as={Link}
                to="/job-detail"
                style={{ backgroundColor: primaryGreen, borderColor: primaryGreen }}
              >
                View Job Listings <BsArrowRight className="ms-2" />
              </Button>
            </div>

          </div>
        </Card>
      </Container>

      <Container fluid className="py-5" style={{ backgroundColor: '#f5f5f5' }}>
        <Container>
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/845451/pexels-photo-845451.jpeg" 
                style={{ width: '100%' }}
              />
            </div>
            <div className="col-md-6">
              <h1 className="fw-bold mb-3 " style={{ color: '#000' }}>
                Streamline Your Hiring Process
              </h1>

              <h4 className="text-dark mb-3">
                Efficient Tools for Smarter Recruitment
              </h4>

              <p className="text-muted mb-4" style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
                With <strong style={{ color: '#4caf50' }}>ApplyWise</strong>, simplify every step of recruitment. Features designed to save time and enhance efficiency:
              </p>

              <ul className="text-muted mb-4" style={{ fontSize: '1rem', lineHeight: 1.8, listStyle: 'disc', paddingLeft: '1.2rem' }}>
                <li>Quickly review candidate applications</li>
                <li>Track hiring progress across teams</li>
                <li>Customize and update job postings easily</li>
                <li>Access insightful analytics for decision-making</li>
                <li>Automated candidate communication</li>
              </ul>
            </div>
          </div>
        </Container>
      </Container>




      <Container fluid className="py-5" style={{ backgroundColor: '#f5f5f5' }}>
        <Container>
          <h2 className="text-center fw-bold mb-4" style={{ color: primaryGreen }}>
            How It Works
          </h2>

          <Row className="g-4">
            {[
              { title: 'Add Job Applications', desc: 'Enter job info quickly.', icon: <BsPlusCircle size={45} /> },
              { title: 'Organize Applications', desc: 'Keep all applications structured and easy to manage.', icon: <BsGrid size={45} /> },
              { title: 'Edit / Update Details', desc: 'Update details anytime.', icon: <BsArrowRepeat size={45} /> }
            ].map((step, index) => (
              <Col md={4} sm={6} key={index}>
                <Card className="text-center shadow rounded-4 p-3 h-100">
                  <div className="mb-3" style={{ color: primaryGreen }}>
                    {step.icon}
                  </div>
                  <h5 className="fw-semibold">{step.title}</h5>
                  <p className="text-muted">{step.desc}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>



      <Container fluid className="py-5 text-center" style={{ backgroundColor: lightGreen }}>
        <Card className="d-inline-block shadow-lg rounded-4 p-4">
          <h2 className="fw-bold mb-3" style={{ color: primaryGreen }}>
            Empower Your Hiring Process Today
          </h2>
          <Button
            as={Link}
            to="/add-job"
            style={{ backgroundColor: primaryGreen, borderColor: primaryGreen }}
          >
            Get Started <BsArrowRight className="ms-2" />
          </Button>
        </Card>
      </Container>
    </>
  );
}

export default Home;
