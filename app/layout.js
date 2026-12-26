import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SocialIcons from "./components/custom/SocialIcons";
import ChatWidget from "./components/chat/ChatWidget";
import { isStatic } from "./lib/submitForm";

export const metadata = {
  title: "Yatiken Software Solution",
  description:
    "Yatiken offers end-to-end IT solutions, including app development, website development, AI automation, digital marketing, cybersecurity, staffing, and consulting. Partner with us for innovation and growth.",
  icons: {
    icon: "/yatikenStrippedLogo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <div className="hidden min-[651px]:block">
          <SocialIcons />
        </div>
        <Footer />
        {/* The chatbot needs a server, so the static build leaves it out. */}
        {!isStatic && <ChatWidget />}
      </body>
    </html>
  );
}
