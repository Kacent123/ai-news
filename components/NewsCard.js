import Link from 'next/link';
import Image from 'next/image';

export default function NewsCard({ article }) {
  const hasImage = article.imageUrl && article.imageUrl.trim() !== '';

  return (
    <Link
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`block w-full bg-zinc-100 rounded-2xl p-6 hover:shadow-lg transition-shadow ${hasImage ? 'flex gap-6' : ''}`}
    >
      {/* 缩略图 */}
      {hasImage && (
        <div className="flex-shrink-0 w-48 h-32 rounded-xl overflow-hidden bg-zinc-200">
          <Image
            src={article.imageUrl}
            alt={article.title}
            width={192}
            height={128}
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>
      )}

      {/* 内容区域 */}
      <div className={`flex-1 flex flex-col ${hasImage ? 'justify-center' : ''}`}>
        <div className="bg-zinc-200 rounded-2xl inline-flex gap-1.5 py-1.5 px-3 mb-3 w-fit">
          <span className="text-zinc-500 font-outfit text-[11px] font-semibold">
            {article.category || article.source || 'AI News'}
          </span>
        </div>

        <h3 className="text-black font-outfit text-xl font-bold leading-[1.2] mb-3 line-clamp-2">
          {article.title}
        </h3>

        {article.description && (
          <p className="text-zinc-600 font-inter text-sm leading-relaxed mb-3 line-clamp-2">
            {article.description}
          </p>
        )}

        <div className="flex gap-4">
          <span className="text-zinc-400 font-inter text-xs font-medium">
            {new Date(article.publishedAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </span>
          <span className="text-zinc-400 font-inter text-xs font-medium">
            {article.readTime || '3 min read'}
          </span>
          {article.views && (
            <span className="text-zinc-400 font-inter text-xs font-medium">
              {article.views.toLocaleString()} views
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
