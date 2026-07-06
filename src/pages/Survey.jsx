import { useState } from "react";
import "../styles/Survey.css";

function Survey() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="page">
        <div className="card-box survey-container">
          <h1>Thank you!</h1>
          <p>Your feedback helps us make PokéFinds even better.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card-box survey-container">
        <h1>Tell Us About Your Visit</h1>
        <p>
          We would love to hear about your shopping adventure. Your feedback helps us improve PokéFinds for fellow trainers.
        </p>

        <form onSubmit={handleSubmit}>
        <div className="survey-group">
            <label>How would you rate your experience?</label>

            <select required>
            <option value="">Choose a rating</option>
            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
            <option value="4">⭐⭐⭐⭐ Good</option>
            <option value="3">⭐⭐⭐ Okay</option>
            <option value="2">⭐⭐ Poor</option>
            <option value="1">⭐ Very Poor</option>
            </select>
        </div>

        <div className="survey-group">
            <label>
            What products would you like to see next?
            </label>

            <textarea />
        </div>

        <button className="btn-main">
            Submit Feedback
        </button>
        </form>
      </div>
    </div>
  );
}

export default Survey;