export interface Article {
  id: string;
  title: string;
  content: string;
  category: 'sports' | 'nutrition';
  subcategory: string;
  imageUrl: string;
  author: string;
  publishedAt: Date;
  isPopular: boolean;
  isLatest: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
