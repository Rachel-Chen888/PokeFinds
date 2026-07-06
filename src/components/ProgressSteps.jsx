import "../styles/ProgressSteps.css";

function ProgressSteps({ currentStep }) {
  const steps = ["Cart", "Shipping", "Payment", "Confirmation"];

  return (
    <div className="progress-steps">
      {steps.map((step, index) => {
        const stepNumber = index + 1;

        return (
          <div
            key={step}
            className={`step ${currentStep >= stepNumber ? "active" : ""}`}
          >
            <span>{stepNumber}</span>
            <p>{step}</p>
          </div>
        );
      })}
    </div>
  );
}

export default ProgressSteps;