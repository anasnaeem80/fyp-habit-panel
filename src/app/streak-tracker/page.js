"use client";

import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function StreakTracker() {
  const [habits, setHabits] = useState([]);
  const [streakData, setStreakData] = useState({});

  useEffect(() => {
    // Mock API call
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const mockHabits = [
        { id: 1, name: "Meditation", streak: 7, longestStreak: 14 },
        { id: 2, name: "Exercise", streak: 5, longestStreak: 10 },
        { id: 3, name: "Reading", streak: 12, longestStreak: 15 },
        { id: 4, name: "Journaling", streak: 3, longestStreak: 7 },
        { id: 5, name: "No Sugar", streak: 2, longestStreak: 5 },
      ];

      setHabits(mockHabits);

      // Prepare chart data
      setStreakData({
        labels: mockHabits.map((h) => h.name),
        datasets: [
          {
            label: "Current Streak",
            data: mockHabits.map((h) => h.streak),
            backgroundColor: "rgba(79, 70, 229, 0.8)",
          },
          {
            label: "Longest Streak",
            data: mockHabits.map((h) => h.longestStreak),
            backgroundColor: "rgba(96, 165, 250, 0.8)",
          },
        ],
      });
    };

    fetchData();
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Habit Streaks Comparison",
      },
    },
  };

  return (
    <div className='grid gap-6 mb-8 md:grid-cols-2'>
      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>Streak Overview</h4>
        {streakData.labels && <Bar options={options} data={streakData} />}
      </div>

      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>Your Streaks</h4>
        <div className='space-y-4'>
          {habits.map((habit) => (
            <div
              key={habit.id}
              className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'
            >
              <div>
                <h5 className='font-medium text-gray-800'>{habit.name}</h5>
                <p className='text-sm text-gray-600'>
                  Longest: {habit.longestStreak} days
                </p>
              </div>
              <div className='text-right'>
                <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800'>
                  {habit.streak} days
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-6 p-4 bg-blue-50 rounded-lg'>
          <h5 className='font-medium text-blue-800'>🔥 Streak Tips</h5>
          <ul className='mt-2 text-sm text-blue-700 list-disc list-inside'>
            <li>
              Don't break the chain - try to complete your habits at the same
              time each day
            </li>
            <li>
              Focus on one habit at a time if you're struggling with multiple
              streaks
            </li>
            <li>
              Remember that missing one day doesn't mean failure - just get back
              on track
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
