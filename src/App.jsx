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