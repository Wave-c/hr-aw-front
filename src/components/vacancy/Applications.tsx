import ApplicationCard from "../application/ApplicationCard";
import type { Application } from "../../types/Application";

export default function Applications({ applications }: { applications: Application[] }) {
  return (
    <div style={container}>
      <h3>Applications ({applications.length})</h3>

      <div style={list}>
        {applications.map((app, i) =>
          <ApplicationCard key={app.id + i} app={app} />
        )}
      </div>
    </div>
  );
}

const container = {
  maxWidth: "700px",
};

const list = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "12px",
  marginTop: "16px",
};