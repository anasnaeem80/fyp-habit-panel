"use client";

import { useState, useEffect } from "react";

export default function Challenges() {
  const [challenges, setChallenges] = useState([]);
  const [userChallenges, setUserChallenges] = useState([]);

  useEffect(() => {
    // Mock API calls
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const mockChallenges = [
        {
          id: 1,
          title: "7-Day Meditation Challenge",
          description: "Meditate for at least 10 minutes every day for 7 days",
          duration: 7,
          participants: 1420,
          difficulty: "beginner",
          reward: "Meditation Master badge",
        },
        {
          id: 2,
          title: "30-Day Fitness Challenge",
          description: "Complete a 30-minute workout every day for 30 days",
          duration: 30,
          participants: 2895,
          difficulty: "intermediate",
          reward: "Fitness Guru badge",
        },
        {
          id: 3,
          title: "21-Day Reading Challenge",
          description: "Read for 20 minutes every day for 21 days",
          duration: 21,
          participants: 1873,
          difficulty: "beginner",
          reward: "Bookworm badge",
        },
        {
          id: 4,
          title: "14-Day No Sugar Challenge",
          description: "Avoid all added sugars for 14 days",
          duration: 14,
          participants: 956,
          difficulty: "advanced",
          reward: "Sugar Free badge",
        },
      ];

      const mockUserChallenges = [
        {
          id: 101,
          challengeId: 1,
          startDate: "2023-06-05",
          progress: 5,
          completed: false,
        },
        {
          id: 102,
          challengeId: 3,
          startDate: "2023-06-01",
          progress: 9,
          completed: false,
        },
      ];

      setChallenges(mockChallenges);
      setUserChallenges(mockUserChallenges);
    };

    fetchData();
  }, []);

  const joinChallenge = (challengeId) => {
    const challenge = challenges.find((c) => c.id === challengeId);
    if (
      challenge &&
      !userChallenges.some((uc) => uc.challengeId === challengeId)
    ) {
      const newUserChallenge = {
        id: Date.now(),
        challengeId,
        startDate: new Date().toISOString().split("T")[0],
        progress: 0,
        completed: false,
      };

      setUserChallenges([...userChallenges, newUserChallenge]);
    }
  };

  const getChallengeProgress = (challengeId) => {
    const userChallenge = userChallenges.find(
      (uc) => uc.challengeId === challengeId
    );
    return userChallenge ? userChallenge.progress : 0;
  };

  const isChallengeJoined = (challengeId) => {
    return userChallenges.some((uc) => uc.challengeId === challengeId);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "beginner":
        return "green";
      case "intermediate":
        return "blue";
      case "advanced":
        return "red";
      default:
        return "gray";
    }
  };

  return (
    <div className='grid gap-6 mb-8'>
      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>
          Your Active Challenges
        </h4>

        {userChallenges.length > 0 ? (
          <div className='grid gap-4 md:grid-cols-2'>
            {userChallenges.map((userChallenge) => {
              const challenge = challenges.find(
                (c) => c.id === userChallenge.challengeId
              );
              if (!challenge) return null;

              const progressPercentage =
                (userChallenge.progress / challenge.duration) * 100;

              return (
                <div key={userChallenge.id} className='p-4 border rounded-lg'>
                  <div className='flex justify-between items-start'>
                    <h5 className='font-medium text-gray-800'>
                      {challenge.title}
                    </h5>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${getDifficultyColor(
                        challenge.difficulty
                      )}-100 text-${getDifficultyColor(
                        challenge.difficulty
                      )}-800`}
                    >
                      {challenge.difficulty}
                    </span>
                  </div>
                  <p className='mt-2 text-sm text-gray-600'>
                    {challenge.description}
                  </p>

                  <div className='mt-4'>
                    <div className='flex justify-between text-sm text-gray-600'>
                      <span>
                        Progress: {userChallenge.progress}/{challenge.duration}{" "}
                        days
                      </span>
                      <span>{Math.round(progressPercentage)}%</span>
                    </div>
                    <div className='w-full bg-gray-200 rounded-full h-2 mt-1'>
                      <div
                        className='bg-green-600 h-2 rounded-full'
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className='mt-4 flex justify-between items-center'>
                    <span className='text-sm text-gray-500'>
                      Started: {userChallenge.startDate}
                    </span>
                    <button className='px-3 py-1 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700'>
                      Update Progress
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className='text-center py-8 text-gray-500'>
            <p>You haven't joined any challenges yet.</p>
            <p className='mt-2'>
              Browse available challenges below and join one to get started!
            </p>
          </div>
        )}
      </div>

      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>
          Available Challenges
        </h4>

        <div className='grid gap-4 md:grid-cols-2'>
          {challenges.map((challenge) => {
            const isJoined = isChallengeJoined(challenge.id);
            const progress = getChallengeProgress(challenge.id);

            return (
              <div key={challenge.id} className='p-4 border rounded-lg'>
                <div className='flex justify-between items-start'>
                  <h5 className='font-medium text-gray-800'>
                    {challenge.title}
                  </h5>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${getDifficultyColor(
                      challenge.difficulty
                    )}-100 text-${getDifficultyColor(
                      challenge.difficulty
                    )}-800`}
                  >
                    {challenge.difficulty}
                  </span>
                </div>
                <p className='mt-2 text-sm text-gray-600'>
                  {challenge.description}
                </p>

                <div className='mt-4 grid grid-cols-2 gap-4 text-sm'>
                  <div>
                    <span className='font-medium'>Duration:</span>{" "}
                    {challenge.duration} days
                  </div>
                  <div>
                    <span className='font-medium'>Participants:</span>{" "}
                    {challenge.participants.toLocaleString()}
                  </div>
                </div>

                <div className='mt-4 p-3 bg-yellow-50 rounded-lg'>
                  <p className='text-sm text-yellow-800'>
                    <span className='font-medium'>Reward:</span>{" "}
                    {challenge.reward}
                  </p>
                </div>

                <div className='mt-4'>
                  {isJoined ? (
                    <div className='flex items-center justify-between'>
                      <span className='text-sm text-green-600'>
                        Already joined
                      </span>
                      <div className='text-sm text-gray-600'>
                        Progress: {progress}/{challenge.duration} days
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => joinChallenge(challenge.id)}
                      className='w-full mt-2 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                    >
                      Join Challenge
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
