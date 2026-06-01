import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          Anonymous Chat
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm hover:text-blue-600">
            Home
          </Link>

          <Link href="/about" className="text-sm hover:text-blue-600">
            About
          </Link>

          <Link href="/faq" className="text-sm hover:text-blue-600">
            FAQ
          </Link>

          <Link href="/privacy" className="text-sm hover:text-blue-600">
            Privacy
          </Link>

          <Link
            href="/chat"
            className="
              rounded-lg
              bg-blue-600
              px-4
              py-2
              text-sm
              text-white
              hover:bg-blue-700
            "
          >
            Start Chatting
          </Link>
        </nav>
      </div>
    </header>
  );
}
