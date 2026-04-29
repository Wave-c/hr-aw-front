import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Context } from "../App";
import { observer } from "mobx-react-lite";

function Header() {
  const { store } = useContext(Context);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  console.log(store.isAuth);

  return (
    <header style={header}>
      {/* Лого */}
      <Link to="/site/" style={logo}>
        wave-hr
      </Link>

      {/* Центр — табы */}
      <nav style={nav}>
        <NavLink to="/site/vacancies" label="Vacancies" active={pathname === "/vacancies"} />
        <NavLink to="/site/profile" label="Profile" active={pathname === "/profile"} />
      </nav>

      {/* Справа — auth */}
      {(!store.isAuth) && (
        <div style={actions}>
          <Link to="/site/login" style={ghostButton}>
            Login
          </Link>
          <Link to="/site/register" style={primaryButton}>
            Register
          </Link>
        </div>
      )}
      {(store.isAuth) && (
        <div style={actions}>
          <button onClick={() => { store.logout(); navigate("/site/login") }} style={logoutButton}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
}

function NavLink({
  to,
  label,
  active,
}: {
  to: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      to={to}
      style={{
        ...tab,
        ...(active ? activeTab : {}),
      }}
    >
      {label}
      <span style={underline} className="underline" />
    </Link>
  );
}

const header = {
  height: "64px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 32px",
  borderBottom: "1px solid var(--border)",
  background: "rgba(15,15,26,0.8)",
  backdropFilter: "blur(10px)",
  position: "sticky" as const,
  top: 0,
  zIndex: 10,
};

const logo = {
  fontWeight: "bold",
  fontSize: "20px",
  textDecoration: "none",
  color: "white",
};

const nav = {
  display: "flex",
  gap: "32px",
};

const tab = {
  position: "relative" as const,
  textDecoration: "none",
  color: "var(--muted)",
  fontSize: "14px",
  transition: "0.2s",
};

const activeTab = {
  color: "white",
};

const underline = {
  position: "absolute" as const,
  bottom: "-6px",
  left: 0,
  height: "2px",
  width: "0%",
  background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
  transition: "0.25s ease",
};

const actions = {
  display: "flex",
  gap: "12px",
};

const ghostButton = {
  padding: "8px 14px",
  borderRadius: "8px",
  textDecoration: "none",
  color: "var(--text)",
  border: "1px solid var(--border)",
};

const logoutButton = {
  ...ghostButton,
  color: "black",
}

const primaryButton = {
  padding: "8px 14px",
  borderRadius: "8px",
  textDecoration: "none",
  color: "white",
  background: "var(--primary)",
};

export default observer(Header);