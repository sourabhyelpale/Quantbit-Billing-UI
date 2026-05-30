function Stepper({
  currentStep
}) {

  const steps = [
    "Company",
    "Apps",
    "Review"
  ];

  return (
    <div className="stepper">

      {steps.map((step, index) => (

        <div
          key={index}
          className={
            currentStep >= index + 1
              ? "step active"
              : "step"
          }
        >
          <div className="circle">
            {index + 1}
          </div>

          <span>
            {step}
          </span>
        </div>

      ))}

    </div>
  );
}

export default Stepper;