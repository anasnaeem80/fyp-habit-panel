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
