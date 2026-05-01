import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata = {
  title: "Wood Family Nomad | Adventures in Road Schooling & Global Travel",
  description: "Follow the Wood family as we trade the traditional for the extraordinary, traveling from base to base across the globe. Logistics, reviews, and travel logs from our nomadic life.",
  keywords: ["Digital Nomad", "Family Travel", "Road Schooling", "Guatemala", "Mexico", "Global Travel", "Nomadic Lifestyle"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
