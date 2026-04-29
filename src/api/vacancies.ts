import { AxiosError } from "axios";
import type { Vacancy, VacancyWithId } from "../types/Vacancy";
import api from "./axios";

export async function getMyVacancies(): Promise<VacancyWithId[]> {
  try {
    return (await api.get<VacancyWithId[]>("/recruitment/vacancies/my")).data;
  } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("No answer from server");
    }

    switch(error.response.status) {
      case 500:
        throw new Error("Error on the server, retry again later");
      default:
        throw new Error("Unknown error");
    }
  }
}

export async function getVacancyById(id: string | undefined): Promise<Vacancy> {
  try {
    return (await api.get<Vacancy>(`/recruitment/vacancies/${id}`)).data;
  } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("No answer from server");
    }

    switch(error.response.status) {
      case 500:
        throw new Error("Error on the server, retry again later");
      default:
        throw new Error("Unknown error");
    }
  }
}

export async function patchVacancy(id: string, vacancy: Vacancy) {
  try {
    return (await api.patch(`/recruitment/vacancies/update/${id}`, vacancy)).data;
  } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("No answer from server");
    }

    switch(error.response.status) {
      case 500:
        throw new Error("Error on the server, retry again later");
      default:
        throw new Error("Unknown error");
    }
  }
}

export async function patchVacancyProfilesAddAvailable(id: string, profilesIds: string[]) {
  try {
    return (await api.patch("/recruitment/vacancies/add-available", { "vacancyId": id, "availableFor": profilesIds})).data;
  } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("No answer from server");
    }

    switch(error.response.status) {
      case 500:
        throw new Error("Error on the server, retry again later");
      default:
        throw new Error("Unknown error");
    }
  }
}

export async function patchVacancyProfilesRemoveAvailable(id: string, profilesIds: string[]) {
  try {
    return (await api.patch("/recruitment/vacancies/remove-available", { "vacancyId": id, "availableFor": profilesIds})).data;
  } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("No answer from server");
    }

    switch(error.response.status) {
      case 500:
        throw new Error("Error on the server, retry again later");
      default:
        throw new Error("Unknown error");
    }
  }
}

export async function getAvailableFor(vacancyId: string) : Promise<string[]> {
  try {
    return (await api.get(`/recruitment/vacancies/get-available-for/${vacancyId}`)).data;
  } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("No answer from server");
    }

    switch(error.response.status) {
      case 500:
        throw new Error("Error on the server, retry again later");
      default:
        throw new Error("Unknown error");
    }
  }
}

export async function createVacancy(vacancy: Vacancy) : Promise<string> {
  try {
    return (await api.post("/recruitment/vacancies/add", vacancy))
  } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("No answer from server");
    }

    switch(error.response.status) {
      case 500:
        throw new Error("Error on the server, retry again later");
      default:
        throw new Error("Unknown error");
    }
  }
}