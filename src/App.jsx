import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Booking from "./components/Booking";
import VehicleDocuments from "./components/VehicleDocuments";
import RentalAgreement from "./components/RentalAgreement";
import Login from "./components/Login";
import Signup from "./components/Signup";
import OTPVerification from "./components/OTPVerification";
import SetNewPassword from "./components/SetNewPassword";
import ForgetPassword from "./components/ForgetPassword";
 



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/booking" element={<Booking />} />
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
