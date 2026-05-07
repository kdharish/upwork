import React from 'react';

// Copyright component - displays copyright info with current year
const Copyright = ({ companyName = 'MyApp', className = '' }) => {
  const currentYear = new Date().getFullYear();

  return (
    <div className={`copyright ${className}`}>
      <p>&copy; {currentYear} {companyName}. All rights reserved.</p>
    </div>
  );
};

export default Copyright;
