import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { createRef, useState } from "react";
import { Context } from "../App";
import React from "react";
import { observer } from "mobx-react-lite";

function Register() {
  const navigate = useNavigate();
  const { store } = React.useContext(Context);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confPassword, setConfPassword] = useState('');
  const [errMessage, setErrMessage] = useState('');

  const errorH6Ref = createRef<HTMLHeadingElement>();

  const h6Unhiden = () => {
    if(errorH6Ref.current && errorH6Ref.current.hidden) {
      errorH6Ref.current.hidden = false;
    }
  }

  const onSignUpClick = async () => {
    setErrMessage('');
    if (errorH6Ref.current) {
      errorH6Ref.current.hidden = true;
    }

    if (username.length < 3) {
      setErrMessage('Имя пользователя должно быть не менее 3 символов');
      h6Unhiden();
      return;
    }

    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!regex.test(password)) {
      setErrMessage('Пароль не соответствует требованиям');
      h6Unhiden();
      return;
    }

    if (password !== confPassword) {
      setErrMessage('Пароль и подтверждение не совпадают');
      h6Unhiden();
      return;
    }

    try {
      await store.register(username, password, setErrMessage);
      navigate("/site/profile");
      // Assuming success, maybe redirect or something, but not specified
    } catch (err) {
      const error = err as Error;
      setErrMessage(error.message);
      h6Unhiden();
      return;
    }
  }

  return (
    <AuthLayout>
      <h2>Create Account</h2>

      <input placeholder="Username" style={input} value={username} onChange={(e) => setUsername(e.currentTarget.value)}/>
      <input placeholder="Password" type="password" style={input} value={password} onChange={(e) => setPassword(e.currentTarget.value)} />
      <input placeholder="Confirm Password" type="password" style={input} value={confPassword} onChange={(e) => setConfPassword(e.currentTarget.value)} />

      <h6 ref={errorH6Ref} color="red" hidden={true}>{errMessage}</h6>

      <button style={button} onClick={onSignUpClick}>Sign Up</button>

      <p style={text}>
        Already have an account? <Link to="/site/login">Login</Link>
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

export default observer(Register);