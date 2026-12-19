
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

export default function StudentDashboard() {

    const router = useRouter();
    const { user, logout } = useAuth();

    useEffect(() => {

        if (!user) {
            router.replace("/login");
            return;
        }

        if (user.role !== "STUDENT") {
            router.replace("/login");
        }

    }, [user, router]);

    if (!user || user.role !== "STUDENT") {
        return <p className="p-8">Loading...</p>;
    }

    const handleLogout = () => {
        logout();
        router.replace("/login");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="mx-auto max-w-5xl">

                <div className="flex items-center justify-between">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Student Dashboard
                    </h1>

                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-red-600 px-5 py-2 text-white"
                    >
                        Logout
                    </button>

                </div>

                <div className="mt-8 rounded-xl bg-white p-8 shadow">

                    <h2 className="text-2xl font-semibold">
                        Welcome, {user.name}!
                    </h2>

                    <p className="mt-3 text-gray-600">
                        You are successfully logged in as a Student.
                    </p>

                    <p className="mt-2 text-gray-600">
                        Email: {user.email}
                    </p>

                    <p className="mt-2 text-gray-600">
                        Role: {user.role}
                    </p>

                </div>

            </div>
        </div>
    );
}
