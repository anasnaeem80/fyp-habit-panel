"use client";

import { useState, useEffect } from "react";

export default function ReflectionJournal() {
  const [entries, setEntries] = useState([]);
  const [newEntry, setNewEntry] = useState({
    title: "",
    content: "",
    mood: "neutral",
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    // Mock API call
    const fetchEntries = async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const mockEntries = [
        {
          id: 1,
          date: "2023-06-10",
          title: "Great meditation session",
          content:
            "Today's meditation felt particularly focused. I was able to maintain awareness of my breath for longer periods without distraction.",
          mood: "happy",
          tags: ["meditation", "mindfulness"],
        },
        {
          id: 2,
          date: "2023-06-09",
          title: "Struggled with exercise",
          content:
            "Didn't feel motivated to exercise today but pushed through anyway. Felt better afterwards but it was a real struggle to get started.",
          mood: "sad",
          tags: ["exercise", "motivation"],
        },
        {
          id: 3,
          date: "2023-06-08",
          title: "Productive reading time",
          content:
            "Finished the book I've been reading. Looking forward to starting a new one tomorrow. Reading consistently is becoming easier.",
          mood: "happy",
          tags: ["reading", "progress"],
        },
      ];

      setEntries(mockEntries);
    };

    fetchEntries();
  }, []);

  const handleAddTag = () => {
    if (tagInput.trim() && !newEntry.tags.includes(tagInput.trim())) {
      setNewEntry({
        ...newEntry,
        tags: [...newEntry.tags, tagInput.trim()],
      });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setNewEntry({
      ...newEntry,
      tags: newEntry.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const entry = {
      id: entries.length + 1,
      date: new Date().toISOString().split("T")[0],
      ...newEntry,
    };

    setEntries([entry, ...entries]);
    setNewEntry({
      title: "",
      content: "",
      mood: "neutral",
      tags: [],
    });
  };

  const getMoodIcon = (mood) => {
    switch (mood) {
      case "happy":
        return "😊";
      case "sad":
        return "😔";
      case "excited":
        return "😃";
      case "tired":
        return "😴";
      default:
        return "😐";
    }
  };

  return (
    <div className='grid gap-6 mb-8 md:grid-cols-2'>
      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>New Journal Entry</h4>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700'>
              Title
            </label>
            <input
              type='text'
              value={newEntry.title}
              onChange={(e) =>
                setNewEntry({ ...newEntry, title: e.target.value })
              }
              className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
              required
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700'>
              How are you feeling?
            </label>
            <select
              value={newEntry.mood}
              onChange={(e) =>
                setNewEntry({ ...newEntry, mood: e.target.value })
              }
              className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
            >
              <option value='happy'>😊 Happy</option>
              <option value='sad'>😔 Sad</option>
              <option value='excited'>😃 Excited</option>
              <option value='tired'>😴 Tired</option>
              <option value='neutral'>😐 Neutral</option>
            </select>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700'>
              Tags
            </label>
            <div className='flex mt-1'>
              <input
                type='text'
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
                placeholder='Add a tag'
              />
              <button
                type='button'
                onClick={handleAddTag}
                className='ml-2 inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
              >
                Add
              </button>
            </div>
            <div className='flex flex-wrap mt-2'>
              {newEntry.tags.map((tag) => (
                <span
                  key={tag}
                  className='inline-flex items-center px-2 py-1 mt-1 mr-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800'
                >
                  {tag}
                  <button
                    type='button'
                    onClick={() => handleRemoveTag(tag)}
                    className='ml-1 text-indigo-600 hover:text-indigo-900'
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700'>
              Reflection
            </label>
            <textarea
              value={newEntry.content}
              onChange={(e) =>
                setNewEntry({ ...newEntry, content: e.target.value })
              }
              rows={6}
              className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
              required
            />
          </div>

          <button
            type='submit'
            className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
          >
            Save Entry
          </button>
        </form>
      </div>

      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>Previous Entries</h4>

        <div className='space-y-4'>
          {entries.map((entry) => (
            <div key={entry.id} className='p-4 border rounded-lg'>
              <div className='flex justify-between items-start'>
                <h5 className='font-medium text-gray-800'>{entry.title}</h5>
                <span className='text-2xl'>{getMoodIcon(entry.mood)}</span>
              </div>
              <div className='text-sm text-gray-500 mt-1'>{entry.date}</div>
              <p className='mt-2 text-gray-600'>{entry.content}</p>
              <div className='flex flex-wrap mt-2'>
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className='inline-flex items-center px-2 py-1 mt-1 mr-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800'
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
