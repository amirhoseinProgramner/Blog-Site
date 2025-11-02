import React from 'react';
import Container from '../components/Container';
import { useAuth } from '../hooks/useAuth';
import { User, Mail } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <Container className="py-16">
      <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-6">پروفایل کاربری</h1>
        {user && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg">
              <User className="text-primary-600" />
              <div>
                <p className="text-sm text-gray-500">نام</p>
                <p className="font-semibold">{user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg">
              <Mail className="text-primary-600" />
              <div>
                <p className="text-sm text-gray-500">ایمیل</p>
                <p className="font-semibold">{user.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full mt-6 bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              خروج از حساب کاربری
            </button>
          </div>
        )}
      </div>
    </Container>
  );
};

export default ProfilePage;
