import { getApplicationById } from "../api/applications";
import { getRecommendations } from "../api/recomendations";
import type { Application } from "../types/Application";

export async function getRecommendetApplications(
  vacancyId: string | undefined
): Promise<Application[]> {
  if (!vacancyId) return [];

  const recommendations = await getRecommendations(vacancyId);

  const applications = await Promise.all(
    recommendations.map(async (res) => ({
        app: await getApplicationById(res.applicationId),
        score: res.score,
    }))
    );

    return applications
    .sort((a, b) => b.score - a.score)
    .map((x) => x.app);
}