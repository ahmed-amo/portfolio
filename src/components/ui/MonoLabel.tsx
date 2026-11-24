export default function MonoLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${className}`}>
      {children}
    </span>
  );
}
