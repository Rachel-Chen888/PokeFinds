import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProgressSteps from "../components/ProgressSteps";
import "../styles/Checkout.css";

function Checkout() {
  const [step, setStep] = useState(2);
  const navigate = useNavigate();

  function handleNext(event) {
    event.preventDefault();

    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate("/confirmation");
    }
  }

  return (
    <div className="page checkout-page">
      <h1>Checkout</h1>

      <ProgressSteps currentStep={step} />

      <form className="checkout-form card-box" onSubmit={handleNext}>
        {step === 2 && (
          <>
            <h2>Shipping Information</h2>

            <label>
              Full Name
              <input type="text" required />
            </label>

            <label>
              Address
              <input type="text" required />
            </label>

            <label>
              City
              <input type="text" required />
            </label>

            <button className="btn-main" type="submit">
              Continue to Payment
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <h2>Payment Information</h2>

            <label>
              Card Number
              <input type="text" required />
            </label>

            <label>
              Expiry Date
              <input type="text" placeholder="MM/YY" required />
            </label>

            <label>
              CVV
              <input type="text" required />
            </label>

            <button className="btn-main" type="submit">
              Place Order
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export default Checkout;