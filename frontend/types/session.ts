
export type SessionStatus =
    | "SCHEDULED"
    | "ACTIVE"
    | "ENDED";

export interface CreateSessionRequest {
    title: string;
    description: string;
    studentEmail: string;
}

export interface SessionResponse {
    id: number;
    roomId: string;
    title: string;
    description: string;

    mentorId: number;
    mentorName: string;

    studentId: number;
    studentName: string;
    studentEmail: string;

    status: SessionStatus;

    createdAt: string;
    startedAt: string | null;
    endedAt: string | null;
}
