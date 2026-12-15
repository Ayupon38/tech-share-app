import { useEffect, useState } from 'react';
import { useSearch } from '../hooks/useSearch';
import { getArticles } from '../api';
import ArticleCard from '../components/organisms/ArticleCard';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { searchQuery, setSearchQuery, filteredArticles } = useSearch(articles);

  useEffect(() => {
    getArticles()
      .then((data) => setArticles(data))
      .catch(() =>
        setError('記事を取得できませんでした。時間をおいて、再読み込みしてください。')
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-8">
        <input
          type="text"
          placeholder="記事を検索..."
          className="w-full max-w-md px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {error && (
        <p className="mb-4 p-3 rounded border border-red-200 bg-red-50 text-red-700">
          {error}
        </p>
      )}
      {loading && !error && <p className="text-gray-500">読み込み中...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
        {!loading && !error && filteredArticles.length === 0 && (
          <p className="text-gray-500">記事が見つかりません。</p>
        )}
      </div>
    </div>
  );
}