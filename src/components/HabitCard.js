"use client";

import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";

export default function HabitCard({ habit, onUpdate }) {
  const handleComplete = () => {
    const today = new Date().toISOString().split("T")[0];
    onUpdate(habit.id, {
      streak: habit.streak + 1,
      lastCompleted: today,
      completion: Math.min(100, habit.completion + 100 / 30), // Assuming 30-day month
    });
  };

  const handleSkip = () => {
    onUpdate(habit.id, {
      streak: 0,
      completion: Math.max(0, habit.completion - 100 / 30),
    });
  };

  return (
    <div className='p-4 bg-white rounded-lg shadow-xs border border-gray-200'>
      <div className='flex justify-between items-start mb-2'>
        <h3 className='font-semibold text-gray-800'>{habit.name}</h3>
        <span className='px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full'>
          {habit.streak} days
        </span>
      </div>
      <p className='text-sm text-gray-600 mb-4'>{habit.description}</p>

      <div className='mb-4'>
        <div className='w-full bg-gray-200 rounded-full h-2'>
          <div
            className='bg-green-600 h-2 rounded-full'
            style={{ width: `${habit.completion}%` }}
          ></div>
        </div>
        <div className='text-xs text-gray-600 mt-1'>
          {habit.completion.toFixed(1)}% complete
        </div>
      </div>

      <div className='flex space-x-2'>
        <button
          onClick={handleComplete}
          className='flex items-center justify-center px-3 py-1 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500'
        >
          <CheckCircleIcon className='w-4 h-4 mr-1' />
          Complete
        </button>
        <button
          onClick={handleSkip}
          className='flex items-center justify-center px-3 py-1 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400'
        >
          <XCircleIcon className='w-4 h-4 mr-1' />
          Skip
        </button>
      </div>
    </div>
  );
}
