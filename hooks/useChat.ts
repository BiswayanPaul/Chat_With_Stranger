"use client";

import { useEffect, useState } from "react";
import { socket } from "@/lib/socket/client";
import { SOCKET_EVENTS } from "@/lib/socket/events";
import { Message } from "@/types/message";

export function useChat() {
  const [status, setStatus] = useState("connecting");
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = (text: string) => {
    if (status !== "matched" || !text.trim()) return;
    socket.emit(SOCKET_EVENTS.MESSAGE, text);
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, sender: "me", timestamp: Date.now() },
    ]);
  };

  const nextStranger = () => {
    socket.emit(SOCKET_EVENTS.NEXT);
  };

  useEffect(() => {
    socket.connect();

    const onMessage = (message: string) => {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          text: message,
          sender: "stranger",
          timestamp: Date.now(),
        },
      ]);
    };

    const onWaiting = () => {
      setStatus("waiting");
    };

    const onMatched = () => {
      setStatus("matched");
      setMessages([]); // clear old chat on every new match
    };

    const onPartnerLeft = () => {
      setStatus("waiting");
      setMessages([]);
    };

    socket.on(SOCKET_EVENTS.MESSAGE, onMessage);
    socket.on(SOCKET_EVENTS.WAITING, onWaiting);
    socket.on(SOCKET_EVENTS.MATCHED, onMatched);
    socket.on(SOCKET_EVENTS.PARTNER_LEFT, onPartnerLeft);

    return () => {
      // Clean up all listeners — prevents duplicates on re-mount (React StrictMode)
      // and is the root cause fix for NEXT firing twice
      socket.off(SOCKET_EVENTS.MESSAGE, onMessage);
      socket.off(SOCKET_EVENTS.WAITING, onWaiting);
      socket.off(SOCKET_EVENTS.MATCHED, onMatched);
      socket.off(SOCKET_EVENTS.PARTNER_LEFT, onPartnerLeft);
      socket.disconnect();
    };
  }, []);

  return {
    status,
    messages,
    sendMessage,
    nextStranger,
  };
}
