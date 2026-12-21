
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";
import { getSessionById } from "@/services/sessionService";

import { SessionResponse } from "@/types/session";
import ChatBox from "@/components/chat/ChatBox";


function PrivateSessionContent() {

    const params = useParams();
    const router = useRouter();

    const { user } = useAuth();

    const [session, setSession] =
        useState<SessionResponse | null>(null);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!user) {
            router.replace("/login");
            return;
        }

        const loadSession = async () => {

            try {

                const data = await getSessionById(
                    Number(params.id)
                );

                setSession(data);

            } catch {
                setError(
                    "You are not authorized to access this private session."
                );

            } finally {
                setLoading(false);
            }
        };

        loadSession();

    }, [user, params.id, router]);

    if (!user || loading) {
        return <p className="p-8">Loading session...</p>;
    }

    if (error || !session) {
        return (
            <main className="p-8">
                <p className="text-red-600">
                    {error || "Session not found"}
                </p>

                <button
                    onClick={() => router.back()}
                    className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
                >
                    Go Back
                </button>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-950 p-6 text-white">

            <div className="mx-auto max-w-6xl">

                <header className="mb-8">

                    <h1 className="text-3xl font-bold">
                        {session.title}
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Private Mentor–Student Session
                    </p>

                </header>

                <div className="grid gap-6 md:grid-cols-3">

                    <section className="rounded-xl bg-gray-800 p-5">

                        <h2 className="font-semibold">
                            Session Information
                        </h2>

                        <p className="mt-4 text-gray-300">
                            Room: {session.roomId}
                        </p>

                        <p className="mt-3 text-gray-300">
                            Status: {session.status}
                        </p>

                    </section>

                    <section className="rounded-xl bg-gray-800 p-5">

                        <h2 className="font-semibold">
                            Mentor
                        </h2>

                        <p className="mt-4 text-gray-300">
                            {session.mentorName}
                        </p>

                    </section>

                    <section className="rounded-xl bg-gray-800 p-5">

                        <h2 className="font-semibold">
                            Student
                        </h2>

                        <p className="mt-4 text-gray-300">
                            {session.studentName}
                        </p>

                    </section>

                </div>

                <section className="mt-8 rounded-xl border border-gray-700 bg-gray-900 p-8">

                    <h2 className="text-xl font-semibold">
                        Private Meeting Room
                    </h2>


                        <ChatBox
                            roomId={String(session.roomId)}
                            senderId={String(user.userId)}
                            senderName={user.name}
                        />


                    <p className="mt-3 text-gray-400">
                        Your session is authenticated and your participant
                        access has been verified.
                    </p>

                    <div className="mt-8 grid gap-4 md:grid-cols-3">

                        <div className="rounded-lg bg-gray-800 p-6 text-center">
                            <h3 className="font-semibold">Video Call</h3>
                            <p className="mt-2 text-sm text-gray-400">
                                WebRTC integration pending
                            </p>
                        </div>

                        <div className="rounded-lg bg-gray-800 p-6 text-center">
                            <h3 className="font-semibold">Live Chat</h3>
                            <p className="mt-2 text-sm text-gray-400">
                                Real-time mentor and student messaging
                            </p>
                        </div>

                        <div className="rounded-lg bg-gray-800 p-6 text-center">
                            <h3 className="font-semibold">
                                Collaborative Editor
                            </h3>
                            <p className="mt-2 text-sm text-gray-400">
                                Monaco Editor integration pending
                            </p>
                        </div>

                    </div>

                </section>

                <button
                    onClick={() => router.back()}
                    className="mt-6 rounded-lg bg-blue-600 px-6 py-3"
                >
                    Back to Dashboard
                </button>

            </div>

        </main>
    );
}
// @ts-ignore
export default function PrivateSessionPage() {

    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-gray-950 p-8 text-white">
                    Loading private session...
                </div>
            }
        >
            <PrivateSessionContent />
        </Suspense>
    );
}