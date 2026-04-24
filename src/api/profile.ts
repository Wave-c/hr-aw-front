import type { ProfileSearchDto } from "../types/ProfileSearchDto";

const mockProfiles: ProfileSearchDto[] = [
  { id: "1", firstName: "Anna", lastName: "Ivanova", patronymic: "Sergeevna" },
  { id: "2", firstName: "John", lastName: "Smith" },
  { id: "3", firstName: "Elena", lastName: "Petrova", patronymic: "Ivanovna" },
];

export function searchProfiles(query: string): Promise<ProfileSearchDto[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.toLowerCase();

      resolve(
        mockProfiles.filter((p) =>
          `${p.firstName} ${p.lastName} ${p.patronymic ?? ""}`
            .toLowerCase()
            .includes(q)
        )
      );
    }, 300);
  });
}