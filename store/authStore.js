import { create } from "zustand";

export const useAuthStore = create((set) => ({
    user: null,
    token: null,
    loading: true,

    login: (user, token) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        set({
            user,
            token,
            loading: false,
        });
    },

    logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        set({
            user: null,
            token: null,
            loading: false,
        });
    },

    initializeAuth: () => {
        if (typeof window === "undefined") return;

        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");

        set({
            token,
            user: user ? JSON.parse(user) : null,
            loading: false,
        });
    },
}));