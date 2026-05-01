import { useState } from "react";
import {
  ArrowLeft,
  Phone,
  Video,
  MoreVertical,
  Send,
  Paperclip,
  Smile,
  Camera,
  Search,
} from "lucide-react";
import { chatContacts, chatMessages } from "../data/properties";

function ChatList({ onSelectChat }) {
  return (
    <div className="pb-24 pt-16">
      {/* Search */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl flex items-center gap-2 px-4 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
          <Search size={16} className="text-text-light" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="bg-transparent text-sm flex-1 outline-none text-text placeholder-text-light"
          />
        </div>
      </div>

      {/* Online Agents */}
      <div className="mt-4 px-4">
        <h3 className="text-xs font-semibold text-text-light mb-2 uppercase tracking-wider">
          Online Agents
        </h3>
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {chatContacts
            .filter((c) => c.online)
            .map((contact) => (
              <button
                key={contact.id}
                onClick={() => onSelectChat(contact)}
                className="flex flex-col items-center gap-1 min-w-[60px]"
              >
                <div className="relative">
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-deep"
                  />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-whatsapp rounded-full border-2 border-white" />
                </div>
                <span className="text-[10px] font-medium text-text line-clamp-1">
                  {contact.name.split(" ")[0]}
                </span>
              </button>
            ))}
        </div>
      </div>

      {/* Chat List */}
      <div className="mt-4">
        <h3 className="px-4 text-xs font-semibold text-text-light mb-2 uppercase tracking-wider">
          Messages
        </h3>
        {chatContacts.map((contact) => (
          <button
            key={contact.id}
            onClick={() => onSelectChat(contact)}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/60 transition-colors text-left"
          >
            <div className="relative flex-shrink-0">
              <img
                src={contact.avatar}
                alt={contact.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {contact.online && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-whatsapp rounded-full border-2 border-bg" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-text">{contact.name}</span>
                <span className="text-[10px] text-text-light">{contact.time}</span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <p className="text-xs text-text-light line-clamp-1">{contact.lastMessage}</p>
                {contact.unread > 0 && (
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-deep text-white text-[10px] font-bold flex items-center justify-center ml-2">
                    {contact.unread}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-emerald-deep/60 mt-0.5 font-medium">
                {contact.property}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ChatRoom({ contact, onBack }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        sender: "me",
        text: message,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setMessage("");
  };

  return (
    <div className="fixed inset-0 bg-bg flex flex-col z-50">
      {/* Chat Header */}
      <div className="bg-white px-3 py-3 flex items-center gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <button onClick={onBack} className="p-1">
          <ArrowLeft size={22} className="text-text" />
        </button>
        <div className="relative">
          <img
            src={contact.avatar}
            alt={contact.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          {contact.online && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-whatsapp rounded-full border-2 border-white" />
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-text">{contact.name}</h3>
          <p className="text-[10px] text-emerald-deep font-medium">
            {contact.online ? "Online" : "Last seen recently"} &middot; {contact.property}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center">
            <Phone size={18} className="text-emerald-deep" />
          </button>
          <button className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center">
            <Video size={18} className="text-emerald-deep" />
          </button>
          <button className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center">
            <MoreVertical size={18} className="text-text-light" />
          </button>
        </div>
      </div>

      {/* Property Tag */}
      <div className="bg-emerald-deep/5 px-4 py-2 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-emerald-deep/10 flex items-center justify-center">
          <span className="text-emerald-deep text-[10px] font-bold">PP</span>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-text">{contact.property}</p>
          <p className="text-[10px] text-text-light">Property Discussion</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] px-3.5 py-2.5 ${
                msg.sender === "me"
                  ? "gradient-btn text-white rounded-2xl rounded-br-md"
                  : "bg-white text-text rounded-2xl rounded-bl-md shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              }`}
            >
              <p className="text-[13px] leading-relaxed">{msg.text}</p>
              <p
                className={`text-[9px] mt-1 text-right ${
                  msg.sender === "me" ? "text-white/60" : "text-text-light"
                }`}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white px-3 py-3 shadow-[0_-1px_3px_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center flex-shrink-0">
            <Smile size={20} className="text-text-light" />
          </button>
          <div className="flex-1 bg-bg rounded-2xl flex items-center px-4 py-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
              className="bg-transparent text-sm flex-1 outline-none text-text placeholder-text-light"
            />
            <div className="flex items-center gap-1">
              <button className="p-1">
                <Paperclip size={18} className="text-text-light" />
              </button>
              <button className="p-1">
                <Camera size={18} className="text-text-light" />
              </button>
            </div>
          </div>
          <button
            onClick={handleSend}
            className="w-10 h-10 rounded-full gradient-btn flex items-center justify-center flex-shrink-0 hover:opacity-90 transition-opacity"
          >
            <Send size={18} className="text-white ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Chats() {
  const [selectedChat, setSelectedChat] = useState(null);

  if (selectedChat) {
    return <ChatRoom contact={selectedChat} onBack={() => setSelectedChat(null)} />;
  }

  return <ChatList onSelectChat={setSelectedChat} />;
}
