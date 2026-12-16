
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Editor from "@monaco-editor/react";
import {
    Video,
    VideoOff,
    Mic,
    MicOff,
    Send,
    PhoneOff,
    Users,
    Code2,
} from "lucide-react";

export default function SessionPage() {
    const params = useParams();
    const router = useRouter();

    const roomId = params.roomId as string;

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        { sender: "Rahul (Mentor)", text: "Welcome! Let's start Java." },
        { sender: "Priya (Student)", text: "Thank you! I am ready." },
    ]);

    const [code, setCode] = useState(
        `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello MentorConnect!");
    }
}`
    );

    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);

    function sendMessage() {
        if (!message.trim()) return;

        setMessages((previous) => [
            ...previous,
            { sender: "You", text: message.trim() },
        ]);

        setMessage("");
    }

    function endSession() {
        const confirmed = window.confirm("Are you sure you want to end this session?");

        if (confirmed) {
            router.push("/dashboard");
        }
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-4">
                <div>
                    <h1 className="text-xl font-bold text-blue-400">
                        MentorConnect
                    </h1>
                    <p className="text-xs text-slate-400">
                        Session ID: {roomId}
                    </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-green-400">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    Demo session
                </div>

                <button
                    onClick={endSession}
                    className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium hover:bg-red-700"
                >
                    <PhoneOff size={16} /> End Session
                </button>
            </header>

            <div className="grid gap-4 p-4 xl:grid-cols-12">

                {/* Video Call Section */}
                <section className="space-y-4 xl:col-span-4">
                    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                        <div className="mb-3 flex items-center gap-2">
                            <Video size={19} className="text-blue-400" />
                            <h2 className="font-semibold">Video Call</h2>
                        </div>

                        <div className="flex aspect-video items-center justify-center rounded-lg bg-slate-800">
                            <div className="text-center">
                                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold">
                                    R
                                </div>
                                <p className="font-medium">Rahul Sharma</p>
                                <p className="text-xs text-slate-400">
                                    Mentor · Camera preview placeholder
                                </p>
                            </div>
                        </div>

                        <div className="mt-3 flex justify-center gap-3">
                            <button
                                onClick={() => setMicOn(!micOn)}
                                className="rounded-full bg-slate-700 p-3 hover:bg-slate-600"
                                aria-label="Toggle microphone"
                            >
                                {micOn ? <Mic /> : <MicOff />}
                            </button>

                            <button
                                onClick={() => setCameraOn(!cameraOn)}
                                className="rounded-full bg-slate-700 p-3 hover:bg-slate-600"
                                aria-label="Toggle camera"
                            >
                                {cameraOn ? <Video /> : <VideoOff />}
                            </button>
                        </div>
                        <p className="mt-2 text-center text-xs text-slate-500">
                            Demo controls only. No actual microphone or camera is connected.
                        </p>
                    </div>

                    {/* Participants */}
                    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                        <h2 className="mb-4 flex items-center gap-2 font-semibold">
                            <Users size={18} /> Participants (2)
                        </h2>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span>Rahul Sharma (Mentor)</span>
                                <span className="text-green-400">Online</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Priya Patil (Student)</span>
                                <span className="text-green-400">Online</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Code Editor */}
                <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 xl:col-span-5">
                    <div className="flex items-center gap-2 border-b border-slate-800 p-4">
                        <Code2 size={19} className="text-blue-400" />
                        <h2 className="font-semibold">Collaborative Code Editor</h2>
                        <span className="ml-auto text-xs text-slate-400">Java</span>
                    </div>

                    <Editor
                        height="550px"
                        language="java"
                        theme="vs-dark"
                        value={code}
                        onChange={(value) => setCode(value || "")}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            automaticLayout: true,
                        }}
                    />

                    <p className="border-t border-slate-800 p-3 text-xs text-slate-400">
                        Local editor demo. Changes are not shared with another participant yet.
                    </p>
                </section>

                {/* Chat Panel */}
                <section className="flex min-h-[500px] flex-col rounded-xl border border-slate-800 bg-slate-900 xl:col-span-3">
                    <h2 className="border-b border-slate-800 p-4 font-semibold">
                        Session Chat
                    </h2>

                    <div className="flex-1 space-y-4 overflow-y-auto p-4">
                        {messages.map((item, index) => (
                            <div key={index} className="rounded-lg bg-slate-800 p-3">
                                <p className="mb-1 text-xs font-semibold text-blue-400">
                                    {item.sender}
                                </p>
                                <p className="break-words text-sm text-slate-200">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            sendMessage();
                        }}
                        className="flex gap-2 border-t border-slate-800 p-3"
                    >
                        <input
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 p-3 text-sm outline-none focus:border-blue-500"
                        />

                        <button
                            type="submit"
                            aria-label="Send message"
                            className="rounded-lg bg-blue-600 p-3 hover:bg-blue-700"
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </section>
            </div>
        </main>
    );
}