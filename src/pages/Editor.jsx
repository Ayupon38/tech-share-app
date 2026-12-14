import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';
import { getArticle, createArticle, updateArticle } from '../api';

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const isEditMode = Boolean(id);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    if (isEditMode) {
      getArticle(id)
        .then((data) => {
          setTitle(data.title);
          setContent(data.content);
        })
        .catch(() => setError('記事を取得できませんでした。'));
    }
  }, [id, isEditMode, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      setError('タイトルと本文を入力してください');
      return;
    }

    setError('');
    setSubmitting(true);

    const articleData = {
      title,
      content,
      author: user.name,
      createdAt: isEditMode ? undefined : new Date().toISOString().split('T')[0],
    };

    try {
      if (isEditMode) {
        await updateArticle(id, articleData);
      } else {
        await createArticle(articleData);
      }
      navigate('/');
    } catch {
      setError('保存に失敗しました。時間をおいて、もう一度お試しください。');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 h-[80vh]">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {isEditMode ? '記事の編集' : '新規記事作成'}
        </h1>
        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-bold disabled:opacity-50 disabled:cursor-wait"
        >
          {submitting ? '送信中...' : isEditMode ? '更新する' : '投稿する'}
        </button>
      </div>

      {error && (
        <p className="p-3 rounded border border-red-200 bg-red-50 text-red-700">
          {error}
        </p>
      )}

      <input
        type="text"
        placeholder="記事のタイトル"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-4 py-3 text-xl border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
      />

      <div className="flex flex-1 gap-6 min-h-0">
        <textarea
          placeholder="Markdownで本文を入力..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-1 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono"
        />
        <div className="flex-1 p-4 border rounded-lg bg-white overflow-y-auto prose max-w-none">
          {content ? (
            <ReactMarkdown>{content}</ReactMarkdown>
          ) : (
            <p className="text-gray-400">プレビュー領域</p>
          )}
        </div>
      </div>
    </form>
  );
}