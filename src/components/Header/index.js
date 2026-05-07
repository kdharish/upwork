import React from 'react';
import Logo from './Logo';
import Navigation from './Navigation';
import SearchBar from './SearchBar';
import UserProfile from './UserProfile';

// Main Header component - combines all header sub-components
const Header = ({
  logoText = 'MyApp',
  navItems = [],
  onSearch,
  userName = 'User',
  onLogout,
  className = '',
}) => {
  return (
    <header className={`header ${className}`}>
      <div className="header-container">
        <Logo logoText={logoText} />
        <Navigation navItems={navItems} />
        <SearchBar onSearch={onSearch} />
        <UserProfile userName={userName} onLogout={onLogout} />
      </div>
    </header>
  );
};

export default Header;
