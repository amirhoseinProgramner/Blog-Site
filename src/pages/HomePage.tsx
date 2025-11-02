import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';
import ArticleCard from '../components/ArticleCard';
import { allArticles } from '../data/mockData';
import { ArrowLeft } from 'lucide-react';

const HomePage: React.FC = () => {
  const latestArticles = allArticles.filter(a => a.isLatest).slice(0, 4);
  const popularArticles = allArticles.filter(a => a.isPopular).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20 md:py-32 text-center">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">به دنیای ورزش و تغذیه خوش آمدید</h1>
          <p className="text-lg md:text-xl text-primary-100 max-w-3xl mx-auto">
            جدیدترین و معتبرترین مقالات در زمینه ورزش، فیتنس، بدن‌سازی و رژیم‌های غذایی را اینجا بخوانید.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/sports" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              مقالات ورزشی
            </Link>
            <Link to="/nutrition" className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
              مقالات تغذیه
            </Link>
          </div>
        </Container>
      </div>

      {/* Latest Articles */}
      <Container className="py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">جدیدترین مقالات</h2>
          <Link to="/articles" className="flex items-center gap-2 text-primary-600 hover:text-primary-700">
            <span>مشاهده همه</span>
            <ArrowLeft size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {latestArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
      
      {/* Popular Articles */}
      <Container className="py-16 bg-gray-100 rounded-xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">محبوب‌ترین‌ها</h2>
          <Link to="/articles" className="flex items-center gap-2 text-primary-600 hover:text-primary-700">
            <span>مشاهده همه</span>
            <ArrowLeft size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default HomePage;
