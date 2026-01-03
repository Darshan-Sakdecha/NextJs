import Link from "next/link";
import "../globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-red-900"
        >
          MyApp
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-red-600 hover:text-gray-900 transition"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-gray-600 hover:text-red-900 transition"
          >
            About
          </Link>
          <Link
            href="/product"
            className="text-gray-600 hover:text-red-900 transition"
          >
            Product
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-red-700 hover:text-red-900"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-red-800 transition"
          >
            Sign up
          </Link>
        </div>

      </div>
        {children}

  <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
    
    {/* Left */}
    <p className="text-sm text-gray-500">
      © {new Date().getFullYear()} MyApp. All rights reserved.
    </p>

    {/* Center links */}
    <nav className="flex gap-6">
      <a
        href="/privacy"
        className="text-sm text-gray-500 hover:text-gray-900 transition"
      >
        Privacy
      </a>
      <a
        href="/terms"
        className="text-sm text-gray-500 hover:text-gray-900 transition"
      >
        Terms
      </a>
      <a
        href="/contact"
        className="text-sm text-gray-500 hover:text-gray-900 transition"
      >
        Contact
      </a>
    </nav>

    {/* Right */}
    <div className="flex gap-4">
      <a
        href="#"
        className="text-gray-500 hover:text-gray-900 transition"
      >
        Twitter
      </a>
      <a
        href="#"
        className="text-gray-500 hover:text-gray-900 transition"
      >
        GitHub
      </a>
      <a
        href="#"
        className="text-gray-500 hover:text-gray-900 transition"
      >
        LinkedIn
      </a>
    </div>

  </div>
      </body>
    </html>
  );
}
