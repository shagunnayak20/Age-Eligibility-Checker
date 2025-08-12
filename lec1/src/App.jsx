import React, { useState } from "react";
import './App.css';


function App() {
  const [dob, setDob] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isEligible, setIsEligible] = useState(false);
  const [showReason, setShowReason] = useState(false);

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const checkEligibility = () => {
    if (!dob) {
      return alert("Please select your date of birth!");
    }
    const age = calculateAge(dob);
    setIsEligible(age >= 18);
    setShowResult(true);
  };

  const reset = () => {
    setDob("");
    setShowResult(false);
    setIsEligible(false);
  };

  return (
    <div className="container">
      <h2>Age Eligibility Checker</h2>

      {!showResult ? (
        <>
          <label>Enter your DOB: </label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
          <br />
          <button onClick={checkEligibility}>Check</button>
          <br/>

          <p 
            className="reason-link"
            onClick={() => setShowReason(!showReason)}
          >
            Why we ask your age?
          </p>
          {showReason && <p>Your age is used to check if you are eligible to vote.</p>}
        </>
      ) : (
        <>
          <h3>
            if (isEligible) {
              "You are eligible to vote."
            } else {
              "You are not eligible to vote."
            }

          </h3>
          <button onClick={reset}>Back</button>
        </>
      )}
    </div>
  );
}

export default App