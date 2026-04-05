"use client";

import { useState, useEffect } from "react";
import HabitCard from "@/components/HabitCard";
import AddHabitModal from "@/components/AddHabitModal";
import { motion } from "framer-motion";
import Heatmap from "@/components/Heatmap";

type Habit = {
  id: number;
  title: string;
  streak: number;
  completed: boolean;
  history: Record<string, boolean>;
};

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [habits, setHabits] = useState<Habit[]>([]);

  // 🔥 Greeting logic
  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? "Selamat Pagi ☀️"
      : hour < 18
      ? "Selamat Siang 🌤️"
      : "Selamat Sore 🌙";

  useEffect(() => {
    const saved = localStorage.getItem("habits");
    if (saved) setHabits(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (title: string) => {
    setHabits([
      {
        id: Date.now(),
        title,
        streak: 0,
        completed: false,
        history: {},
      },
      ...habits,
    ]);
  };

  const toggleHabit = (id: number) => {
    const today = new Date().toISOString().split("T")[0];

    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;

        const alreadyDone = h.history?.[today];

        return {
          ...h,
          completed: !alreadyDone,
          streak: !alreadyDone
            ? h.streak + 1
            : Math.max(h.streak - 1, 0),
          history: {
            ...h.history,
            [today]: !alreadyDone,
          },
        };
      })
    );
  };

  const deleteHabit = (id: number) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const total = habits.length;
  const completed = habits.filter((h) => h.completed).length;
  const streakTotal = habits.reduce((acc, h) => acc + h.streak, 0);

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-br from-black via-purple-950 to-black text-white px-6 py-10">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-500/20 blur-3xl rounded-full"></div>

      {/* 🔥 HEADER */}
      <div className="max-w-5xl mx-auto mb-10">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-bold tracking-tight">
              YABEE Habit Tracker
            </h1>
            <p className="text-zinc-400 mt-2 text-sm">
              Atur Konsistenmu dan Catat Semua Perjalananmu.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
          >
            + Add Habit
          </button>
        </div>

        {/* 🔥 GREETING */}
        <h2 className="text-xl text-zinc-300 mt-6">
          {greeting} Selamat Datang, Mari catat perjalanan konsistenmu👋
        </h2>
      </div>

      {/* 🔥 STATS */}
      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4 mb-10">
        <Stat label="Total Habits" value={total} />
        <Stat label="Completed" value={completed} />
        <Stat label="Total Streak 🔥" value={streakTotal} />
      </div>

      {/* 🔥 HEATMAP */}
      <Heatmap habits={habits} />

      {/* 🔥 CONTENT */}
      <div className="max-w-5xl mx-auto">
        {habits.length === 0 ? (
          <div className="text-center mt-20">
            <p className="text-xl text-zinc-400">
              You haven’t started yet.
            </p>
            <p className="text-sm text-zinc-600 mt-2">
              Add your first habit and start your journey 🚀
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                {...habit}
                onToggle={toggleHabit}
                onDelete={deleteHabit}
              />
            ))}
          </motion.div>
        )}
      </div>

      {/* 🔥 MODAL */}
      {showModal && (
        <AddHabitModal
          onClose={() => setShowModal(false)}
          onSave={addHabit}
        />
      )}

      {/* 🔥 FOOTER */}
      <footer className="text-center text-zinc-500 text-xs mt-20">
        Built by <span className="text-white font-medium">HYJAAYYY</span> • 2026
      </footer>
    </main>
  );
}

// 🔥 STAT COMPONENT
function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <p className="text-zinc-400 text-sm">{label}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}