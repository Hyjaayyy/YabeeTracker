"use client";

import { motion } from "framer-motion";

type Props = {
  id: number;
  title: string;
  streak: number;
  completed: boolean;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function HabitCard({
  id,
  title,
  streak,
  completed,
  onToggle,
  onDelete,
}: Props) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04 }}
      className={`p-5 rounded-2xl border backdrop-blur-lg transition shadow-lg hover:shadow-2xl ${
        completed
          ? "bg-green-500/10 border-green-500/30"
          : "bg-white/5 border-white/10"
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2
          className={`text-lg font-semibold ${
            completed ? "line-through text-zinc-500" : ""
          }`}
        >
          {title}
        </h2>

        <button
          onClick={() => onDelete(id)}
          className="text-zinc-500 hover:text-red-500"
        >
          ✕
        </button>
      </div>

      <p className="text-sm text-zinc-400 mb-3">
        🔥 {streak} day streak
      </p>

      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden mb-4">
        <div
          className={`h-2 rounded-full transition-all ${
            completed ? "w-full bg-green-400" : "w-1/3 bg-green-400"
          }`}
        ></div>
      </div>

      <button
        onClick={() => onToggle(id)}
        className={`w-full py-2 rounded-lg font-medium transition active:scale-95 ${
          completed
            ? "bg-green-400 text-black"
            : "bg-zinc-800 hover:bg-zinc-700"
        }`}
      >
        {completed ? "Completed" : "Mark as Done"}
      </button>
    </motion.div>
  );
}