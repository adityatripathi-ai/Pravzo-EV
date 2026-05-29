import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Booking from "./components/Booking";
import VehicleDocuments from "./components/VehicleDocuments";
import RentalAgreement from "./components/RentalAgreement";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OTPVerification from "./pages/OTPVerification";
import SetNewPassword from "./pages/SetNewPassword";
import ForgetPassword from "./pages/ForgetPassword";
import SelectRole from "./pages/SelectRole";
 



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/selectRole" element={<SelectRole/>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/forgetPassword" element={<ForgetPassword/>} />
        <Route path="/setNewPassword" element={<SetNewPassword/>} />
        <Route path="/otpVerification" element={<OTPVerification/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/documents" element={<VehicleDocuments />} />
        <Route path="/agreement" element={<RentalAgreement />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
