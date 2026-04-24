import { useEffect, useState } from "react";
import { getVacancies } from "../api/getVacancies";
import type { VacancyWithId } from "../types/Vacancy";
import VacancyCard from "../components/VacancyCard";

export default function VacanciesPage() {
  const [vacancies, setVacancies] = useState<VacancyWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVacancies().then((data) => {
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

      <div style={grid}>
        {vacancies.map((v) => (
          <VacancyCard key={v.id} data={v} />
        ))}
      </div>
    </div>
  );
}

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