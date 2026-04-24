import { vacanciesMock } from "./vacancies";

export function getVacancies() {
  return new Promise<typeof vacanciesMock>((resolve) => {
    setTimeout(() => {
      resolve(vacanciesMock);
    }, 500); // имитация сети
  });
}