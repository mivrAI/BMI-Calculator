import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const Header = () => {
  return (
    <>
        {/* navbar */}
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand style={{ fontSize: "2.5rem", fontFamily: "-moz-initial" }} href="#home">BMI Calculator</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav style={{ fontSize: "1.3rem" }} className="mt-2 ps-5">
              <Nav.Link href="#home">Home / Calculate your BMI</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {/*content */}
      <div style={{ background: "#D4F6FF", width: "100%", padding: "50px 50px 20px 50px" }}>
        <h1 className=''>Calculate your BMI</h1>
        <p style={{ fontSize: "1.2rem", textAlign: "justify" }}>
          Body mass index (BMI) is a measure of body fat based on height and weight that applies to adult men and women. Your BMI is just one piece of the puzzle. It’s based on height and weight but doesn’t take into account your muscle mass, bone density, or body composition. Your healthcare provider will consider whether your BMI is too high or too low for you.
        </p>
      </div>
    
</>
)
}

export default Header