import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  return (
    <AuthLayout>
      <h2>Create Account</h2>

      <input placeholder="Username" style={input} />
      <input placeholder="Password" type="password" style={input} />
      <input placeholder="Confirm Password" type="password" style={input} />

      <button style={button}>Sign Up</button>

      <p style={text}>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </AuthLayout>
  );
}

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  borderRadius: "8px",
  border: "1px solid var(--border)",
  background: "#111827",
  color: "white",
};

const button = {
  width: "100%",
  padding: "12px",
  marginTop: "16px",
  borderRadius: "8px",
  border: "none",
  background: "var(--primary)",
  color: "white",
  cursor: "pointer",
};

const text = {
  marginTop: "16px",
  fontSize: "14px",
};