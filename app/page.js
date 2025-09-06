'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [userType, setUserType] = useState('');
  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [childName, setChildName] = useState('');
  const [otherPartyId, setOtherPartyId] = useState('');
  const router = useRouter();

  const handleJoinChat = () => {
    if (!userType || !userId || !userName || !otherPartyId) {
      alert('Please fill all fields');
      return;
    }

    // Create room ID based on parentId:teacherId format
    let roomId;
    if (userType === 'parent') {
      roomId = `${userId}:${otherPartyId}`;
    } else {
      roomId = `${otherPartyId}:${userId}`;
    }

    const queryParams = new URLSearchParams({
      userType,
      userId,
      userName,
      roomId,
      ...(userType === 'parent' && { childName }),
      otherPartyId
    });

    router.push(`/chat/${roomId}?${queryParams}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Parent-Teacher Chat
          </h1>
          <p className="text-gray-600">
            Private one-on-one conversations between parents and teachers
          </p>
        </div>
        
        <div className="space-y-5">
          {/* User Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              I am a:
            </label>
            <div className="flex space-x-4">
              <button
                type="button"
                className={`flex-1 px-4 py-3 rounded-lg transition-all ${
                  userType === 'parent'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setUserType('parent')}
              >
                Parent
              </button>
              <button
                type="button"
                className={`flex-1 px-4 py-3 rounded-lg transition-all ${
                  userType === 'teacher'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setUserType('teacher')}
              >
                Teacher
              </button>
            </div>
          </div>

          {/* User ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {userType === 'parent' ? 'Parent ID' : 'Teacher ID'}
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={userType === 'parent' ? 'Enter your parent ID' : 'Enter your teacher ID'}
            />
          </div>

          {/* User Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {userType === 'parent' ? 'Parent Name' : 'Teacher Name'}
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your name"
            />
          </div>

          {/* Child Name (only if parent) */}
          {userType === 'parent' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Child's Name
              </label>
              <input
                type="text"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your child's name"
              />
            </div>
          )}

          {/* Other Party ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {userType === 'parent' ? "Teacher's ID" : "Parent's ID"}
            </label>
            <input
              type="text"
              value={otherPartyId}
              onChange={(e) => setOtherPartyId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={userType === 'parent' ? "Enter teacher's ID" : "Enter parent's ID"}
            />
          </div>

          {/* Join Chat Button */}
          <button
            onClick={handleJoinChat}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md"
          >
            Join Private Chat
          </button>
        </div>
      </div>
    </div>
  );
}
