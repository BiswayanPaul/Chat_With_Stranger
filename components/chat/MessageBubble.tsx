import { Message } from "@/types/message";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isMe = message.sender === "me";

  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
      <div
        className={`
          max-w-[70%]
          shadow-sm
          rounded-2xl
          px-4
          py-2
          text-sm
          wrap-break-word
          ${isMe ? "bg-blue-600 text-white" : "bg-gray-200 text-black"}
        `}
      >
        {message.text}
      </div>
    </div>
  );
}
