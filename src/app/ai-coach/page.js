"use client";

import { useState, useEffect } from "react";

export default function AiCoach() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initial welcome message
    setMessages([
      {
        id: 1,
        text: "Hi there! I'm your AI Habit Coach. I'm here to help you build better habits and achieve your goals. What would you like to work on today?",
        sender: "ai",
        timestamp: new Date(),
      },
    ]);
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Generate AI response based on input
    const aiResponse = generateAiResponse(input);

    const aiMessage = {
      id: messages.length + 2,
      text: aiResponse,
      sender: "ai",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  const generateAiResponse = (userInput) => {
    const input = userInput.toLowerCase();

    if (input.includes("meditation") || input.includes("meditate")) {
      return "I see you're interested in meditation. That's a great habit! Research shows that just 10 minutes of daily meditation can significantly reduce stress and improve focus. Would you like me to suggest a beginner-friendly meditation routine?";
    }

    if (input.includes("exercise") || input.includes("workout")) {
      return "Exercise is fantastic for both physical and mental health! For beginners, I recommend starting with 20-30 minutes of moderate activity 3-4 times per week. Remember, consistency is more important than intensity when building a new habit.";
    }

    if (input.includes("motivation") || input.includes("unmotivated")) {
      return "It's completely normal to struggle with motivation sometimes. Instead of waiting for motivation to strike, try focusing on building discipline. Start with tiny habits - even 2 minutes of your desired activity is better than nothing. The momentum often builds once you get started!";
    }

    if (input.includes("routine") || input.includes("schedule")) {
      return "Building a solid routine is key to habit success. The most effective approach is to attach new habits to existing ones (this is called habit stacking). For example, if you already brush your teeth every morning, you could add 1 minute of meditation right after. What's one existing habit you could build upon?";
    }

    if (input.includes("goal") || input.includes("target")) {
      return "When setting goals, make sure they're SMART: Specific, Measurable, Achievable, Relevant, and Time-bound. Instead of 'exercise more,' try 'walk 30 minutes, 4 times per week for the next month.' Would you like help refining one of your goals?";
    }

    if (input.includes("streak") || input.includes("consistent")) {
      return "Maintaining streaks can be powerful motivation! Did you know that it typically takes 66 days on average to form a new habit (according to a European Journal of Social Psychology study)? Don't worry if you break a streak - the important thing is to get back on track immediately.";
    }

    return "That's an interesting question! As your AI habit coach, I'm here to help you build sustainable habits based on behavioral science. Could you tell me a bit more about what specific habit you're trying to develop or challenge you're facing?";
  };

  const suggestedQuestions = [
    "How can I stay motivated?",
    "What's the best time to meditate?",
    "How do I build an exercise habit?",
    "Help me create a morning routine",
  ];

  return (
    <div className='grid gap-6 mb-8 md:grid-cols-2'>
      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>AI Habit Coach</h4>

        <div className='h-96 overflow-y-auto mb-4 space-y-4'>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs md:max-w-md rounded-lg p-3 ${
                  message.sender === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                <p>{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === "user"
                      ? "text-indigo-200"
                      : "text-gray-500"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className='flex justify-start'>
              <div className='bg-gray-100 text-gray-800 rounded-lg p-3'>
                <div className='flex space-x-2'>
                  <div className='w-2 h-2 bg-gray-400 rounded-full animate-bounce'></div>
                  <div
                    className='w-2 h-2 bg-gray-400 rounded-full animate-bounce'
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className='w-2 h-2 bg-gray-400 rounded-full animate-bounce'
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className='flex'>
          <input
            type='text'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className='flex-1 rounded-l-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
            placeholder='Ask your habit coach...'
          />
          <button
            type='submit'
            disabled={isLoading}
            className='inline-flex items-center px-4 rounded-r-md border border-transparent text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50'
          >
            Send
          </button>
        </form>
      </div>

      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>
          Suggested Questions
        </h4>

        <div className='space-y-3 mb-6'>
          {suggestedQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => setInput(question)}
              className='w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors'
            >
              {question}
            </button>
          ))}
        </div>

        <div className='p-4 bg-blue-50 rounded-lg'>
          <h5 className='font-medium text-blue-800'>💡 Coach Tips</h5>
          <ul className='mt-2 text-sm text-blue-700 list-disc list-inside space-y-1'>
            <li>Be specific about the habits you want to build</li>
            <li>Start small - even 2 minutes daily is effective</li>
            <li>Track your progress to stay motivated</li>
            <li>Don't beat yourself up over missed days</li>
            <li>Celebrate small wins along the way</li>
          </ul>
        </div>

        <div className='mt-6 p-4 bg-green-50 rounded-lg'>
          <h5 className='font-medium text-green-800'>
            📊 Your Progress Overview
          </h5>
          <div className='mt-2 text-sm text-green-700'>
            <p>
              Current streak: <span className='font-medium'>7 days</span>
            </p>
            <p>
              Habits tracked: <span className='font-medium'>5</span>
            </p>
            <p>
              Success rate: <span className='font-medium'>78%</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
