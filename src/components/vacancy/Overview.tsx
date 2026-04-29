import { useEffect, useState } from "react";
import type { Vacancy } from "../../types/Vacancy";
import { getVacancyById, patchVacancy } from "../../api/vacancies";
import { useParams } from "react-router-dom";

export default function Overview() { //TODO:: add delete vacancy button
  const [vacancy, setVacancy] = useState<Vacancy>({} as Vacancy);

  const { id } = useParams<string>();

  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(vacancy);

  const [loading, setLoading] = useState(true);

    useEffect(() => {
      getVacancyById(id).then((data) => {
        setVacancy(data);
        setLoading(false);
      });
    }, []);

    useEffect(() => {
      setForm(vacancy);
    }, [vacancy]);

    if (loading) {
      return <div>Loading...</div>;
    }

  const change = (field: keyof Vacancy, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const save = async () => {
    patchVacancy(id!, form);
    setVacancy(form);
    setEdit(false);
  };

  const cancel = () => {
    setForm(vacancy);
    setEdit(false);
  };

  return (
    <div style={card}>
      {!edit ? (
        <>
          <h3>{vacancy.title}</h3>

          <p style={muted}>{vacancy.description}</p>

          <Row label="Formats" value={vacancy.formats.join(", ")} />
          <Row label="Tags" value={vacancy.tags.join(", ")} />
          <Row label="Salary" value={formatSalary(vacancy)} />

          <button style={button} onClick={() => setEdit(true)}>
            Edit
          </button>
        </>
      ) : (
        <>
          <Input label="Title" value={form.title} onChange={(v) => change("title", v)} />

          <Textarea
            label="Description"
            value={form.description}
            onChange={(v) => change("description", v)}
          />

          <Input
            label="Formats (comma separated)"
            value={form.formats.join(", ")}
            onChange={(v) => change("formats", v.split(",").map((s) => s.trim()))}
          />

          <Input
            label="Tags (comma separated)"
            value={form.tags.join(", ")}
            onChange={(v) => change("tags", v.split(",").map((s) => s.trim()))}
          />

          <div style={{ display: "flex", gap: "8px" }}>
            <Input
              label="Salary from"
              value={form.salaryFrom ?? ""}
              onChange={(v) => change("salaryFrom", Number(v))}
            />
            <Input
              label="Salary to"
              value={form.salaryTo ?? ""}
              onChange={(v) => change("salaryTo", Number(v))}
            />
          </div>

          <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
            <button style={button} onClick={save}>
              Save
            </button>
            <button style={secondaryButton} onClick={cancel}>
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={row}>
      <span style={labelStyle}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: any;
  onChange: (v: string) => void;
}) {
  return (
    <div style={row}>
      <span style={labelStyle}>{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={input}
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div style={row}>
      <span style={labelStyle}>{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...input, minHeight: "100px" }}
      />
    </div>
  );
}

function formatSalary(v: any) {
  if (!v.salaryFrom && !v.salaryTo) return "Not specified";
  if (v.salaryFrom && v.salaryTo) return `${v.salaryFrom} - ${v.salaryTo} €`;
  if (v.salaryFrom) return `from ${v.salaryFrom} €`;
  return `up to ${v.salaryTo} €`;
}

const card = {
  background: "var(--card)",
  padding: "24px",
  borderRadius: "16px",
  maxWidth: "600px",
};

const row = {
  display: "flex",
  flexDirection: "column" as const,
  marginTop: "12px",
};

const labelStyle = {
  fontSize: "12px",
  color: "var(--muted)",
};

const muted = {
  color: "var(--muted)",
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid var(--border)",
  background: "#111827",
  color: "white",
};

const button = {
  marginTop: "16px",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "var(--primary)",
  color: "white",
  cursor: "pointer",
};

const secondaryButton = {
  ...button,
  background: "#2a2a40",
};