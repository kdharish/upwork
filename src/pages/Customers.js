import React from 'react';

// NotFound page - 404 error page
const NotFound = () => {
  return (
    <div className="page not-found-page">
      <h2>404 - Page Not Found</h2>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      <a href="/">Go back to Home</a>
    </div>
  );
};

export default NotFound;
