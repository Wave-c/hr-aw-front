import type { VacancyWithId } from "../types/Vacancy";

export const vacanciesMock: VacancyWithId[] = [
  {
    id: "1",
    vacancy: {
      title: "Frontend Developer",
      description:
        "We are looking for a React developer with solid TypeScript experience, understanding of modern frontend architecture, and ability to work with APIs.",
      formats: ["Remote", "Full-time"],
      tags: ["react", "typescript", "frontend"],
      salaryFrom: 2000,
      salaryTo: 3500,
    },
  },
  {
    id: "2",
    vacancy: {
      title: "Backend Java Developer",
      description:
        "Develop scalable backend services using Spring Boot, Kafka, and PostgreSQL. Experience with microservices is a big plus.",
      formats: ["Hybrid"],
      tags: ["java", "spring", "kafka"],
      salaryFrom: 2500,
      salaryTo: 4000,
    },
  },
  {
    id: "3",
    vacancy: {
      title: "Fullstack Engineer",
      description:
        "Work across the stack using React and Node.js. Build features end-to-end and collaborate closely with product team.",
      formats: ["Remote"],
      tags: ["nodejs", "react", "fullstack"],
      salaryFrom: 2200,
      salaryTo: 3800,
    },
  },
];