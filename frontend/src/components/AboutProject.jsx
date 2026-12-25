
import {
  BookOpen,
  BrainCircuit,
  Code2,
  Layers,
} from "lucide-react";

export default function AboutProject() {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 flex items-center gap-2">
        <BookOpen
          size={20}
          className="text-blue-400"
        />

        <h2 className="text-lg font-semibold">
          About Maze Runner
        </h2>
      </div>

      <p className="text-sm leading-relaxed text-slate-400">
        Maze Runner is an interactive reinforcement
        learning playground where an agent learns to
        navigate a maze through trial and error using
        tabular Q-learning.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: BrainCircuit,
            title: "Reinforcement Learning",
            description:
              "An agent learns from rewards and penalties without being given the correct path.",
          },
          {
            icon: Layers,
            title: "Tabular Q-learning",
            description:
              "A Q-table stores estimated discounted returns for every state-action pair.",
          },
          {
            icon: Code2,
            title: "Built from Scratch",
            description:
              "The learning algorithm is implemented using Python and NumPy without an RL framework.",
          },
        ].map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-lg border border-slate-800 bg-slate-950/40 p-4"
          >
            <Icon
              size={22}
              className="mb-3 text-purple-400"
            />

            <h3 className="mb-2 text-sm font-semibold">
              {title}
            </h3>

            <p className="text-xs leading-relaxed text-slate-400">
              {description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-lg bg-slate-800/50 p-4">
        <h3 className="mb-3 text-sm font-semibold">
          How to use
        </h3>

        <ol className="list-inside list-decimal space-y-2 text-sm text-slate-400">
          <li>Design a maze or use the default one.</li>
          <li>Select a training preset or customize the hyperparameters.</li>
          <li>Train the Q-learning agent.</li>
          <li>Watch its learned navigation behavior.</li>
          <li>Explore the learning curves, heatmap and individual Q-values.</li>
        </ol>
      </div>
    </section>
  );
}
