import { faker } from '@faker-js/faker/locale/fa';
import { Article } from '../types';

const sportsSubcategories = ['فوتبال', 'بدن‌سازی', 'MMA', 'فیتنس'];
const nutritionSubcategories = ['رژیم پرپروتئین', 'مکمل‌ها', 'کاهش وزن', 'غذاهای انرژی‌زا'];

const generatePersianContent = (): string => {
  let content = '';
  for (let i = 0; i < 5; i++) {
    content += faker.lorem.paragraph(10) + '\n\n';
  }
  return content;
};

const articles: Article[] = [];

for (let i = 0; i < 25; i++) {
  const isSports = faker.datatype.boolean();
  const category = isSports ? 'sports' : 'nutrition';
  const subcategory = isSports
    ? faker.helpers.arrayElement(sportsSubcategories)
    : faker.helpers.arrayElement(nutritionSubcategories);

  articles.push({
    id: faker.string.uuid(),
    title: faker.lorem.sentence(5),
    content: generatePersianContent(),
    category,
    subcategory,
    imageUrl: `https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/0077b6/ffffff/png?text=${encodeURIComponent(subcategory)}`,
    author: faker.person.fullName(),
    publishedAt: faker.date.past({ years: 1 }),
    isPopular: faker.datatype.boolean(0.4),
    isLatest: i < 8,
  });
}

export const allArticles = articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
