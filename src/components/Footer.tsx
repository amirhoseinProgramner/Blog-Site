import React from 'react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Logo from './Logo';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start">
            <Logo />
            <p className="mt-4 text-center md:text-right text-gray-400">
              مرجع تخصصی مقالات ورزشی و تغذیه سالم.
            </p>
          </div>
          <div className="text-center md:text-right">
            <h3 className="font-bold text-white text-lg mb-4">لینک‌های مفید</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-white">درباره ما</Link></li>
              <li><Link to="/contact" className="hover:text-white">تماس با ما</Link></li>
              <li><Link to="/sports" className="hover:text-white">مقالات ورزشی</Link></li>
              <li><Link to="/nutrition" className="hover:text-white">مقالات تغذیه</Link></li>
            </ul>
          </div>
          <div className="text-center md:text-right">
            <h3 className="font-bold text-white text-lg mb-4">قوانین</h3>
            <ul className="space-y-2">
              <li><Link to="/terms" className="hover:text-white">شرایط و قوانین</Link></li>
              <li><Link to="/privacy" className="hover:text-white">حریم خصوصی</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500">
          <p>&copy; {currentYear} ورزش و تغذیه. تمام حقوق محفوظ است.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
