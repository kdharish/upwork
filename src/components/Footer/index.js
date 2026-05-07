import React from 'react';
import FooterLinks from './FooterLinks';
import Copyright from './Copyright';

// Main Footer component - combines footer sub-components
const Footer = ({ links = [], companyName = 'MyApp', className = '' }) => {
  return (
    <footer className={`footer ${className}`}>
      <div className="footer-container">
        <FooterLinks links={links} />
        <Copyright companyName={companyName} />
      </div>
    </footer>
  );
};

export default Footer;
