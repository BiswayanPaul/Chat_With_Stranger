interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled,
}: ChatInputProps) {
  return (
    <div className="flex gap-2 border-t p-4">
      <input
        type="text"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSend();
          }
        }}
        placeholder={
          disabled ? "Waiting for a stranger..." : "Type a message..."
        }
        className="
          flex-1
          rounded-lg
          border
          px-4
          py-2
          outline-none
          focus:ring-2
        focus:ring-blue-500
        "
      />

      <button
        disabled={disabled}
        onClick={onSend}
        className="
          rounded-lg
          bg-blue-600
          px-4
          py-2
          text-white
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        Send
      </button>
    </div>
  );
}
