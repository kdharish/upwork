import React from 'react';
import { Link } from 'react-router-dom';

// FooterLinks component - displays grouped footer links
const FooterLinks = ({ links = [], className = '' }) => {
  return (
    <div className={`footer-links ${className}`}>
      {links.map((section) => (
        <div key={section.id} className="footer-section">
          <h4>{section.title}</h4>
          <ul>
            {section.items.map((item) => (
              <li key={item.id}>
                {item.path ? (
                  <Link to={item.path}>{item.label}</Link>
                ) : (
                  <a href={item.href} target={item.target || '_self'}>
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default FooterLinks;
