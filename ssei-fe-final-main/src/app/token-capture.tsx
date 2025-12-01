"use client";
import { useEffect } from "react";
import { useAuthStore } from "../utils/auth";
import { getSiteInfo } from "api/exam";

export default function TokenCapture() {
    async function loginWithToken(token:string) {
        useAuthStore.getState().login(token);
        const info = await getSiteInfo(token);
        useAuthStore.getState().setSiteInfo(info);
    }
    useEffect(() => {
        if (typeof window === "undefined") return;
        const searchParams = new URLSearchParams(window.location.search);
        const token = searchParams.get('token')
        if (token) {
            loginWithToken(token)
            searchParams.delete('token')
            const newQuery = searchParams.toString();
            const newUrl = `${window.location.pathname}${newQuery ? `?${newQuery}` : ""}${window.location.hash || ""}`;
            window.history.replaceState(null, "", newUrl);
        }
    }, []);
    return null;
}