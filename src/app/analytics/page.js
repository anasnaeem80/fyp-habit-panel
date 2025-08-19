"use client";

import { useState, useEffect } from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function Analytics() {
  const [completionData, setCompletionData] = useState(null);
  const [timeOfDayData, setTimeOfDayData] = useState(null);
  const [stats, setStats] = useState({
    totalCompleted: 0,
    successRate: 0,
    bestDay: "Monday",
    bestTime: "Morning",
  });

  useEffect(() => {
    // Mock API call
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));

      setCompletionData({
        labels: ["Completed", "Missed"],
        datasets: [
          {
            data: [75, 25],
            backgroundColor: [
              "rgba(79, 70, 229, 0.8)",
              "rgba(239, 68, 68, 0.8)",
            ],
            borderWidth: 1,
          },
        ],
      });

      setTimeOfDayData({
        labels: ["Morning", "Afternoon", "Evening", "Night"],
        datasets: [
          {
            label: "Completion Rate (%)",
            data: [85, 65, 70, 40],
            backgroundColor: "rgba(79, 70, 229, 0.8)",
          },
        ],
      });

      setStats({
        totalCompleted: 142,
        successRate: 75,
        bestDay: "Wednesday",
        bestTime: "Morning (8-10 AM)",
      });
    };

    fetchData();
  }, []);

  return (
    <div className='grid gap-6 mb-8 md:grid-cols-2'>
      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>
          Overall Completion Rate
        </h4>
        {completionData && (
          <div className='w-64 h-64 mx-auto'>
            <Doughnut
              data={completionData}
              options={{
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                  legend: {
                    position: "bottom",
                  },
                },
              }}
            />
          </div>
        )}
      </div>

      <div className='min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>
          Performance by Time of Day
        </h4>
        {timeOfDayData && (
          <Bar
            data={timeOfDayData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: "top",
                },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  max: 100,
                  ticks: {
                    callback: function (value) {
                      return value + "%";
                    },
                  },
                },
              },
            }}
          />
        )}
      </div>

      <div className='md:col-span-2 min-w-0 p-4 bg-white rounded-lg shadow-xs'>
        <h4 className='mb-4 font-semibold text-gray-800'>Analytics Summary</h4>
        <div className='grid gap-4 md:grid-cols-3'>
          <div className='p-4 bg-blue-50 rounded-lg'>
            <h5 className='text-lg font-semibold text-blue-800'>
              {stats.totalCompleted}
            </h5>
            <p className='text-sm text-blue-600'>Total Habits Completed</p>
          </div>

          <div className='p-4 bg-green-50 rounded-lg'>
            <h5 className='text-lg font-semibold text-green-800'>
              {stats.successRate}%
            </h5>
            <p className='text-sm text-green-600'>Success Rate</p>
          </div>

          <div className='p-4 bg-purple-50 rounded-lg'>
            <h5 className='text-lg font-semibold text-purple-800'>
              {stats.bestDay}
            </h5>
            <p className='text-sm text-purple-600'>Most Productive Day</p>
          </div>
        </div>

        <div className='mt-6 p-4 bg-yellow-50 rounded-lg'>
          <h5 className='font-medium text-yellow-800'>
            📈 Performance Insights
          </h5>
          <ul className='mt-2 text-sm text-yellow-700 list-disc list-inside'>
            <li>
              You're most consistent in the morning - try scheduling important
              habits then
            </li>
            <li>
              Your success rate drops significantly on weekends - consider
              adjusting your routine
            </li>
            <li>
              You've maintained a 75%+ success rate for 3 weeks straight - great
              job!
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
