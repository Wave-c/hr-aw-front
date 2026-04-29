import { AxiosError } from "axios";
import type { ProfileSearchDto } from "../types/ProfileSearchDto";
import type { ProfileDto } from "../types/ProfileDto";
import api from "./axios";

export async function getMyProfile(): Promise<ProfileDto> {
  try {
    return (await api.get("/profile/profiles/me")).data;
  } catch (err) {
    const error = err as AxiosError;

    if(!error.response) {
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

export async function getProfileById(id: string) : Promise<ProfileDto> {
  try {
    return (await api.get(`/profile/profiles/by-id/${id}`)).data;
  } catch (err) {
    const error = err as AxiosError;

    if(!error.response) {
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

export async function patchMyProfile(profile: ProfileDto): Promise<void> {
  try {
    return (await api.patch("/profile/profiles/me", profile));
  } catch (err) {
    const error = err as AxiosError;

    if(!error.response) {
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

export async function searchProfiles(query: string): Promise<ProfileSearchDto[]> {
  try {
    return (await api.get("/profile/search/by-name", {
      params: { "query" : query }
    })).data;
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