import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { faker } from '@faker-js/faker/locale/fa';
import Container from '../components/Container';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    
    // Simulate login
    const user = {
      id: faker.string.uuid(),
      name: faker.person.firstName(),
      email: email,
    };
    login(user);
    navigate('/profile');
  };

  return (
    <Container className="py-16 flex justify-center">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2">ورود به حساب کاربری</h1>
        <p className="text-center text-gray-600 mb-6">
          حساب کاربری ندارید؟ <Link to="/register" className="text-primary-600 hover:underline">ثبت نام کنید</Link>
        </p>
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-md">
          <Input id="email" label="ایمیل" type="email" required defaultValue="user@example.com" />
          <Input id="password" label="رمز عبور" type="password" required defaultValue="password123" />
          <Button type="submit">ورود</Button>
        </form>
      </div>
    </Container>
  );
};

export default LoginPage;
