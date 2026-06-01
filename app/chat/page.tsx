import type { Metadata } from "next";
import ChatClient from "./chatClient";

// ✅ Works because this file has no "use client" — it's a Server Component
export const metadata: Metadata = {
  title: "Chat",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ChatPage() {
  return <ChatClient />;
}
