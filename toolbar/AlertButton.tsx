interface AlertButtonProps {
  message: string;
  children: React.ReactNode;
}

export default function AlertButton({ message, children }: AlertButtonProps) {
  return (
    <button
      onClick={() => alert(message)}
      className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-600 transition-colors"
    >
      {children}
    </button>
  );
}