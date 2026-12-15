export default function ArticleMeta({ author, createdAt, className = '' }) {
  return (
    <p className={`text-gray-500 text-sm ${className}`}>
      {author} ・ {createdAt}
    </p>
  );
}