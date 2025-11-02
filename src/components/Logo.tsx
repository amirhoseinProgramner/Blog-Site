import React from 'react';
import { Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors">
      <Dumbbell className="w-8 h-8" />
      <span className="text-2xl font-bold">ورزش و تغذیه</span>
    </Link>
  );
};

export default Logo;
