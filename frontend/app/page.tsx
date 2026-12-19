
import Link from "next/link";

export default function HomePage() {

  return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8">

        <h1 className="text-4xl font-bold text-gray-800">
          Mentor Student Platform
        </h1>

        <p className="mt-4 text-gray-600">
          Connect with mentors. Learn. Grow.
        </p>

        <div className="mt-8 flex gap-4">

          <Link
              href="/login"
              className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            Login
          </Link>

          <Link
              href="/register"
              className="rounded-lg bg-green-600 px-6 py-3 text-white"
          >
            Register
          </Link>

        </div>

      </main>
  );
}
