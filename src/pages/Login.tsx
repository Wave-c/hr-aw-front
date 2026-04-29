import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { createRef, useState, type JSX } from "react";
import { Context } from "../App";
import React from "react";
import { observer } from "mobx-react-lite";

function Login(): JSX.Element {
  const navigate = useNavigate();
  const { store } = React.useContext(Context);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errMessage, setErrMessage] = useState('');

    const errorH6Ref = createRef<HTMLHeadingElement>();


    const onSignInClick = async () => {
    try {
      await store.login(username, password, setErrMessage);
      navigate("/site/profile");
    } catch (err) {
      const error = err as Error;
      setErrMessage(error.message);
    }
  }
  return (
    <AuthLayout>
      <h2>Login</h2>

      <input placeholder="Username" style={input} value={username} onChange={(e) => setUsername(e.currentTarget.value)} />
      <input placeholder="Password" type="password" style={input} value={password} onChange={(e) => setPassword(e.currentTarget.value)} />

      <h6 ref={errorH6Ref} color="red" hidden={true}>{errMessage}</h6>

      <button style={button} onClick={onSignInClick}>
        Sign In
      </button>

      <p style={text}>
        No account? <Link to="/site/register">Register</Link>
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

export default observer(Login);