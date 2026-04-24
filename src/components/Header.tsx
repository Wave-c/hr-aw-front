import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header style={header}>
      {/* Лого */}
      <Link to="/" style={logo}>
        wave-hr
      </Link>

      {/* Центр — табы */}
      <nav style={nav}>
        <NavLink to="/vacancies" label="Vacancies" active={pathname === "/vacancies"} />
        <NavLink to="/profile" label="Profile" active={pathname === "/profile"} />
      </nav>

      {/* Справа — auth */}
      <div style={actions}>
        <Link to="/login" style={ghostButton}>
          Login
        </Link>
        <Link to="/register" style={primaryButton}>
          Register
        </Link>
      </div>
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

const primaryButton = {
  padding: "8px 14px",
  borderRadius: "8px",
  textDecoration: "none",
  color: "white",
  background: "var(--primary)",
};