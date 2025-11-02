import React, { useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import Container from '../components/Container';
import ArticleCard from '../components/ArticleCard';
import { allArticles } from '../data/mockData';

const ArticleListPage: React.FC = () => {
  const { category } = useParams<{ category?: 'sports' | 'nutrition' }>();
  const location = useLocation();
  
  const pageCategory = category || (location.pathname.includes('sports') ? 'sports' : 'nutrition');
  
  const articles = allArticles.filter(a => a.category === pageCategory);
  const subcategories = [...new Set(articles.map(a => a.subcategory))];
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  const filteredArticles = selectedSubcategory
    ? articles.filter(a => a.subcategory === selectedSubcategory)
    : articles;
  
  const title = pageCategory === 'sports' ? 'مقالات ورزشی' : 'مقالات تغذیه';

  return (
    <Container className="py-12">
      <h1 className="text-4xl font-bold text-center mb-4">{title}</h1>
      <p className="text-lg text-gray-600 text-center mb-8">
        آخرین مقالات و مطالب مرتبط با {title} را دنبال کنید.
      </p>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        <button
          onClick={() => setSelectedSubcategory(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition ${!selectedSubcategory ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          همه
        </button>
        {subcategories.map(sub => (
          <button
            key={sub}
            onClick={() => setSelectedSubcategory(sub)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${selectedSubcategory === sub ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            {sub}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredArticles.map(article => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </Container>
  );
};

export default ArticleListPage;
