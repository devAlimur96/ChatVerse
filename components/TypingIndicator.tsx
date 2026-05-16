export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 rounded-3xl bg-slate-100 px-4 py-2 text-sm text-slate-600 shadow-sm">
      <div className="flex items-center gap-1">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-500" />
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-500 delay-75" />
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-500 delay-150" />
      </div>
      Someone is typing...
    </div>
  );
}
