
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

import {
    getMySessions,
    joinSession,
} from "@/services/sessionService";

import { SessionResponse } from "@/types/session";

export default function StudentDashboard() {

    const router = useRouter();
    const { user, logout } = useAuth();

    const [sessions, setSessions] = useState<SessionResponse[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!user) {
            router.replace("/login");
            return;
        }

        if (user.role !== "STUDENT") {
            router.replace("/login");
            return;
        }

        loadSessions();

    }, [user, router]);

    const loadSessions = async () => {

        try {
            const data = await getMySessions();
            setSessions(data);
        } catch {
            setError("Unable to load your sessions.");
        }
    };

    const handleJoin = async (id: number) => {

        try {
            await joinSession(id);
            router.push(`/sessions/${id}`);
        } catch (err: any) {
            setError(
                err.response?.data?.detail ||
                "Unable to join session."
            );
        }
    };

    const handleLogout = () => {
        logout();
        router.replace("/login");
    };

    if (!user || user.role !== "STUDENT") {
        return <p className="p-8">Loading...</p>;
    }

    return (
        <main className="min-h-screen bg-gray-100 p-6">

            <div className="mx-auto max-w-6xl">

                <header className="mb-8 flex items-center justify-between">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Student Dashboard
                        </h1>

                        <p className="mt-1 text-gray-600">
                            Welcome, {user.name}
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-red-600 px-5 py-2 text-white"
                    >
                        Logout
                    </button>

                </header>

                {error && (
                    <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
                        {error}
                    </p>
                )}

                <section>

                    <h2 className="mb-5 text-2xl font-semibold">
                        My Mentor Sessions
                    </h2>

                    <div className="grid gap-5 md:grid-cols-2">

                        {sessions.map((session) => (

                            <div
                                key={session.id}
                                className="rounded-xl bg-white p-6 shadow"
                            >

                                <h3 className="text-xl font-bold">
                                    {session.title}
                                </h3>

                                <p className="mt-2 text-gray-600">
                                    {session.description}
                                </p>

                                <p className="mt-3 text-sm text-gray-600">
                                    Mentor: {session.mentorName}
                                </p>

                                <p className="mt-2 text-sm">
                                    Room ID: {session.roomId}
                                </p>

                                <p className="mt-2 text-sm">
                                    Status: {session.status}
                                </p>

                                <p className="mt-2 text-sm text-gray-500">
                                    Created: {new Date(
                                    session.createdAt
                                ).toLocaleString()}
                                </p>

                                {session.status !== "ENDED" && (

                                    <button
                                        onClick={() => handleJoin(session.id)}
                                        className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-white"
                                    >
                                        Join Private Session
                                    </button>

                                )}

                                {session.status === "ENDED" && (
                                    <p className="mt-5 font-medium text-red-600">
                                        This session has ended.
                                    </p>
                                )}

                            </div>

                        ))}

                    </div>

                    {sessions.length === 0 && (
                        <p className="rounded-lg bg-white p-6 text-gray-500">
                            No sessions have been assigned to you yet.
                        </p>
                    )}

                </section>

            </div>

        </main>
    );
}