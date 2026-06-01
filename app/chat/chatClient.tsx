"use client";

import { useState } from "react";
import { useChat } from "@/hooks/useChat";
import StatusBar from "@/components/chat/StatusBar";
import MessageList from "@/components/chat/MessageList";
import ChatInput from "@/components/chat/ChatInput";

export default function ChatClient() {
  const { status, messages, sendMessage, nextStranger } = useChat();
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(text);
    setText("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="flex h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="border-b p-4">
          <h1 className="text-2xl font-bold">Anonymous Chat</h1>
        </div>
        <StatusBar status={status} />
        <MessageList messages={messages} />
        <div className="border-t p-3">
          <button
            onClick={nextStranger}
            className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            Next Stranger
          </button>
        </div>
        <ChatInput
          value={text}
          onChange={setText}
          onSend={handleSend}
          disabled={status !== "matched"}
        />
      </div>
    </div>
  );
}
