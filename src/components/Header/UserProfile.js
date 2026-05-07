import React, { useState } from 'react';

// UserProfile component - displays user profile icon and optional dropdown menu
const UserProfile = ({ userName = 'User', onLogout, className = '' }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    setIsDropdownOpen(false);
  };

  return (
    <div className={`user-profile ${className}`}>
      <button
        className="profile-button"
        onClick={toggleDropdown}
        aria-label="User profile menu"
      >
        👤 {userName}
      </button>
      {isDropdownOpen && (
        <div className="dropdown-menu">
          <a href="#profile" className="dropdown-item">
            Profile
          </a>
          <a href="#settings" className="dropdown-item">
            Settings
          </a>
          <button onClick={handleLogout} className="dropdown-item logout-btn">
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
