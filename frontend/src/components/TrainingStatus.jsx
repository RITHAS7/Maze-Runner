
import {
  Info,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function TrainingStatus({
  loading,
  error,
  results,
}) {
  let Icon = Info;
  let message = "Design a maze and train your agent.";
  let style =
    "border-blue-500/20 bg-blue-500/5 text-blue-300";

  if (loading) {
    Icon = LoaderCircle;
    message = "Training your Q-learning agent...";
  } else if (error) {
    Icon = AlertCircle;
    message = error;
    style =
      "border-red-500/20 bg-red-500/5 text-red-300";
  } else if (results) {
    if (results.reached_goal) {
      Icon = CheckCircle2;
      message =
        `Training complete! Agent reached the goal in ${results.steps} steps.`;

      style =
        "border-emerald-500/20 bg-emerald-500/5 text-emerald-300";
    } else {
      Icon = AlertCircle;
      message =
        "Training complete, but the agent did not reach the goal. Try adjusting the hyperparameters.";

      style =
        "border-amber-500/20 bg-amber-500/5 text-amber-300";
    }
  }

  return (
    <div
      role="status"
      className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm ${style}`}
    >
      <Icon
        size={18}
        className={`shrink-0 ${loading ? "animate-spin" : ""}`}
      />

      <span>{message}</span>
    </div>
  );
}
