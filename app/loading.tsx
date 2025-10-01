export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="animate-pulse space-y-4 text-center">
        <div className="h-12 w-12 bg-accent rounded-full mx-auto animate-bounce"></div>
        <div className="h-4 bg-surface rounded w-48 mx-auto"></div>
      </div>
    </div>
  );
}
