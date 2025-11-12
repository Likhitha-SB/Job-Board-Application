// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import SeekerDashboard from "./pages/SeekerDashboard";
// import EmployerDashboard from "./pages/EmployerDashboard";
// import PostJob from "./pages/PostJob";   // ✅ import PostJob
// import Header from "./components/Header";  

// function Home() {
//   return (
//     <h2 style={{ textAlign: "center", marginTop: "50px" }}>
//       Welcome to Job Board App
//     </h2>
//   );
// }

// // 🔒 Protected Route Component
// function ProtectedRoute({ children, allowedRole }) {
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     return <Navigate to="/login" />;
//   }

//   if (user.role !== allowedRole) {
//     return <Navigate to="/" />; // redirect to home if role mismatch
//   }

//   return children;
// }

// export default function App() {
//   return (
//     <Router>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* Protect employer dashboard */}
//         <Route
//           path="/employer-dashboard"
//           element={
//             <ProtectedRoute allowedRole="employer">
//               <EmployerDashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* ✅ Employer Post Job */}
//         <Route
//           path="/post-job"
//           element={
//             <ProtectedRoute allowedRole="employer">
//               <PostJob />
//             </ProtectedRoute>
//           }
//         />

//         {/* Protect seeker dashboard */}
//         <Route
//           path="/seeker-dashboard"
//           element={
//             <ProtectedRoute allowedRole="seeker">
//               <SeekerDashboard />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }














import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import SeekerDashboard from "./pages/SeekerDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import PostJob from "./pages/PostJob";   
import Header from "./components/Header";  

function Home() {
  return (
    <h2 style={{ textAlign: "center", marginTop: "50px" }}>
      Welcome to Job Board App
    </h2>
  );
}

// 🔒 Protected Route Component
function ProtectedRoute({ children, allowedRole }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user.role) {
    return <Navigate to="/login" />;
  }

  // normalize role to lowercase
  if (user.role.trim().toLowerCase() !== allowedRole.toLowerCase()) {
    return <Navigate to="/" />;
  }

  return children;
}

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protect employer dashboard */}
        <Route
          path="/employer-dashboard"
          element={
            <ProtectedRoute allowedRole="employer">
              <EmployerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Employer Post Job */}
        <Route
          path="/post-job"
          element={
            <ProtectedRoute allowedRole="employer">
              <PostJob />
            </ProtectedRoute>
          }
        />

        {/* Protect seeker dashboard */}
        <Route
          path="/seeker-dashboard"
          element={
            <ProtectedRoute allowedRole="seeker">
              <SeekerDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
