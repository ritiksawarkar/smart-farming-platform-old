import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing/Landing";
import Login from "./pages/Login/Login";
import SignUp from "./pages/SignUp/SignUp";
import Dashboard from "./pages/Dashboard/Dashboard";
import GrowRooms from "./pages/GrowRooms/GrowRooms";
import RoomDetails from "./pages/RoomDetails/RoomDetails";
import Controls from "./pages/Controls/Controls";
import Alerts from "./pages/Alerts/Alerts";
import ReportHistory from "./pages/ReportHistory/ReportHistory";
import Profile from "./pages/Profile/Profile";
import Settings from "./pages/Settings/Settings";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/grow-rooms" element={<GrowRooms />} />
        <Route path="/room/:id" element={<RoomDetails />} />
        <Route path="/controls" element={<Controls />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/reports" element={<ReportHistory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;