import { useState } from "react";

function Survey() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="page">
        <div className="card-box">
          <h1>Thank you!</h1>
          <p>Your feedback helps us improve the PokéFinds experience.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card-box">
        <h1>Tell Us About Your Visit</h1>
        <p>
          We would love to hear about your shopping adventure. Your feedback
          helps us make PokéFinds better.
        </p>

        <form onSubmit={handleSubmit}>
          <label>
            How would you rate your experience?
            <select required>
              <option value="">Choose a rating</option>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Okay</option>
              <option value="2">2 - Poor</option>
              <option value="1">1 - Very Poor</option>
            </select>
          </label>

          <br />
          <br />

          <label>
            What products would you like to see next?
            <textarea rows="5" required></textarea>
          </label>

          <br />
          <br />

          <button className="btn-main" type="submit">
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}

export default Survey;