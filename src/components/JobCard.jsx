// import React from 'react';
// import { Card, Button, Badge } from 'react-bootstrap';
// import { HiLocationMarker, HiOutlineClock } from 'react-icons/hi';
// import { Link } from 'react-router-dom';

// function JobCard({ title, company, location, type, deadline }) {
//   return (
//     <Card
//       style={{
//         borderRadius: '16px',
//         minHeight: '380px',
//         maxWidth: '360px',
//         margin: 'auto',
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'space-between',
//         transition: 'transform 0.4s, box-shadow 0.4s',
//         background: 'linear-gradient(145deg, #f0fdf4, #e8f5e9)',
//       }}
//       className="mb-4 shadow-sm job-card"
//     >
//       <Card.Body>
//         <Card.Title style={{ color: '#4caf50', fontWeight: 700, marginBottom: '8px' }}>
//           {title}
//         </Card.Title>

       
//         <Card.Subtitle className="mb-2 text-muted">{company}</Card.Subtitle>

        
//         <Badge bg="success" className="mb-2" style={{ fontWeight: 600, padding: '0.3em 0.6em' }}>
//           {type}
//         </Badge>

       
//         <div className="d-flex align-items-center mb-1">
//           <div
//             style={{
//               backgroundColor: '#a5d6a7',
//               borderRadius: '50%',
//               padding: '4px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               marginRight: '8px',
//             }}
//           >
//             <HiLocationMarker color="#2e7d32" size={18} />
//           </div>
//           <span>{location}</span>
//         </div>

        
//         <div className="d-flex align-items-center mb-2">
//           <div
//             style={{
//               backgroundColor: '#a5d6a7',
//               borderRadius: '50%',
//               padding: '4px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               marginRight: '8px',
//             }}
//           >
//             <HiOutlineClock color="#2e7d32" size={18} />
//           </div>
//           <small>Apply By: {deadline}</small>
//         </div>

       
//         <Card.Text style={{ color: '#555', lineHeight: 1.6, marginTop: '8px' }}>
//           Join {company} as a {title}. Collaborate with our team and grow your skills in a dynamic environment.
//         </Card.Text>
//       </Card.Body>

     
//       <Card.Footer className="text-center border-0" style={{ padding: '16px' }}>
//         <Button
//           as={Link}
//           to="/job-detail"
//           style={{ backgroundColor: '#4caf50', borderColor: '#4caf50', fontWeight: 600, padding: '8px 32px' }}
//         >
//           View Details
//         </Button>
//       </Card.Footer>

      
//       <style>
//         {`
//           .job-card:hover {
//             transform: translateY(-8px);
//             box-shadow: 0 10px 25px rgba(0,0,0,0.2);
//           }
//         `}
//       </style>
//     </Card>
//   );
// }

// export default JobCard;
