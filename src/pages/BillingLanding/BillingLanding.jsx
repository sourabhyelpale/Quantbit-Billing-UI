import MainLayout from "../../layouts/MainLayout";
import { Link } from "react-router-dom";

function BillingLanding() {
  return (
    <MainLayout>

      {/* HERO */}

      <section className="billing-hero">
        <div className="container billing-hero-container">

          <div className="billing-left">

            <span className="hero-badge">
              Quantbit Billing Platform
            </span>

            <h1>
              Modern Billing Platform
            </h1>

            <p>
              Create billing accounts, manage users and automate
              your SaaS billing infrastructure with Quantbit.
            </p>

            <div className="billing-actions">

              <Link
                to="/register"
                className="btn-primary"
              >
                Create Billing Account
              </Link>

              <button className="btn-secondary">
                Login to Desk
              </button>

            </div>

          </div>

          <div className="billing-right">

            <img
              src="/images/billing-hero.png"
              alt="Billing"
            />

          </div>

        </div>
      </section>

      {/* FEATURES */}

      <section className="billing-features">

        <div className="container">

          <div className="section-title">

            <h2>Platform Features</h2>

            <p>
              Everything required to manage your
              enterprise billing process.
            </p>

          </div>

          <div className="feature-grid">

            <div className="feature-card">
              <h3>Billing Accounts</h3>
              <p>
                Create and manage enterprise
                billing accounts.
              </p>
            </div>

            <div className="feature-card">
              <h3>User Management</h3>
              <p>
                Add users with permissions and roles.
              </p>
            </div>

            <div className="feature-card">
              <h3>Subscription Billing</h3>
              <p>
                Automate subscription billing workflows.
              </p>
            </div>

            <div className="feature-card">
              <h3>Cloud Ready</h3>
              <p>
                Built for scalable SaaS infrastructure.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="how-section">

        <div className="container">

          <div className="section-title">

            <h2>How Quantbit Works</h2>

          </div>

          <div className="steps-grid">

            <div className="step-card">
              <div className="step-number">
                1
              </div>

              <h3>Create Billing Account</h3>

              <p>
                Register your organization.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">
                2
              </div>

              <h3>Add Users</h3>

              <p>
                Invite employees and assign roles.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">
                3
              </div>

              <h3>Start Billing</h3>

              <p>
                Generate invoices and subscriptions.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* WHY US */}

      <section className="why-section">

        <div className="container why-grid">

          <div>

            <h2>
              Why Choose Quantbit
            </h2>

            <p>
              Quantbit provides enterprise-grade
              billing infrastructure for organizations.
            </p>

            <ul className="why-list">

              <li>
                Enterprise Security
              </li>

              <li>
                Cloud Infrastructure
              </li>

              <li>
                ERPNext & Frappe Based
              </li>

              <li>
                Automated Billing
              </li>

            </ul>

          </div>

          <div>

            <img
              src="/images/why-us.jpg"
              alt="Why Quantbit"
              className="why-image"
            />

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="cta-section">

        <div className="container">

          <h2>
            Ready To Get Started?
          </h2>

          <p>
            Build your billing infrastructure today.
          </p>

          <Link
            to="/register"
            className="btn-primary"
          >
            Register Now
          </Link>

        </div>

      </section>

    </MainLayout>
  );
}

export default BillingLanding;