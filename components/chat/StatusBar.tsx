interface StatusBarProps {
  status: string;
}

export default function StatusBar({ status }: StatusBarProps) {
  const getStatusConfig = () => {
    switch (status) {
      case "matched":
        return {
          color: "bg-green-500",
          text: "Stranger Connected",
        };

      case "waiting":
        return {
          color: "bg-yellow-500",
          text: "Waiting for Stranger...",
        };

      default:
        return {
          color: "bg-red-500",
          text: "Connecting...",
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="flex items-center gap-3 border-b px-4 py-3">
      <div className={`h-3 w-3 rounded-full ${config.color}`} />

      <span className="font-medium">{config.text}</span>
    </div>
  );
}
