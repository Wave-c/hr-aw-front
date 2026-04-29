import type React from "react";
import { logout as apiLogout, login as apiLogin, register as apiRegister } from "../api/auth";
import { makeAutoObservable } from "mobx";

export default class Store
{
    isAuth = false;

    constructor() {
        makeAutoObservable(this);
    }

    public setIsAuth(v: boolean) {
        this.isAuth = v;
    }

    public async login(username: string, password: string, setError: React.Dispatch<React.SetStateAction<string>>) {
        try {
            await apiLogin(username, password);
            this.setIsAuth(true);
        } catch(e) {
            const message = e instanceof Error ? e.message : "Unknown error";
            setError(message);
        }
    }

    public async register(username: string, password: string, setError: React.Dispatch<React.SetStateAction<string>>) {
        try {
            await apiRegister(username, password);
            this.setIsAuth(true);
        } catch(e) {
            const message = e instanceof Error ? e.message : "Unknown error";
            setError(message);
        }
    }

    public async logout() {
        try {
            await apiLogout();
            this.setIsAuth(false);
        } catch (err) {
            console.log("Logout failed!", err);
        }
    }
}