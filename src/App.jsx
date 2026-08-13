import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../src/user/components/Dashboard";
import Booking from "../src/user/components/Booking";
import BookNow from "../src/user/components/BookNow";
import VehicleDocuments from "../src/user/components/VehicleDocuments";
import RentalAgreement from "../src/user/components/RentalAgreement";
import Login from "../src/user/pages/Login";
import Signup from "../src/user/pages/Signup";
import OTPVerification from "../src/user/pages/OTPVerification";
import SetNewPassword from "../src/user/pages/SetNewPassword";
import ForgetPassword from "../src/user/pages/ForgetPassword";
import SelectRole from "../src/user/pages/SelectRole";
import Verify from "../src/user/components/Verify";
import Payment from "../src/user/components/Payment";
import ConfirmBooking from "../src/user/components/ConfirmBooking"
import SuperAdminDashboard from "../src/superAdminPanel/pages/SuperAdminDashboard";
import UserManagement from "./superAdminPanel/pages/UserManagement";
import BranchManagement from "./superAdminPanel/pages/BranchManagement";
import AdminManagement from "./superAdminPanel/pages/AdminManagement";
import PartnerManagement from "./superAdminPanel/pages/PartnerManagement";
import BookingOverview from "./superAdminPanel/pages/BookingOverview";
import PaymentAndFinance from "./superAdminPanel/pages/PaymentAndFinance";
import ReportAnalytics from "./superAdminPanel/pages/ReportAnalytics";
import SystemsSettings from "./superAdminPanel/pages/SystemsSettings";
import Notifications from "./superAdminPanel/pages/Notifications";
import AuditLogs from "./superAdminPanel/pages/AuditLogs";
import FinanceOverview from "./superAdminPanel/pages/FinanceOverview";
import Transaction from "./superAdminPanel/pages/Transaction";
import PayoutManagement from "./superAdminPanel/pages/PayoutManagement";
import CommisionManagement from "./superAdminPanel/pages/CommisionManagement";
import Invoicing from "./superAdminPanel/pages/Invoicing";
import TaxManagement from "./superAdminPanel/pages/TaxManagement";
import FleetOverview from "./superAdminPanel/pages/FleetOverview";
import AllVechile from "./superAdminPanel/pages/AllVechile";
import VechileDocuments from "./superAdminPanel/pages/VechileDocuments";
import Maintenance from "./superAdminPanel/pages/Maintenance";
import Insurance from "./superAdminPanel/pages/Insurance";
 



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/superAdminDashboard" element={<SuperAdminDashboard />} />
        <Route path="/userManagement" element={<UserManagement />} />
        <Route path="/branchManagement" element={<BranchManagement />} />
        <Route path="/adminManagement" element={<AdminManagement />} />
        <Route path="/partnerManagement" element={<PartnerManagement />} />
        <Route path="/bookingOverview" element={<BookingOverview />} />
        <Route path="/paymentAndFinance" element={<PaymentAndFinance />} />
        <Route path="/reportAnalytics" element={<ReportAnalytics />} />
        <Route path="/systemsSettings" element={<SystemsSettings />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/auditLogs" element={<AuditLogs />} />
        <Route path="/financeOverview" element={<FinanceOverview />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/payoutManagement" element={<PayoutManagement />} />
        <Route path="/commisionManagement" element={<CommisionManagement />} />
        <Route path="/invoicing" element={<Invoicing />} />
        <Route path="/taxManagement" element={<TaxManagement />} />
        <Route path="/fleetOverview" element={<FleetOverview />} />
        <Route path="/allVechile" element={<AllVechile />} />
        <Route path="/vechileDocuments" element={<VechileDocuments />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/insurance" element={<Insurance />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/confirmBooking" element={<ConfirmBooking />} />
        <Route path="/bookNow" element={<BookNow />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/payment" element={<Payment />} />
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
