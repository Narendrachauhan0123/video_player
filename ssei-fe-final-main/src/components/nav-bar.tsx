import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex justify-between items-center px-6 py-4 shadow-sm">
      <div className="text-xl font-bold">Logo</div>
      <nav className="hidden md:flex gap-6 text-sm">
        <Link href="/">Home</Link>
        <Link href="/about-us">About Us</Link>
        <Link href="/courses">Courses Offered</Link>
        {/* <Link href="/resources">Resources</Link> */}
      </nav>
      <div className="flex items-center gap-4">
        <Link
          href="/pricing"
          className="bg-black text-white px-4 py-2 text-sm rounded"
        >
          Enroll
        </Link>
      </div>
    </header>
  );
}
