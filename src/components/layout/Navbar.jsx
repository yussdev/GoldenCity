import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Blog', href: '/blog' },
  ];

  const linkClasses = ({ isActive }) =>
    [
      'px-3 py-2 text-sm font-medium transition-colors duration-200',
      isActive
        ? 'text-primary-600 dark:text-primary-300'
        : 'text-secondary-600 hover:text-primary-600 dark:text-secondary-300 dark:hover:text-primary-300',
    ].join(' ');

  const mobileLinkClasses = ({ isActive }) =>
    [
      'block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200',
      isActive
        ? 'text-primary-600 bg-primary-50 dark:text-primary-300 dark:bg-secondary-800'
        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50 dark:text-secondary-200 dark:hover:text-primary-300 dark:hover:bg-secondary-800',
    ].join(' ');

  return (
    <nav className="sticky top-0 z-40 bg-white/90 dark:bg-secondary-900/90 backdrop-blur border-b border-secondary-100 dark:border-secondary-800 shadow-sm transition-colors duration-300">
      <div className="container">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex items-center gap-1">
              <svg width="30" height="35" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="15" cy="20" r="10" stroke="#0682ff" />
                <circle cx="15" cy="20" r="6" stroke="#0682ff" strokeWidth="3" />
              </svg>
              <span className="text-2xl font-bold text-primary-600 dark:text-primary-300 mt-1.5">GoldenCity</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8">
            {navigation.map((item) => (
              <NavLink key={item.name} to={item.href} end={item.href === '/'} className={linkClasses}>
                {item.name}
              </NavLink>
            ))}
            <ThemeToggle />
            <button type="button" className="btn">
              Connect
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="text-secondary-600 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-300 p-2 rounded-md transition-colors duration-200"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-3">
            <div className="pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.href === '/'}
                  className={mobileLinkClasses}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              <button
                type="button"
                className="block w-full text-left px-3 py-2 text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                Connect
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
