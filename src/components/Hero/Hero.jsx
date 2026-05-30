import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>

      <div className="container hero-container">
        <div className="hero-content">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
          >
            <span className="hero-badge">
              Smart. Simple. Secure.
            </span>

            <h1>
              Modern ERP &
              <span> Business Solutions</span>
            </h1>

            <p>
              Empower your business with ERP, CRM,
              HRMS and Billing Solutions built on
              Frappe & ERPNext.
            </p>

            <div className="hero-actions">
              <Link
                to="/register"
                className="btn-primary"
              >
                Get Started
              </Link>

              <Link
                to="/applications"
                className="btn-secondary"
              >
                Explore Apps
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;