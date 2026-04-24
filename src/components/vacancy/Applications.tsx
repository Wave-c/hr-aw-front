import ApplicationCard from "../application/ApplicationCard";
import type { Application } from "../../types/Application";
import { ApplicationStatus } from "../../types/ApplicationStatus";

export default function Applications() {
  const mock: Application[] = [
    {
      id: "1",
      firstName: "John",
      lastName: "Doe",
      resumeText: "",
      status: ApplicationStatus.SUBMITTED,
      expectedSalary: 2500,
    },
    {
      id: "2",
      firstName: "Anna",
      lastName: "Smith",
      resumeText: "",
      status: ApplicationStatus.INTERVIEW_SCHEDULED,
      expectedSalary: 3200,
    },
    {
      id: "3",
      firstName: "Mike",
      lastName: "Brown",
      resumeText: "",
      status: ApplicationStatus.REJECTED,
    },
  ];

  return (
    <div style={container}>
      <h3>Applications</h3>

      <div style={list}>
        {mock.map((app) => (
          <ApplicationCard key={app.id} app={app} />
        ))}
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