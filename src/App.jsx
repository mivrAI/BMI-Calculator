import './App.css'
import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ListGroup from 'react-bootstrap/ListGroup';
import { TextField, Button, Stack } from "@mui/material"


function App() {
  const [result, setResult] = useState(null);
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const [invalidHeight, setInvalidHeight] = useState(false);
  const [invalidWeight, setInvalidWeight] = useState(false);

  // function to validate input
  const validateInput = (inputTag) => {
    const { name, value } = inputTag;
    const isValid = value.match(/^[0-9]*\.?[0-9]*$/);

    if (name == "height") {
      if (isValid) {
        setHeight(value);
        setInvalidHeight(false);
      } else {
        setInvalidHeight(true);
      }
    }
    if (name == "weight") {
      if (isValid) {
        setWeight(value);
        setInvalidWeight(false);
      } else {
        setInvalidWeight(true);
      }
    }
  }

  // function to calculate BMI
  const bmicalculate = (e) => {
    e.preventDefault();

    if (!height || !weight || invalidHeight || invalidWeight) {
      alert("Please enter valid height and weight");
      return;
    }

    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);

    if (h > 0 && w > 0) {
      const bmi = w / (h * h);
      setResult(bmi.toFixed(2));
    } else {
      alert("Please enter valid numeric values greater than zero");
    }
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) {
      return { label: "Underweight", color: "primary" };;
    } else if (bmi < 25) {
      return { label: "Healthy", color: "success" };
    } else if (bmi < 30) {
      return { label: "Overweight", color: "warning" };
    } else if (bmi < 40) {
      return { label: "Obesity", color: "danger" };
    } else {
      return { label: "Extreme Obesity", color: "secondary" };
    }
  }

  // function to reset
  const handlereset = () => {
    setResult(null);
    setHeight("");
    setWeight("");
    setInvalidHeight(false);
    setInvalidWeight(false);
  }


  return (
    <>
      {/* nav */}
      <Header />
      {/* form */}
      <div style={{ marginTop: "50px" }} className='container'>
        <Row style={{ gap: "30px" }}>
          <Col className='border rounded shadow p-4' >
            <h2 className=''>BMI CALCULATOR</h2>
            <form onSubmit={bmicalculate}>

              {/* height */}
              <div className="mb-3 d-flex flex-column gap-3">
                <TextField value={height || ""} name="height"
                  onChange={(e) => validateInput(e.target)} id="outlined-basic" label="Height (in cm)" variant="outlined" />
              </div>
              {/* invalid height */}
              {
                invalidHeight &&
                <div>
                  <p className='mb-3 text-danger'>Please enter a valid height</p>
                </div>
              }

              {/* weight */}
              <div className='mb-3 d-flex flex-column gap-3'>
                <TextField value={weight || ""} name="weight"
                  onChange={(e) => validateInput(e.target)} id="outlined-basic" label="Weight (in kg)" variant="outlined" />
              </div>
              {/* invalid weight */}
              {
                invalidWeight &&
                <div>
                  <p className='mb-3 text-danger'>Please enter a valid weight</p>
                </div>
              }

              <Stack direction="row" spacing={2}>
                <Button disabled={invalidHeight || invalidWeight} type="submit" variant="contained" style={{ width: "50%", height: "70px" }}
                  className="bg-dark fw-bolder">Calculate</Button>

                <Button onClick={handlereset} variant="outlined" style={{ width: "50%", height: "70px" }}
                  className="border border-dark text-dark fw-bolder">Reset</Button>
              </Stack>

              {/* result */}
              {result !== null && (() => {
                const { label, color } = getBMICategory(parseFloat(result));
                return (
                  <div className={`mt-5 p-4 text-center rounded bg-${color} text-light`}>
                    <h1>BMI is {result}</h1>
                    <h4>Category: {label}</h4>
                  </div>
                );
              })()}
            </form>
          </Col>
          <Col className='border rounded shadow p-4' >
            <h2 className=''>BMI CHART</h2>
            <ListGroup className="mt-4">
              <ListGroup.Item style={{ fontSize: "19px", fontWeight: "bolder" }}>BMI Categories <span style={{ marginLeft: "225px" }}>BMI Range</span></ListGroup.Item>

              <ListGroup.Item style={{ fontWeight: "bold" }}>UnderWeight <span style={{ marginLeft: "260px", fontWeight: "normal" }}>Below 18.5</span></ListGroup.Item>

              <ListGroup.Item style={{ fontWeight: "bold" }}>Healthy <span style={{ marginLeft: "300px", fontWeight: "normal" }}>18.5 - 24.9</span></ListGroup.Item>

              <ListGroup.Item style={{ fontWeight: "bold" }}>OverWeight <span style={{ marginLeft: "270px", fontWeight: "normal" }}>25.0 - 29.9</span></ListGroup.Item>

              <ListGroup.Item style={{ fontWeight: "bold" }}>Obesity <span style={{ marginLeft: "300px", fontWeight: "normal" }}>30.0 or Above</span></ListGroup.Item>

              <ListGroup.Item style={{ fontWeight: "bold" }}>Extreme Obesity <span style={{ marginLeft: "234px", fontWeight: "normal" }}>40.0 or Above</span></ListGroup.Item>
            </ListGroup>
          </Col>
        </Row>
      </div>
      {/* footer */}
      <Footer />
    </>
  )
}

export default App
