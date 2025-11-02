import React from 'react';
import Container from '../components/Container';
import Input from '../components/Input';
import Button from '../components/Button';

const ContactPage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('پیام شما ارسال شد! (شبیه‌سازی شده)');
  };

  return (
    <Container className="py-16">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">تماس با ما</h1>
        <p className="text-lg text-gray-600 text-center mb-8">
          نظرات، پیشنهادات و سوالات خود را با ما در میان بگذارید.
        </p>
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-md">
          <Input id="name" label="نام شما" type="text" required />
          <Input id="email" label="ایمیل" type="email" required />
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              پیام شما
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 transition"
              required
            ></textarea>
          </div>
          <Button type="submit">ارسال پیام</Button>
        </form>
      </div>
    </Container>
  );
};

export default ContactPage;
