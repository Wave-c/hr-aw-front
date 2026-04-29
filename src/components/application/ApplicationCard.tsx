import { Link } from "react-router-dom";
import type { Application } from "../../types/Application";
import { getPipelinePosition } from "../../utils/applicationPipeline";

export default function ApplicationCard({ app }: { app: Application }) {
  const { prev, current, next, isRejected } = getPipelinePosition(app.status);

  return (
    <Link to={`/site/applications/${app.id}`} style={{ textDecoration: "none", color: "inherit" }}>
    <div style={card}>
      {/* Левая часть */}
      <div>
        <h4 style={{ margin: 0 }}>
          {app.firstName} {app.lastName}
        </h4>

        <p style={muted}>
          {app.patronymic || ""}
        </p>

        {app.expectedSalary && (
          <p style={salary}>Expected: {app.expectedSalary} €</p>
        )}
      </div>

      {/* Правая часть — статус */}
      <div style={statusContainer}>
        {isRejected ? (
          <span style={rejected}>Rejected</span>
        ) : (
          <div style={pipelineStyle}>
            {prev && <Stage label={prev} faded />}
            <Stage label={current} active />
            {next && <Stage label={next} />}
          </div>
        )}
      </div>
    </div>
    </Link>
  );
}

function Stage({
  label,
  active,
  faded,
}: {
  label: string;
  active?: boolean;
  faded?: boolean;
}) {
  return (
    <div
      style={{
        ...stage,
        ...(active ? activeStage : {}),
        ...(faded ? fadedStage : {}),
      }}
    >
      {label.replaceAll("_", " ")}
    </div>
  );
}

const card = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "var(--card)",
  padding: "16px",
  borderRadius: "12px",
  border: "1px solid var(--border)",
};

const muted = {
  color: "var(--muted)",
  fontSize: "12px",
};

const salary = {
  fontSize: "13px",
};

const statusContainer = {
  display: "flex",
  alignItems: "center",
};

const pipelineStyle = {
  display: "flex",
  gap: "6px",
};

const stage = {
  padding: "6px 10px",
  borderRadius: "6px",
  fontSize: "11px",
  background: "#2a2a40",
};

const activeStage = {
  background: "var(--primary)",
  color: "white",
};

const fadedStage = {
  opacity: 0.5,
};

const rejected = {
  color: "#f87171",
  fontWeight: "bold",
};