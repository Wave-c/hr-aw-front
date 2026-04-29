import { AxiosError } from "axios";
import type { Application } from "../types/Application";
import api from "./axios";

export async function getApplicationById(applicationId: string) {
	try {
    return (await api.get<Application>(`/recruitment/applications/${applicationId}`)).data;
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

export async function apply(applicationId: string) {
  try {
    return (await api.post("/recruitment/applications/apply", { applicationId })).data;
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

export async function reject(applicationId: string) {
  try {
    return (await api.post("/recruitment/applications/reject", { applicationId })).data;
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