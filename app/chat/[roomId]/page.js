'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { initializeSocket, disconnectSocket } from '@/lib/socket';
import { 
  MessageCircle, Send, ArrowLeft, Wifi, WifiOff, LogOut, User,
  AlertCircle, Clock, Paperclip, Smile, CheckCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatRoom() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const roomId = params.roomId;

  const userType = searchParams.get('userType');
  const userId = searchParams.get('userId');
  const userName = searchParams.get('userName');
  const childName = searchParams.get('childName');

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState('');
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = initializeSocket();
    if (!socketRef.current) {
      setConnectionError('Failed to initialize connection');
      return;
    }

    const socket = socketRef.current;
    socket.on('connect', () => {
      setIsConnected(true);
      setConnectionError('');
      socket.emit('join-room', {
        roomId,
        user: { id: userId, name: userName, type: userType, childName: childName || null }
      });
    });

    socket.on('disconnect', () => setIsConnected(false));
    socket.on('connect_error', () => setConnectionError('Failed to connect. Please refresh.'));
    socket.on('chat-history', setMessages);
    socket.on('receive-message', msg => setMessages(prev => [...prev, msg]));
    socket.on('user-joined', data => addSystemMessage(data.message));
    socket.on('user-left', data => addSystemMessage(data.message));

    return () => socket.disconnect();
  }, [roomId, userId, userName, userType, childName]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addSystemMessage = text => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      sender: { name: 'System' },
      timestamp: new Date().toISOString(),
      isSystem: true
    }]);
  };

  const sendMessage = () => {
    if (newMessage.trim() && socketRef.current && isConnected) {
      socketRef.current.emit('send-message', { text: newMessage.trim() });
      setNewMessage('');
    }
  };

  const handleKeyPress = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleLeaveChat = () => {
    disconnectSocket();
    router.push('/');
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      {/* Header */}
      <header className="bg-white/50 backdrop-blur-lg shadow-md p-4 border-b border-gray-200">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <button onClick={handleLeaveChat} className="p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                {userType === 'parent' ? `Chat with Teacher` : 'Chat with Parent'}
              </h1>
              <p className="text-sm text-gray-500">
                {userType === 'parent' ? `${childName}'s Parent` : userName}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center text-sm text-gray-600">
              <span className={`w-3 h-3 mr-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              {isConnected ? <><Wifi size={14} className="mr-1" /> Connected</> : <><WifiOff size={14} className="mr-1" /> Disconnected</>}
            </span>
            <button
              onClick={handleLeaveChat}
              className="flex items-center bg-red-500 text-white px-3 py-2 rounded-xl text-sm hover:bg-red-600 transition shadow"
            >
              <LogOut size={16} className="mr-1" /> Leave
            </button>
          </div>
        </div>
      </header>

      {/* Connection Error */}
      {connectionError && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-3 text-center text-sm">
          <AlertCircle size={16} className="inline mr-1" /> {connectionError}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-5xl mx-auto space-y-5">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-gray-400 py-20">
              <MessageCircle size={48} className="mb-4 opacity-50" />
              <p className="text-lg font-medium">No messages yet</p>
              <p className="text-sm">Start the conversation below</p>
            </div>
          ) : (
            messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`flex ${msg.sender.id === userId ? 'justify-end' : 'justify-start'}`}
              >
                {msg.isSystem ? (
                  <div className="text-m text-gray-500 text-center w-full flex items-center">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="px-3 text-gray-400">{msg.text}</span>
                    <div className="flex-1 border-t border-gray-300"></div>
                  </div>
                ) : (
                  <div
                    className={`max-w-lg lg:max-w-2xl rounded-2xl p-4 shadow-md text-m
                      ${msg.sender.id === userId 
                        ? 'bg-blue-600 text-white rounded-tr-none' 
                        : 'bg-slate-100 text-gray-800 rounded-tl-none border border-gray-200'
                      }
                    `}
                  >
                    {msg.sender.id !== userId && (
                      <div className="font-semibold text-xs mb-1 flex items-center text-gray-500">
                        <User size={12} className="mr-1" /> {msg.sender.name}
                      </div>
                    )}
                    <div className="leading-relaxed whitespace-pre-wrap">{msg.text}</div>
                    <div className="text-[10px] mt-2 flex items-center justify-end text-gray-400">
                      <Clock size={10} className="mr-1" />
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      {msg.sender.id === userId && <CheckCheck size={12} className="ml-1 text-gray-300" />}
                    </div>
                  </div>
                )}
              </motion.div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <footer className="bg-white/60 backdrop-blur-lg border-t p-4">
        <div className="max-w-5xl mx-auto flex items-center bg-white/90 rounded-full px-3 py-2 shadow">
          <button className="p-2 text-gray-500 hover:text-gray-700"><Paperclip size={20} /></button>
          <button className="p-2 text-gray-500 hover:text-gray-700"><Smile size={20} /></button>
          <input
            type="text"
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isConnected ? "Type your message..." : "Connecting..."}
            className="flex-1 bg-transparent border-none outline-none px-2 text-sm text-gray-700"
            disabled={!isConnected}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={sendMessage}
            disabled={!isConnected || !newMessage.trim()}
            className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-2 rounded-full hover:opacity-90 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed ml-2 shadow"
          >
            <Send size={18} />
          </motion.button>
        </div>
        <p className="text-[11px] text-gray-400 mt-2 text-center">Press Enter to send • Shift+Enter for new line</p>
      </footer>
    </div>
  );
}