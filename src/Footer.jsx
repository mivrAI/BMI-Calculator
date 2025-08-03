import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


const Footer = () => {
  return (
    <>
          {/* what to do */}
      <div className='container mt-5'>
        <Row style={{ gap: "30px" }}>
          <Col className='p-4'>
            <h3 style={{ color: '#2196f3', marginBottom: '20px' }}>What you can do to improve your health</h3>
            <ul style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              <li>Consult a doctor or a registered dietitian for personalized advice</li>
              <li>Engage in regular physical activity</li>
              <li>Maintain a balanced diet rich in fruits, vegetables, whole grains, and lean proteins</li>
              <li>Monitor your weight regularly</li>
              <li>Stay hydrated by drinking plenty of water</li>
              <li>Avoid smoking and limit alcohol consumption</li>
              <li>Get enough sleep and manage stress effectively</li>
            </ul>
          </Col>
          <Col className='p-4'>
            <img
              src="/bmi.jpg"
              alt="BMI Chart"
              style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
            />
          </Col>
        </Row>
      </div>
      {/* footer */}
      <div style={{ width: "100%" }} className="bg-dark text-light p-4 text-center mt-5">
        <p>Copyright 2025 BMI Calculator</p>
      </div>
    </>
  )
}

export default Footer