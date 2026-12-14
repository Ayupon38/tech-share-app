const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, options);
  if (!res.ok) {
    throw new Error('通信に失敗しました');
  }
  return res.json();
}

export const getArticles = () => request('/articles');

export const getArticle = (id) => request(`/articles/${id}`);

export const createArticle = (data) =>
  request('/articles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

export const updateArticle = (id, data) =>
  request(`/articles/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

export const deleteArticle = (id) =>
  request(`/articles/${id}`, { method: 'DELETE' });