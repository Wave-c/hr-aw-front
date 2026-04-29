import { useEffect, useState } from "react";
import Overview from "../components/vacancy/Overview";
import Applications from "../components/vacancy/Applications";
import AddColleagues from "../components/vacancy/AddColleagues";
import { useParams } from "react-router-dom";
import { getRecommendetApplications } from "../services/application-service";
import type { Application } from "../types/Application";
import type { ProfileDto } from "../types/ProfileDto";
import { getAvailableForByVacancyId } from "../services/profile-service";

export default function VacancyPage() {
  const { id } = useParams<string>();
  const [tab, setTab] = useState<"overview" | "applications" | "colleagues">("overview");

  const [applications, setApplications] = useState<Application[]>([]);
  const [availableFor, setAvailableFor] = useState<ProfileDto[]>([]);

  useEffect(() => {
      if (!id) return;

      getRecommendetApplications(id).then((data) => {
        setApplications(data);
      });

      getAvailableForByVacancyId(id).then((data) => {
        setAvailableFor(data);
      });
    }, [id]);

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
        {tab === "applications" && <Applications applications={applications} />}
        {tab === "colleagues" && <AddColleagues vacancyId={ id! } availableFor={availableFor}/>}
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
