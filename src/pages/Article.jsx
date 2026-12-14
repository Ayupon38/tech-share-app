import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';
import { getArticle, deleteArticle } from '../api';

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getArticle(id)
      .then((data) => setArticle(data))
      .catch(() => setError('記事を取得できませんでした。'));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('この記事を削除しますか？')) return;
    setDeleting(true);
    try {
      await deleteArticle(id);
      navigate('/');
    } catch {
      setError('削除に失敗しました。時間をおいて、もう一度お試しください。');
      setDeleting(false);
    }
  };

  if (error && !article) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <p className="mb-4 p-3 rounded border border-red-200 bg-red-50 text-red-700">
          {error}
        </p>
        <Link to="/" className="text-blue-600 hover:underline">
          一覧へ戻る
        </Link>
      </div>
    );
  }

  if (!article) return <div className="text-center py-10">読み込み中...</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
      <div className="flex justify-between items-center mb-8 pb-4 border-b">
        <div className="text-gray-500">
          <span>{article.author}</span>
          <span className="mx-2">/</span>
          <span>{article.createdAt}</span>
        </div>
        {user && user.name === article.author && (
          <div className="flex gap-2">
            <Link
              to={`/edit/${id}`}
              className="px-4 py-2 border border-blue-500 text-blue-500 rounded hover:bg-blue-50"
            >
              編集
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-50 disabled:opacity-50 disabled:cursor-wait"
            >
              {deleting ? '削除中...' : '削除'}
            </button>
          </div>
        )}
      </div>

      {error && (
        <p className="mb-4 p-3 rounded border border-red-200 bg-red-50 text-red-700">
          {error}
        </p>
      )}

      <div className="prose max-w-none text-gray-800 leading-relaxed">
        <ReactMarkdown>{article.content}</ReactMarkdown>
      </div>
    </div>
  );
}