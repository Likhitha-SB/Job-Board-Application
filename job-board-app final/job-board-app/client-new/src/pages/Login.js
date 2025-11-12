// // // // // import React, { useState } from "react";
// // // // // import { useNavigate } from "react-router-dom";

// // // // // export default function Login() {
// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");
// // // // //   const navigate = useNavigate();

// // // // //   const handleLogin = (e) => {
// // // // //     e.preventDefault();

// // // // //     // Get users from localStorage
// // // // //     const users = JSON.parse(localStorage.getItem("users")) || [];

// // // // //     // Find matching user
// // // // //     const existingUser = users.find(
// // // // //       (u) => u.email === email && u.password === password
// // // // //     );

// // // // //     if (existingUser) {
// // // // //       // Save user to localStorage for session
// // // // //       localStorage.setItem("user", JSON.stringify(existingUser));

// // // // //       alert("✅ Login successful!");

// // // // //       // Redirect based on role
// // // // //       if (existingUser.role === "employer") {
// // // // //         navigate("/employer-dashboard");
// // // // //       } else if (existingUser.role === "seeker") {
// // // // //         navigate("/seeker-dashboard");
// // // // //       } else {
// // // // //         navigate("/");
// // // // //       }
// // // // //     } else {
// // // // //       alert("❌ Invalid email or password!");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div style={styles.container}>
// // // // //       <h2>Login</h2>
// // // // //       <form onSubmit={handleLogin} style={styles.form}>
// // // // //         <input
// // // // //           type="email"
// // // // //           placeholder="Email"
// // // // //           value={email}
// // // // //           onChange={(e) => setEmail(e.target.value)}
// // // // //           required
// // // // //           style={styles.input}
// // // // //         />
// // // // //         <input
// // // // //           type="password"
// // // // //           placeholder="Password"
// // // // //           value={password}
// // // // //           onChange={(e) => setPassword(e.target.value)}
// // // // //           required
// // // // //           style={styles.input}
// // // // //         />
// // // // //         <button type="submit" style={styles.button}>
// // // // //           Login
// // // // //         </button>
// // // // //       </form>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // const styles = {
// // // // //   container: {
// // // // //     maxWidth: "400px",
// // // // //     margin: "40px auto",
// // // // //     padding: "20px",
// // // // //     border: "1px solid #ccc",
// // // // //     borderRadius: "8px",
// // // // //     textAlign: "center",
// // // // //   },
// // // // //   form: {
// // // // //     display: "flex",
// // // // //     flexDirection: "column",
// // // // //     gap: "12px",
// // // // //   },
// // // // //   input: {
// // // // //     padding: "10px",
// // // // //     fontSize: "16px",
// // // // //     border: "1px solid #ccc",
// // // // //     borderRadius: "6px",
// // // // //   },
// // // // //   button: {
// // // // //     padding: "10px",
// // // // //     fontSize: "16px",
// // // // //     border: "none",
// // // // //     borderRadius: "6px",
// // // // //     backgroundColor: "#2c3e50",
// // // // //     color: "white",
// // // // //     cursor: "pointer",
// // // // //   },
// // // // // };















// // // // import React, { useState } from "react";
// // // // import { useNavigate } from "react-router-dom";

// // // // export default function Login() {
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const navigate = useNavigate();
// // // //   const [loading, setLoading] = useState(false);

// // // //   const handleLogin = async (e) => {
// // // //     e.preventDefault();
// // // //     setLoading(true);

// // // //     try {
// // // //       const res = await fetch("http://localhost:5000/api/auth/login", {
// // // //         method: "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify({ email, password }),
// // // //       });

// // // //       const data = await res.json();

// // // //       if (res.ok) {
// // // //         // Save JWT & role for session
// // // //         localStorage.setItem("token", data.token);
// // // //         localStorage.setItem("role", data.role);

// // // //         alert("✅ Login successful!");

// // // //         const role = data.role?.toLowerCase();



// // // //         // Redirect based on role
// // // //         if (data.role === "employer") navigate("/employer-dashboard");
// // // //         else if (data.role === "seeker") navigate("/seeker-dashboard");
// // // //         else navigate("/");
// // // //       } else {
// // // //         alert("❌ " + data.message); // shows "Invalid credentials" if wrong
// // // //       }
// // // //     } catch (error) {
// // // //       console.error("Login error:", error);
// // // //       alert("❌ Something went wrong. Check console.");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div style={styles.container}>
// // // //       <h2>Login</h2>
// // // //       <form onSubmit={handleLogin} style={styles.form}>
// // // //         <input
// // // //           type="email"
// // // //           placeholder="Email"
// // // //           value={email}
// // // //           onChange={(e) => setEmail(e.target.value)}
// // // //           required
// // // //           style={styles.input}
// // // //         />
// // // //         <input
// // // //           type="password"
// // // //           placeholder="Password"
// // // //           value={password}
// // // //           onChange={(e) => setPassword(e.target.value)}
// // // //           required
// // // //           style={styles.input}
// // // //         />
// // // //         <button type="submit" style={styles.button} disabled={loading}>
// // // //           {loading ? "Logging in..." : "Login"}
// // // //         </button>
// // // //       </form>
// // // //     </div>
// // // //   );
// // // // }

// // // // const styles = {
// // // //   container: { maxWidth: "400px", margin: "40px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", textAlign: "center" },
// // // //   form: { display: "flex", flexDirection: "column", gap: "12px" },
// // // //   input: { padding: "10px", fontSize: "16px", border: "1px solid #ccc", borderRadius: "6px" },
// // // //   button: { padding: "10px", fontSize: "16px", border: "none", borderRadius: "6px", backgroundColor: "#2c3e50", color: "white", cursor: "pointer" },
// // // // };


















// // // import React, { useState } from "react";
// // // import { useNavigate } from "react-router-dom";

// // // export default function Login() {
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const navigate = useNavigate();
// // //   const [loading, setLoading] = useState(false);

// // //   const handleLogin = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);

// // //     try {
// // //       const res = await fetch("http://localhost:5000/api/auth/login", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ email, password }),
// // //       });

// // //       const data = await res.json();
// // //       console.log("Login response:", data); // 👈 check what backend returns

// // //       if (res.ok) {
// // //         // Save token & role for session
// // //         localStorage.setItem("token", data.token);
// // //         localStorage.setItem("role", data.role);

// // //         alert("✅ Login successful!");

// // //         // Normalize role: trim spaces and lowercase
// // //         const role = data.role?.trim().toLowerCase();

// // //         // Redirect based on role
// // //         if (role === "employer") navigate("/employer-dashboard");
// // //         else if (role === "seeker") navigate("/seeker-dashboard");
// // //         else navigate("/");
// // //       } else {
// // //         alert("❌ " + data.message);
// // //       }
// // //     } catch (error) {
// // //       console.error("Login error:", error);
// // //       alert("❌ Something went wrong. Check console.");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div style={styles.container}>
// // //       <h2>Login</h2>
// // //       <form onSubmit={handleLogin} style={styles.form}>
// // //         <input
// // //           type="email"
// // //           placeholder="Email"
// // //           value={email}
// // //           onChange={(e) => setEmail(e.target.value)}
// // //           required
// // //           style={styles.input}
// // //         />
// // //         <input
// // //           type="password"
// // //           placeholder="Password"
// // //           value={password}
// // //           onChange={(e) => setPassword(e.target.value)}
// // //           required
// // //           style={styles.input}
// // //         />
// // //         <button type="submit" style={styles.button} disabled={loading}>
// // //           {loading ? "Logging in..." : "Login"}
// // //         </button>
// // //       </form>
// // //     </div>
// // //   );
// // // }

// // // const styles = {
// // //   container: {
// // //     maxWidth: "400px",
// // //     margin: "40px auto",
// // //     padding: "20px",
// // //     border: "1px solid #ccc",
// // //     borderRadius: "8px",
// // //     textAlign: "center",
// // //   },
// // //   form: {
// // //     display: "flex",
// // //     flexDirection: "column",
// // //     gap: "12px",
// // //   },
// // //   input: {
// // //     padding: "10px",
// // //     fontSize: "16px",
// // //     border: "1px solid #ccc",
// // //     borderRadius: "6px",
// // //   },
// // //   button: {
// // //     padding: "10px",
// // //     fontSize: "16px",
// // //     border: "none",
// // //     borderRadius: "6px",
// // //     backgroundColor: "#2c3e50",
// // //     color: "white",
// // //     cursor: "pointer",
// // //   },
// // // };







// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // export default function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const navigate = useNavigate();
// //   const [loading, setLoading] = useState(false);

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);

// //     try {
// //       const res = await fetch("http://localhost:5000/api/auth/login", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ email, password }),
// //       });

// //       const data = await res.json();
// //       console.log("Login response:", data); // for debugging

// //       if (res.ok) {
// //         // Save full user object in localStorage
// //         localStorage.setItem(
// //           "user",
// //           JSON.stringify({ role: data.role, token: data.token })
// //         );

// //         alert("✅ Login successful!");

// //         const role = data.role?.trim().toLowerCase();

// //         // Redirect based on role
// //         if (role === "employer") navigate("/employer-dashboard");
// //         else if (role === "seeker") navigate("/seeker-dashboard");
// //         else navigate("/");
// //       } else {
// //         alert("❌ " + data.message);
// //       }
// //     } catch (error) {
// //       console.error("Login error:", error);
// //       alert("❌ Something went wrong. Check console.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div style={styles.container}>
// //       <h2>Login</h2>
// //       <form onSubmit={handleLogin} style={styles.form}>
// //         <input
// //           type="email"
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //           required
// //           style={styles.input}
// //         />
// //         <input
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //           required
// //           style={styles.input}
// //         />
// //         <button type="submit" style={styles.button} disabled={loading}>
// //           {loading ? "Logging in..." : "Login"}
// //         </button>
// //       </form>
// //     </div>
// //   );
// // }

// // const styles = {
// //   container: {
// //     maxWidth: "400px",
// //     margin: "40px auto",
// //     padding: "20px",
// //     border: "1px solid #ccc",
// //     borderRadius: "8px",
// //     textAlign: "center",
// //   },
// //   form: {
// //     display: "flex",
// //     flexDirection: "column",
// //     gap: "12px",
// //   },
// //   input: {
// //     padding: "10px",
// //     fontSize: "16px",
// //     border: "1px solid #ccc",
// //     borderRadius: "6px",
// //   },
// //   button: {
// //     padding: "10px",
// //     fontSize: "16px",
// //     border: "none",
// //     borderRadius: "6px",
// //     backgroundColor: "#2c3e50",
// //     color: "white",
// //     cursor: "pointer",
// //   },
// // };

















// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();
//       console.log("Login response:", data); // for debugging

//       if (res.ok) {
//         // ✅ Save full user object in localStorage (with email)
//         localStorage.setItem(
//           "user",
//           JSON.stringify({
//             role: data.role,
//             token: data.token,
//             email: email, // <-- added email here
//           })
//         );

//         alert("✅ Login successful!");

//         const role = data.role?.trim().toLowerCase();

//         // Redirect based on role
//         if (role === "employer") navigate("/employer-dashboard");
//         else if (role === "seeker") navigate("/seeker-dashboard");
//         else navigate("/");
//       } else {
//         alert("❌ " + data.message);
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       alert("❌ Something went wrong. Check console.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h2>Login</h2>
//       <form onSubmit={handleLogin} style={styles.form}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           style={styles.input}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           style={styles.input}
//         />
//         <button type="submit" style={styles.button} disabled={loading}>
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     maxWidth: "400px",
//     margin: "40px auto",
//     padding: "20px",
//     border: "1px solid #ccc",
//     borderRadius: "8px",
//     textAlign: "center",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//   },
//   input: {
//     padding: "10px",
//     fontSize: "16px",
//     border: "1px solid #ccc",
//     borderRadius: "6px",
//   },
//   button: {
//     padding: "10px",
//     fontSize: "16px",
//     border: "none",
//     borderRadius: "6px",
//     backgroundColor: "#2c3e50",
//     color: "white",
//     cursor: "pointer",
//   },
// };










import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (res.ok) {
        // ✅ Save full user object in localStorage
        localStorage.setItem("user", JSON.stringify(data));

        alert("✅ Login successful!");

        const role = data.role?.toLowerCase();
        if (role === "employer") navigate("/employer-dashboard");
        else if (role === "seeker") navigate("/seeker-dashboard");
        else navigate("/");
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("❌ Something went wrong. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#2c3e50",
    color: "white",
    cursor: "pointer",
  },
};
