
import api from "./api";

import {
    CreateSessionRequest,
    SessionResponse,
} from "@/types/session";

// Create a private session
export const createSession = async (
    data: CreateSessionRequest
): Promise<SessionResponse> => {

    const response = await api.post<SessionResponse>(
        "/api/sessions",
        data
    );

    return response.data;
};

// Get logged-in user's sessions
export const getMySessions = async (): Promise<SessionResponse[]> => {

    const response = await api.get<SessionResponse[]>(
        "/api/sessions"
    );

    return response.data;
};

// Get session details
export const getSessionById = async (
    id: number
): Promise<SessionResponse> => {

    const response = await api.get<SessionResponse>(
        `/api/sessions/${id}`
    );

    return response.data;
};

// Join private session
export const joinSession = async (
    id: number
): Promise<SessionResponse> => {

    const response = await api.post<SessionResponse>(
        `/api/sessions/${id}/join`
    );

    return response.data;
};

// End private session
export const endSession = async (
    id: number
): Promise<SessionResponse> => {

    const response = await api.post<SessionResponse>(
        `/api/sessions/${id}/end`
    );

    return response.data;
};