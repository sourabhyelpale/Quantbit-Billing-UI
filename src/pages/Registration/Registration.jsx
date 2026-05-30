import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import Breadcrumb from "../../components/Common/Breadcrumb";
import PageHeader from "../../components/Common/PageHeader";
import Stepper from "../../components/Stepper/Stepper";

import { applications } from "../../data/applications";

function Registration() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    companyPhone: "",
    companyWebsite: "",
    companyAddress: "",

    contactName: "",
    contactEmail: "",
    contactPhone: "",

    selectedApps: [],
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const toggleApp = (appName) => {
    const exists = formData.selectedApps.includes(appName);

    if (exists) {
      setFormData({
        ...formData,
        selectedApps: formData.selectedApps.filter(
          (item) => item !== appName
        ),
      });
    } else {
      setFormData({
        ...formData,
        selectedApps: [...formData.selectedApps, appName],
      });
    }
  };

  const handleSubmit = () => {
    console.log(formData);

    alert("Registration Submitted Successfully");
  };

  return (
    <MainLayout>
      <Breadcrumb current="Registration" />

      <PageHeader
        title="Register Your Organization"
        description="Setup your company and start using Quantbit Applications."
      />

      <section className="registration-section">
        <div className="container">

          <Stepper currentStep={step} />

          <div className="registration-card">

            {/* STEP 1 */}

            {step === 1 && (
              <>
                <h2>Company Information</h2>

                <div className="form-grid">

                  <input
                    type="text"
                    placeholder="Company Name"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                  />

                  <input
                    type="email"
                    placeholder="Company Email"
                    name="companyEmail"
                    value={formData.companyEmail}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    placeholder="Phone Number"
                    name="companyPhone"
                    value={formData.companyPhone}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    placeholder="Website"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                  />

                  <textarea
                    rows="4"
                    placeholder="Company Address"
                    name="companyAddress"
                    value={formData.companyAddress}
                    onChange={handleChange}
                    className="full-width"
                  />
                </div>

                <div className="form-buttons">
                  <button
                    className="btn-next"
                    onClick={nextStep}
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {/* STEP 2 */}

            {step === 2 && (
              <>
                <h2>Contact Person</h2>

                <div className="form-grid">

                  <input
                    type="text"
                    placeholder="Contact Person Name"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                  />

                  <input
                    type="email"
                    placeholder="Contact Email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    placeholder="Contact Phone"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleChange}
                  />

                </div>

                <div className="form-buttons">
                  <button
                    className="btn-prev"
                    onClick={prevStep}
                  >
                    Previous
                  </button>

                  <button
                    className="btn-next"
                    onClick={nextStep}
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {/* STEP 3 */}

            {step === 3 && (
              <>
                <h2>Select Applications</h2>

                <div className="apps-selection">

                  {applications.map((app) => (
                    <div
                      key={app.id}
                      className={
                        formData.selectedApps.includes(
                          app.title
                        )
                          ? "app-select active"
                          : "app-select"
                      }
                      onClick={() =>
                        toggleApp(app.title)
                      }
                    >
                      <h4>{app.title}</h4>

                      <p>
                        {app.description}
                      </p>
                    </div>
                  ))}

                </div>

                <div className="form-buttons">
                  <button
                    className="btn-prev"
                    onClick={prevStep}
                  >
                    Previous
                  </button>

                  <button
                    className="btn-next"
                    onClick={nextStep}
                  >
                    Review
                  </button>
                </div>
              </>
            )}

            {/* STEP 4 */}

            {step === 4 && (
              <>
                <h2>Review Information</h2>

                <div className="review-box">

                  <p>
                    <strong>Company:</strong>{" "}
                    {formData.companyName}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {formData.companyEmail}
                  </p>

                  <p>
                    <strong>Contact:</strong>{" "}
                    {formData.contactName}
                  </p>

                  <p>
                    <strong>Selected Apps:</strong>{" "}
                    {formData.selectedApps.join(", ")}
                  </p>

                </div>

                <div className="form-buttons">

                  <button
                    className="btn-prev"
                    onClick={prevStep}
                  >
                    Previous
                  </button>

                  <button
                    className="btn-next"
                    onClick={handleSubmit}
                  >
                    Submit Registration
                  </button>

                </div>
              </>
            )}

          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default Registration;