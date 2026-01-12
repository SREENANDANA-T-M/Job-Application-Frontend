import React, { useEffect, useState } from 'react';
import { Container, Card } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import JobForm from '../components/JobForm';
import { editJobAPI, getAJobAPI } from '../Services/allApis';
import Swal from 'sweetalert2';


const headerGreen = '#388e3c';
const pageBg = '#f0f8f5';

function EditJob() {
  const { id } = useParams();
  const [jobData, setJobData] = useState(null)
  useEffect(() => {
    const getJobData = async () => {
      try {
        const result = await getAJobAPI(id);
        setJobData(result.data);

      } catch (error) {
        console.log(error)
      }
    };
    getJobData();
  }, [id])




  const handleJobUpdate = async (updatedData) => {
    try {
      const result = await editJobAPI(id, updatedData);
      if (result.status == 200) {
       Swal.fire({
        icon: 'success',
        title: 'Job Updated Successfully',
        showConfirmButton: false,
        timer: 1500
      });
      }

    } catch (error) {
      console.log(error)
    }
  };


  return (
    <div
      style={{
        backgroundColor: pageBg,
        minHeight: '100vh',
        paddingTop: '3rem',
        paddingBottom: '3rem'
      }}
    >
      <Container style={{ maxWidth: 720 }}>
        <Card className="shadow rounded-4 p-4">
          <h2
            className="fw-bold text-center mb-2"
            style={{ color: headerGreen }}
          >
            Edit Job {id}
          </h2>

          <hr className="mb-4" />
          <JobForm
            initialData={jobData}
            onSubmit={handleJobUpdate}
          />
          <div className="text-center mt-4">
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                color: headerGreen,
                fontWeight: 500
              }}
            >
              Back to Home
            </Link>
          </div>

        </Card>
      </Container>
    </div>
  );
}

export default EditJob;
