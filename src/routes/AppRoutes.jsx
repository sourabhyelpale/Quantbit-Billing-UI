import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Features from "../pages/Features/Features";
import Applications from "../pages/Applications/Applications";
import Registration from "../pages/Registration/Registration";
import BillingLanding from "../pages/BillingLanding/BillingLanding";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/applications" element={<Applications />} />
      <Route path="/register" element={<Registration />} />
      <Route path="/billing" element={<BillingLanding />} />
    </Routes>
  );
}

export default AppRoutes;