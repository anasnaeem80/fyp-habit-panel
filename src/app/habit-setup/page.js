"use client";

import { useState } from "react";

export default function HabitSetup() {
  const [habitData, setHabitData] = useState({
    name: "",
    description: "",
    frequency: "daily",
    goal: "",
    reminder: false,
    reminderTime: "08:00",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setHabitData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Habit created:", habitData);
    // API call to save habit
    alert("Habit created successfully!");
    setHabitData({
      name: "",
      description: "",
      frequency: "daily",
      goal: "",
      reminder: false,
      reminderTime: "08:00",
    });
  };

  return (
    <div className='px-4 py-6 bg-white rounded-lg shadow-md'>
      <h2 className='text-2xl font-bold text-gray-800 mb-6'>
        Create New Habit
      </h2>

      <form onSubmit={handleSubmit} className='space-y-6'>
        <div>
          <label
            htmlFor='name'
            className='block text-sm font-medium text-gray-700'
          >
            Habit Name
          </label>
          <input
            type='text'
            id='name'
            name='name'
            value={habitData.name}
            onChange={handleChange}
            className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
            required
          />
        </div>

        <div>
          <label
            htmlFor='description'
            className='block text-sm font-medium text-gray-700'
          >
            Description
          </label>
          <textarea
            id='description'
            name='description'
            value={habitData.description}
            onChange={handleChange}
            rows={3}
            className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
          />
        </div>

        <div>
          <label
            htmlFor='frequency'
            className='block text-sm font-medium text-gray-700'
          >
            Frequency
          </label>
          <select
            id='frequency'
            name='frequency'
            value={habitData.frequency}
            onChange={handleChange}
            className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
          >
            <option value='daily'>Daily</option>
            <option value='weekly'>Weekly</option>
            <option value='monthly'>Monthly</option>
          </select>
        </div>

        <div>
          <label
            htmlFor='goal'
            className='block text-sm font-medium text-gray-700'
          >
            Goal (optional)
          </label>
          <input
            type='text'
            id='goal'
            name='goal'
            value={habitData.goal}
            onChange={handleChange}
            className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
            placeholder='e.g., 30 days straight'
          />
        </div>

        <div className='flex items-center'>
          <input
            id='reminder'
            name='reminder'
            type='checkbox'
            checked={habitData.reminder}
            onChange={handleChange}
            className='h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded'
          />
          <label
            htmlFor='reminder'
            className='ml-2 block text-sm text-gray-900'
          >
            Set daily reminder
          </label>
        </div>

        {habitData.reminder && (
          <div>
            <label
              htmlFor='reminderTime'
              className='block text-sm font-medium text-gray-700'
            >
              Reminder Time
            </label>
            <input
              type='time'
              id='reminderTime'
              name='reminderTime'
              value={habitData.reminderTime}
              onChange={handleChange}
              className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
            />
          </div>
        )}

        <button
          type='submit'
          className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
        >
          Create Habit
        </button>
      </form>
    </div>
  );
}
