import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white text-center px-4">
      {/* 404 Title */}
      <h1 className="text-8xl font-extrabold tracking-widest">404</h1>

      {/* Subtitle */}
      <p className="mt-4 text-2xl font-semibold text-gray-300">
        Oops! Page Not Found
      </p>

      {/* Small Description */}
      <p className="mt-2 text-gray-400 max-w-md">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>

      {/* Back Home Button */}
      <div className="mt-6">
        <Link
          href="/"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md text-lg font-medium transition-all duration-200"
        >
          Go Back Home
        </Link>
      </div>

      {/* Decorative effect */}
      <div className="absolute bottom-10 flex gap-3 opacity-30">
        <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></span>
        <span className="w-3 h-3 bg-green-500 rounded-full animate-bounce delay-150"></span>
        <span className="w-3 h-3 bg-pink-500 rounded-full animate-bounce delay-300"></span>
      </div>
    </div>
  );
}
