import React, { useEffect, useState } from 'react';
import { Container, Card, Badge, Button } from 'react-bootstrap';
import { MdLocationOn, MdWorkOutline, MdAccessTime } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { deleteAJobAPI, getAllJobAPI } from '../Services/allApis';

const primaryGreen = '#4caf50';
const pageBg = '#f0f8f5';

function JobDetail() {
  const [jobs, setJobs] = useState([]);

  const getJobs = async () => {
    try {
      const result = await getAllJobAPI();
      console.log("API result:", result);
      setJobs(result.data || []); 
    } catch (error) {
      console.log(error);
      setJobs([]);
    }
  };

  useEffect(() => {
    getJobs();
  }, []);

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      const result = await deleteAJobAPI(id);
      if (result.status === 200) {
        setJobs((prev) => prev.filter((job) => job.id !== id));
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ backgroundColor: pageBg, minHeight: '100vh', paddingTop: '3rem', paddingBottom: '3rem' }}>
      <Container style={{ maxWidth: 720 }}>
        <h2 className="fw-bold text-center mb-4" style={{ color: primaryGreen }}>
          Manage Your Job Applications
        </h2>

        {jobs.length === 0 ? (
          <p className="text-center text-muted">No jobs added yet.</p>
        ) : (
          jobs.map((job) => (
            <Card key={job.id} className="shadow rounded-4 p-4 mb-4">
              <h2 className="fw-bold mb-1" style={{ color: primaryGreen }}>{job.title}</h2>
              <h5 className="text-muted mb-3">{job.company}</h5>
              <hr className="mb-4" />

              <div className="d-flex flex-column gap-2 mb-4">
                <div className="d-flex align-items-center gap-2">
                  <MdLocationOn size={22} color={primaryGreen} />
                  <span>{job.location}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <MdWorkOutline size={22} color={primaryGreen} />
                  <Badge bg="success" style={{ backgroundColor: primaryGreen }}>{job.type}</Badge>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <MdAccessTime size={22} color={primaryGreen} />
                  <span>Apply By: {job.deadline}</span>
                </div>
              </div>

              {job.salary && (
                <div className="mb-3">
                  <h6 className="fw-semibold mb-1">Salary / Compensation</h6>
                  <p className="mb-0">{job.salary}</p>
                </div>
              )}

              {job.experience && (
                <div className="mb-3">
                  <h6 className="fw-semibold mb-1">Experience Required</h6>
                  <p className="mb-0">{job.experience}</p>
                </div>
              )}

              {job.education && (
                <div className="mb-3">
                  <h6 className="fw-semibold mb-1">Education Qualification</h6>
                  <p className="mb-0">{job.education}</p>
                </div>
              )}

              {job.description && (
                <div className="mb-3">
                  <h6 className="fw-semibold mb-1">Job Description</h6>
                  <p className="mb-0">{job.description}</p>
                </div>
              )}

              {Array.isArray(job.skills) && job.skills.length > 0 && (
                <div className="mb-4">
                  <h6 className="fw-semibold mb-1">Skills Required</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {job.skills.map((skill, idx) => (
                      <span key={idx} className="btn btn-primary btn-sm">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="d-flex justify-content-end gap-3 mt-4">
                <Button
                  as={Link}
                  to={`/edit-job/${job.id}`}
                  style={{ backgroundColor: primaryGreen, borderColor: primaryGreen }}
                >
                  Edit
                </Button>

                <Button variant="danger" onClick={() => deleteJob(job.id)}>Delete</Button>
              </div>
            </Card>
          ))
        )}

        <div className="text-center mt-4">
          <Link to="/" style={{ textDecoration: 'none', color: primaryGreen, fontWeight: 500 }}>
            Back to Home
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default JobDetail;
