import React from 'react';
import Header from './Header';
import Footer from './Footer';

// Layout wrapper component - wraps page content with header and footer
const Layout = ({
  children,
  navItems = [],
  footerLinks = [],
  logoText = 'MyApp',
  companyName = 'MyApp',
  onSearch,
  userName = 'User',
  onLogout,
}) => {
  return (
    <div className="layout">
      <Header
        logoText={logoText}
        navItems={navItems}
        onSearch={onSearch}
        userName={userName}
        onLogout={onLogout}
      />
      <main className="main-content">
        {children}
      </main>
      <Footer
        links={footerLinks}
        companyName={companyName}
      />
    </div>
  );
};

export default Layout;
