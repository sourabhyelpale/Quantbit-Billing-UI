import { Link } from "react-router-dom";

function MegaMenu({ open }) {
  if (!open) return null;

  return (
    <div className="mega-menu">

      <div className="mega-column">

        <h4>Business Apps</h4>

        <Link to="/applications">
          ERP
        </Link>

        <Link to="/applications">
          CRM
        </Link>

        <Link to="/applications">
          HRMS
        </Link>

      </div>

      <div className="mega-column">

        <h4>Finance</h4>

        <Link to="/billing">
          Billing
        </Link>

        <Link to="/applications">
          Accounting
        </Link>

        <Link to="/applications">
          Payroll
        </Link>

      </div>

      <div className="mega-column">

        <h4>Resources</h4>

        <Link to="/features">
          Features
        </Link>

        <Link to="/register">
          Register
        </Link>

      </div>

    </div>
  );
}

export default MegaMenu;