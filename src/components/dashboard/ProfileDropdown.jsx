import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const ProfileDropdown = () => {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2">
        <span>👤 Profile</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-gray-700 rounded-lg shadow-lg py-1">
          <div className="px-4 py-2 text-sm text-gray-400">{user?.email}</div>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              signOut();
            }}
            className="block px-4 py-2 text-sm text-white hover:bg-red-500"
          >
            Logout
          </a>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
