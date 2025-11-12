// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("seeker"); // default role
//   const navigate = useNavigate();

//   const handleRegister = (e) => {
//     e.preventDefault();

//     const newUser = { name, email, password, role };

//     // get existing users
//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     // check if email already exists
//     const userExists = users.find((u) => u.email === email);
//     if (userExists) {
//       alert("⚠️ User already exists with this email!");
//       return;
//     }

//     // save user
//     users.push(newUser);
//     localStorage.setItem("users", JSON.stringify(users));

//     alert("✅ Registered successfully! Please login.");
//     navigate("/login");
//   };

//   return (
//     <div style={styles.container}>
//       <h2>Register</h2>
//       <form onSubmit={handleRegister} style={styles.form}>
//         <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//           style={styles.input}
//         />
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
//         <select
//           value={role}
//           onChange={(e) => setRole(e.target.value)}
//           style={styles.input}
//         >
//           <option value="seeker">Job Seeker</option>
//           <option value="employer">Employer</option>
//         </select>
//         <button type="submit" style={styles.button}>
//           Register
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
//     backgroundColor: "#27ae60",
//     color: "white",
//     cursor: "pointer",
//   },
// };



















import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("seeker"); // default role
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const newUser = { name, email, password, role };

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Registered successfully! Please login.");
        navigate("/login");
      } else {
        alert("⚠️ " + data.message);
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("❌ Something went wrong. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>
      <form onSubmit={handleRegister} style={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={styles.input}
        />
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
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={styles.input}
        >
          <option value="seeker">Job Seeker</option>
          <option value="employer">Employer</option>
        </select>
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Registering..." : "Register"}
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
    backgroundColor: "#27ae60",
    color: "white",
    cursor: "pointer",
  },
};



