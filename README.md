# BMI-Calculator
# Ex06 BMI Calculator
## Date: 7/12/2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
**App.css**
```css
/* General Styling */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: #f6f8fc;
  color: #171717;
}

/* Page Layout */
.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
}

/* Main Cards */
.home-card,
.calculator-card,
.result-card {
  width: 100%;
  max-width: 470px;
  background: #ffffff;
  padding: 38px;
  border-radius: 20px;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.07);
  text-align: center;
}

/* Headings */
h1 {
  color: #111111;
  font-size: 29px;
  font-weight: 800;
  margin: 12px 0;
}

.subtitle {
  color: #666666;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 28px;
}

/* Icon */
.icon-circle {
  width: 65px;
  height: 65px;
  background: #fff1e5;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 29px;
  margin: 0 auto 18px;
}

/* Information Box */
.info-box {
  background: #f8f9fc;
  padding: 20px;
  border-radius: 12px;
  text-align: left;
  margin-bottom: 25px;
}

.info-box h3 {
  color: #222222;
  font-size: 16px;
  margin-bottom: 8px;
}

.info-box p {
  color: #666666;
  font-size: 13px;
  line-height: 1.7;
}

/* Buttons */
.primary-btn {
  display: block;
  width: 100%;
  padding: 15px;
  background: #f28c28;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: 0.3s ease;
}

.primary-btn:hover {
  background: #dc7515;
  transform: translateY(-2px);
}

/* Navigation */
.back-link {
  display: block;
  text-align: left;
  color: #f28c28;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 22px;
}

.home-link {
  display: block;
  margin-top: 18px;
  color: #555555;
  text-decoration: none;
  font-size: 14px;
}

.home-link:hover,
.back-link:hover {
  text-decoration: underline;
}

/* Form */
.form-group {
  text-align: left;
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 9px;
}

.form-group input {
  width: 100%;
  padding: 14px;
  border: 1px solid #dddddd;
  border-radius: 9px;
  font-size: 15px;
  outline: none;
  background: #ffffff;
  color: #222222;
  transition: 0.2s;
}

.form-group input:focus {
  border-color: #f28c28;
  box-shadow: 0 0 0 3px rgba(242, 140, 40, 0.12);
}

.form-group input::placeholder {
  color: #aaaaaa;
}

/* Error Message */
.error-message {
  color: #dc2626;
  font-size: 13px;
  margin-bottom: 15px;
  text-align: left;
}

/* BMI Result */
.bmi-value {
  font-size: 65px;
  font-weight: 800;
  color: #111111;
  margin: 20px 0 8px;
}

.category {
  display: inline-block;
  padding: 9px 22px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 25px;
}

.underweight {
  background: #e0f2fe;
  color: #0369a1;
}

.normal {
  background: #dcfce7;
  color: #15803d;
}

.overweight {
  background: #fef3c7;
  color: #b45309;
}

.obese {
  background: #fee2e2;
  color: #b91c1c;
}

/* Height and Weight Details */
.details {
  display: flex;
  justify-content: space-around;
  gap: 15px;
  padding: 18px 10px;
  background: #f8f9fc;
  border-radius: 12px;
  margin-bottom: 22px;
}

.details div {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.details span {
  color: #777777;
  font-size: 13px;
}

.details strong {
  color: #222222;
  font-size: 16px;
}

/* Footer Text */
.small-text {
  color: #999999;
  font-size: 12px;
  margin-top: 22px;
  line-height: 1.6;
}

/* Mobile Responsive */
@media (max-width: 500px) {
  .home-card,
  .calculator-card,
  .result-card {
    padding: 25px 20px;
  }

  h1 {
    font-size: 25px;
  }

  .bmi-value {
    font-size: 55px;
  }
}
```
**App.jsx**
```jsx
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  Navigate
} from "react-router-dom";

import "./App.css";

// Home Page
function Home() {
  return (
    <div className="page">
      <div className="home-card">
        <div className="icon-circle">⚖️</div>

        <h1>BMI Calculator</h1>

        <p className="subtitle">
          Check your Body Mass Index and understand
          your health category.
        </p>

        <div className="info-box">
          <h3>What is BMI?</h3>
          <p>
            Body Mass Index (BMI) is a measurement
            calculated using your height and weight.
            It helps classify your weight status.
          </p>
        </div>

        <Link to="/bmi" className="primary-btn">
          Calculate Your BMI →
        </Link>

        <p className="small-text">
          Simple • Fast • Easy to use
        </p>
      </div>
    </div>
  );
}

// BMI Calculator Page
function BMICalculator() {
  const navigate = useNavigate();

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || !Number.isFinite(h) ||
        !Number.isFinite(w) || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      return;
    }

    if (h < 50 || h > 250) {
      setError("Height must be between 50 and 250 cm.");
      return;
    }

    if (w < 2 || w > 500) {
      setError("Weight must be between 2 and 500 kg.");
      return;
    }

    navigate("/result", {
      state: {
        height: h,
        weight: w
      }
    });
  };

  return (
    <div className="page">
      <div className="calculator-card">

        <Link to="/" className="back-link">
          ← Home
        </Link>

        <h1>Calculate Your BMI</h1>

        <p className="subtitle">
          Enter your details below
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Height (cm)</label>
            <input
              type="number"
              placeholder="Enter your height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="50"
              max="250"
              step="any"
            />
          </div>

          <div className="form-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              placeholder="Enter your weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="2"
              max="500"
              step="any"
            />
          </div>

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button type="submit" className="primary-btn">
            Calculate BMI
          </button>

        </form>

        <p className="small-text">
          Your information is used only for this calculation.
        </p>

      </div>
    </div>
  );
}

// Result Page
function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  if (!data || !data.height || !data.weight) {
    return <Navigate to="/bmi" replace />;
  }

  const heightInMeters = data.height / 100;

  const bmi = data.weight /
    (heightInMeters * heightInMeters);

  let category = "";
  let categoryClass = "";

  if (bmi < 18.5) {
    category = "Underweight";
    categoryClass = "underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
    categoryClass = "normal";
  } else if (bmi < 30) {
    category = "Overweight";
    categoryClass = "overweight";
  } else {
    category = "Obese";
    categoryClass = "obese";
  }

  return (
    <div className="page">
      <div className="result-card">

        <div className="icon-circle">📊</div>

        <h1>Your BMI Result</h1>

        <p className="subtitle">
          Here is your calculated Body Mass Index
        </p>

        <div className="bmi-value">
          {bmi.toFixed(1)}
        </div>

        <div className={`category ${categoryClass}`}>
          {category}
        </div>

        <div className="details">
          <div>
            <span>Height</span>
            <strong>{data.height} cm</strong>
          </div>

          <div>
            <span>Weight</span>
            <strong>{data.weight} kg</strong>
          </div>
        </div>

        <div className="info-box">
          <h3>About Your Result</h3>
          <p>
            Your BMI falls under the {category} category
            according to standard adult BMI ranges.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate("/bmi")}
        >
          Calculate Again
        </button>

        <Link to="/" className="home-link">
          Back to Home
        </Link>

        <p className="small-text">
          BMI is a screening measure, not a medical diagnosis.
        </p>

      </div>
    </div>
  );
}

// Main App with Routing
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/bmi" element={<BMICalculator />} />

        <Route path="/result" element={<Result />} />

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
```
**index.css**
```css
:root {
  font-family: 'Segoe UI', Arial, sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

html, body, #root {
  width: 100%;
  min-height: 100%;
}

body {
  margin: 0;
}
```
**main.jsx**
```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```
## OUTPUT
![alt text](<Screenshot 2026-12-07 100410.png>)
![alt text](<Screenshot 2026-12-07 100428.png>)
![alt text](<Screenshot 2026-12-07 100443.png>)




## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.