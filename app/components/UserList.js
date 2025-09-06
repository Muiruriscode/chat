// app/components/UserList.jsx
'use client';

const UserList = ({ users, currentUser }) => {
  // Filter out the current user and only show parents for teachers
  const filteredUsers = users.filter(user => 
    user.userId !== currentUser.userId && user.userType === 'parent'
  );

  return (
    <div className="bg-white rounded-xl shadow-md h-full p-4">
      <h3 className="font-semibold text-lg text-gray-800 mb-4">Parents Online</h3>
      
      {filteredUsers.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No parents online</p>
      ) : (
        <ul className="space-y-2">
          {filteredUsers.map(user => (
            <li key={user.userId} className="flex items-center p-2 rounded-lg bg-gray-50">
              <span className={`inline-block w-2 h-2 rounded-full mr-2 ${user.online ? 'bg-green-500' : 'bg-gray-400'}`}></span>
              <div>
                <p className="font-medium">{user.userName}</p>
                <p className="text-sm text-gray-600">Parent of {user.childName}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;