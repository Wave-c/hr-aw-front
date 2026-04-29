import { getProfileById } from "../api/profile";
import { getAvailableFor } from "../api/vacancies";
import type { ProfileDto } from "../types/ProfileDto";

export async function getAvailableForByVacancyId(
  vacancyId: string
): Promise<ProfileDto[]> {
  const ids = await getAvailableFor(vacancyId);

  return Promise.all(
    ids.map((id) => getProfileById(id))
  );
}