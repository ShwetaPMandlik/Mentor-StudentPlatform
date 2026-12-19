
export type UserRole = "STUDENT" | "MENTOR";

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    role: UserRole;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    userId: number;
    name: string;
    role: UserRole;
}

export interface AuthUser {
    userId: number;
    name: string;
    email: string;
    role: UserRole;
}
