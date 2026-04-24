export type Vacancy = {
  title: string;
  description: string;
  formats: string[];
  tags: string[];
  salaryFrom?: number;
  salaryTo?: number;
};

export type VacancyWithId = {
  id: string; // UUID как string
  vacancy: Vacancy;
};