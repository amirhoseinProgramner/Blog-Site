import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';

const NotFoundPage: React.FC = () => {
  return (
    <Container className="py-20 text-center">
      <h1 className="text-6xl font-bold text-primary-600 mb-4">۴۰۴</h1>
      <h2 className="text-3xl font-semibold mb-4">صفحه مورد نظر یافت نشد</h2>
      <p className="text-gray-600 mb-8">
        متاسفانه صفحه‌ای که به دنبال آن بودید وجود ندارد یا منتقل شده است.
      </p>
      <Link to="/" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition">
        بازگشت به صفحه اصلی
      </Link>
    </Container>
  );
};

export default NotFoundPage;
