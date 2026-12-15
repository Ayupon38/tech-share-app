import { Link } from 'react-router-dom';
import ArticleMeta from '../molecules/ArticleMeta';

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/articles/${article.id}`}
      className="block bg-white p-6 rounded-lg shadow hover:shadow-md transition"
    >
      <h2 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h2>
      <ArticleMeta
        author={article.author}
        createdAt={article.createdAt}
        className="mb-4"
      />
      <p className="text-gray-600 line-clamp-3">{article.content}</p>
    </Link>
  );
}