import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import JobForm from '../components/JobForm';
import { addJobAPI } from '../Services/allApis';
import Swal from 'sweetalert2';


const primaryGreen = '#4caf50';
const pageBg = '#f9fdf9';

function AddJob() {
  const handleJobSubmit =async (data) => {
    try{
      const result=await addJobAPI(data);
          if (result.status >= 200 && result.status < 300) {
         Swal.fire({
          position: "top-center",
          icon: "success",
          title: "Job Added Successfully",
          showConfirmButton: false,
          timer: 1500
        });

      } 
    }
    catch(error){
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
      <Container style={{ maxWidth: 540 }}>
        <Card className="shadow rounded-4 p-4">

          <h2
            className="fw-bold text-center mb-4"
            style={{ color: primaryGreen }}
          >
            Add New Job
          </h2>

          
          <JobForm onSubmit={handleJobSubmit} />

      
          <div className="text-center mt-4">
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                color: primaryGreen,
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

export default AddJob;
