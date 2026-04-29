import { AxiosError } from "axios";
import api from "./axios";

export async function login(username: string, password: string) : Promise<void>  {
    try {
        return api.post("/user/auth/login", { "username": username, "password": password})
    } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("Нет ответа от сервера");
    }

    switch (error.response.status) {
      case 400:
        throw new Error("Неверный токен регистрации");
      case 401:
        throw new Error("Неверный username или пароль");
      case 500:
        throw new Error("Ошибка на сервере, попробуйте позже");
      default:
        throw new Error("Неизвестная ошибка");
    }
  }
}

export async function register(username: string, password: string) : Promise<void> {
    try {
        return api.post("/user/auth/registration", { "username": username, "password": password})
    } catch (err) {
    const error = err as AxiosError;

    if (!error.response) {
      throw new Error("Нет ответа от сервера");
    }

    switch (error.response.status) {
      case 400:
        throw new Error("Неверный токен регистрации");
      case 401:
        throw new Error("Неверный username или пароль");
      case 500:
        throw new Error("Ошибка на сервере, попробуйте позже");
      default:
        throw new Error("Неизвестная ошибка");
    }
  }
}

export async function logout(): Promise<void> {
  await api.post("/user/auth/logout");
}