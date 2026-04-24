import { useState } from "react";
import Overview from "../components/vacancy/Overview";
import Applications from "../components/vacancy/Applications";
import AddColleagues from "../components/vacancy/AddColleagues";

export default function VacancyPage() {
  const [tab, setTab] = useState<"overview" | "applications" | "colleagues">("overview");

  return (
    <div style={container}>
      <h2>Vacancy</h2>

      {/* Tabs */}
      <div style={tabs}>
        <Tab label="Overview" active={tab === "overview"} onClick={() => setTab("overview")} />
        <Tab label="Applications" active={tab === "applications"} onClick={() => setTab("applications")} />
        <Tab label="Add colleague" active={tab === "colleagues"} onClick={() => setTab("colleagues")} />
      </div>

      {/* Content */}
      <div style={{ marginTop: "20px" }}>
        {tab === "overview" && <Overview />}
        {tab === "applications" && <Applications />}
        {tab === "colleagues" && <AddColleagues />}
      </div>
    </div>
  );
}

function Tab({
  label,
  active,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        ...tabStyle,
        ...(active ? activeTab : {}),
      }}
    >
      {label}
    </button>
  );
}

const container = {
  padding: "40px",
};

const tabs = {
  display: "flex",
  gap: "12px",
  marginTop: "16px",
};

const tabStyle = {
  padding: "8px 16px",
  borderRadius: "8px",
  border: "1px solid var(--border)",
  background: "transparent",
  color: "var(--muted)",
  cursor: "pointer",
};

const activeTab = {
  background: "var(--primary)",
  color: "white",
};
