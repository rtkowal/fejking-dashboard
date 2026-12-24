/** A part of the score, 0-100. */
export default function ScoreBar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <div className={`h-1.5 bg-slate-200 rounded-full overflow-hidden ${className}`}>
      <div className="h-full rounded-full bg-accent" style={{ width: `${value}%` }} />
    </div>
  );
}
