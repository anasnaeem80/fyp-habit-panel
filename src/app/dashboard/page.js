"use client";

import { useState, useEffect } from "react";
import HabitCard from "@/components/HabitCard";
import ProgressChart from "@/components/ProgressChart";
import StatsCard from "@/components/StatsCard";

export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [stats, setStats] = useState({
    totalHabits: 0,
    completedToday: 0,
    currentStreak: 0,
    successRate: 0,
  });

  useEffect(() => {
    // Mock API call
    const fetchHabits = async () => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockHabits = [
        {
          id: 1,
          name: "Morning Meditation",
          description: "10 minutes of mindfulness meditation",
          streak: 7,
          frequency: "daily",
          completion: 85,
          lastCompleted: "2023-06-10",
        },
        {
          id: 2,
          name: "Evening Exercise",
          description: "30 minutes of cardio",
          streak: 5,
          frequency: "daily",
          completion: 70,
          lastCompleted: "2023-06-10",
        },
        {
          id: 3,
          name: "Reading",
          description: "Read 20 pages",
          streak: 12,
          frequency: "daily",
          completion: 90,
          lastCompleted: "2023-06-09",
        },
      ];

      setHabits(mockHabits);
      setStats({
        totalHabits: mockHabits.length,
        completedToday: 2,
        currentStreak: 7,
        successRate: 82,
      });
    };

    fetchHabits();
  }, []);

  const handleHabitUpdate = (id, updatedData) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, ...updatedData } : habit
      )
    );
  };

  return (
    <div className='grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-4'>
      <StatsCard title='Total Habits' value={stats.totalHabits} />
      <StatsCard title='Completed Today' value={stats.completedToday} />
      <StatsCard title='Current Streak' value={stats.currentStreak} />
      <StatsCard title='Success Rate' value={`${stats.successRate}%`} />

      <div className='md:col-span-2'>
        <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
          <h4 className='mb-4 font-semibold text-gray-800'>Weekly Progress</h4>
          <ProgressChart />
        </div>
      </div>

      <div className='md:col-span-2'>
        <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
          <h4 className='mb-4 font-semibold text-gray-800'>Your Habits</h4>
          <div className='grid gap-4 md:grid-cols-2'>
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onUpdate={handleHabitUpdate}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
