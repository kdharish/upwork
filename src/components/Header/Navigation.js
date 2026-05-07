import React from 'react';
import { Link } from 'react-router-dom';

// Navigation component - displays navigation menu items
const Navigation = ({ navItems = [], className = '' }) => {
  return (
    <nav className={`navigation ${className}`}>
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
