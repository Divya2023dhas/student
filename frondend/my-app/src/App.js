import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentBoard from "./pages/StudentBoard";
import MyTask from "./pages/MyTask";
import ApplyLeave from "./pages/ApplyLeave";
import MyLeave from "./pages/MyLeave";
import TrainerBoard from "./pages/TrainerBoard";
import Assign from "./pages/Assign";
import LeaveRequest from "./pages/LeaveRequest";

function App() {
  return (
    
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />

        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home />} />
            <Route path="/student/board" element={<StudentBoard />} />
            <Route path="/mytasks" element={<MyTask />} />
            <Route path="/applyleave" element={<ApplyLeave />} />
            <Route path="/myleaves" element={<MyLeave />} />
            <Route path="/trainer/board" element={<TrainerBoard />} />
            <Route path="/trainer/assign-task" element={<Assign />} />
            <Route path="/trainer/leave-requests" element={<LeaveRequest />} />
          </Routes>
        </div>

        <Footer />
      </div>
    
  );
}

export default App;
