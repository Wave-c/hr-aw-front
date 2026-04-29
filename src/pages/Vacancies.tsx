import { useEffect, useState, type CSSProperties } from "react";
import type { VacancyWithId } from "../types/Vacancy";
import VacancyCard from "../components/VacancyCard";
import { createVacancy, getMyVacancies } from "../api/vacancies";

export default function VacanciesPage() {
  const [vacancies, setVacancies] = useState<VacancyWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    getMyVacancies().then((data) => {
      setVacancies(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div style={center}>Loading...</div>;
  }

  return (
    <div style={container}>
      <h2 style={{ marginBottom: "20px" }}>Vacancies</h2>
      <button onClick={() => setIsModalOpen(true)} style={createBtn}>
        + Create vacancy
      </button>
      <div style={grid}>
        {vacancies.map((v) => (
          <VacancyCard key={v.id} data={v} />
        ))}
      </div>

      {isModalOpen && (
        <div style={overlay} onClick={() => setIsModalOpen(false)}>
          <div style={modal} onClick={(e) => e.stopPropagation()}>
            <h3>Create vacancy</h3>

            <VacancyForm
              onClose={() => setIsModalOpen(false)}
              onCreated={(newVacancy) => {
                setVacancies((prev) => [newVacancy, ...prev]);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function VacancyForm({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (v: VacancyWithId) => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [salaryFrom, setSalaryFrom] = useState<number | "">("");
  const [salaryTo, setSalaryTo] = useState<number | "">("");

  const [formats, setFormats] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);

  const [formatInput, setFormatInput] = useState("");
  const [tagInput, setTagInput] = useState("");

  const addFormat = () => {
    if (!formatInput.trim()) return;
    setFormats((prev) => [...prev, formatInput.trim()]);
    setFormatInput("");
  };

  const addTag = () => {
    if (!tagInput.trim()) return;
    setTags((prev) => [...prev, tagInput.trim()]);
    setTagInput("");
  };

  const removeFormat = (f: string) => {
    setFormats((prev) => prev.filter((x) => x !== f));
  };

  const removeTag = (t: string) => {
    setTags((prev) => prev.filter((x) => x !== t));
  };

  const submit = async () => {
    const createdVacancy = {
      title,
      description,
      salaryFrom: Number(salaryFrom),
      salaryTo: Number(salaryTo),
      formats: formats,
      tags: tags,
    };
    console.log(createdVacancy);
    const withId = {
      vacancy: createdVacancy,
      id: await createVacancy(createdVacancy)
    };

    onCreated(withId);
    onClose();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />

      <div>
        <input
          placeholder="Add format (e.g. remote, office)"
          value={formatInput}
          onChange={(e) => setFormatInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addFormat()}
        />
        <div style={chips}>
          {formats.map((f) => (
            <span key={f} style={chip} onClick={() => removeFormat(f)}>
              {f} ✕
            </span>
          ))}
        </div>
      </div>

      {/* TAGS */}
      <div>
        <input
          placeholder="Add tag (e.g. React, Java)"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTag()}
        />
        <div style={chips}>
          {tags.map((t) => (
            <span key={t} style={chip} onClick={() => removeTag(t)}>
              {t} ✕
            </span>
          ))}
        </div>
      </div>

      <input placeholder="Salary from" value={salaryFrom} onChange={(e) => setSalaryFrom(Number.parseInt(e.target.value))} />
      <input placeholder="Salary to" value={salaryTo} onChange={(e) => setSalaryTo(Number.parseInt(e.target.value))} />

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={submit}>Create</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

const chips: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "6px",
  marginTop: "6px",
};

const chip = {
  padding: "4px 8px",
  borderRadius: "6px",
  background: "#2a2a40",
  color: "#c084fc",
  cursor: "pointer",
  fontSize: "12px",
};

const overlay: CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal: CSSProperties = {
  background: "#1e1e2f",
  padding: "20px",
  borderRadius: "12px",
  width: "400px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const createBtn = {
  marginBottom: "20px",
  padding: "10px 14px",
  borderRadius: "8px",
  border: "1px solid var(--border)",
  background: "transparent",
  color: "var(--text)",
  cursor: "pointer",
};

const container = {
  padding: "40px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "20px",
};

const center = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};