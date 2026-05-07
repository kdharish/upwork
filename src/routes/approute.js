// Central routes configuration - all routes defined in one place for easy maintenance
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import Products from '../pages/Products';
import Store from '../pages/Store';
import Customers from '../pages/Customers';

// Route objects - each route has id, path, label (for navigation), and component
const appRoutes = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    component: Home,
  },
  {
    id: 'dashboard',
    path: '/dashboard',
    label: 'Dashboard',
    component: Dashboard,
  },
  {
    id: 'products',
    path: '/products',
    label: 'Products',
    component: Products,
  },
  {
    id: 'store',
    path: '/store',
    label: 'Store',
    component: Store,
  },
  {
    id: 'customers',
    path: '/customers',
    label: 'Customers',
    component: Customers,
  }
];

// Navigation items - derived from routes (only items you want in nav menu)
// You can customize this to show only certain routes in the header navigation
export const navItems = appRoutes.filter(route => route.id !== 'home');

// Footer links configuration - organized by section
export const footerLinks = [
  {
    id: 'company',
    title: 'Company',
    items: [
      { id: 'about-footer', label: 'About Us', path: '/about' },
      { id: 'services-footer', label: 'Services', path: '/services' },
      { id: 'contact-footer', label: 'Contact', path: '/contact' },
    ],
  },
  {
    id: 'legal',
    title: 'Legal',
    items: [
      { id: 'privacy', label: 'Privacy Policy', href: '#privacy' },
      { id: 'terms', label: 'Terms of Service', href: '#terms' },
    ],
  },
  {
    id: 'social',
    title: 'Follow Us',
    items: [
      { id: 'facebook', label: 'Facebook', href: 'https://facebook.com', target: '_blank' },
      { id: 'twitter', label: 'Twitter', href: 'https://twitter.com', target: '_blank' },
      { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com', target: '_blank' },
    ],
  },
];

export default appRoutes;
