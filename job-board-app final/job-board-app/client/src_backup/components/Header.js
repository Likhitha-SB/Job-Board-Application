// inside Login.js
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

// after API success:
const { login } = useContext(UserContext);

axios.post("/api/auth/login", { email, password })
  .then(res => {
    login(res.data);   // 👈 saves token/role/name to context + localStorage
    navigate("/");     // redirect to home
  })
  .catch(err => alert(err.response.data.message));
