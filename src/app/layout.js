import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "DeepMotive - Habit Mastery",
  description: "Your deep journey to habit mastery and goal success",
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <head>
        {/* Add Tailwind CSS via CDN */}
        <script src='https://cdn.tailwindcss.com'></script>
        <script>
          {`
            tailwind.config = {
              theme: {
                extend: {
                  colors: {
                    indigo: {
                      50: '#eef2ff',
                      100: '#e0e7ff',
                      200: '#c7d2fe',
                      300: '#a5b4fc',
                      400: '#818cf8',
                      500: '#6366f1',
                      600: '#4f46e5',
                      700: '#4338ca',
                      800: '#3730a3',
                      900: '#312e81',
                    },
                  },
                },
              },
            }
          `}
        </script>
      </head>
      <body className={inter.className}>
        <div className='flex h-screen bg-gray-50'>
          <Sidebar />
          <div className='flex flex-col flex-1 w-full'>
            <Header />
            <main className='h-full overflow-y-auto'>
              <div className='container px-6 mx-auto grid'>{children}</div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
