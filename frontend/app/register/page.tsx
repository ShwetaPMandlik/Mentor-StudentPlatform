
"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("STUDENT");

    function handleRegister(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        // Dummy registration only.
        alert(`Demo registration successful!\nName: ${name}\nRole: ${role}`);
        window.location.href = "/dashboard";
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="text-center text-3xl font-bold text-blue-700">
                    Create Account
                </h1>

                <p className="mb-8 mt-2 text-center text-slate-500">
                    Join MentorConnect today
                </p>

                <form onSubmit={handleRegister} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium">Full Name</label>
                        <input
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full rounded-lg border border-slate-300 p-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full rounded-lg border border-slate-300 p-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Password</label>
                        <input
                            type="password"
                            minLength={8}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimum 8 characters"
                            className="w-full rounded-lg border border-slate-300 p-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Register As
                        </label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 bg-white p-3"
                        >
                            <option value="STUDENT">Student</option>
                            <option value="MENTOR">Mentor</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Register
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600">
                    Already registered?{" "}
                    <Link href="/login" className="font-semibold text-blue-600">
                        Login
                    </Link>
                </p>
            </div>
        </main>
    );
}
