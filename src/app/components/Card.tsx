    // components/ui/card.tsx
    export function Card({ children }: { children: React.ReactNode }) {
    return <div className="bg-slate-800 rounded-2xl shadow-lg border border-slate-700">{children}</div>;
    }

    export function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <div className={`p-6 ${className}`}>{children}</div>;
    }