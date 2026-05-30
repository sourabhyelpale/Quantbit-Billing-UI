import { Link } from "react-router-dom";

function Breadcrumb({
  current
}) {
  return (
    <div className="breadcrumb">
      <div className="container">

        <Link to="/">
          Home
        </Link>

        <span>/</span>

        <span>
          {current}
        </span>

      </div>
    </div>
  );
}

export default Breadcrumb;