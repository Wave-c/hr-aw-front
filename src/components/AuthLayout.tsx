import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>{children}</div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "var(--card)",
    padding: "32px",
    borderRadius: "16px",
    width: "360px",
    boxShadow: "0 0 40px rgba(124, 58, 237, 0.2)",
  },
};