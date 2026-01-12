import React, {useEffect, useState } from 'react';

function JobForm({initialData=null ,onSubmit}) {
  const emptyForm={
     title: '',
  company: '',
  location: '',
  type: '',
  salary: '',
  experience: '',
  description: '',
  skills: '',
  education: '',
  deadline: '',

  }
  const [jobData, setJobData] = useState(emptyForm);

  useEffect(()=>{
    if(initialData){
      setJobData(initialData);
    }
  },[initialData])


  const handleSubmit = (e) => {
    e.preventDefault();
   onSubmit(jobData)
   setJobData(emptyForm)
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1rem' }}>
        <label>Job Title</label>
        <input
          type="text"
          name="title"
          value={jobData.title}
          onChange={(e)=>setJobData({...jobData,title:e.target.value})}
          placeholder="Enter Job Title"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Company Name</label>
        <input
          type="text"
          name="company"
          value={jobData.company}
          onChange={(e)=>setJobData({...jobData,company:e.target.value})}
          placeholder="Enter Company Name"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Location</label>
        <input
          type="text"
          name="location"
          value={jobData.location}
          onChange={(e)=>setJobData({...jobData,location:e.target.value})}
          placeholder="Enter Location"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Job Type</label>
        <input
          type="text"
          name="type"
          value={jobData.type}
          onChange={(e)=>setJobData({...jobData,type:e.target.value})}
          placeholder="Enter Job Type"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Salary</label>
        <input
          type="text"
          name="salary"
          value={jobData.salary}
          onChange={(e)=>setJobData({...jobData,salary:e.target.value})}
          placeholder="Enter Salary"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Experience</label>
        <input
          type="text"
          name="experience"
          value={jobData.experience}
          onChange={(e)=>setJobData({...jobData,experience:e.target.value})}
          placeholder="Enter Experience Required"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Job Description</label>
        <textarea
          name="description"
          value={jobData.description}
          onChange={(e)=>setJobData({...jobData,description:e.target.value})}
          placeholder="Enter Job Description"
          rows="4"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Skills Required</label>
        <input
          type="text"
          name="skills"
          value={jobData.skills}
          onChange={(e)=>setJobData({...jobData,skills:e.target.value})}
          placeholder="Enter Skills Required"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Education Qualification</label>
        <input
          type="text"
          name="education"
          value={jobData.education}
          onChange={(e)=>setJobData({...jobData,education:e.target.value})}
          placeholder="Enter Education Qualification"
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>Application Deadline</label>
        <input
          type="date"
          name="deadline"
          value={jobData.deadline}
          onChange={(e)=>setJobData({...jobData,deadline:e.target.value})}
          style={{ width: '100%', padding: '0.5rem' }}
        />
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          type="submit"
          style={{
            backgroundColor: '#4caf50',
            color: '#fff',
            padding: '0.5rem 2rem',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default JobForm;
