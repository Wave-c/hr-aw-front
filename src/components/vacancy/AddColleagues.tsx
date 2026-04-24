import { useEffect, useState } from "react";
import type { ProfileSearchDto } from "../../types/ProfileSearchDto";
import { searchProfiles } from "../../api/profile";

export default function AddColleagues() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProfileSearchDto[]>([]);
  const [selected, setSelected] = useState<ProfileSearchDto[]>([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const t = setTimeout(() => {
      searchProfiles(query).then(setResults);
    }, 300);

    return () => clearTimeout(t);
  }, [query]);

  const add = (profile: ProfileSearchDto) => {
    if (selected.find((s) => s.id === profile.id)) return;
    setSelected((prev) => [...prev, profile]);
  };

  const remove = (id: string) => {
    setSelected((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div style={container}>
      <h3>Add colleagues</h3>

      {/* SEARCH */}
      <input
        placeholder="Search by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={input}
      />

      {/* RESULTS */}
      <div style={resultsBox}>
        {results.map((r) => (
          <div key={r.id} style={resultItem} onClick={() => add(r)}>
            {r.firstName} {r.lastName} {r.patronymic ?? ""}
          </div>
        ))}
      </div>

      {/* SELECTED */}
      <h4 style={{ marginTop: "20px" }}>Selected HRs</h4>

      <div style={selectedBox}>
        {selected.map((s) => (
          <div key={s.id} style={chip}>
            {s.firstName} {s.lastName}
            <button onClick={() => remove(s.id)} style={removeBtn}>
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const container = {
  marginTop: "10px",
};

const input = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid var(--border)",
  background: "#111827",
  color: "white",
};

const resultsBox = {
  marginTop: "10px",
  display: "flex",
  flexDirection: "column" as const,
  gap: "6px",
};

const resultItem = {
  padding: "8px",
  borderRadius: "6px",
  background: "#2a2a40",
  cursor: "pointer",
};

const selectedBox = {
  display: "flex",
  flexWrap: "wrap" as const,
  gap: "8px",
  marginTop: "10px",
};

const chip = {
  padding: "6px 10px",
  background: "var(--primary)",
  color: "white",
  borderRadius: "20px",
  display: "flex",
  alignItems: "center",
  gap: "6px",
};

const removeBtn = {
  background: "transparent",
  border: "none",
  color: "white",
  cursor: "pointer",
};