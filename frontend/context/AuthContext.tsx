
"use client";

import {
    createContext,
    useContext,
    useState,
    ReactNode,
} from "react";

import { AuthUser } from "@/types/auth";
import { logoutUser } from "@/services/authService";

interface AuthContextType {
    user: AuthUser | null;
    login: (user: AuthUser) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

export function AuthProvider({
                                 children,
                             }: {
    children: ReactNode;
}) {

    const [user, setUser] = useState<AuthUser | null>(null);

    const login = (user: AuthUser) => {
        setUser(user);
    };

    const logout = () => {
        logoutUser();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}
