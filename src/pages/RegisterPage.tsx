import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { faker } from '@faker-js/faker/locale/fa';
import Container from '../components/Container';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';

const RegisterPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    // Simulate registration and login
    const newUser = {
      id: faker.string.uuid(),
      name,
      email,
    };
    login(newUser);
    navigate('/profile');
  };

  return (
    <Container className="py-16 flex justify-center">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2">ایجاد حساب کاربری جدید</h1>
        <p className="text-center text-gray-600 mb-6">
          قبلا ثبت نام کرده‌اید؟ <Link to="/login" className="text-primary-600 hover:underline">وارد شوید</Link>
        </p>
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-md">
          <Input id="name" label="نام" type="text" required />
          <Input id="email" label="ایمیل" type="email" required />
          <Input id="password" label="رمز عبور" type="password" required />
          <Input id="confirm-password" label="تکرار رمز عبور" type="password" required />
          <Button type="submit">ثبت نام</Button>
        </form>
      </div>
    </Container>
  );
};

export default RegisterPage;
