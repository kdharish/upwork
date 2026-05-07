import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import appRoutes, { navItems, footerLinks } from './routes/approute';
import NotFound from './pages/Customers';

function App() {
  // Handler for search functionality - customize as needed
  const handleSearch = (searchTerm) => {
    console.log('Searching for:', searchTerm);
    // Add your search logic here
  };

  // Handler for logout - customize as needed
  const handleLogout = () => {
    console.log('User logged out');
    // Add your logout logic here
  };

  return (
    <BrowserRouter>
      <Layout
        navItems={navItems}
        footerLinks={footerLinks}
        logoText="MyApp"
        companyName="MyApp"
        onSearch={handleSearch}
        userName="User"
        onLogout={handleLogout}
      >
        <Routes>
          {/* Render all routes from configuration */}
          {appRoutes.map((route) => (
            <Route
              key={route.id}
              path={route.path}
              element={<route.component />}
            />
          ))}
          {/* Catch-all route for 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
