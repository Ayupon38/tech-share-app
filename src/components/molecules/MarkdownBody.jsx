import ReactMarkdown from 'react-markdown';

export default function MarkdownBody({ content, className = '' }) {
  return (
    <div className={`prose max-w-none ${className}`}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}