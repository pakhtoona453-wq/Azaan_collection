import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import WhatsAppFAB from "./components/WhatsAppFAB";
import Home from "./pages/Home";
import SearchPage from "./pages/SearchPage";
import Reels from "./pages/Reels";
import Chats from "./pages/Chats";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg max-w-lg mx-auto relative">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/reels" element={<Reels />} />
          <Route path="/chats" element={<Chats />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <WhatsAppFAB />
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
