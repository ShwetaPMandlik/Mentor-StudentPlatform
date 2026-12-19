
import api, { setAccessToken } from "./api";

import {
    RegisterRequest,
    LoginRequest,
    AuthResponse,
} from "@/types/auth";

// Register student or mentor
export const registerUser = async (
    data: RegisterRequest
) => {
    const response = await api.post(
        "/api/auth/register",
        data
    );

    return response.data;
};

// Login user
export const loginUser = async (
    data: LoginRequest
): Promise<AuthResponse> => {

    const response = await api.post<AuthResponse>(
        "/api/auth/login",
        data
    );

    // Keep access token in memory
    setAccessToken(response.data.token);

    return response.data;
};

// Logout user
export const logoutUser = () => {
    setAccessToken(null);
};
