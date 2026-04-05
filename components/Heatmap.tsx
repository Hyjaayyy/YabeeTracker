"use client";

import { useMemo } from "react";

type Habit = {
  id: number;
  title: string;
  streak: number;
  completed: boolean;
  history: Record<string, boolean>;
};

export default function Heatmap({ habits }: { habits: Habit[] }) {
  const days = useMemo(() => {
    const arr = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      arr.push(d);
    }

    return arr;
  }, []);

  const getKey = (d: Date) => d.toISOString().split("T")[0];

  const getIntensity = (date: Date) => {
    const key = getKey(date);

    let count = 0;

    habits.forEach((h) => {
      if (h.history?.[key]) count++;
    });

    if (count === 0) return 0;
    if (count < 2) return 1;
    if (count < 4) return 2;
    return 3;
  };

  const colors = [
    "bg-zinc-800",
    "bg-green-900",
    "bg-green-600",
    "bg-green-400",
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-5 mb-10">
      <h2 className="text-lg font-semibold mb-4">Activity</h2>

      <div className="grid grid-cols-10 gap-2">
        {days.map((day, i) => {
          const level = getIntensity(day);

          return (
            <div
              key={i}
              title={day.toDateString()}
              className={`w-6 h-6 rounded ${colors[level]} hover:scale-110 transition`}
            />
          );
        })}
      </div>
    </div>
  );
}