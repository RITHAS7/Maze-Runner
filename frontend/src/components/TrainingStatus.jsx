import { AlertCircle, LoaderCircle } from "lucide-react";

export default function TrainingStatus({ loading, error }) {
  if (!loading && !error) return null;
  const Icon = loading ? LoaderCircle : AlertCircle;
  return (
    <div
      role={loading ? "status" : "alert"}
      className={loading
        ? "mr-notice border-blue-500/30 bg-blue-500/5 text-blue-200"
        : "mr-notice border-red-500/30 bg-red-500/5 text-red-200"}
    >
      <Icon size={18} aria-hidden="true" className={loading ? "motion-safe:animate-spin" : ""} />
      <span>{loading ? "Training your agent…" : error}</span>
    </div>
  );
}
