import React from 'react';
import { Link } from 'react-router-dom';

// Logo component - displays brand logo and links to home
const Logo = ({ logoText = 'MyApp', className = '' }) => {
  return (
    <Link to="/" className={`logo ${className}`}>
      <h1>{logoText}</h1>
    </Link>
  );
};

export default Logo;
