import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Number */}
        <h1 className="text-9xl font-bold text-[#0B2A7A] mb-4">404</h1>
        
        {/* Message */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 bg-[#0B2A7A] text-white rounded-lg font-semibold hover:bg-[#0a2363] transition-colors"
          >
            Go to Home
          </Link>
          <Link
            href="/courses"
            className="px-8 py-3 border-2 border-[#0B2A7A] text-[#0B2A7A] rounded-lg font-semibold hover:bg-[#0B2A7A] hover:text-white transition-colors"
          >
            Browse Courses
          </Link>
        </div>
      </div>
    </div>
  );
}

