import Link from "next/link";

interface ErrorPageProps {
  code: string;
  title: string;
  description: string;
}

export default function ErrorPage({
  code,
  title,
  description,
}: ErrorPageProps) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-xl text-center">

        <p className="text-8xl font-black tracking-tight text-black">
          {code}
        </p>

        <h1 className="mt-6 text-4xl font-bold text-black">
          {title}
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          {description}
        </p>

        <div className="mt-10 flex justify-center gap-4">

          <Link
            href="/dashboard"
            className="rounded-xl bg-black px-6 py-3 text-white hover:bg-gray-900 transition"
          >
            Go to Dashboard
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-gray-300 px-6 py-3 hover:bg-gray-100 transition"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
}