"use client";

import { useState } from "react";
import { BellIcon, UserCircleIcon } from "@heroicons/react/24/outline";

export default function Header() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Daily streak maintained!",
      description: "You've maintained your meditation streak for 7 days",
      time: "5m ago",
    },
  ]);

  return (
    <header className='z-10 py-4 bg-white shadow-md'>
      <div className='container flex items-center justify-between h-full px-6 mx-auto text-indigo-600'>
        <div className='flex justify-center flex-1 lg:mr-32'>
          <div className='relative w-full max-w-xl mr-6 focus-within:text-indigo-600'>
            <div className='absolute inset-y-0 flex items-center pl-2'>
              <svg
                className='w-4 h-4'
                aria-hidden='true'
                fill='currentColor'
                viewBox='0 0 20 20'
              >
                <path
                  fillRule='evenodd'
                  d='M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z'
                  clipRule='evenodd'
                ></path>
              </svg>
            </div>
            <input
              className='w-full pl-8 pr-2 text-sm text-gray-700 placeholder-gray-600 bg-gray-100 border-0 rounded-md focus:placeholder-gray-500 focus:bg-white focus:border-indigo-300 focus:outline-none focus:shadow-outline-purple form-input'
              type='text'
              placeholder='Search'
              aria-label='Search'
            />
          </div>
        </div>
        <ul className='flex items-center flex-shrink-0 space-x-6'>
          <li className='relative'>
            <button
              className='relative align-middle rounded-md focus:outline-none focus:shadow-outline-purple'
              aria-label='Notifications'
              aria-haspopup='true'
            >
              <BellIcon className='w-5 h-5' />
              <span
                aria-hidden='true'
                className='absolute top-0 right-0 inline-block w-3 h-3 transform translate-x-1 -translate-y-1 bg-red-600 border-2 border-white rounded-full'
              ></span>
            </button>
          </li>
          <li className='relative'>
            <button
              className='rounded-full focus:shadow-outline-purple focus:outline-none'
              aria-label='Account'
              aria-haspopup='true'
            >
              <UserCircleIcon className='w-8 h-8' />
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
