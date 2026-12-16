
"use client";

import Link from "next/link";
import { useState } from "react";
import {
    CalendarDays,
    Clock,
    Video,
    Plus,
    LogOut,
    Code2,
} from "lucide-react";

const sessions = [
    {
        id: "ROOM101",
        title: "Java Spring Boot Mentoring",
        mentor: "Rahul Sharma",
        student: "Priya Patil",
        date: "December 18, 2026",
        time: "10:00 AM",
        status: "Upcoming",
    },
    {
        id: "ROOM102",
        title: "React and Next.js Basics",
        mentor: "Amit Verma",
        student: "Sneha Joshi",
        date: "December 20, 2026",
        time: "2:00 PM",
        status: "Upcoming",
    },
];

export default function DashboardPage() {
    const [roomId, setRoomId] = useState("");

    function createSession() {
        const newRoomId = `ROOM${Math.floor(1000 + Math.random() * 9000)}`;
        window.location.href = `/session/${newRoomId}`;
    }

    function joinSession() {
        if (!roomId.trim()) {
            alert("Please enter a session ID");
            return;
        }

        window.location.href = `/session/${encodeURIComponent(roomId.trim())}`;
    }

    return (
        <main className="min-h-screen bg-slate-100">
            <header className="flex items-center justify-between bg-white px-6 py-5 shadow-sm">
                <h1 className="text-2xl font-bold text-blue-700">
                    MentorConnect
                </h1>
                <Link
                    href="/login"
                    className="flex items-center gap-2 text-slate-600 hover:text-red-600"
                >
                    <LogOut size={18} /> Logout
                </Link>
            </header>

            <div className="mx-auto max-w-6xl px-6 py-10">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-800">
                        Welcome, Priya!
                    </h2>
                    <p className="mt-2 text-slate-500">
                        Student Dashboard · Manage your mentoring sessions.
                    </p>
                </div>

                <div className="mb-8 grid gap-5 md:grid-cols-2">
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <div className="mb-3 flex items-center gap-3 text-blue-600">
                            <Plus size={24} />
                            <h3 className="text-xl font-semibold">Create Session</h3>
                        </div>
                        <p className="mb-5 text-sm text-slate-500">
                            Start a new private mentoring session.
                        </p>
                        <button
                            onClick={createSession}
                            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
                        >
                            Create New Session
                        </button>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <div className="mb-3 flex items-center gap-3 text-green-600">
                            <Video size={24} />
                            <h3 className="text-xl font-semibold">Join Session</h3>
                        </div>
                        <p className="mb-4 text-sm text-slate-500">
                            Enter the room ID shared by your mentor.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <input
                                value={roomId}
                                onChange={(e) => setRoomId(e.target.value)}
                                placeholder="Example: ROOM101"
                                className="min-w-0 flex-1 rounded-lg border p-3"
                            />
                            <button
                                onClick={joinSession}
                                className="rounded-lg bg-green-600 px-5 py-3 text-white hover:bg-green-700"
                            >
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <section>
                    <h3 className="mb-5 text-2xl font-bold text-slate-800">
                        Upcoming Sessions
                    </h3>

                    <div className="grid gap-5 md:grid-cols-2">
                        {sessions.map((session) => (
                            <div
                                key={session.id}
                                className="rounded-xl bg-white p-6 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <h4 className="text-lg font-semibold text-slate-800">
                                        {session.title}
                                    </h4>
                                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    {session.status}
                  </span>
                                </div>

                                <p className="mt-3 text-sm text-slate-600">
                                    Mentor: {session.mentor}
                                </p>
                                <p className="mt-1 text-sm text-slate-600">
                                    Student: {session.student}
                                </p>

                                <div className="my-4 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} /> {session.date}
                  </span>
                                    <span className="flex items-center gap-2">
                    <Clock size={16} /> {session.time}
                  </span>
                                </div>

                                <p className="mb-4 text-xs text-slate-400">
                                    Room ID: {session.id}
                                </p>

                                <Link
                                    href={`/session/${session.id}`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                                >
                                    <Video size={16} /> Join Session
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}