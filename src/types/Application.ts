import type { ApplicationStatus } from "../utils/applicationPipeline";

export type Application = {
  id: string;
  firstName: string;
  lastName: string;
  patronymic?: string;
  resumeText: string;
  coverLetter?: string;
  expectedSalary?: number;
  status: ApplicationStatus;
};