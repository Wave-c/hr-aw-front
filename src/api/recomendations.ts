import { AxiosError } from "axios";
import type { RecommendationResult } from "../types/RecommendationResult";
import api from "./axios";

export async function getRecommendations(vacancyId: string | undefined): Promise<RecommendationResult[]> {
    try {
        return (await api.post(`/recommendations/recommendations/${vacancyId}`)).data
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