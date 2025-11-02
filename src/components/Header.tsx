import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, User as UserIcon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from './Container';
import Logo from './Logo';
import { useAuth } from '../hooks/useAuth';

const navLinks = [
  { name: 'خانه', path: '/' },
  { name: 'مقالات ورزشی', path: '/sports' },
  { name: 'مقالات تغذیه', path: '/nutrition' },
  { name: 'درباره ما', path: '/about' },
  { name: 'تماس با ما', path: '/contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  const activeLinkClass = "text-primary-600 font-semibold";
  const inactiveLinkClass = "text-gray-600 hover:text-primary-600 transition-colors";

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-40">
      <Container className="flex items-center justify-between h-20">
        <Logo />
        <nav className="hidden md:flex items-center gap-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => (isActive ? activeLinkClass : inactiveLinkClass)}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="flex items-center gap-2 text-gray-600 hover:text-primary-600">
                <UserIcon size={20} />
                <span>{user?.name}</span>
              </Link>
              <button onClick={logout} className="flex items-center gap-2 text-red-500 hover:text-red-700">
                <LogOut size={20} />
                <span>خروج</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">ورود</Link>
              <Link to="/register" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">ثبت نام</Link>
            </>
          )}
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </Container>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <nav className="flex flex-col items-center gap-y-4 p-6">
              {navLinks.map((link) => (
                <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className={({ isActive }) => `text-lg ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                  {link.name}
                </NavLink>
              ))}
              <div className="border-t w-full my-4"></div>
              {isAuthenticated ? (
                <>
                  <Link to="/profile" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-gray-600 hover:text-primary-600 text-lg">
                    <UserIcon size={20} />
                    <span>{user?.name}</span>
                  </Link>
                  <button onClick={() => { logout(); setIsOpen(false); }} className="flex items-center gap-2 text-red-500 hover:text-red-700 text-lg">
                    <LogOut size={20} />
                    <span>خروج</span>
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)} className="text-primary-600 hover:text-primary-700 font-medium text-lg">ورود</Link>
                  <Link to="/register" onClick={() => setIsOpen(false)} className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors w-full text-center mt-2">ثبت نام</Link>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
