import { Link } from "react-router-dom";
import type { VacancyWithId } from "../types/Vacancy";
import { truncate } from "../utils/truncate";

export default function VacancyCard({ data }: { data: VacancyWithId }) {
  const { vacancy } = data;

  return (
    <div style={card}>
      <h3 style={title}>{vacancy.title}</h3>

      <p style={description}>
        {truncate(vacancy.description, 140)}
      </p>

      <div style={tagsRow}>
        {vacancy.tags.map((tag) => (
          <span key={tag} style={tagStyle}>
            #{tag}
          </span>
        ))}
      </div>

      <div style={formatsRow}>
        {vacancy.formats.map((f) => (
          <span key={f} style={formatStyle}>
            {f}
          </span>
        ))}
      </div>

      <div style={footer}>
        <span style={salary}>
          {formatSalary(vacancy.salaryFrom, vacancy.salaryTo)}
        </span>

        <Link to={`/site/vacancies/vacancy/${data.id}`}><button style={button}>View</button></Link>
      </div>
    </div>
  );
}

function formatSalary(from?: number, to?: number) {
  if (!from && !to) return "Not specified";
  if (from && to) return `${from} - ${to} €`;
  if (from) return `from ${from} €`;
  return `up to ${to} €`;
}

const card = {
  background: "var(--card)",
  borderRadius: "16px",
  padding: "20px",
  width: "320px",
  border: "1px solid var(--border)",
  transition: "0.2s",
};

const title = {
  margin: 0,
  marginBottom: "8px",
};

const description = {
  fontSize: "14px",
  color: "var(--muted)",
};

const tagsRow = {
  display: "flex",
  flexWrap: "wrap" as const,
  gap: "6px",
  marginTop: "10px",
};

const tagStyle = {
  background: "rgba(124, 58, 237, 0.2)",
  color: "#c4b5fd",
  padding: "4px 8px",
  borderRadius: "6px",
  fontSize: "12px",
};

const formatsRow = {
  display: "flex",
  gap: "6px",
  marginTop: "10px",
};

const formatStyle = {
  border: "1px solid var(--border)",
  padding: "4px 8px",
  borderRadius: "6px",
  fontSize: "12px",
};

const footer = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "16px",
};

const salary = {
  fontWeight: "bold",
};

const button = {
  background: "var(--primary)",
  border: "none",
  borderRadius: "8px",
  padding: "6px 12px",
  color: "white",
  cursor: "pointer",
};