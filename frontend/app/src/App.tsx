import { Routes, Route, Link } from "react-router-dom";
import { Home } from "./pages/Home";
import { Messages } from "./pages/Messages";
import { Settings } from "./pages/Settings";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 flex flex-col">
      {/* Navigation */}
      <nav className="bg-zinc-800 border-b border-zinc-700 px-8 py-4">
        <div className="max-w-4xl mx-auto flex gap-6">
          <Link to="/" className="font-semibold hover:text-blue-400 transition">
            Home
          </Link>
          <Link
            to="/messages"
            className="font-semibold hover:text-blue-400 transition"
          >
            Messages
          </Link>
          <Link
            to="/settings"
            className="font-semibold hover:text-blue-400 transition"
          >
            Settings
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="max-w-2xl w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
