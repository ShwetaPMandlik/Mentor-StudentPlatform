
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

import {
    createSession,
    getMySessions,
    joinSession,
    endSession,
} from "@/services/sessionService";

import {
    SessionResponse,
} from "@/types/session";

export default function MentorDashboard() {

    const router = useRouter();
    const { user, logout } = useAuth();

    const [sessions, setSessions] = useState<SessionResponse[]>([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [studentEmail, setStudentEmail] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!user) {
            router.replace("/login");
            return;
        }

        if (user.role !== "MENTOR") {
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
            setError("Unable to load sessions.");
        }
    };

    const handleCreateSession = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            await createSession({
                title,
                description,
                studentEmail,
            });

            setTitle("");
            setDescription("");
            setStudentEmail("");

            await loadSessions();

            alert("Private session created successfully!");

        } catch (err: any) {

            setError(
                err.response?.data?.detail ||
                err.response?.data?.message ||
                "Unable to create session."
            );

        } finally {
            setLoading(false);
        }
    };

    const handleJoin = async (id: number) => {

        try {
            await joinSession(id);
            router.push(`/sessions/${id}`);
        } catch {
            setError("Unable to join this session.");
        }
    };

    const handleEnd = async (id: number) => {

        if (!window.confirm("Are you sure you want to end this session?")) {
            return;
        }

        try {
            await endSession(id);
            await loadSessions();
        } catch {
            setError("Unable to end session.");
        }
    };

    const handleLogout = () => {
        logout();
        router.replace("/login");
    };

    if (!user || user.role !== "MENTOR") {
        return <p className="p-8">Loading...</p>;
    }

    return (
        <main className="min-h-screen bg-gray-100 p-6">

            <div className="mx-auto max-w-6xl">

                <header className="mb-8 flex items-center justify-between">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Mentor Dashboard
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

                {/* Create Session */}

                <section className="mb-10 rounded-xl bg-white p-6 shadow">

                    <h2 className="mb-5 text-2xl font-semibold">
                        Create Private Session
                    </h2>

                    <form
                        onSubmit={handleCreateSession}
                        className="space-y-4"
                    >

                        <input
                            type="text"
                            placeholder="Session Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            maxLength={150}
                            className="w-full rounded-lg border p-3 text-gray-900"
                        />

                        <textarea
                            placeholder="Session Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            maxLength={1000}
                            className="w-full rounded-lg border p-3 text-gray-900"
                        />

                        <input
                            type="email"
                            placeholder="Assigned Student Email"
                            value={studentEmail}
                            onChange={(e) => setStudentEmail(e.target.value)}
                            required
                            className="w-full rounded-lg border p-3 text-gray-900"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white disabled:opacity-50"
                        >
                            {loading ? "Creating..." : "Create Session"}
                        </button>

                    </form>

                </section>

                {/* Session List */}

                <section>

                    <h2 className="mb-5 text-2xl font-semibold">
                        My Sessions
                    </h2>

                    <div className="grid gap-5 md:grid-cols-2">

                        {sessions.map((session) => (

                            <div
                                key={session.id}
                                className="rounded-xl bg-white p-6 shadow"
                            >

                                <h3 className="text-xl font-bold text-gray-800">
                                    {session.title}
                                </h3>

                                <p className="mt-2 text-gray-600">
                                    {session.description}
                                </p>

                                <p className="mt-3 text-sm text-gray-600">
                                    Student: {session.studentName}
                                </p>

                                <p className="mt-2 text-sm text-gray-600">
                                    Email: {session.studentEmail}
                                </p>

                                <p className="mt-3 text-sm font-semibold">
                                    Room ID: {session.roomId}
                                </p>

                                <p className="mt-2 text-sm">
                                    Status: {session.status}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-3">

                                    {session.status !== "ENDED" && (
                                        <button
                                            onClick={() => handleJoin(session.id)}
                                            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                                        >
                                            Join Session
                                        </button>
                                    )}

                                    {session.status !== "ENDED" && (
                                        <button
                                            onClick={() => handleEnd(session.id)}
                                            className="rounded-lg bg-red-600 px-4 py-2 text-white"
                                        >
                                            End Session
                                        </button>
                                    )}

                                    <button
                                        onClick={() =>
                                            navigator.clipboard.writeText(session.roomId)
                                        }
                                        className="rounded-lg border px-4 py-2"
                                    >
                                        Copy Room ID
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    {sessions.length === 0 && (
                        <p className="rounded-lg bg-white p-6 text-gray-500">
                            No sessions created yet.
                        </p>
                    )}

                </section>

            </div>

        </main>
    );
}