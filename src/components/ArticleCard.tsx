import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Article } from '../types';
import { Calendar, Tag } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
      className="bg-white rounded-lg overflow-hidden shadow-md transition-shadow duration-300"
    >
      <Link to={`/articles/${article.id}`}>
        <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover" />
        <div className="p-4">
          <div className="flex items-center text-sm text-gray-500 mb-2 gap-4">
            <div className="flex items-center gap-1">
              <Tag size={14} />
              <span>{article.subcategory}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{new Date(article.publishedAt).toLocaleDateString('fa-IR')}</span>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 h-14 overflow-hidden">{article.title}</h3>
          <p className="text-gray-600 text-sm h-20 overflow-hidden">
            {article.content.substring(0, 100)}...
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ArticleCard;
