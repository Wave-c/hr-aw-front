export const pipeline = [
  "SUBMITTED",
  "UNDER_REVIEW",
  "INTERVIEW_SCHEDULED",
  "OFFERED",
] as const;

export type PipelineStatus = (typeof pipeline)[number];

export type ApplicationStatus = PipelineStatus | "REJECTED";

export function getPipelinePosition(status: ApplicationStatus) {
  const index = pipeline.indexOf(status as any);

  if (index === -1) {
    return {
      prev: null,
      current: status,
      next: null,
      isRejected: true,
    };
  }

  return {
    prev: pipeline[index - 1] ?? null,
    current: status,
    next: pipeline[index + 1] ?? null,
    isRejected: false,
  };
}