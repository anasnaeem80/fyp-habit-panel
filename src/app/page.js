import Link from "next/link";

export default function Home() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <main className='flex flex-col items-center justify-center w-full flex-1 px-20 text-center'>
        <h1 className='text-6xl font-bold text-indigo-600'>
          Welcome to <span className='text-blue-600'>DeepMotive</span>
        </h1>

        <p className='mt-3 text-2xl text-gray-700'>
          Your journey to habit mastery starts here.
        </p>

        <div className='flex flex-wrap items-center justify-around max-w-4xl mt-6 sm:w-full'>
          <Link
            href='/dashboard'
            className='p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600'
          >
            <h3 className='text-2xl font-bold'>Dashboard &rarr;</h3>
            <p className='mt-4 text-xl'>
              Track your habits and see your progress.
            </p>
          </Link>

          <Link
            href='/habit-setup'
            className='p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600'
          >
            <h3 className='text-2xl font-bold'>Habit Setup &rarr;</h3>
            <p className='mt-4 text-xl'>Create and customize your habits.</p>
          </Link>

          <Link
            href='/ai-coach'
            className='p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600'
          >
            <h3 className='text-2xl font-bold'>AI Coach &rarr;</h3>
            <p className='mt-4 text-xl'>
              Get personalized habit recommendations.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
