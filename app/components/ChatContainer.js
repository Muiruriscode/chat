// app/components/ChatContainer.jsx
'use client';

import MessageList from './MessageList';
import MessageInput from './MessageInput';

const ChatContainer = ({ messages, onSendMessage, currentUser }) => {
  return (
    <div className="bg-white rounded-xl shadow-md h-full flex flex-col">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold text-gray-800">
          {currentUser.userType === 'teacher' ? 'Conversations with Parents' : 'Chat with Teacher'}
        </h2>
      </div>
      
      <div className="flex-1 overflow-hidden">
        <MessageList messages={messages} currentUser={currentUser} />
      </div>
      
      <div className="p-4 border-t">
        <MessageInput onSendMessage={onSendMessage} />
      </div>
    </div>
  );
};

export default ChatContainer;