import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { allArticles } from '../data/mockData';
import Container from '../components/Container';
import { Calendar, User, Tag } from 'lucide-react';
import NotFoundPage from './NotFoundPage';

const ArticleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = allArticles.find(a => a.id === id);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <Container className="py-12 max-w-4xl">
      <img src={article.imageUrl.replace('600x400', '1200x600')} alt={article.title} className="w-full h-auto md:h-[400px] object-cover rounded-xl mb-8" />
      <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
      
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-500 mb-8">
        <div className="flex items-center gap-2">
          <User size={16} />
          <span>{article.author}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          <span>{new Date(article.publishedAt).toLocaleDateString('fa-IR')}</span>
        </div>
        <div className="flex items-center gap-2">
          <Tag size={16} />
          <Link to={`/${article.category}`} className="hover:text-primary-600">{article.subcategory}</Link>
        </div>
      </div>

      <div className="prose prose-lg max-w-none text-justify leading-loose">
        {article.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Container>
  );
};

export default ArticleDetailPage;
