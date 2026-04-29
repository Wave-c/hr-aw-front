import { useNavigate, useParams } from "react-router-dom";
import type { Application } from "../types/Application";
import { getPipelinePosition } from "../utils/applicationPipeline";
import { useEffect, useState } from "react";
import { apply, getApplicationById, reject } from "../api/applications";

export default function ApplicationPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [app, setApp] = useState<Application>({} as Application);
  const [pipeline, setPipeline] = useState({} as ReturnType<typeof getPipelinePosition>);

  useEffect(() => {
    if (!id) return;
    getApplicationById(id).then((data) => {
      setApp(data);
    });
  }, [id]);

  useEffect(() => {
    setPipeline(getPipelinePosition(app.status));
  }, [app.status]);

  const onRejectClick = async () => {
    await reject(app.id);
    navigate(-1);
  };

  const onApplyClick = async () => {
    await apply(app.id);
    navigate(-1);
  };

  return (
    <div style={container}>
      <div style={card}>
        {/* HEADER */}
        <div style={header}>
          <h2 style={{ margin: 0 }}>
            {app.firstName} {app.lastName}
          </h2>

          <div style={statusBox}>
            {pipeline.isRejected ? (
              <span style={rejected}>REJECTED</span>
            ) : (
              <div style={pipelineRow}>
                {pipeline.prev && <Stage label={pipeline.prev} faded />}
                <Stage label={pipeline.current} active />
                {pipeline.next && <Stage label={pipeline.next} />}
              </div>
            )}
          </div>
        </div>

        {/* INFO GRID */}
        <div style={grid}>
          <Info label="Patronymic" value={app.patronymic || "-"} />
          <Info label="Expected salary" value={`${app.expectedSalary ?? "-"} €`} />
        </div>

        {/* RESUME */}
        <Section title="Resume">
          <p style={text}>{app.resumeText}</p>
        </Section>

        {/* COVER LETTER */}
        {app.coverLetter && (
          <Section title="Cover letter">
            <p style={text}>{app.coverLetter}</p>
          </Section>
        )}

        {app.status !== "REJECTED" && app.status !== "OFFERED" && (
          <div style={actions}>
            <button onClick={onApplyClick} style={applyBtn}>
                Apply
            </button>

            <button onClick={onRejectClick} style={rejectBtn}>
                Reject
            </button>
          </div>
        )}


      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={labelStyle}>{label}</div>
      <div>{value}</div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h4 style={{ marginBottom: "8px" }}>{title}</h4>
      {children}
    </div>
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
      {label?.replaceAll("_", " ")}
    </div>
  );
}

const container = {
  padding: "40px",
  display: "flex",
  justifyContent: "center",
};

const card = {
  width: "700px",
  background: "var(--card)",
  borderRadius: "16px",
  padding: "24px",
  border: "1px solid var(--border)",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const statusBox = {
  display: "flex",
  alignItems: "center",
};

const pipelineRow = {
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

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
  marginTop: "20px",
};

const labelStyle = {
  fontSize: "12px",
  color: "var(--muted)",
};

const text = {
  color: "var(--text)",
  lineHeight: "1.5",
};

const actions = {
  display: "flex",
  gap: "12px",
  marginTop: "24px",
};

const applyBtn = {
  flex: 1,
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "var(--primary)",
  color: "white",
  cursor: "pointer",
};

const rejectBtn = {
  flex: 1,
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #f87171",
  background: "transparent",
  color: "#f87171",
  cursor: "pointer",
};