import React from 'react';
import Container from '../components/Container';

const AboutPage: React.FC = () => {
  return (
    <Container className="py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">درباره ما</h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          وب‌سایت "ورزش و تغذیه" با هدف ارائه اطلاعات دقیق، به‌روز و کاربردی در زمینه علوم ورزشی و تغذیه سالم راه‌اندازی شده است. ما معتقدیم که دسترسی به دانش صحیح، کلید دستیابی به یک زندگی سالم‌تر و بدنی آماده‌تر است.
        </p>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
          تیم ما متشکل از متخصصان و علاقه‌مندان به حوزه ورزش و سلامت است که تلاش می‌کنند تا بهترین و معتبرترین مقالات را از منابع علمی جمع‌آوری، ترجمه و در اختیار شما عزیزان قرار دهند. مأموریت ما، توانمندسازی شما برای گرفتن تصمیمات آگاهانه در مورد سبک زندگی، تمرینات و رژیم غذایی‌تان است.
        </p>
      </div>
    </Container>
  );
};

export default AboutPage;
