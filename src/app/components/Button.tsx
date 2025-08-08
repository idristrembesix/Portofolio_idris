// components/ui/button.tsx
export function Button({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button className={`bg-blue-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-xl font-semibold transition ${className}`}>
      {children}
    </button>
  );
}